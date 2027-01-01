import { expect, test } from "@playwright/test";

test("paywall hides the body until subscribed", async ({ page }) => {
  await page.goto("/");
  await page.locator("a[href^='/articles/']").first().click();
  await page.waitForLoadState("networkidle"); // let the page hydrate before clicking
  const teaserCount = await page.locator("article p").count();

  await page.getByRole("button", { name: "Subscribe", exact: true }).first().click();
  await expect(page.getByText("Subscribed", { exact: true })).toBeVisible({ timeout: 15_000 });
  await expect.poll(() => page.locator("article p").count()).toBeGreaterThan(teaserCount);

  await page.getByRole("button", { name: "Unsubscribe", exact: true }).click();
  await expect(page.getByText("Subscribed", { exact: true })).toBeHidden({ timeout: 15_000 });
  await expect(
  page.getByRole("button", { name: "Subscribe", exact: true }).first(),
  ).toBeVisible({ timeout: 15_000 });
});