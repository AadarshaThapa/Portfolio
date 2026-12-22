import { test, expect } from "@playwright/test";
import { profile, demoMode } from "../src/content/profile";
import { projects } from "../src/content/projects";
import { skills } from "../src/content/skills";
import { words } from "../src/content/labels";
import { certifications } from "../src/content/certifications";
import { experience } from "../src/content/experience";
import { getPosts } from "../src/lib/posts";

const work = projects
  .filter((p) => p.featuredOrder != null)
  .sort((a, b) => a.featuredOrder! - b.featuredOrder!);
test("Paper and motion defaults, changes, reload and reduced motion", async ({ page }) => {
  await page.goto("/");
  const root = page.locator("html");
  await expect(root).toHaveAttribute("data-theme", "paper");
  await expect(page.locator("#top canvas")).toHaveCount(1);
  await page.locator(".fixed-toggle").click();
  await expect(page.locator("#top canvas")).toHaveAttribute("data-effect", "champagne");
  await page.locator("header .motion-toggle").click();
  await expect(page.locator("canvas")).toHaveCount(0);
  if (profile.pitch) await expect(page.locator("#intro p")).not.toHaveCSS("position", "sticky");
  await page.reload();
  await expect(root).toHaveAttribute("data-theme", "champagne");
  await expect(root).toHaveAttribute("data-motion", "off");
  if (work.length) {
    await expect(page.locator("#work-mobile")).toBeVisible();
    await expect(page.locator("#work-mobile article")).toHaveCount(work.length);
    await expect(page.locator("#work")).toBeHidden();
  }
  await page.evaluate(() => localStorage.clear());
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await expect(root).toHaveAttribute("data-theme", "paper");
  await expect(root).toHaveAttribute("data-motion", "off");
  await expect(page.locator("canvas")).toHaveCount(0);
});

test("home reflects the active profile, roles, links and latest writing", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("main h1")).toHaveAccessibleName(
    [profile.name, ...(profile.roles[0] || [profile.firstName, profile.lastName])].join(" "),
  );
  if (profile.statement) {
    await expect(page.locator(".hero-statement")).toHaveText(profile.statement);
    await expect(page.locator(".hero-statement")).toBeInViewport({ ratio: 1 });
  }
  const timeline = page.locator(".timeline-row");
  const credit = page.locator(".footer-credit");
  await expect(credit).toBeVisible();
  await expect(credit.getByRole("img", { name: words.footerCredit.heart })).toBeVisible();
  await expect(credit.getByRole("img", { name: words.footerCredit.coffee })).toBeVisible();
  await expect(credit).toContainText(words.footerCredit.middle);
  await expect(timeline).toHaveCount(experience.length);
  for (const [i, job] of experience.entries()) {
    await expect(timeline.nth(i)).toContainText(job.role);
    await expect(timeline.nth(i)).toContainText(job.organization);
    await expect(timeline.nth(i)).toContainText(job.highlights[0]);
    if (job.href) await expect(timeline.nth(i).locator("a")).toHaveAttribute("href", job.href);
  }
  const posts = getPosts().slice(0, 3);
  const writing = page.locator(".writing-row");
  await expect(writing).toHaveCount(posts.length);
  for (const [i, post] of posts.entries()) {
    await expect(writing.nth(i)).toHaveAttribute("href", "/blogs/" + post.slug);
    await expect(writing.nth(i)).toContainText(post.title);
  }
  const credentialLink = page.locator('.home-index a[href="/certifications"]');
  if (certifications.length && experience.length) {
    await expect(credentialLink).toHaveAccessibleName("Education & Credentials");
  } else {
    await expect(credentialLink).toHaveCount(0);
  }
  await expect(page.locator('.home-index a[href="/journey"]')).toHaveCount(0);
  const links = await page
    .locator("footer a")
    .evaluateAll((nodes) => nodes.map((link) => link.getAttribute("href")));
  if (profile.email) expect(links).toContain("mailto:" + profile.email);
  for (const social of profile.socials) if (social.href) expect(links).toContain(social.href);
});

test("homepage shortcuts expose projects, résumé preview and download, GitHub, contact and skills", async ({
  page,
}) => {
  await page.goto("/");
  const links = page.locator(".hero-links a");
  const github = profile.socials.find(({ label }) => label.toLowerCase() === "github");
  const targets = [
    projects.length ? "/projects" : "",
    profile.resume,
    profile.resume,
    github?.href,
    profile.email ? "/contact" : "",
  ].filter(Boolean);
  expect(await links.evaluateAll((items) => items.map((link) => link.getAttribute("href")))).toEqual(targets);
  if (profile.resume) {
    const preview = page.locator(".hero-links").getByRole("link", { name: words.viewResume });
    await expect(preview).toHaveAttribute("target", "_blank");
    await expect(preview).toHaveAttribute("href", profile.resume);
    await expect(page.locator(".hero-links a[download]")).toHaveAttribute("href", profile.resume);
  }
  if (skills.length && (profile.position || profile.company)) {
    const stack = page.locator(".hero-stack");
    await stack.hover();
    await expect(stack).toHaveCSS("cursor", "pointer");
    await stack.click();
    await expect(page).toHaveURL("/about#skills");
    await expect(page.locator("#skills h2")).toBeInViewport();
  }
});

