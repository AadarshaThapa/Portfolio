import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";
import fs from "node:fs";
import path from "node:path";

const read = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const f = (n) => Number(n.toFixed(3));
const signs = (n) => (n > 0 ? "+" + n : String(n));

// Chromium reports ordinary sRGB computed colors in rgb()/rgba() notation.
// Linearize sRGB, convert to XYZ, then normalize against the D65 white point.
function lab(color) {
  const rgb = /^rgba?\((.*)\)$/.exec(color);
  if (!rgb) return null;
  const channels = rgb[1]
    .trim()
    .split(/[\s,/]+/)
    .map(Number);
  if (channels.length === 4 && channels.pop() !== 1) return null;
  if (channels.length !== 3 || !channels.every((v) => v >= 0 && v <= 255)) return null;
  const [r, g, b] = channels.map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const curve = (v) => (v > 216 / 24389 ? Math.cbrt(v) : ((24389 / 27) * v + 16) / 116);
  const x = curve((0.4124564 * r + 0.3575761 * g + 0.1804375 * b) / 0.95047);
  const y = curve(0.2126729 * r + 0.7151522 * g + 0.072175 * b);
  const z = curve((0.0193339 * r + 0.119192 * g + 0.9503041 * b) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}

const tolerances = {
  x: 4,
  y: 4,
  right: 4,
  width: 4,
  height: 4,
  container: 4,
  size: 1,
  weight: 0,
  leading: 0.05,
  tracking: 0.01,
  duration: 80,
};
function measurement(prop, old, current) {
  if (prop === "foreground" || prop === "background") {
    const a = lab(old),
      b = lab(current);
    if (!a || !b) return { label: old === current ? "=" : "changed", check: "alpha or unsupported" };
    const distance = Math.hypot(...a.map((value, i) => value - b[i]));
    return { label: f(distance) + " ΔE76", check: distance < 3 ? "within" : "outside" };
  }
  if (!Number.isFinite(old) || !Number.isFinite(current))
    return { label: old === current ? "=" : "changed", check: "—" };
  const delta = f(current - old);
  const limit = tolerances[prop];
  return {
    delta,
    label: signs(delta),
    check: limit === undefined ? "—" : Math.abs(delta) <= limit ? "within" : "outside",
  };
}

// Only the ranking omits unmatched selector targets or elements outside the frame.
// All raw readings and out-of-tolerance checks stay in the tables.
function inFrame(node, width) {
  const height = width === 390 ? 844 : width === 1920 ? 1080 : 936;
  return (
    node.width > 0 &&
    node.height > 0 &&
    node.opacity !== "0" &&
    node.x < width &&
    node.y < height &&
    node.x + node.width > 0 &&
    node.y + node.height > 0
  );
}

// Animation array order is not stable and the sampler does not record targets.
// Group by duration and easing, retaining distinct delay values for stagger analysis.
function animations(sample) {
  const groups = new Map();
  for (const [duration, delay, easing] of sample?.animations || []) {
    if (!Number.isFinite(duration) || !Number.isFinite(delay)) continue;
    const key = duration + "/" + easing;
    if (!groups.has(key)) groups.set(key, { key, duration, easing, delays: new Set(), count: 0 });
    const group = groups.get(key);
    group.delays.add(f(delay));
    group.count++;
  }
  return [...groups.values()].map((g) => ({ ...g, delays: [...g.delays].sort((a, b) => a - b) }));
}
function animationSummary(groups) {
  return (
    groups
      .map((g) => g.duration + " ms × " + g.count + " / " + g.easing + " / " + g.delays.join(", ") + " ms")
      .join("<br>") || "none captured"
  );
}
function interactionTimings(stages, stage) {
  const prior = { roll: "02-pointer", open: stages["13-menu"] ? "11-paper" : "03-intro", close: "menu" }[
    stage
  ];
  if (!prior || !stages[prior]) return [];
  const idle = new Set(animations(stages[prior]).map((g) => g.key));
  const events = animations(stages[stage]).filter((g) => g.duration > 0 && !idle.has(g.key));
  // Hover is identified by its repeated delayed letters. For menus, a single
  // immediate transition is comparable separately from the delayed list items.
  const outputs = [];
  const immediate = events.filter((g) => g.delays.length === 1 && g.delays[0] === 0);
  if (stage !== "roll" && immediate.length === 1) outputs.push({ name: "immediate", ...immediate[0] });
  const delayed = events.filter((g) => g.delays.length >= 3);
  if (delayed.length === 1) {
    const g = delayed[0];
    const gap = f(g.delays[1] - g.delays[0]);
    if (g.delays.every((v, i) => Math.abs(v - g.delays[0] - i * gap) < 0.1))
      outputs.push({ name: "staggered", ...g, stagger: gap });
  }
  return outputs;
}
function pixelDiff(ref, cur, a, b, out) {
  const png = (file) =>
    PNG.sync.read(
      fs.readFileSync(fs.existsSync(file + "-masked.png") ? file + "-masked.png" : file + ".png"),
    );
  const first = png(ref),
    second = png(cur);
  const { width, height } = first;
  const scale = width / parseInt(path.basename(ref));
  const diff = new PNG({ width, height });
  let ignored = 0;
  for (const { x, y, right, bottom } of [...a.masks, ...b.masks]) {
    for (let row = Math.max(0, Math.floor(y * scale)); row < Math.min(height, bottom * scale); row++) {
      for (let col = Math.max(0, Math.floor(x * scale)); col < Math.min(width, right * scale); col++) {
        const i = (row * width + col) * 4;
        if (first.data[i + 3]) ignored++;
        first.data.fill(0, i, i + 4);
        second.data.fill(0, i, i + 4);
      }
    }
  }
  const d = pixelmatch(first.data, second.data, diff.data, width, height, { threshold: 0.1 });
  fs.writeFileSync(out, PNG.sync.write(diff));
  const pixels = width * height - ignored;
  return pixels ? (d * 100) / pixels : null;
}
export function compare(dir, refDir) {
  fs.mkdirSync(dir + "/diff", { recursive: true });
  fs.mkdirSync(dir + "/reference", { recursive: true });
  for (const name of fs.readdirSync(refDir)) {
    const to = dir + "/reference/" + name;
    if (!fs.existsSync(to)) fs.linkSync(path.join(refDir, name), to);
  }
  const table = [],
    deltas = [],
    scores = [],
    checks = [],
    timing = [],
    motion = [];
  for (const file of fs.readdirSync(dir + "/local").filter((f) => f.endsWith("metrics.json"))) {
    const width = file.split("-")[0];
    const ref = read(path.join(refDir, file)),
      cur = read(dir + "/local/" + file);
    for (const [stage, b] of Object.entries(cur)) {
      const a = ref[stage];
      const id = width + "-" + stage;
      if (!a?.nodes || !b.nodes) {
        scores.push("| " + id + " | incomplete |");
        checks.push("| " + id + " | incomplete | — | — | — |");
        continue;
      }
      const failed = [],
        warnings = [];
      let count = 0;
      const record = (name, prop, before, after, rank = false) => {
        const { delta, label, check } = measurement(prop, before, after);
        if (check === "outside" || check === "within") count++;
        if (check === "outside") failed.push(name + "." + prop);
        if (rank && Math.abs(delta) > 0.009) deltas.push({ id, name, prop, delta });
        const rows = prop === "duration" || prop === "stagger" || prop === "easing" ? timing : table;
        rows.push("| " + [id, name, prop, before, after, label, check].join(" | ") + " |");
      };
      if (fs.existsSync(dir + "/local/" + id + ".png") && fs.existsSync(refDir + "/" + id + ".png")) {
        const score = pixelDiff(refDir + "/" + id, dir + "/local/" + id, a, b, dir + "/diff/" + id + ".png");
        scores.push("| " + id + " | " + (score === null ? "masked" : f(score) + "%") + " |");
        if (score === null) warnings.push("fully masked");
        else {
          count++;
          if (score >= 5) failed.push("pixels");
        }
      } else if (!["roll", "open", "close"].includes(stage)) {
        warnings.push("no frame pair");
      }
      if (Number.isFinite(a.scroll) && Number.isFinite(b.scroll))
        record("document", "scrollY", a.scroll, b.scroll);
      if (a.animations?.length || b.animations?.length)
        motion.push(
          "| " + [id, animationSummary(animations(a)), animationSummary(animations(b))].join(" | ") + " |",
        );
      if (["roll", "open", "close"].includes(stage)) {
        const before = interactionTimings(ref, stage),
          after = interactionTimings(cur, stage);
        const names = new Set([...before, ...after].map((g) => g.name));
        if (!names.size) warnings.push("no identifiable transition");
        for (const name of names) {
          const from = before.find((g) => g.name === name),
            to = after.find((g) => g.name === name);
          if (!from || !to) {
            warnings.push("unpaired " + name + " timing");
            continue;
          }
          for (const prop of ["duration", "stagger", "easing"])
            if (prop in from) record(name, prop, from[prop], to[prop]);
        }
      }
      for (const name of new Set([...Object.keys(a.nodes), ...Object.keys(b.nodes)])) {
        const node = b.nodes[name],
          reference = a.nodes[name];
        if (!node || !reference) {
          warnings.push(name + " absent in " + (!node ? "local" : "reference"));
          continue;
        }
        const visible = inFrame(node, +width) && inFrame(reference, +width);
        if (!visible) warnings.push(name + " outside frame or hidden");
        for (const [prop, v] of Object.entries(node)) {
          const rank = visible && name !== "grain" && name !== "background" && prop !== "container";
          record(name, prop, reference[prop], v, rank);
        }
      }
      const scrollDelta = f(b.scroll - a.scroll);
      checks.push(
        "| " +
          [
            id,
            failed.length + " / " + count,
            failed.join(", ") || "—",
            Number.isFinite(scrollDelta) ? signs(scrollDelta) : "—",
            warnings.join(", ") || "—",
          ].join(" | ") +
          " |",
      );
    }
  }
  const top = deltas.sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta)).slice(0, 10);
  const body = [
    "# Visual comparison",
    "",
    "Same Chromium dimensions. CSS hides canvases for numerical comparisons and masks the union of photo and preview rectangles. Pixelmatch threshold 0.1. Videos are continuous per viewport. The reference folder links to the original round zero captures. These numbers include differences due to copy, scroll position and role cycling. A low pixel score alone does not establish a pass. See metrics JSON for animation timings and masks.",
    "",
    "## Ten largest raw numeric differences",
    "",
    "Only visible element pairs are ranked. Grain, the full document, parent widths, and scroll offsets are excluded from this ranking because the two DOM structures and page lengths differ. Their readings remain below.",
    "",
    ...top.map(({ id, name, prop, delta }, i) => i + 1 + ". " + [id, name, prop, signs(delta)].join(" ")),
    "",
    "## Pixel differences",
    "",
    "| Stage | Difference |",
    "|---|---:|",
    ...scores,
    "",
    "## Tolerance checks",
    "",
    "Signed deltas are local minus reference. Position, right gutter and box dimensions use ±4 CSS px, font size ±1 px, font weight exact, line-height ratio ±0.05, tracking ±0.01 em and duration ±80 ms. The color threshold is ΔE76 < 3 and the unrounded pixel threshold is < 5%. Container widths are parent boxes, which may be different elements. Scroll offsets are recorded for context only.",
    "",
    "Failures include all paired readings, even hidden or offscreen targets. Check the frames for alignment, different text lengths and blending before treating a flagged reading as a visual defect. Zero failures cannot certify motion, content or GPU fidelity.",
    "",
    "| Stage | Outside / tested | Outside tolerance | Δ scrollY (px) | Review |",
    "|---|---:|---|---:|---|",
    ...checks,
    "",
    "## Interaction timing",
    "",
    "Values are milliseconds from document.getAnimations(). The comparison removes groups already present before the interaction. It pairs a unique immediate menu transition or a unique sequence of three or more evenly spaced delays. These are estimates because the samples omit animation targets. CSS keyframe easing, GSAP timelines, shader response and completion times require separate review.",
    "",
    "| Stage | Group | Property | Reference | Local | Delta | Check |",
    "|---|---|---|---|---|---|---|",
    ...timing,
    "",
    "## Animation samples",
    "",
    "Each group lists duration × animation count, easing and distinct start delays. A missing sample gives no evidence of a zero duration.",
    "",
    "| Stage | Reference | Local |",
    "|---|---|---|",
    ...motion,
    "",
    "## Measurements",
    "",
    "ΔE76 is the Euclidean distance between opaque computed sRGB colors in CIELAB under D65. Blending and group opacity can change apparent color. Transparent values have no color score. A dash in the check column means no numerical threshold applies.",
    "",
    "| Stage | Element | Property | Reference | Local | Delta | Check |",
    "|---|---|---|---|---|---|---|",
    ...table,
  ];
  fs.writeFileSync(dir + "/report.md", body.join("\n") + "\n");
}
