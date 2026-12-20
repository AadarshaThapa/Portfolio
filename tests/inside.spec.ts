import { expect, test } from "@playwright/test";
import { certifications } from "../src/content/certifications";
import { projects } from "../src/content/projects";
import { profile } from "../src/content/profile";
import { getPosts } from "../src/lib/posts";

test.use({ reducedMotion: "reduce" });

test.beforeEach(async ({ page }) => {
  // Exercise copy without replacing anything on the user's system clipboard.
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (value: string) => { document.body.dataset.testClipboard = value; },
      },
    });
  });
});

test("project filtering, direct case studies and next-project links follow the data", async ({ page }) => {
  await page.goto("/projects");
  const rows = page.locator(".project-row");
  await expect(rows).toHaveCount(projects.length);
  if (!projects.length) {
    await expect(page.locator(".inside-empty")).toBeVisible();
    return;
  }
  const categories = new Set(projects.flatMap((project) => project.categories));
  if (categories.size > 1) {
    const category = page.locator(".inside-filters button").nth(1);
    await category.click();
    await expect(category).toHaveAttribute("aria-pressed", "true");
    await expect(rows).toHaveCount(projects.filter((p) => p.categories.includes(projects[0].categories[0])).length);
    await page.locator(".inside-filters button").first().click();
    await expect(rows).toHaveCount(projects.length);
  }
  await rows.first().click();
  await expect(page.locator(".case-study h1")).toHaveText(projects[0].title);
  await page.reload();
  await expect(page.locator(".inside-chapters section")).toHaveCount(projects[0].sections.length);
  const next = page.locator(".case-next");
  if (projects.length === 1) await expect(next).toHaveCount(0);
  else await expect(next).toHaveAttribute("href", `/projects/${projects[1].slug}`);
});

test("credentials filter, keyboard preview, zoom and focus return", async ({ page }) => {
  await page.goto("/certifications");
  const cards = page.locator(".credential-grid article");
  await expect(cards).toHaveCount(certifications.length);
  if (new Set(certifications.map((record) => record.category)).size > 1) {
    await page.locator(".inside-filters button").nth(1).click();
    await expect(cards).toHaveCount(certifications.filter((c) => c.category === certifications[0].category).length);
    await page.locator(".inside-filters button").first().click();
  }
  const first = certifications.find((entry) => entry.previews.length);
  if (!first) return;
  const trigger = page.locator(".credential-open").first();
  await trigger.focus();
  await page.keyboard.press("Enter");
  const preview = page.locator(".credential-dialog");
  await expect(preview).toBeVisible();
  await expect(preview).toHaveAccessibleName(first.title);
  if (first.previews.length > 1) {
    await page.keyboard.press("ArrowRight");
    await expect(preview.locator("img")).toHaveAttribute("alt", first.previews[1].alt);
    await page.keyboard.press("ArrowLeft");
  }
  await expect(preview.locator("img")).toHaveAttribute("alt", first.previews[0].alt);
  await page.keyboard.press("=");
  await expect(preview.locator(".viewer-paper")).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Escape");
  await expect(preview).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("contact validates and copies locally, with no message submission", async ({ page }) => {
  await page.goto("/contact");
  const form = page.locator(".inquiry-form");
  if (!profile.email) {
    await expect(form).toHaveCount(0);
    return;
  }
  await expect(form).toHaveAttribute("action", `mailto:${profile.email}`);
  const copy = form.locator("button[type=button]");
  await copy.click();
  await expect(form.locator("[name=name]")).toBeFocused();
  await form.locator("[name=name]").fill("Guest");
  await form.locator("[name=email]").fill("invalid");
  await form.locator("[name=message]").fill("   ");
  await copy.click();
  await expect(form.locator("[name=email]")).toBeFocused();
  await form.locator("[name=email]").fill("guest@example.com");
  await copy.click();
  await expect(form.locator("[name=message]")).toBeFocused();
  await form.locator("[name=message]").fill("Test draft");
  await copy.click();
  await expect(page.locator("body")).toHaveAttribute("data-test-clipboard", /Guest <guest@example.com>\s+Test draft/);
  await expect(page).toHaveURL(/\/contact$/);
});

test("MDX links, highlighted code, table of contents, progress and copying", async ({ page }) => {
  const posts = getPosts();
  await page.goto("/blogs");
  await expect(page.locator(".post-feature, .post-grid a")).toHaveCount(posts.length);
  if (!posts.length) return;
  await page.locator(".post-feature").click();
  await expect(page.locator(".article-page h1")).toHaveText(posts[0].title);
  if (posts[0].body.includes("```")) await expect(page.locator("#article pre [style]").first()).toBeVisible();
  if (/^## /m.test(posts[0].body)) {
    await page.locator(".article-layout nav a").first().click();
    await expect(page).toHaveURL(/#section-1$/);
    await expect.poll(() => page.locator("progress").evaluate((el: HTMLProgressElement) => el.value)).toBeGreaterThan(0);
  }
  await page.locator(".article-layout button").first().click();
  await expect(page.locator("body")).toHaveAttribute("data-test-clipboard", page.url().split("#")[0]);
});

test("bad addresses show a route back home", async ({ page }) => {
  await page.goto("/unknown-portfolio-page");
  await expect(page.locator(".missing-page h1")).toBeVisible();
  await expect(page.locator('.missing-page a[href="/"]')).toBeVisible();
});
