import { expect, test } from "@playwright/test";

test("registers the service worker and keeps document fallbacks available", async ({
  page,
  context
}) => {
  await page.goto("/");
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller) {
      await new Promise<void>((resolve) => {
        navigator.serviceWorker.addEventListener("controllerchange", () => resolve(), {
          once: true
        });
      });
    }
  });

  await page.goto("/prompt/");
  await expect(page.getByRole("heading", { name: "The wall, reverse engineered." })).toBeVisible();

  await context.setOffline(true);
  const fragment = await page.evaluate(async () => {
    const response = await fetch("/fragments/chapter/not-cached", {
      headers: { "HX-Request": "true" }
    });
    return response.text();
  });
  expect(fragment).toContain("network is quiet");

  await page.goto("/offline");
  await expect(page.getByRole("heading", { name: "The room is still here." })).toBeVisible();
  await context.setOffline(false);
});
