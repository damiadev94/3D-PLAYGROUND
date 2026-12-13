import { experimentRoute, experiments } from "../../src/data/experiments";
import { expect, test } from "./fixtures";

/**
 * A PNG of a single flat colour compresses to a few KB. A rendered scene with
 * geometry, lighting and gradients is far larger. This is a heuristic "the
 * canvas is not blank" check, not a visual regression test.
 */
const MIN_RENDERED_PNG_BYTES = 12_000;

test.describe("experiment scenes", () => {
  for (const experiment of experiments) {
    test(`${experiment.id} ${experiment.title} renders its canvas without errors`, async ({ page, collector }) => {
      await page.goto(experimentRoute(experiment.slug));

      const wrapper = page.locator('[data-canvas-state="ready"]');
      await expect(wrapper).toHaveCount(1, { timeout: 20_000 });

      const canvas = wrapper.locator("canvas");
      await expect(canvas).toBeVisible();
      const box = await canvas.boundingBox();
      expect(box?.width ?? 0).toBeGreaterThan(100);
      expect(box?.height ?? 0).toBeGreaterThan(100);

      // Wait until a few frames have produced a non-blank image.
      await expect
        .poll(async () => (await canvas.screenshot()).byteLength, { timeout: 30_000 })
        .toBeGreaterThan(MIN_RENDERED_PNG_BYTES);

      expect(collector.errors).toEqual([]);
    });
  }
});

test.describe("scroll experiments", () => {
  for (const slug of ["04-scroll-animation", "08-cinematic-storytelling"] as const) {
    test(`${slug} scrolls end to end and cleans up its ScrollTriggers`, async ({ page, collector }) => {
      await page.goto(experimentRoute(slug));
      await expect(page.locator('[data-canvas-state="ready"]')).toHaveCount(1, { timeout: 20_000 });

      const scrollHeight = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y <= scrollHeight; y += 600) {
        await page.mouse.wheel(0, 600);
      }
      await page.evaluate(() => window.scrollTo(0, 0));

      // Client-side navigation away: pin spacers and inline pin styles must be gone.
      await page.getByRole("link", { name: "Index" }).click();
      await expect(page).toHaveURL(/\/$/);
      await expect(page.locator(".pin-spacer")).toHaveCount(0);

      expect(collector.errors).toEqual([]);
    });
  }
});

test.describe("interactive controls", () => {
  test("EXP-002 lighting presets toggle pressed state", async ({ page, collector }) => {
    await page.goto(experimentRoute("02-materials-lighting"));
    await expect(page.locator('[data-canvas-state="ready"]')).toHaveCount(1, { timeout: 20_000 });

    const night = page.getByRole("button", { name: "Night" });
    await night.click();
    await expect(night).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("button", { name: "Studio" })).toHaveAttribute("aria-pressed", "false");
    expect(collector.errors).toEqual([]);
  });

  test("EXP-006 survives rapid state switching", async ({ page, collector }) => {
    await page.goto(experimentRoute("06-scene-transitions"));
    await expect(page.locator('[data-canvas-state="ready"]')).toHaveCount(1, { timeout: 20_000 });

    for (const label of ["Bloom", "Monument", "Origin", "Monument", "Bloom"]) {
      await page.getByRole("button", { name: label }).click();
    }
    await expect(page.getByRole("button", { name: "Bloom" })).toHaveAttribute("aria-pressed", "true");
    expect(collector.errors).toEqual([]);
  });

  test("EXP-009 lens presets, quality switch and image upload", async ({ page, collector }) => {
    // 2×2 opaque PNG: enough to exercise the upload → texture path.
    const probePng = Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAIAAAD91JpzAAAAEElEQVR4nGP4zwAE/xkgFAAb8gP91pbyKwAAAABJRU5ErkJggg==",
      "base64",
    );

    await page.goto(experimentRoute("09-cursor-lens"));
    await expect(page.locator('[data-canvas-state="ready"]')).toHaveCount(1, { timeout: 20_000 });

    await page.mouse.move(400, 300);
    const prism = page.getByRole("button", { name: "Prism" });
    await prism.click();
    await expect(prism).toHaveAttribute("aria-pressed", "true");
    // Recompiles the lens program (SAMPLES define) and back.
    await page.getByRole("button", { name: "8 taps" }).click();
    await page.getByRole("button", { name: "3 taps" }).click();
    await page.getByRole("button", { name: "Bevel map" }).click();
    await page.getByRole("button", { name: "Off", exact: true }).click();

    await page.getByLabel("Load image from disk").setInputFiles({
      name: "probe.png",
      mimeType: "image/png",
      buffer: probePng,
    });
    await expect(page.locator('[data-image-state="ready"]')).toHaveCount(1);
    await expect(page.getByLabel("Content")).toHaveValue(/^upload:probe\.png:/);

    // Back to the procedural backdrop: the uploaded texture is released.
    await page.getByLabel("Content").selectOption("procedural");
    await expect(page.locator('[data-image-state="idle"]')).toHaveCount(1);

    expect(collector.errors).toEqual([]);
  });

  test("EXP-005 remounts particles when the count changes", async ({ page, collector }) => {
    await page.goto(experimentRoute("05-particles-shaders"));
    await expect(page.locator('[data-canvas-state="ready"]')).toHaveCount(1, { timeout: 20_000 });

    for (const label of ["100k", "5k", "25k"]) {
      await page.getByRole("button", { name: label, exact: true }).click();
    }
    await expect(page.getByRole("button", { name: "25k", exact: true })).toHaveAttribute("aria-pressed", "true");
    expect(collector.errors).toEqual([]);
  });
});
