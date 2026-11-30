import { existsSync } from "node:fs";
import path from "node:path";
import { defineConfig, devices } from "@playwright/test";

// Replit supplies Chromium through Nix; elsewhere use Playwright's installed
// browser (npx playwright install chromium) or an explicit executable.
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
  ?? (process.env.PATH ?? "").split(path.delimiter)
    .map(directory => path.join(directory, "chromium")).find(file => existsSync(file));

export default defineConfig({
  testDir: "./script/browser",
  testMatch: "hosting-seo.spec.ts",
  outputDir: "./generated-artifacts/seo-browser",
  reporter: "list",
  workers: 1,
  timeout: 90_000,
  expect: { timeout: 10_000 },
  use: {
    baseURL: "http://127.0.0.1:4179",
    browserName: "chromium",
    reducedMotion: "reduce",
    launchOptions: { executablePath },
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "desktop-chromium", use: { viewport: { width: 1440, height: 1000 } } },
    // Chromium with a phone's viewport, DPR, touch input and mobile layout.
    { name: "mobile-chromium", use: { ...devices["Pixel 7"], browserName: "chromium" } },
  ],
  webServer: {
    command: "npm run build:hosting && npx tsx script/browser/serve-hosting.ts",
    url: "http://127.0.0.1:4179/pt",
    timeout: 180_000,
    reuseExistingServer: false,
  },
});
