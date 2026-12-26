import { expect, test, type Locator } from "@playwright/test";
import { demoMode } from "../src/content/profile";

const canonical = /\/projects\/gene-networks\/?$/;
const title = "GRN Visualizer";
const alt =
  "GRN Visualizer showing the Schade network with 21 genes and 31 connections. The sidebar counts 12 activation links and 19 repression links.";
const summary =
  "I built a gene regulatory network explorer with D3.js. I can trace a path between two genes, compare two versions of the same network and ask questions about the links.";
const tools = ["JavaScript", "D3.js", "Node.js", "Express", "Web Workers", "Playwright"];

async function renderedRatio(image: Locator) {
  return image.evaluate((img) => {
    const { width, height } = img.getBoundingClientRect();
    return width / height;
  });
}

async function checkCapture(container: Locator, desktop: boolean) {
  const image = container.getByRole("img", { name: alt, exact: true });
  await image.scrollIntoViewIfNeeded();
  const capture = await image.evaluate(async (img: HTMLImageElement) => {
    await img.decode();
    return { src: new URL(img.currentSrc).pathname, width: img.naturalWidth, height: img.naturalHeight };
  });
  expect(capture).toEqual({ src: "/art/grn-visualizer.webp", width: 2560, height: 1600 });
  expect(await renderedRatio(image)).toBeCloseTo(16 / 10, 2);
  await expect(image).toHaveCSS("object-fit", "contain");
  await expect(image).toHaveCSS("object-position", "50% 50%");
  if (desktop) {
    await image.hover();
    // Let any hover transition finish before checking for a clipped screenshot.
    await image.evaluate(async (img) => {
      await Promise.all(img.getAnimations().map((animation) => animation.finished));
    });
    await expect(image).toHaveCSS("transform", "none");
  }
}

test.skip(demoMode, "The GRN project is part of the published portfolio.");

for (const [device, width, height] of [
  ["desktop", 1366, 768],
  ["mobile", 390, 844],
] as const) {
  test.describe(device, () => {
    test.use({ viewport: { width, height }, isMobile: device === "mobile", hasTouch: device === "mobile" });

    test("Selected Work features GRN Visualizer third and links to its case study", async ({ page }) => {
      await page.goto("/");
      const desktop = device === "desktop";
      const work = page.locator(desktop ? "#work" : "#work-mobile");
      const choices = work.locator(desktop ? "ol button" : "article");
      await expect(work).toBeVisible();
      await expect(work).not.toContainText("E-Learn Nepal");
      await expect(choices).toHaveCount(3);
      const third = choices.nth(2);
      await expect(third).toContainText(title);
      if (desktop) {
        await work.evaluate((el) => el.scrollIntoView({ block: "start" }));
        await third.click();
        await expect(third).toHaveAttribute("aria-pressed", "true");
      }
      const link = desktop ? work.locator(".work-art") : third.getByRole("link").first();
      const source = (desktop ? work.locator(".work-links") : third).getByRole("link", { name: "GitHub" });
      await expect(source).toHaveAttribute("href", "https://github.com/AadarshaThapa/grn-visualizer");
      await expect(link).toHaveAttribute("href", canonical);
      await checkCapture(link, desktop);
      await link.click();
      await expect(page).toHaveURL(canonical);
      await expect(page.locator("main h1")).toHaveText(title);
    });

    test("the final card and case study share one GRN capture and wrap to LectureIQ", async ({ page }) => {
      await page.goto("/projects/");
      const cards = page.locator(".project-row");
      await expect(cards.locator("h2")).toHaveText([
        "LectureIQ",
        "FormFlow",
        "Dynamic forms & field operations",
        "E-Learn Nepal",
        "Web usability",
        title,
      ]);
      await expect(page.locator('main a[href*="protein-structures"]')).toHaveCount(0);
      const card = cards.filter({ hasText: title });
      await expect(card).toHaveAttribute("href", canonical);
      await expect(card).toContainText("06");
      await expect(card.locator("p")).toHaveText(summary);
      await expect(card.locator("strong")).toHaveText("gene regulatory network explorer");
      await expect(card).toContainText(tools.join(" "));
      if (device === "desktop") {
        const other = cards.filter({ hasText: "Web usability" }).getByRole("img");
        await other.hover();
        await expect(other).not.toHaveCSS("transform", "none");
      }
      await checkCapture(card, device === "desktop");
      for (const filter of [/^Web\b/i, /^Visualization\b/i]) {
        const button = page.getByRole("button", { name: filter });
        await button.click();
        await expect(button).toHaveAttribute("aria-pressed", "true");
        await expect(card).toBeVisible();
      }
      await card.click();
      await expect(page).toHaveURL(canonical);
      await expect(page.locator("main h1")).toHaveText(title);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", canonical);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", summary);
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
        "content",
        /grn-visualizer\.webp$/,
      );
      const main = page.getByRole("main");
      await expect(main.getByRole("img")).toHaveCount(1);
      await expect(main.locator(".inside-aside p")).toHaveText(summary);
      await expect(main.locator(".inside-aside strong")).toHaveText("gene regulatory network explorer");
      await expect(main.locator(".inside-facts")).toContainText(tools.join(", "));
      await checkCapture(main, device === "desktop");
      const cover = main.getByRole("img", { name: alt, exact: true });
      await cover.evaluate((img) => img.scrollIntoView({ block: "center" }));
      await expect(cover).toBeInViewport({ ratio: 1 });
      await expect(main.locator("h2")).toHaveText([
        "Following one gene",
        "Getting the arrows right",
        "Comparing two networks",
        "Asking the graph",
      ]);
      await page.locator(".case-next").click();
      await expect(page).toHaveURL(/\/projects\/lectureiq\/?$/);
      await expect(page.locator("main h1")).toHaveText("LectureIQ");
    });

    test("search, the previous case and the old URL all reach the same GRN project", async ({ page }) => {
      await page.goto("/projects/web-usability/");
      expect(await renderedRatio(page.locator(".inside-cover img").first())).toBeCloseTo(1.9, 2);
      await page.locator(".case-next").click();
      await expect(page).toHaveURL(canonical);
      await page.goto("/projects/protein-structures/");
      await expect(page).toHaveURL(canonical);
      await expect(page.locator("main h1")).toHaveText(title);

      await page.goto("/");
      await page.locator("header .orb").click();
      const search = page.getByRole("searchbox");
      const result = page.locator('.search-result[href^="/projects/gene-networks"]');
      await search.fill("Protein data");
      await expect(page.locator('.search-result[href*="protein-structures"]')).toHaveCount(0);
      for (const query of ["gene networks", title]) {
        await search.fill(query);
        await expect(result).toHaveCount(1);
        await expect(result).toContainText(title);
      }
      await result.click();
      await expect(page).toHaveURL(canonical);
      await expect(page.locator("main h1")).toHaveText(title);
    });
  });
}

test("the legacy project is absent from the sitemap", async ({ request }) => {
  const response = await request.get("/sitemap.xml");
  expect(response.ok()).toBe(true);
  const xml = await response.text();
  expect(xml).not.toContain("protein-structures");
  if (xml.includes("<loc>")) expect(xml.match(/\/projects\/gene-networks\/?<\/loc>/g)).toHaveLength(1);
});
