import { expect, test } from "@playwright/test";
import { certifications } from "../src/content/certifications";
import { projects } from "../src/content/projects";
import { demoMode, profile } from "../src/content/profile";
import { education } from "../src/content/education";
import { experience } from "../src/content/experience";
import { creations } from "../src/content/creations";
import { research } from "../src/content/research";
import { skillGroups, skills } from "../src/content/skills";
import { getPosts } from "../src/lib/posts";

test.use({ reducedMotion: "reduce" });

test.beforeEach(async ({ page }) => {
  // Exercise copy without replacing anything on the user's system clipboard.
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (value: string) => {
          document.body.dataset.testClipboard = value;
        },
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
  const categories = new Set(projects.flatMap((project) => project.categories).filter(Boolean));
  if (categories.size > 1) {
    const [firstCategory] = categories;
    const category = page.locator(".inside-filters button").nth(1);
    await category.click();
    await expect(category).toHaveAttribute("aria-pressed", "true");
    await expect(rows).toHaveCount(projects.filter((p) => p.categories.includes(firstCategory)).length);
    await page.locator(".inside-filters button").first().click();
    await expect(rows).toHaveCount(projects.length);
  }
  await rows.first().click();
  await expect(page.locator(".case-study h1")).toHaveText(projects[0].title);
  for (const link of projects[0].links) {
    await expect(page.locator(".case-study").getByRole("link", { name: link.label })).toHaveAttribute(
      "href",
      link.href,
    );
  }
  await page.reload();
  await expect(page.locator(".inside-chapters section")).toHaveCount(projects[0].sections.length);
  const next = page.locator(".case-next");
  if (projects.length === 1) await expect(next).toHaveCount(0);
  else await expect(next).toHaveAttribute("href", `/projects/${projects[1].slug}`);
});

test("the home page, metadata and contact details use the current location", async ({ page }) => {
  test.skip(!profile.location);
  await page.goto("/");
  await expect(page.locator(".hero-meta span")).toHaveText(profile.location);
  await expect(page.locator("footer")).toContainText(profile.location);
  if (!demoMode) {
    const description = page.locator('meta[name="description"]');
    expect(await description.getAttribute("content")).toContain(profile.location);
  }
  await page.goto("/contact");
  await expect(page.locator("main dl").getByText(profile.location, { exact: true })).toBeVisible();
});

test("search leads to the matching skill group and shows the complete skill list", async ({ page }) => {
  test.skip(!skills.length);
  const group = skillGroups.find((g) => g.items.includes("Mockito")) ?? skillGroups[0];
  const query = group.items.includes("Mockito") ? "Mockito" : group.items[0];
  await page.goto("/experience");
  await expect(page.locator('main a[href="/about#skills"]')).toBeVisible();
  await page.locator("header .orb").click();
  await page.getByRole("searchbox").fill(query);
  const target = "/about#skills-" + group.id;
  const result = page.locator(`.search-result[href="${target}"]`);
  await expect(result).toContainText(query);
  await result.click();
  await expect(page).toHaveURL(target);
  await expect(page.getByRole("heading", { name: group.title, exact: true })).toBeInViewport();
  await expect(page.locator("#skills h3")).toHaveText(skillGroups.map((g) => g.title));
  await expect(page.locator("#skills li")).toHaveText(skills);
});

test("Research links its questions to the corresponding case studies", async ({ page }) => {
  await page.goto("/about");
  await page.locator("header .orb").click();
  await page.getByRole("searchbox").fill("research");
  await page.locator('.search-result[href="/research"]').click();
  await expect(page).toHaveURL("/research");
  await expect(page.locator("header nav [aria-current]")).toHaveAttribute("href", "/research");
  const topics = page.locator(".research-topics section");
  await expect(topics).toHaveCount(research.length);
  for (const [i, { question, project }] of research.entries()) {
    await expect(topics.nth(i)).toContainText(question);
    await expect(topics.nth(i).locator("a")).toHaveAttribute("href", "/projects/" + project.slug);
  }
  if (!demoMode && projects.some((p) => p.slug === "web-usability")) {
    await expect(topics.first()).toContainText("Kathmandu University");
    await expect(topics.first()).toContainText("cognitive walkthroughs");
    await expect(topics.first()).toContainText("five-point usability survey");
  }
});

test("résumé, work history and education match the configured profile", async ({ page, request }) => {
  await page.goto("/experience");
  const rows = page.locator(".history article");
  const records = [...experience, ...education];
  await expect(rows).toHaveCount(records.length);
  for (const [i, record] of records.entries()) {
    await expect(rows.nth(i)).toContainText(record.role);
    await expect(rows.nth(i)).toContainText(record.organization);
    await expect(rows.nth(i).locator("li")).toHaveText(record.highlights);
  }
  await expect(page.locator('main a[href="/certifications"]')).toHaveCount(certifications.length ? 1 : 0);
  const download = page.locator("main a[download]");
  if (profile.resume) {
    await expect(download).toHaveAttribute("href", profile.resume);
    if (profile.resume.startsWith("/") && !profile.resume.startsWith("//")) {
      const file = await request.get(profile.resume);
      expect(file.status()).toBe(200);
      expect(file.headers()["content-type"]).toContain("application/pdf");
      expect((await file.body()).subarray(0, 5).toString()).toBe("%PDF-");
    }
  } else {
    await expect(download).toHaveCount(0);
  }
  await page.goto("/about");
  await expect(page.locator('main a[href="/journey"]')).toHaveCount(profile.journey.length ? 1 : 0);
  if (certifications.length) {
    await expect(page.locator('main a[href="/certifications"]')).toContainText("Education & Credentials");
  }
  const courses = page.locator(".history article");
  await expect(courses).toHaveCount(education.length);
  for (const [i, entry] of education.entries()) {
    await expect(courses.nth(i)).toContainText(entry.organization);
    await expect(courses.nth(i).locator("li")).toHaveText(entry.highlights);
  }
});

