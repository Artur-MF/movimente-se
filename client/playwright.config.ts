import { defineConfig, devices } from "@playwright/test";

const remotePreview = process.env.PLAYWRIGHT_BASE_URL;
const localPreview = "http://127.0.0.1:4173";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  workers: 2,
  use: {
    baseURL: remotePreview ?? localPreview,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 1000 } } },
    { name: "tablet", use: { ...devices["Pixel 7"], viewport: { width: 820, height: 1180 } } },
    { name: "mobile", use: { ...devices["Pixel 7"], viewport: { width: 360, height: 800 } } },
  ],
  webServer: remotePreview ? undefined : {
    command: "npm run preview",
    url: localPreview,
    reuseExistingServer: !process.env.CI,
  },
});
