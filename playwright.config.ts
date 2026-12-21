import { defineConfig } from "@playwright/test";

const baseURL = process.env.TEST_ORIGIN || "http://127.0.0.1:3000";
export default defineConfig({
  testDir: "tests",
  testMatch: "**/*.spec.ts",
  workers: 1,
  timeout: 60000,
  expect: { timeout: 12000 },
  outputDir: "audit/tests",
  reporter: "list",
  use: {
    baseURL,
    viewport: { width: 1348, height: 936 },
    trace: "retain-on-failure",
    launchOptions: { args: ["--enable-unsafe-swiftshader"] },
  },
  webServer: process.env.TEST_ORIGIN
    ? undefined
    : { command: "npm run dev -- -H 127.0.0.1", url: baseURL, reuseExistingServer: true, timeout: 120000 },
});
