import { experimentRoute, experiments } from "../../src/data/experiments";
import { expect, test } from "./fixtures";

/** Simulates a device without WebGL by making every WebGL context request fail. */
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    const originalGetContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function patchedGetContext(
      this: HTMLCanvasElement,
      contextId: string,
      ...args: unknown[]
    ) {
      if (contextId === "webgl" || contextId === "webgl2" || contextId === "experimental-webgl") {
        return null;
      }
      return (originalGetContext as (...params: unknown[]) => RenderingContext | null).call(this, contextId, ...args);
    } as typeof HTMLCanvasElement.prototype.getContext;
  });
});

test.describe("no-WebGL fallback", () => {
  for (const experiment of experiments) {
    test(`${experiment.id} shows the HTML fallback and keeps its content`, async ({ page, collector }) => {
      await page.goto(experimentRoute(experiment.slug));

      await expect(page.getByTestId("webgl-fallback")).toBeVisible();
      await expect(page.locator("canvas")).toHaveCount(0);
      // Navigation and experiment info remain available.
      await expect(page.getByRole("heading", { level: 1, name: experiment.title })).toBeVisible();
      await expect(page.getByRole("link", { name: "Index" })).toBeVisible();

      expect(collector.errors).toEqual([]);
    });
  }

  test("narrative content of scroll experiments stays readable", async ({ page }) => {
    await page.goto(experimentRoute("08-cinematic-storytelling"));
    for (const title of ["Dawn", "Noon", "Dusk", "Night"]) {
      await expect(page.getByRole("heading", { level: 2, name: title })).toBeAttached();
    }
  });
});
