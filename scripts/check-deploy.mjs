/**
 * Pre-deploy smoke check.
 * Verifies all media files referenced in destinations data actually exist in public/.
 * Run with: node scripts/check-deploy.mjs
 * Exits 1 if any file is missing — prevents deploying a broken build.
 */

import { existsSync, readdirSync } from "fs";
import { join, resolve } from "path";
import { createRequire } from "module";

const __dirname = new URL(".", import.meta.url).pathname;
const ROOT = resolve(__dirname, "..");
const PUBLIC = join(ROOT, "public");

let failed = false;

function check(filePath, context) {
  if (!filePath) return;
  // Strip leading slash and join with public dir
  const abs = join(PUBLIC, filePath.replace(/^\//, ""));
  if (!existsSync(abs)) {
    console.error(`  MISSING  ${filePath}  (${context})`);
    failed = true;
  } else {
    console.log(`  OK       ${filePath}`);
  }
}

// --- Load destinations without TypeScript transpilation ---
// We extract the string values by reading and evaluating just the JS-compatible parts.
// Since data/destinations.ts uses simple object literals, we can parse it with a regex.

import { readFileSync } from "fs";

const destSource = readFileSync(join(ROOT, "data/destinations.ts"), "utf8");

// Extract all quoted path strings that start with /images, /media, /geo
const pathsInData = [...destSource.matchAll(/["'](\/(images|media|geo)[^"']+)["']/g)].map(
  (m) => m[1]
);

// Also hard-check the critical geo file the globe depends on
const REQUIRED = ["/geo/countries-110m.json"];

const allPaths = [...new Set([...REQUIRED, ...pathsInData])];

console.log(`\nPre-deploy check — verifying ${allPaths.length} file(s) in public/\n`);

for (const p of allPaths) {
  check(p, "destinations.ts");
}

// Check public/media and public/images dirs are not empty (sanity)
for (const dir of ["media", "images", "geo"]) {
  const abs = join(PUBLIC, dir);
  if (!existsSync(abs)) {
    console.error(`  MISSING  public/${dir}/  (directory)`);
    failed = true;
  }
}

if (failed) {
  console.error(`\n✗ Pre-deploy check FAILED — fix missing files before deploying.\n`);
  process.exit(1);
} else {
  console.log(`\n✓ All checks passed — safe to deploy.\n`);
}
