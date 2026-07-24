import { expect, test } from "@playwright/test";

test("HTMX navigation swaps routes once and updates history", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Rooms should have something to say." })).toBeVisible();

  await page.getByRole("link", { name: "Archive", exact: true }).click();
  await expect(page).toHaveURL(/\/prompt\/$/);
  await expect(page.getByRole("heading", { name: "The wall, reverse engineered." })).toBeVisible();

  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator("[data-film-video]")).toHaveCount(1);
  await expect(page.locator("[data-guided-tour]")).toHaveCount(1);
});

test("form errors are announced inline", async ({ page }) => {
  await page.goto("/#inquiry");
  await page.locator("#inquiry").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Stage demo inquiry" }).click();
  await expect(page.getByRole("alert")).toContainText(
    "The note needs a little more detail."
  );
  await expect(page.locator(".form-summary")).toBeFocused();
});

test.describe("javascript disabled", () => {
  test.use({ javaScriptEnabled: false });

  test("keeps chapters, routes and native form available", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText("It begins with the grain.")).toBeVisible();
    await expect(page.locator('form[action="/inquiry"]')).toBeVisible();
    await page.getByRole("link", { name: "Archive", exact: true }).click();
    await expect(page.getByRole("heading", { name: "The wall, reverse engineered." })).toBeVisible();
  });
});
