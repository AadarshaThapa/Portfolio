// Render isolated content states without rewriting the portfolio or launching Next.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { posix } from "node:path";
import { test } from "node:test";
import { compileFunction } from "node:vm";
import { chromium } from "@playwright/test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";

const external = createRequire(import.meta.url);
const read = (file) => readFileSync(file, "utf8");
const render = (component, props) => renderToStaticMarkup(createElement(component, props));
const catalogs = ["projects", "experience", "education", "creations", "certifications"];

// The module cache belongs to one scenario. Only local source gets transpiled.
// Real React, Next Link/Image and other dependencies load through Node.
function scenario(demoMode = false) {
  const cache = new Map();
  function load(id) {
    if (cache.has(id)) return cache.get(id);
    const file = [".ts", ".tsx", "/index.tsx"].map((ext) => "src/" + id + ext).find(existsSync);
    assert.ok(file, "Missing source for " + id);
    let source = read(file);
    if (id === "content/profile") {
      source = source.replace(
        /export const demoMode(?:\s*:\s*boolean)?\s*=\s*(true|false)/,
        "export const demoMode = " + demoMode,
      );
    }
    const { outputText } = ts.transpileModule(source, {
      fileName: file,
      compilerOptions: {
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.CommonJS,
        jsx: ts.JsxEmit.ReactJSX,
        esModuleInterop: true,
      },
    });
    const exports = {};
    cache.set(id, exports);
    compileFunction(outputText, ["exports", "require"], { filename: file })(exports, (specifier) => {
      if (specifier.endsWith(".css")) return {};
      if (specifier.endsWith(".json")) return JSON.parse(read(posix.join(posix.dirname(file), specifier)));
      if (specifier.startsWith("@/")) return load(specifier.slice(2));
      if (specifier.startsWith(".")) return load(posix.join(posix.dirname(id), specifier));
      return external(specifier);
    });
    return exports;
  }
  assert.equal(load("content/profile").demoMode, demoMode);
  return load;
}

function fixture(projects = []) {
  const load = scenario();
  for (const name of [...catalogs, "skills"]) load("content/" + name)[name] = [];
  load("content/projects").projects = projects;
  load("lib/posts").getPosts = () => [];
  Object.assign(load("content/profile").profile, {
    position: "",
    location: "",
    company: "",
    statement: "",
    pitch: "",
    email: "",
    resume: "",
    socials: [],
    bio: [],
    journey: [],
    portrait: { src: "", alt: "" },
    credit: undefined,
  });
  return load;
}

const longProject = {
  slug: "long-title",
  title: "IntercontinentalTransitObservations across a Changing Landscape",
  featuredOrder: 1,
  categories: ["Maps"],
  role: "Designer",
  status: "",
  timeline: "",
  summary: "A **printable map** of a new route.",
  cover: { src: "/art/northline.webp", alt: "Mountain landscape" },
  links: [],
  gallery: [],
  stack: [],
  sections: [],
};

test("the homepage highlights three projects and the index keeps all six case studies in order", () => {
  const load = scenario();
  const projects = load("content/projects").projects;
  const featured = projects
    .filter((project) => project.featuredOrder != null)
    .sort((a, b) => a.featuredOrder - b.featuredOrder);
  assert.deepEqual(
    featured.map((project) => project.slug),
    ["formflow", "lectureiq", "gene-networks"],
  );
  assert.deepEqual(
    projects.map((project) => project.slug),
    ["lectureiq", "formflow", "dynamic-forms", "e-learn-nepal", "web-usability", "gene-networks"],
  );
  const home = render(load("components/Work").default);
  const index = render(load("app/(inside)/projects/page").default);
  for (const project of projects) {
    const link = 'href="/projects/' + project.slug + '"';
    assert.equal(home.includes(link), featured.includes(project));
    assert.ok(index.includes(link), project.slug);
  }
});

