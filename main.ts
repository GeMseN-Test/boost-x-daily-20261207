// Boost X Daily 20261207 entry program.
// Reads POSTS.json beside this file, validates up to 4 X post URLs,
// and prints a small summary. Standard library only, no network.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const parsed: unknown = JSON.parse(raw);

function postUrls(value: unknown): string[] {
  if (Array.isArray(value)) return value.filter((v) => typeof v === "string");
  if (value && typeof value === "object") {
    const posts = (value as { posts?: unknown }).posts;
    if (Array.isArray(posts)) return posts.filter((v) => typeof v === "string");
  }
  return [];
}

const urls = postUrls(parsed);
// A hand-in address is a single post: /<handle>/status/<id>, nothing else.
const pattern = /^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;
const valid = urls.filter((u) => pattern.test(u.trim()));
const unique = [...new Set(valid)];

console.log(`posts listed: ${urls.length}`);
console.log(`posts valid: ${unique.length}`);
for (const url of unique.slice(0, 4)) console.log(url);
if (unique.length > 4) {
  console.error("more than 4 posts listed");
  process.exit(1);
}
