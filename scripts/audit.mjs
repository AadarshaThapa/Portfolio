// Run with a public visual reference URL or a local origin. Measurements omit page copy.
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { compare } from "./compare.mjs";

const [origin = "http://localhost:3000", round = "1", phases = "1234", sizes = "1348,390,1920"] =
  process.argv.slice(2);
const local = /localhost|127\.0\.0\.1/.test(origin);
const dir = "audit/round-" + round;
const root = dir + (local ? "/local" : "/reference");
fs.mkdirSync(root, { recursive: true });
const browser = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
const run = async (width) => {
  const mobile = width === 390;
  const height = mobile ? 844 : width === 1920 ? 1080 : 936;
  const ctx = await browser.newContext({
    viewport: { width, height },
    isMobile: mobile,
    hasTouch: mobile,
    deviceScaleFactor: mobile ? 2 : 1,
    recordVideo: {
      dir: root,
      size: mobile ? { width: 390, height: 844 } : { width: 960, height: Math.round((height * 960) / width) },
    },
  });
  const p = await ctx.newPage();
  p.setDefaultTimeout(12000);
  const rest = (ms) => p.waitForTimeout(ms);
  const prefix = root + "/" + width + "-";
  const measures = {};
  async function settle() {
    await p.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
    await p.evaluate(() => document.fonts.ready);
    await rest(2500);
  }
  async function go(route) {
    await p.goto(origin + route, { waitUntil: "domcontentloaded", timeout: 90000 });
    await p.addStyleTag({
      content: 'section:has(> p + p a[href="/privacy"]):has(button), nextjs-portal {display:none!important}',
    });
    await p.evaluate(() => {
      for (const s of document.querySelectorAll("section"))
        if (s.firstElementChild?.textContent.trim().toLowerCase() === "cookies") s.style.display = "none";
    });
    await settle();
  }
  const metrics = async (selectors) =>
    p.evaluate((selectors) => {
      const nodes = {};
      for (const [key, q] of Object.entries(selectors)) {
        const e = [...document.querySelectorAll(q)].find((el) => el.getBoundingClientRect().width > 0);
        if (!e) continue;
        const s = getComputedStyle(e),
          r = e.getBoundingClientRect();
        const n = (x) => Math.round(x * 100) / 100;
        nodes[key] = {
          x: n(r.x),
          y: n(r.y),
          width: n(r.width),
          height: n(r.height),
          right: n(innerWidth - r.right),
          container: n(e.parentElement.getBoundingClientRect().width),
          aspect: n(r.width / r.height),
          size: parseFloat(s.fontSize),
          weight: +s.fontWeight,
          leading: n(parseFloat(s.lineHeight) / parseFloat(s.fontSize)),
          tracking: n(parseFloat(s.letterSpacing || 0) / parseFloat(s.fontSize)) || 0,
          family: s.fontFamily.split(",")[0],
          transform: s.textTransform,
          foreground: s.color,
          background: s.backgroundColor,
          opacity: s.opacity,
          tile: s.backgroundSize,
        };
      }
      return {
        nodes,
        scroll: scrollY,
        animations: document
          .getAnimations()
          .slice(0, 50)
          .map((a) => {
            const t = a.effect.getTiming();
            return [t.duration, t.delay, t.easing];
          }),
        masks: [...document.querySelectorAll("img,video,#work>div>a,.work-art")]
          .map((e) => e.getBoundingClientRect().toJSON())
          .filter((r) => r.width > 40 && r.bottom > 0 && r.y < innerHeight),
      };
    }, selectors);
  async function shot(label, selectors = {}, ready = false) {
    if (!ready) await settle();
    const id = prefix + label;
    measures[label] = await metrics(selectors);
    await p.screenshot({ path: id + ".png", timeout: 18000 });
    if (await p.locator("canvas").count())
      await p.screenshot({
        path: id + "-masked.png",
        style: "canvas{visibility:hidden!important}",
        timeout: 18000,
      });
    fs.writeFileSync(prefix + "metrics.json", JSON.stringify(measures, null, 2));
    console.log(width, label, measures[label].scroll);
  }
  async function wheel(target) {
    const delta = target - (await p.evaluate(() => scrollY));
    const steps = Math.max(1, Math.ceil(Math.abs(delta) / (height * 0.72)));
    for (let i = 0; i < steps; i++) {
      await p.mouse.wheel(0, Math.round(delta / steps));
      await rest(70);
    }
    await rest(1000);
    // Align the stage after any browser rounding or smooth scrolling.
    for (let attempt = 0; attempt < 4; attempt++) {
      const remaining = target - (await p.evaluate(() => scrollY));
      if (Math.abs(remaining) <= 2) break;
      if (mobile && attempt > 0) await p.mouse.wheel(0, Math.round(remaining));
      else await p.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), target);
      await rest(mobile ? 1600 : 500);
    }
  }
  async function at(selector, offset = 0) {
    await wheel(
      (await p
        .locator(selector)
        .first()
        .evaluate((e) => e.getBoundingClientRect().top + scrollY)) + offset,
    );
  }
  async function pathMove() {
    for (let i = 0; i <= 18; i++) {
      await p.mouse.move(width * (0.34 + (0.34 * i) / 18), height * (0.4 + (0.15 * i) / 18));
      await rest(36);
    }
  }
  const nav = {
    wordmark: "header a span",
    nav: "header nav a",
    orb: 'header button:has(canvas),header button[aria-label^="Ask"]',
    hero: "#top h1",
    hint: "#top p",
    scroll: "#top button",
    background: "body",
    grain: ".grain,body>div[aria-hidden=true]",
    theme: 'button[aria-label^="Switch to"]',
  };
  const work = mobile ? "#work-mobile" : "#work";
  const feat = {
    title: work + " h3",
    body: work + " h3 ~ p:last-of-type",
    label: work + " .label," + work + " .eyebrow",
    counter: "#work .label + span,.work-count",
    image: mobile ? "#work-mobile img" : "#work>div>a,#work .work-art",
    selector: "#work ol button",
    action: work + " a",
  };
  const exercise = async (label, fn) => {
    try {
      await fn();
    } catch (e) {
      console.log("Skipped", width, label, e.message.slice(0, 180));
      measures[label] = { error: e.message.slice(0, 160) };
    }
  };
  try {
    if (/[123]/.test(phases)) {
      await go("/");
      if (phases.includes("1")) {
        await shot("01-load", nav, true);
        await pathMove();
        await p.mouse.click(0.68 * width, 0.55 * height);
        await shot("02-pointer", nav);
        if (!mobile) {
          await p.locator("header nav a").first().hover();
          await rest(75);
          measures.roll = await metrics({});
          await shot("hover", nav);
          await p.locator('header nav a[href="/projects"]').hover();
          await shot("projects-nav", { item: 'header nav a[href="/projects"]' });
          await p.mouse.move(0, 0);
        }
        await exercise("theme", async () => {
          const toggle = p.locator('button[aria-label^="Switch to"]').last();
          await toggle.click();
          await shot("11-dark", nav);
          await toggle.click();
          await shot("11-paper", nav);
        });
        if (mobile)
          await exercise("mobile", async () => {
            await p.locator('header button[aria-label^="Open"]').first().click();
            await rest(60);
            measures.open = await metrics({});
            await shot("13-menu", { link: "dialog[open] a, [role=dialog] a" });
            await p.keyboard.press("Escape");
            await rest(800);
          });
      }
      if (/[12]/.test(phases)) {
        await wheel(height * (mobile ? 1.24 : 1.42));
        await shot("03-intro", { intro: "#intro p", eyebrow: "#intro .eyebrow", section: "#intro" });
        if (!mobile && phases.includes("1"))
          await exercise("menu", async () => {
            await p.locator('button[aria-label^="Open menu"]:visible').last().click();
            await rest(80);
            measures.open = await metrics({});
            await shot("menu", { link: "dialog[open] a, [role=dialog] a" });
            await p.keyboard.press("Escape");
            await rest(60);
            measures.close = await metrics({});
            await rest(650);
          });
      }
      if (phases.includes("2"))
        await exercise("work", async () => {
          await at(work, mobile ? 0 : height * 0.45);
          await shot("04-work", feat);
          if (!mobile) {
            await pathMove();
            await shot("ripple", feat);
            await p.locator("#work ol button").nth(2).click({ force: true });
          } else await at("#work-mobile article:nth-of-type(3)", -60);
          await shot("05-work", feat);
          if (!mobile) {
            await rest(1000);
          }
        });
      if (phases.includes("3"))
        await exercise("later", async () => {
          await at("#about", -height * 0.5);
          await shot("06-skills", {
            marquee: "main section:has(+ #about)",
            skill: "main section:has(+ #about) span",
          });
          await at("#about", -height * 0.25);
          await shot("07-before", { photo: "#about img", about: "#about h2" });
          await at("#about", height * 0.1);
          await shot("07-after", { photo: "#about img", about: "#about h2", section: "#about" });
          await at("#about + section", height * 0.1);
          await shot("08-experience", {
            heading: "#about + section h2",
            row: "#about + section li,.timeline-row",
            label: "#about + section .label,#about + section .eyebrow",
          });
          await at("#about + section h2:last-of-type", -height * 0.16).catch(() => {});
          const head = p.locator("#about + section h2").last();
          await wheel((await head.evaluate((e) => e.getBoundingClientRect().top + scrollY)) - height * 0.16);
          await shot("09-writing", { post: 'main a[href^="/blogs/"]' });
          await at("footer");
          await shot("10-footer", {
            footer: "footer",
            heading: "footer h2",
            email: 'footer a[href^="mailto:"]',
            copy: 'footer button[aria-label^="Copy"]',
          });
        });
      if (phases.includes("1") && !mobile)
        await exercise("still", async () => {
          await wheel(0);
          await rest(1200);
          await p.locator("header button[role=switch]").first().click();
          await shot("motion-off", nav);
          await p.locator("header button[role=switch]").first().click();
        });
    }
    if (phases.includes("4")) {
      await go("/certifications");
      const cert = {
        title: "main h1",
        filters: "main button",
        card: "main article,main li:has(img)",
        photo: "main img",
        heading: "main article h2,main h3",
      };
      await shot("12-cert", cert, true);
      await exercise("viewer", async () => {
        await at("main img", -100);
        await shot("12-grid", cert);
        await p.locator('main button:has(img),main button[aria-label^="Preview"]').first().click();
        await shot("12-lightbox", { viewer: "dialog[open], [role=dialog]" });
        await p.keyboard.press("Escape");
      });
      await go("/projects");
      await exercise("filter", async () => {
        await p.locator("main button").nth(1).click();
        await shot("filter", { heading: "main h1", photo: "main img" });
      });
      await go("/missing-audit-page");
      await shot("404", { heading: "main h1" }, true);
    }
  } finally {
    fs.writeFileSync(prefix + "metrics.json", JSON.stringify(measures, null, 2));
    const video = p.video();
    await ctx.close();
    if (video) fs.renameSync(await video.path(), prefix + "stages.webm");
  }
};
const capture = (w) =>
  run(+w).catch((e) => {
    console.error(e);
    process.exitCode = 1;
  });
if (local && process.env.PARALLEL_AUDIT === "1") {
  await Promise.all(sizes.split(",").map(capture));
} else {
  for (const w of sizes.split(",")) await capture(w);
}
await browser.close();
if (local) compare(dir, path.join("audit", "round-" + (process.env.REFERENCE_ROUND || "0"), "reference"));