test("publishing hides all demo records, case routes and search entries", () => {
  const preview = scenario(true);
  const published = scenario(false);
  for (const key of catalogs) {
    const rows = published("content/" + key)[key];
    assert.ok(
      rows.every((row) => !row.demo),
      key + " must omit demo records",
    );
    const ids = rows.map((row) => row.id || row.slug);
    assert.equal(new Set(ids).size, rows.length, key + " IDs must be unique");
  }
  const projects = published("content/projects").projects;
  const posts = published("lib/posts").getPosts();
  assert.ok(posts.every((post) => !post.demo));
  assert.deepEqual(
    published("app/(inside)/projects/[slug]/page").generateStaticParams(),
    projects.map(({ slug }) => ({ slug })),
  );
  const results = new Set(
    published("lib/search")
      .searchIndex()
      .map(({ path }) => path),
  );
  for (const { slug } of projects) assert.ok(results.has("/projects/" + slug));
  for (const { slug } of posts) assert.ok(results.has("/blogs/" + slug));
  for (const { demo, slug } of preview("lib/posts").getPosts()) {
    if (!demo) continue;
    assert.equal(published("lib/posts").getPost(slug), undefined);
    assert.ok(!results.has("/blogs/" + slug));
  }
  for (const { demo, slug } of preview("content/projects").projects) {
    if (demo) assert.ok(!results.has("/projects/" + slug));
  }
  const { profile, visible } = published("content/profile");
  assert.equal(visible({ demo: true }), false);
  assert.equal(visible({}), true);
  assert.ok(!profile.email.endsWith("@example.com"));
  assert.equal(preview("lib/meta").pageMeta("Preview", "/").robots.index, false);
  assert.deepEqual(preview("app/sitemap").default(), []);
  preview("content/profile").profile.siteUrl = profile.siteUrl = "https://portfolio.example.com";
  assert.equal(render(preview("components/Schema").Schema), "");
  const { Schema } = published("components/Schema");
  assert.match(render(Schema), /"@type":"Person"/);
  assert.match(render(Schema), /"@type":"WebSite"/);
  if (projects.length) assert.match(render(Schema, { project: projects[0] }), /"@type":"BreadcrumbList"/);
  if (posts.length) assert.match(render(Schema, { post: posts[0] }), /"@type":"Article"/);
  assert.equal(render(Schema, { project: { ...longProject, demo: true } }), "");
  assert.equal(render(Schema, { post: { demo: true } }), "");
});

test("the demo catalog renders all sample sections even when the active site uses real data", () => {
  const load = scenario(true);
  const featured = load("content/projects").projects.filter((item) => item.featuredOrder != null);
  const roles = load("content/experience").experience;
  const credentials = load("content/certifications").certifications;
  const posts = load("lib/posts").getPosts();
  assert.ok(featured.length >= 6 && roles.length >= 5);
  assert.ok(credentials.length >= 12 && posts.length >= 3);
  const cases = render(load("components/Work").default);
  assert.equal((cases.match(/aria-pressed=/g) || []).length, featured.length);
  const journal = render(load("components/Journal").default);
  assert.equal((journal.match(/class="timeline-row"/g) || []).length, roles.length);
  assert.equal((journal.match(/class="writing-row"/g) || []).length, 3);
  const grid = render(load("app/(inside)/certifications/page").default);
  assert.equal((grid.match(/<article/g) || []).length, credentials.length);
  assert.match(grid, /credential-open/);
  const index = render(load("app/(inside)/blogs/page").default);
  for (const post of posts) assert.ok(index.includes("/blogs/" + post.slug));
});

test("skill groups have unique anchors, searchable items and a curated homepage selection", () => {
  for (const demo of [false, true]) {
    const load = scenario(demo);
    const { skills, marqueeSkills, skillGroups } = load("content/skills");
    assert.equal(new Set(skills).size, skills.length);
    assert.ok(marqueeSkills.every((skill) => skills.includes(skill)));
    const index = load("lib/search").searchIndex();
    const about = render(load("app/(inside)/about/page").default);
    assert.equal(new Set(skillGroups.map((group) => group.id)).size, skillGroups.length);
    for (const group of skillGroups) {
      assert.ok(about.includes('id="skills-' + group.id + '"'));
      const entry = index.find((item) => item.path === "/about#skills-" + group.id);
      assert.ok(group.items.every((item) => entry.detail.includes(item)));
    }
  }
  const empty = fixture();
  assert.ok(
    !empty("lib/search")
      .searchIndex()
      .some((entry) => entry.path.startsWith("/about#skills")),
  );
  assert.doesNotMatch(render(empty("app/(inside)/about/page").default), /id="skills"/);
});

test("zero projects leaves no pinned stage, selectors, case paths or filters", () => {
  const load = fixture();
  assert.equal(render(load("components/Work").default), "");
  assert.deepEqual(load("app/(inside)/projects/[slug]/page").generateStaticParams(), []);
  assert.ok(
    !load("lib/search")
      .searchIndex()
      .some((entry) => entry.path.startsWith("/projects/")),
  );
  const index = render(load("app/(inside)/projects/page").default);
  assert.match(index, /inside-empty/);
  assert.doesNotMatch(index, /project-row|inside-filters/);
});

