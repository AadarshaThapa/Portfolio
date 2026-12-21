import { test, expect } from "@playwright/test";
import { words } from "../src/content/labels";
import { profile } from "../src/content/profile";
test.use({ launchOptions: { args: ["--disable-webgl"] } });
test("keyboard navigation, Escape, scrolled menu and local search", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#top h1")).toBeVisible();
  expect(await page.evaluate(() => Boolean(document.createElement("canvas").getContext("webgl2")))).toBe(
    false,
  );
  const toggle = page.locator("header .showcase button");
  await toggle.focus();
  await expect(page.locator("#showcase-links")).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(page.locator("#showcase-links a").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(page.locator("#showcase-links")).toBeHidden();
  const orb = page.locator("header .orb");
  await orb.click();
  const input = page.getByRole("searchbox");
  await expect(input).toBeFocused();
  await input.fill("zzxybanana");
  await expect(page.getByText(words.none)).toBeVisible();
  await input.fill("project");
  await expect(page.locator('.search-result[href="/projects"]')).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator(".search-dialog")).toBeHidden();
  await expect(orb).toBeFocused();
  await page.mouse.wheel(0, 740);
  const menu = page.locator(".menu-pill");
  await expect(menu).toBeVisible();
  const pos = await page.evaluate(() => scrollY);
  await menu.click();
  await expect(page.locator(".menu-dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  expect(await page.evaluate(() => scrollY)).toBe(pos);
});
test("copy feedback and back to top", async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (text: string) => {
          document.body.dataset.copied = text;
        },
      },
    }),
  );
  await page.goto("/");
  if (profile.email) {
    await page.getByRole("button", { name: words.copyEmail }).click();
    await expect(page.locator("body")).toHaveAttribute("data-copied", profile.email);
    await expect(page.locator(".contact-row button")).toHaveText(words.copied);
  }
  await page.locator(".footer-top button").click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});
test("seven viewport widths, usable hero and routes", async ({ page }) => {
  test.setTimeout(180_000);
  for (const width of [360, 390, 768, 1024, 1348, 1440, 1920]) {
    await page.setViewportSize({ width, height: width === 1348 ? 936 : 844 });
    for (const url of [
      "/",
      "/certifications",
      "/projects",
      "/experience",
      "/about",
      "/creations",
      "/journey",
      "/blogs",
      "/contact",
      "/privacy",
    ]) {
      await page.goto(url, { waitUntil: "domcontentloaded" });
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator("main h1")).toBeVisible();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(overflow, url + " at " + width).toBeLessThanOrEqual(1);
      if (url === "/") {
        const data = await page
          .locator("h1")
          .evaluate((e) => [parseFloat(getComputedStyle(e).fontSize), e.getBoundingClientRect().left]);
        expect(data[1]).toBeCloseTo(Math.max(20, Math.min(width * 0.04, 56)), 1);
        if (width === 1348) expect(data[0]).toBeCloseTo(150.976, 1);
      }
    }
  }
});
