import { defineConfig, devices } from "@playwright/test";
import { APP_VERSION, AppVersion } from "./config/appVersion";

// Custom test option so a spec can override the version with test.use({ appVersion: 'v2' }).
// Defaults to APP_VERSION, so CI (which passes APP_VERSION as a secret) keeps working unchanged.
type AppVersionOptions = { appVersion: AppVersion };

export default defineConfig<AppVersionOptions>({
timeout: 30 * 1000, //30000 ms(30 secs)
testDir: "./tests",
fullyParallel: true,
retries: process.env.CI ? 2 : 0,
workers: process.env.CI ? 1 : undefined,
reporter: [
  ["list"], // Detailed console output
  //['line'], // One-line progress output
  //['dot'], // Minimal console output
  ["html", { open: "never", outputFolder: "reports" }], // HTML Report
  //['json', { outputFile: 'reports/results.json' }], // JSON Report
  ["junit", { outputFile: "reports/results.xml" }], // JUnit XML Report
  ["./utils/CustomReporter.ts"], // Custom reporter
  ["allure-playwright", { outputFolder: "allure-results" }], // Allure Report
],
use: {
  appVersion: APP_VERSION,
  trace: "on-first-retry",
  screenshot: "only-on-failure",
  video: "retain-on-failure",
  headless: process.env.CI === "1",
  viewport: { width: 1280, height: 720 }, // Set default viewport size for consistency
  ignoreHTTPSErrors: true, // Ignore SSL errors if necessary
  permissions: ["geolocation"], // Set necessary permissions for geolocation-based tests
},
grep: /@master/,
projects: [
  {
  name: "chromium",
  use: { ...devices["Desktop Chrome"] },
  },
  /*
  {
  name: 'firefox',
  use: { ...devices['Desktop Firefox'] },
  },
  {
  name: 'webkit',use: { ...devices['Desktop Safari'] },
  }
  */
],
});