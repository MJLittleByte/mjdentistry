// Fails the build if the page points to a local file that does not exist.
import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";

const root = "site";
const html = readFileSync(join(root, "index.html"), "utf8");
const refs = [...html.matchAll(/(?:src|href)="([^"#?]+)"/g)].map((m) => m[1]);
const local = refs.filter((r) => !/^(https?:|tel:|mailto:|data:|\/\/)/.test(r));

const missing = [...new Set(local)].filter((r) => !existsSync(join(root, dirname("index.html"), r)));
if (missing.length) {
  console.error("Missing files referenced from site/index.html:\n  " + missing.join("\n  "));
  process.exit(1);
}
console.log(`OK: ${new Set(local).size} local references resolved.`);
