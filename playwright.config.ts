import { defineConfig, devices } from "@playwright/test";

const port = Number(process.env.PLAYWRIGHT_PORT ?? 3100);
const baseURL = `http://localhost:${port}`;

/**
 * E2E tests run against the production build (`next start`) so that results
 * reflect what ships, not the dev server overlay. Run `npm run build` first.
 */
export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  // WebGL runs on SwiftShader (CPU). More workers starve each other: measured
  // ~15 s per frame for EXP-002 with 12 workers. Keep parallelism modest.
  workers: process.env.CI ? 2 : 4,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  timeout: 60_000,
  // Software rendering starves requestAnimationFrame on heavy scenes (measured
  // 230–1100 ms per frame on EXP-007), which delays click actionability and
  // client navigation. Assertions get a longer budget than the 5 s default.
  expect: { timeout: 15_000 },
  use: {
    baseURL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "desktop-chromium",
      use: {
        ...devices["Desktop Chrome"],
        launchOptions: {
          // Headless Chromium has no GPU: allow the SwiftShader software
          // renderer so WebGL contexts can be created during tests.
          args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
        },
      },
    },
    {
      name: "mobile-chromium",
      use: {
        ...devices["Pixel 7"],
        launchOptions: {
          args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
        },
      },
      testMatch: /navigation\.spec\.ts/,
    },
  ],
  webServer: {
    command: `npm run start -- --port ${port}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
