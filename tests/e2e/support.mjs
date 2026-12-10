import assert from "node:assert/strict";
import { baseURL } from "../../scripts/qa-config.mjs";

export const base = baseURL;
export const demoButton = "WhatsApp · Demo: probar solicitud de cita";
export const desktop = {
  viewport: { width: 1440, height: 900 },
  timezoneId: "America/Mexico_City",
  locale: "es-MX",
  reducedMotion: "reduce",
};
export const phone = { ...desktop, viewport: { width: 412, height: 915 }, hasTouch: true };

export async function withPage(browser, options, check, testInfo) {
  const context = await browser.newContext({ ...desktop, ...options, serviceWorkers: "block" });
  context.setDefaultTimeout(8_000);
  const isWebKit = browser.browserType().name() === "webkit";
  const external = [];
  const failures = [];
  const pageErrors = [];
  const cancelledRequests = new Set();
  const documentResponses = [];
  const cancelledPrefetches = [];
  await context.route((url) => url.origin !== base, (route) => {
    external.push(route.request().url());
    return route.abort();
  });

  try {
    const page = await context.newPage();
    page.on("pageerror", (error) => pageErrors.push({ error, time: performance.now() }));
    page.on("requestfailed", (request) => {
      if (request.failure()?.errorText === "Load request cancelled") {
        cancelledRequests.add(request.url());
      }
    });
    page.on("console", (message) => {
      if (message.type() === "error" && /hydration|hydrating|Minified React error/i.test(message.text())) {
        failures.push(message.text());
      }
    });
    page.on("response", (response) => {
      if (response.request().isNavigationRequest() && response.ok()) {
        documentResponses.push({ url: new URL(response.url()), time: performance.now() });
      }
      if (response.status() >= 400 && response.url() !== base + "/ruta-inexistente") {
        failures.push(`${response.status()} ${response.url()}`);
      }
    });

    await check(page, context);
    for (const { error, time } of pageErrors) {
      const match = error.stack?.match(/^Fetch API cannot load (https?:\/\/\S+) due to access control checks\./);
      const url = match && new URL(match[1]);
      // WebKit can report navigation-aborted RSC prefetches as access errors.
      if (isWebKit && url && url.origin === base && url.searchParams.has("_rsc")) {
        const cancelled = cancelledRequests.has(url.href);
        const replaced = documentResponses.some((response) =>
          response.url.origin === url.origin && response.url.pathname === url.pathname &&
          Math.abs(response.time - time) < 500
        );
        if (cancelled || replaced) {
          cancelledPrefetches.push({ url: url.href, evidence: cancelled ? "request cancelled" : "replaced by full document response" });
          continue;
        }
      }
      failures.push(error.message);
    }
    assert.deepEqual(failures, [], "Unexpected page errors or HTTP failures");
    assert.deepEqual(external, [], "Unexpected external requests from the demo");
  } finally {
    if (failures.length || external.length || cancelledPrefetches.length) {
      await testInfo?.attach("browser-diagnostics", {
        body: JSON.stringify({ failures, external, cancelledPrefetches }, null, 2),
        contentType: "application/json",
      });
    }
    await context.close();
  }
}