test("Projects includes Creations and the original gallery links still work", async ({ page }) => {
  await page.goto("/projects");
  const jump = page.locator('main a[href="#creations"]');
  if (creations.length) {
    await jump.click();
    await expect(page).toHaveURL(/\/projects#creations$/);
    await expect(page.locator("#creations-title")).toBeInViewport();
    await expect(page.locator("#creations article")).toHaveCount(creations.length);
  } else {
    await expect(jump).toHaveCount(0);
  }
  await page.goto("/creations");
  const entries = page.locator(".creation-list article");
  await expect(entries).toHaveCount(creations.length);
  if (!creations.length) {
    await expect(page.locator(".inside-empty")).toBeVisible();
    await expect(page.locator(".creation-list")).toHaveCount(0);
    return;
  }
  for (const [i, item] of creations.entries()) {
    await expect(entries.nth(i)).toContainText(item.title);
    const link = entries.nth(i).locator("a");
    if (item.href) await expect(link).toHaveAttribute("href", item.href);
    else await expect(link).toHaveCount(0);
  }
});

test("credentials filter, keyboard preview, zoom and focus return", async ({ page }) => {
  await page.goto("/certifications");
  const cards = page.locator(".credential-grid article");
  await expect(cards).toHaveCount(certifications.length);
  if (!certifications.length) {
    await expect(page.locator(".inside-empty")).toBeVisible();
    await expect(page.locator(".inside-filters, .credential-open, .credential-dialog")).toHaveCount(0);
    return;
  }
  const categories = new Set(certifications.map((record) => record.category).filter(Boolean));
  if (categories.size > 1) {
    const [firstCategory] = categories;
    await page.locator(".inside-filters button").nth(1).click();
    await expect(cards).toHaveCount(certifications.filter((c) => c.category === firstCategory).length);
    await page.locator(".inside-filters button").first().click();
  }
  const first = certifications.find((entry) => entry.previews[0]?.src);
  if (!first) {
    await expect(page.locator(".credential-open")).toHaveCount(0);
    return;
  }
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

test("the hiring link leads to contact details and a local job inquiry draft", async ({ page }) => {
  await page.goto("/");
  const availability = page.locator(".hero-availability");
  if (!profile.openToWork || !profile.email) {
    await expect(availability).toHaveCount(0);
    return;
  }
  await expect(availability).toBeInViewport({ ratio: 1 });
  await availability.click();
  const heading = page.locator(".inside-heading");
  await expect(heading).toContainText("full-stack engineering roles");
  await expect(heading.getByRole("link", { name: /email me/i })).toHaveAttribute(
    "href",
    `mailto:${profile.email}`,
  );
  if (profile.resume) {
    await expect(heading.getByRole("link", { name: /view résumé/i })).toHaveAttribute("href", profile.resume);
  }
  const details = page.locator(".contact-columns section");
  await expect(details).toContainText("full-stack or backend role");
  await expect(details.getByRole("link", { name: profile.email })).toHaveAttribute(
    "href",
    `mailto:${profile.email}`,
  );
  const topics = await page.locator(".inquiry-form select option").allTextContents();
  expect(topics).toContain("Job opportunity");
  for (const freelance of ["Website", "Consulting"]) expect(topics).not.toContain(freelance);
  const form = page.locator(".inquiry-form");
  await form.getByLabel("Your name").fill("Taylor");
  await form.getByLabel("Email address").fill("taylor@example.com");
  await form.getByLabel("Topic").selectOption("Job opportunity");
  await form.getByLabel("Company").fill("Example");
  await form.getByLabel("Message").fill("Full-stack role");
  await form.getByRole("button", { name: /copy message/i }).click();
  await expect(page.locator("body")).toHaveAttribute(
    "data-test-clipboard",
    /Topic — Job opportunity\s+Company — Example\s+Full-stack role/,
  );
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
  await expect(page.locator("body")).toHaveAttribute(
    "data-test-clipboard",
    /Guest <guest@example.com>\s+Test draft/,
  );
  await expect(page).toHaveURL(/\/contact$/);
});

test("MDX links, highlighted code, table of contents, progress and copying", async ({ page }) => {
  const posts = getPosts();
  await page.goto("/blogs");
  await expect(page.locator(".post-feature, .post-grid a")).toHaveCount(posts.length);
  if (!posts.length) {
    await expect(page.locator(".inside-empty")).toBeVisible();
    await expect(page.locator("main article, main progress, .post-grid")).toHaveCount(0);
    return;
  }
  const post = posts.find((p) => p.body.includes("```")) || posts[0];
  await page.locator(`main a[href="/blogs/${post.slug}"]`).click();
  await expect(page.locator(".article-page h1")).toHaveText(post.title);
  if (post.body.includes("```")) await expect(page.locator("#article pre [style]").first()).toBeVisible();
  if (/^## /m.test(post.body)) {
    await page.locator(".article-layout nav a").first().click();
    await expect(page).toHaveURL(/#section-1$/);
    await expect
      .poll(() => page.locator("progress").evaluate((el: HTMLProgressElement) => el.value))
      .toBeGreaterThan(0);
  }
  await page.locator(".article-layout button").first().click();
  await expect(page.locator("body")).toHaveAttribute("data-test-clipboard", page.url().split("#")[0]);
});

test("bad addresses show a route back home", async ({ page }) => {
  await page.goto("/unknown-portfolio-page");
  await expect(page.locator(".missing-page h1")).toBeVisible();
  await expect(page.locator('.missing-page a[href="/"]')).toBeVisible();
});
