// An optional local command. The website serves the checked-in PDF without requiring TeX.
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmdirSync, unlinkSync } from "node:fs";
import { join } from "node:path";

const name = "Aadarsha-Thapa-CV";
const scratch = "audit/tmp/pdfs";
mkdirSync(scratch, { recursive: true });
const dir = mkdtempSync(join(scratch, "latex-"));
const flags = ["-no-shell-escape", "-interaction=nonstopmode", "-halt-on-error", "-file-line-error"];
if (execFileSync("pdflatex", ["--version"], { encoding: "utf8" }).includes("MiKTeX")) {
  flags.unshift("--disable-installer");
}

// On errors, keep the diagnostic log and leave the last good résumé in place.
for (let pass = 0; pass < 2; pass++) {
  execFileSync("pdflatex", [...flags, "-output-directory=" + dir, "resume/" + name + ".tex"], {
    stdio: ["ignore", "inherit", "inherit"],
  });
}
const log = readFileSync(join(dir, name + ".log"), "utf8");
if (!log.includes("(1 page,") || /Overfull \\[hv]box|Missing character:/.test(log)) {
  throw new Error("Check page count, overflow or missing glyphs in " + dir + "/" + name + ".log");
}
mkdirSync("output/pdf", { recursive: true });
for (const destination of ["output/pdf", "public"]) {
  copyFileSync(join(dir, name + ".pdf"), join(destination, name + ".pdf"));
}
for (const extension of ["aux", "out", "log", "pdf"]) {
  unlinkSync(join(dir, name + "." + extension));
}
rmdirSync(dir);
console.log("Updated the résumé in public/ and output/pdf/.");
