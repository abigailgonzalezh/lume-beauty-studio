import { defineConfig } from "@playwright/test";
import { baseURL, host, port } from "./scripts/qa-config.mjs";

export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 60_000,
  // Native clipboard integration uses a shared OS resource.
  workers: 1,
  forbidOnly: !!process.env.CI,
  outputDir: "qa-reports/e2e/artifacts",
  reporter: [
    ["list"],
    ["html", { outputFolder: "qa-reports/e2e/html", open: "never" }],
    ["junit", { outputFile: "qa-reports/e2e/junit.xml", includeProjectInTestName: true }],
  ],
  use: { baseURL, trace: "retain-on-failure", screenshot: "only-on-failure" },
  projects: ["chromium", "firefox", "webkit"].map((browserName) => ({
    name: browserName,
    use: { browserName },
  })),
  webServer: {
    command: `npm run start -- --hostname ${host} --port ${port}`,
    url: baseURL,
    timeout: 45_000,
    reuseExistingServer: false,
  },
});