test("missing profile details and credentials leave no unusable actions", () => {
  const load = fixture();
  assert.equal(render(load("components/Intro").default), "");
  assert.equal(render(load("components/Journal").default), "");
  const footer = render(load("components/Footer").default);
  assert.match(footer, /href="\/privacy"/);
  assert.doesNotMatch(footer, /contact-row|mailto:|href=""/);
  for (const route of ["about", "contact", "experience", "certifications", "blogs", "creations"]) {
    const html = render(load("app/(inside)/" + route + "/page").default);
    assert.doesNotMatch(html, /<img|<form|mailto:|download=|href=""|credential-open/, route);
  }
  const credential = { id: "no-link", title: "Workshop", date: "2025-01-01", previews: [], category: "Web" };
  const card = render(load("components/inside/Credentials").Credentials, { records: [credential] });
  assert.match(card, /Workshop/);
  assert.doesNotMatch(card, /<button|<img|href=/);
});

test("one featured project renders without selection controls or a next link to itself", async () => {
  const load = fixture([longProject]);
  const work = render(load("components/Work").default);
  assert.match(work, /01 \/ 01/);
  assert.match(work, /<strong>printable map<\/strong>/);
  assert.doesNotMatch(work, /<ol|aria-pressed|NaN|Infinity/);
  const page = load("app/(inside)/projects/[slug]/page");
  const params = { slug: longProject.slug };
  assert.deepEqual(page.generateStaticParams(), [params]);
  const html = renderToStaticMarkup(await page.default({ params: Promise.resolve(params) }));
  assert.ok(html.includes(longProject.title));
  assert.doesNotMatch(html, /case-next|href=""/);
});

test("long titles fit real project markup at mobile, tablet and desktop widths", async () => {
  const load = fixture([longProject]);
  const work = render(load("components/Work").default);
  const index = render(load("app/(inside)/projects/page").default);
  const pageModule = load("app/(inside)/projects/[slug]/page");
  const article = renderToStaticMarkup(
    await pageModule.default({ params: Promise.resolve({ slug: longProject.slug }) }),
  );
  const css = [
    read("node_modules/tailwindcss/preflight.css"),
    read("src/app/globals.css").replace(/^@import.*$/gm, ""),
    read("src/app/home.css"),
    read("src/components/inside/inside.css"),
    ".sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}",
    "*{animation:none!important;transition:none!important}body{font-family:DM}",
  ].join("\n");
  const font = readFileSync(
    "node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  );
  const browser = await chromium.launch({ args: ["--disable-gpu"] });
  try {
    const page = await browser.newPage({ offline: true });
    await page.setContent(
      '<!doctype html><html data-motion="on"><style>' +
        css +
        "@font-face{font-family:DM;font-weight:100 1000;src:url(data:font/woff2;base64," +
        font.toString("base64") +
        ")}</style><body>" +
        work +
        index +
        article +
        "</body></html>",
    );
    await page.evaluate(() => document.fonts.ready);
    const failures = [];
    for (const width of [360, 390, 768, 1024, 1348, 1440, 1920]) {
      await page.setViewportSize({ width, height: 844 });
      const issues = await page.evaluate(() => {
        const errors = [];
        for (const selector of ["#work h3", "#work-mobile h3", ".project-row h2", ".case-study h1"]) {
          const node = document.querySelector(selector);
          if (!node) errors.push(selector + " missing");
          if (!node?.offsetWidth) continue;
          const rect = node.getBoundingClientRect();
          // The rotated arrow adds 3px to scrollWidth. Measure the title lines
          // directly and check every child, including the arrow, against the viewport.
          const range = document.createRange();
          range.selectNodeContents(node);
          for (const box of range.getClientRects()) {
            if (box.left < 0 || box.right > innerWidth) errors.push(selector + " leaves the viewport");
          }
          const text = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
          while (text.nextNode()) {
            range.selectNodeContents(text.currentNode);
            for (const line of range.getClientRects()) {
              if (line.left < rect.left - 1 || line.right > rect.right + 1) {
                errors.push(selector + " text exceeds its " + node.clientWidth + "px box");
              }
            }
          }
        }
        const visible = document.querySelector(innerWidth >= 861 ? "#work" : "#work-mobile");
        if (!visible.offsetWidth) errors.push("Missing responsive stage");
        return errors;
      });
      failures.push(...issues.map((issue) => width + "px " + issue));
    }
    assert.deepEqual(failures, []);
  } finally {
    await browser.close();
  }
});
