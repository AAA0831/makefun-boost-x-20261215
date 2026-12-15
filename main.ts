// Boost X entrypoint: copy POSTS.json into the output directory.
// The grading run starts in / and the entry files live under /bot,
// so this program must never rely on the current working directory.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const scriptDir = dirname(fileURLToPath(import.meta.url));

function candidatePaths(): string[] {
  return [
    "/bot/POSTS.json",
    join(scriptDir, "POSTS.json"),
    join(process.cwd(), "POSTS.json"),
  ];
}

function findPostsFile(): string {
  const candidates = candidatePaths();
  const found = candidates.find((path) => existsSync(path));
  if (!found) {
    throw new Error(`POSTS.json not found; tried: ${candidates.join(", ")}`);
  }
  return found;
}

function validatePostsFile(path: string): number {
  const parsed = JSON.parse(readFileSync(path, "utf8")) as { posts?: unknown };
  if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
    throw new Error("POSTS.json must list between 1 and 4 post URLs");
  }
  for (const post of parsed.posts) {
    if (typeof post !== "string" || !post.startsWith("https://x.com/")) {
      throw new Error(`Invalid post URL in POSTS.json: ${String(post)}`);
    }
  }
  return parsed.posts.length;
}

function main(): void {
  const source = findPostsFile();
  const postCount = validatePostsFile(source);
  mkdirSync(outputDir, { recursive: true });
  const destination = join(outputDir, "POSTS.json");
  copyFileSync(source, destination);
  console.log(`POSTS.json (${postCount} posts) copied from ${source} to ${destination}`);
}

main();
