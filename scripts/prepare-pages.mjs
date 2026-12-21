import { existsSync, readdirSync, renameSync, writeFileSync } from "node:fs";
import { join, resolve, sep } from "node:path";

// Next 16's Windows export can leave route segments nested under __next.*.
// The browser requests these prefetch files with dots between the segments.
const out = resolve("out");
for (const file of readdirSync(out, { recursive: true })) {
  if (!file.endsWith(".txt")) continue;
  const parts = file.split(sep);
  const start = parts.findIndex((part) => part.startsWith("__next."));
  if (start < 0 || start === parts.length - 1) continue;
  const target = join(out, ...parts.slice(0, start), parts.slice(start).join("."));
  if (!target.startsWith(out + sep) || existsSync(target)) {
    throw new Error("Unexpected prefetch path " + target);
  }
  renameSync(join(out, file), target);
}
writeFileSync(join(out, ".nojekyll"), "");
