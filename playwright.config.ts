import { defineConfig, devices } from "@playwright/test";

if (process.platform === "linux") {
  process.env.PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS ??= "1";
}

const localPort = process.env.PORTFOLIO_TEST_PORT === "3101" ? 3101 : 3100;
const baseURL = `http://127.0.0.1:${localPort}`;

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: false,
  timeout: 45_000,
  expect: { timeout: 8_000 },
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL,
    launchOptions: {
      args: ["--no-sandbox"],
      executablePath:
        process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ??
        (process.platform === "linux"
          ? "/run/current-system/sw/bin/google-chrome-stable"
          : undefined),
    },
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "desktop",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1440, height: 1000 },
      },
    },
    {
      name: "tablet",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 768, height: 1024 },
      },
    },
    {
      name: "mobile",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 390, height: 844 },
        hasTouch: true,
        isMobile: false,
        deviceScaleFactor: 1,
      },
    },
  ],
  webServer: {
    command: `pnpm start --hostname 127.0.0.1 --port ${localPort}`,
    url: baseURL,
    reuseExistingServer: true,
    timeout: 120_000,
  },
});
