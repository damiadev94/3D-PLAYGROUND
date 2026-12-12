import { experimentRoute, experiments } from "../../src/data/experiments";
import { expect, test } from "./fixtures";

test.describe("index", () => {
  test("lists every registered experiment with status and link", async ({ page, collector }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1, name: "3D Experience Playground" })).toBeVisible();
    const cards = page.getByTestId("experiment-card");
    await expect(cards).toHaveCount(experiments.length);

    for (const experiment of experiments) {
      const link = page.getByRole("link", { name: experiment.title, exact: true });
      await expect(link).toHaveAttribute("href", experimentRoute(experiment.slug));
    }

    // Status legend exposes the three lifecycle states.
    for (const label of ["Planned", "In development", "Validated"]) {
      await expect(page.getByLabel("Experiments by status").getByText(label)).toBeVisible();
    }

    expect(collector.errors).toEqual([]);
  });

  test("keyboard users can skip to content", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  });
});

test.describe("navigation between index and experiments", () => {
  for (const experiment of experiments) {
    test(`${experiment.id} is reachable from the index and links back`, async ({ page, collector }) => {
      await page.goto("/");
      await page.getByRole("link", { name: experiment.title, exact: true }).click();

      await expect(page).toHaveURL(new RegExp(`${experimentRoute(experiment.slug)}$`));
      await expect(page.getByRole("heading", { level: 1, name: experiment.title })).toBeVisible();

      await page.getByRole("link", { name: "Index" }).click();
      await expect(page).toHaveURL(/\/$/);
      await expect(page.getByTestId("experiment-card")).toHaveCount(experiments.length);

      expect(collector.errors).toEqual([]);
    });
  }

  test("unknown experiment routes render the not-found page", async ({ page }) => {
    const response = await page.goto("/experiments/99-does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Experiment not found" })).toBeVisible();
  });
});
