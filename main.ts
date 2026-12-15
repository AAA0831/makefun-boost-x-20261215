import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });

// Grading runs start in / with entry files under /bot, so never rely on cwd.
const here = dirname(fileURLToPath(import.meta.url));
const candidates = [
  "/bot/POSTS.json",
  join(here, "POSTS.json"),
  join(process.cwd(), "POSTS.json"),
];
const src = candidates.find((p) => existsSync(p));
if (!src) {
  throw new Error(`POSTS.json not found; tried: ${candidates.join(", ")}`);
}
copyFileSync(src, join(out, "POSTS.json"));
console.log(`POSTS.json copied from ${src}`);
