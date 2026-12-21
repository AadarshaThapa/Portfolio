import { execFileSync } from "node:child_process";

const origin = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://aadarshathapa.github.io");
if (origin.protocol !== "https:" || origin.pathname !== "/") {
  throw new Error("Set NEXT_PUBLIC_SITE_URL to a root HTTPS site.");
}
execFileSync(process.execPath, ["node_modules/next/dist/bin/next", "build", "--webpack"], {
  stdio: "inherit",
  env: { ...process.env, STATIC_EXPORT: "true", NEXT_PUBLIC_SITE_URL: origin.origin },
});

await import("./prepare-pages.mjs");
