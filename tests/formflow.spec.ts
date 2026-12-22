import { expect, test } from "@playwright/test";
import { demoMode } from "../src/content/profile";

test.skip(demoMode, "FormFlow is part of the real project catalog.");

for (const width of [390, 1366]) {
  test(`FormFlow demo keeps the original answer after a rename at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/projects/formflow/");
    await expect(page.locator("main h1")).toHaveText("FormFlow");
    await expect(page.getByRole("link", { name: /Source on GitHub/i })).toHaveAttribute(
      "href",
      "https://github.com/AadarshaThapa/FormFlow",
    );
    const image = page.locator("main .inside-cover img").first();
    await image.evaluate((img: HTMLImageElement) => img.decode());
    await expect(page.getByRole("link", { name: /Source ZIP/i })).toHaveAttribute(
      "href",
      "/formflow/source.zip",
    );
    await page.getByRole("link", { name: /Try browser demo/i }).click();
    await expect(page.getByText("Browser demo", { exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Try a rename" }).click();
    await page.getByRole("button", { name: "Publish v2" }).click();
    await page.reload();
    await expect(page.getByText("v2 published")).toBeVisible();
    await expect(page.getByLabel("Saved response")).toContainText("Full name");
    await expect(page.getByLabel("Saved response")).toContainText("Current · Attendee name");
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(
      1,
    );
  });
}

test("the Procit example and LectureIQ experiment lead to separate engineering articles", async ({
  page,
}) => {
  await page.goto("/projects/dynamic-forms/");
  await expect(page.locator(".report-flow li")).toHaveCount(4);
  await page.getByRole("link", { name: /Independent example/i }).click();
  await page.getByRole("link", { name: /Design notes/i }).click();
  await expect(page.locator("#article")).toContainText("FOR UPDATE");
  await page.goto("/projects/lectureiq/");
  await page.getByRole("link", { name: /Read the experiment/i }).click();
  await expect(page.locator("#article")).toContainText("20 of 24");
});
