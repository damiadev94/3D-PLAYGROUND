import { experimentRoute, experiments } from "../../src/data/experiments";
import { expect, test } from "./fixtures";

/**
 * Captures screenshots for human / visual-qa review. Not an assertion suite.
 * Run with: VISUAL_CAPTURE=1 npx playwright test visual-capture --project=desktop-chromium
 * Output: test-results/visual/<slug>.png
 */
test.skip(!process.env.VISUAL_CAPTURE, "Set VISUAL_CAPTURE=1 to capture screenshots.");

test("index", async ({ page }) => {
  await page.goto("/");
  await page.screenshot({ path: "test-results/visual/00-index.png", fullPage: true });
});

for (const experiment of experiments) {
  test(experiment.slug, async ({ page }) => {
    await page.goto(experimentRoute(experiment.slug));
    await expect(page.locator('[data-canvas-state="ready"]')).toHaveCount(1, { timeout: 20_000 });
    // Let intro animations settle. Software rendering is slow: the EXP-007 intro
    // measured ~15 s to complete under SwiftShader (GSAP lag smoothing).
    test.setTimeout(90_000);
    await page.waitForTimeout(16_000);
    await page.screenshot({ path: `test-results/visual/${experiment.slug}.png` });
  });
}
