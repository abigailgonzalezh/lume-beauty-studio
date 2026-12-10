import { chromium } from "@playwright/test";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { join, resolve } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import lighthouse from "lighthouse";
import desktopConfig from "lighthouse/core/config/desktop-config.js";
import { baseURL, host, port, startArgs } from "./qa-config.mjs";

const loadModule = createRequire(import.meta.url);
const output = resolve("qa-reports/performance");
const cache = resolve(".qa-cache");
const chrome = process.env.QA_CHROME_PATH || chromium.executablePath();
const profiles = [["mobile", undefined], ["desktop", desktopConfig]];
const metrics = [
  "first-contentful-paint", "largest-contentful-paint", "total-blocking-time",
  "cumulative-layout-shift", "speed-index", "total-byte-weight",
];

async function waitUntil(probe, child, description) {
  const deadline = Date.now() + 30_000;
  let lastError;
  while (Date.now() < deadline && child.exitCode === null && child.signalCode === null) {
    try {
      const readiness = await probe();
      if (readiness) return readiness;
    } catch (error) {
      lastError = error;
    }
    await delay(200);
  }
  throw new Error(description + " did not become ready", { cause: lastError });
}

async function stop(child) {
  if (child.exitCode !== null || child.signalCode !== null || !child.pid) return;
  const exited = once(child, "exit");
  child.kill();
  const killed = await Promise.race([exited.then(() => true), delay(3_000, false, { ref: false })]);
  if (!killed) {
    child.kill("SIGKILL");
    await exited;
  }
}

async function measure(profile, config, run) {
  const directory = await mkdtemp(join(cache, "lighthouse-profile-"));
  const browser = spawn(chrome, [
    "--headless", "--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu",
    "--disable-extensions", "--no-first-run", "--no-default-browser-check",
    "--no-proxy-server", "--disable-background-networking", "--disable-component-update",
    "--remote-debugging-address=127.0.0.1", "--remote-debugging-port=0",
    "--user-data-dir=" + directory, "about:blank",
  ], { stdio: "ignore", windowsHide: true });
  try {
    await once(browser, "spawn");
    const port = await waitUntil(async () => {
      const path = join(directory, "DevToolsActivePort");
      const [value] = (await readFile(path, "utf8")).split("\n");
      return Number(value);
    }, browser, "Chromium DevTools");

    const { lhr, report } = await lighthouse(baseURL, {
      hostname: "127.0.0.1", port, output: ["json", "html"], logLevel: "error",
    }, config);
    const filename = join(output, profile + "-" + run);
    await Promise.all([
      writeFile(filename + ".json", report[0]),
      writeFile(filename + ".html", report[1]),
    ]);
    if (lhr.runtimeError) throw new Error(lhr.runtimeError.message);

    const result = {
      lighthouseVersion: lhr.lighthouseVersion,
      browser: lhr.environment.hostUserAgent,
      throttlingMethod: lhr.configSettings.throttlingMethod,
      scores: Object.fromEntries(Object.entries(lhr.categories).map(([key, category]) => [key, category.score * 100])),
      metrics: Object.fromEntries(metrics.map((key) => [key, lhr.audits[key].numericValue])),
      labelMatch: lhr.audits["label-content-name-mismatch"].score,
      warnings: lhr.runWarnings,
    };
    console.log(JSON.stringify({ profile, run, ...result }));
    return result;
  } finally {
    await stop(browser);
    // mkdtemp created this resolved child directory within the QA cache.
    if (directory.startsWith(join(cache, "lighthouse-profile-"))) {
      await rm(directory, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
    }
  }
}

function medians(runs, group) {
  return Object.fromEntries(Object.keys(runs[0][group]).map((key) => [
    key,
    runs.map((run) => run[group][key]).sort((a, b) => a - b)[1],
  ]));
}

await Promise.all([mkdir(output, { recursive: true }), mkdir(cache, { recursive: true })]);
const portCheck = createServer().listen(Number(port), host);
await once(portCheck, "listening");
await new Promise((resolveClose, reject) => portCheck.close((error) => error ? reject(error) : resolveClose()));
const server = spawn(process.execPath, [loadModule.resolve("next/dist/bin/next"), ...startArgs], {
  stdio: "inherit",
  windowsHide: true,
});
try {
  await once(server, "spawn");
  await waitUntil(async () => {
    const response = await fetch(baseURL, { signal: AbortSignal.timeout(1_000) });
    await response.body?.cancel();
    return response.ok;
  }, server, "Production server (run npm run build first)");

  const summary = {};
  for (const [profile, config] of profiles) {
    const runs = [];
    for (let run = 1; run <= 3; run++) runs.push(await measure(profile, config, run));
    summary[profile] = { scores: medians(runs, "scores"), metrics: medians(runs, "metrics"), runs };
  }

  const mobile = summary.mobile;
  const passed = mobile.scores.performance >= 90 &&
    Number.isFinite(mobile.metrics["largest-contentful-paint"]) &&
    Number.isFinite(mobile.metrics["cumulative-layout-shift"]) &&
    Number.isFinite(summary.desktop.metrics["cumulative-layout-shift"]) &&
    mobile.metrics["largest-contentful-paint"] <= 2500 &&
    mobile.metrics["cumulative-layout-shift"] <= 0.1 &&
    summary.desktop.metrics["cumulative-layout-shift"] <= 0.1 &&
    Object.values(summary).every(({ runs }) => runs.every((run) => run.labelMatch === 1));
  await writeFile(join(output, "summary.json"), JSON.stringify({ passed, ...summary }, null, 2));
  console.log("Lighthouse thresholds " + (passed ? "passed" : "failed") + ": " + join(output, "summary.json"));
  if (!passed) process.exitCode = 1;
} finally {
  await stop(server);
}