test("selection follows scroll, keys, links, reverse scroll and last-stage release", async ({ page }) => {
  test.skip(work.length < 3);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/");
  const stage = page.locator("#work");
  const controls = stage.locator("ol button");
  await expect(stage).toBeVisible();
  await expect(controls).toHaveCount(work.length);
  if (!demoMode) {
    await page.evaluate(() => document.fonts.ready);
    expect(await stage.evaluate((el) => el.getBoundingClientRect().height / innerHeight)).toBeLessThanOrEqual(
      3.5,
    );
    if (experience.length) {
      const firstJob = page.locator(".timeline-row").first();
      expect(await firstJob.evaluate((el) => el.getBoundingClientRect().top / innerHeight)).toBeLessThan(2);
      expect(await firstJob.evaluate((el) => el.getBoundingClientRect().top)).toBeLessThan(
        await stage.evaluate((el) => el.getBoundingClientRect().top),
      );
    }
  }
  await stage.evaluate((e) => window.scrollTo(0, e.getBoundingClientRect().top + scrollY + 80));
  await expect(stage.locator("h3")).toHaveText(work[0].title);
  await expect(stage.locator(".work-links a").last()).toHaveAttribute("href", "/projects");
  await stage.evaluate((e) => window.scrollTo(0, e.getBoundingClientRect().top + scrollY + innerHeight));
  await expect(stage.locator("h3")).toHaveText(work[1].title);
  await controls.nth(2).click();
  await expect(controls.nth(2)).toHaveAttribute("aria-pressed", "true");
  await expect(stage.locator(".work-links a").first()).toHaveAttribute("href", "/projects/" + work[2].slug);
  if (work[2].cover.src)
    await expect(stage.locator(".work-art")).toHaveAttribute("href", "/projects/" + work[2].slug);
  await page.keyboard.press("ArrowLeft");
  await expect(controls.nth(1)).toBeFocused();
  await expect(stage.locator("h3")).toHaveText(work[1].title);
  await page.keyboard.press("End");
  await expect(stage.locator("h3")).toHaveText(work.at(-1)!.title);
  await stage.evaluate((e) =>
    window.scrollTo(0, e.getBoundingClientRect().bottom + scrollY - innerHeight + 180),
  );
  await expect
    .poll(() => stage.locator(".stage").evaluate((el) => el.getBoundingClientRect().y))
    .toBeLessThan(-100);
  await stage.evaluate((e) => window.scrollTo(0, e.getBoundingClientRect().top + scrollY + 100));
  await expect(stage.locator("h3")).toHaveText(work[0].title);
  await stage
    .locator(work[0].cover.src ? ".work-art" : ".work-links a")
    .first()
    .click();
  await expect(page).toHaveURL("/projects/" + work[0].slug);
  await expect(page.locator("h1")).toHaveText(work[0].title);
  expect(errors).toEqual([]);
});

test("direct mobile links, focus containment, return and navigation", async ({ browser }) => {
  const context = await browser.newContext({
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2,
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  await page.goto("/");
  for (const link of await page.locator(".hero-links a").all()) {
    await expect(link).toBeInViewport({ ratio: 1 });
    expect(await link.evaluate((a) => a.getBoundingClientRect().height)).toBeGreaterThanOrEqual(44);
    expect(await link.evaluate((a) => parseFloat(getComputedStyle(a).fontSize))).toBeGreaterThanOrEqual(13);
  }
  if (experience.length && work.length) {
    const firstJob = page.locator(".timeline-row").first();
    expect(await firstJob.evaluate((el) => el.getBoundingClientRect().top / innerHeight)).toBeLessThan(2);
    expect(await firstJob.evaluate((el) => el.getBoundingClientRect().top)).toBeLessThan(
      await page.locator("#work-mobile").evaluate((el) => el.getBoundingClientRect().top),
    );
  }
  const trigger = page.locator("header .hamburger");
  await trigger.tap();
  const dialog = page.locator(".menu-dialog");
  await expect(dialog).toBeVisible();
  for (let i = 0; i < 14; i++) {
    await page.keyboard.press("Tab");
    expect(
      await dialog.evaluate(
        (d) => d.contains(document.activeElement) || document.activeElement === document.body,
      ),
    ).toBe(true);
  }
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await trigger.tap();
  await expect(dialog.locator("nav a .sr-only")).toHaveText([
    "About",
    "Experience",
    "Projects",
    "Research",
    "Blog",
    "Contact",
  ]);
  await dialog.getByRole("link", { name: "Projects", exact: true }).tap();
  await expect(page).toHaveURL("/projects");
  await expect(dialog).toBeHidden();
  await context.close();
});

test("indexing requires published content and a site URL, and social art is served", async ({ request }) => {
  const home = await (await request.get("/")).text();
  const robots = await (await request.get("/robots.txt")).text();
  const sitemap = await (await request.get("/sitemap.xml")).text();
  if (demoMode || !profile.siteUrl) {
    expect(home).toContain("noindex");
    expect(home).not.toContain("application/ld+json");
    expect(robots).toContain("Disallow: /");
    expect(sitemap).not.toContain("<loc>");
  } else {
    expect(home).toContain("application/ld+json");
    expect(robots).toContain(new URL("/sitemap.xml", profile.siteUrl).href);
    for (const project of projects)
      expect(sitemap).toContain(new URL("/projects/" + project.slug, profile.siteUrl).href);
    for (const post of getPosts())
      expect(sitemap).toContain(new URL("/blogs/" + post.slug, profile.siteUrl).href);
  }
  const card = await request.get("/social.png");
  expect(card.headers()["content-type"]).toContain("image/png");
  expect((await card.body()).length).toBeGreaterThan(5000);
});
