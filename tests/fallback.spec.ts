import { test, expect } from "@playwright/test";
import { words } from "../src/content/labels";
import { profile } from "../src/content/profile";
import { projects } from "../src/content/projects";
test.use({ launchOptions: { args: ["--disable-webgl"] } });

test.describe("before hydration", () => {
  test.use({ javaScriptEnabled: false });
  test("the initial document exposes the introduction and working case links", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-motion", "off");
    await expect(page.locator("#top h1")).toBeVisible();
    if (profile.pitch.trim()) {
      await expect(page.locator("#intro p")).toHaveText(profile.pitch);
      await expect(page.locator("#intro p")).toHaveCSS("opacity", "1");
    }
    const featured = projects.filter((p) => p.featuredOrder != null);
    await expect(page.locator("#work-mobile article")).toHaveCount(featured.length);
    if (featured.length) {
      const first = page.locator("#work-mobile article a").first();
      const destination = await first.getAttribute("href");
      await first.click();
      await expect(page).toHaveURL(destination!);
    }
  });
});

test("increased contrast exposes the full pitch with motion on", async ({ page }) => {
  test.skip(!profile.pitch.trim());
  await page.emulateMedia({ contrast: "more", reducedMotion: "no-preference" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "on");
  const pitch = page.locator("#intro p");
  await expect(pitch).toHaveText(profile.pitch);
  await expect(pitch).toHaveCSS("opacity", "1");
  await expect(pitch.locator("span[style*=opacity]")).toHaveCount(0);
});

test("keyboard navigation, Escape, scrolled menu and local search", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#top h1")).toBeVisible();
  expect(await page.evaluate(() => Boolean(document.createElement("canvas").getContext("webgl2")))).toBe(
    false,
  );
  const links = page.locator("header nav a");
  const destinations = ["/about", "/experience", "/projects", "/research", "/blogs", "/contact"];
  await expect(links).toHaveCount(destinations.length);
  await links.first().focus();
  for (const [i, href] of destinations.entries()) {
    if (i) await page.keyboard.press("Tab");
    await expect(links.nth(i)).toBeFocused();
    await expect(links.nth(i)).toHaveAttribute("href", href);
  }
  const orb = page.locator("header .orb");
  await expect(orb).toHaveAccessibleName(words.search);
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
      "/research",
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
        for (const link of await page.locator(".hero-links a, .hero-stack, .hero-statement").all()) {
          await expect(link).toBeInViewport({ ratio: 0.99 });
        }
        const data = await page
          .locator("h1")
          .evaluate((e) => [parseFloat(getComputedStyle(e).fontSize), e.getBoundingClientRect().left]);
        expect(data[1]).toBeCloseTo(Math.max(20, Math.min(width * 0.04, 56)), 1);
        if (width === 1348) expect(data[0]).toBeCloseTo(150.976, 1);
      }
    }
  }
});
