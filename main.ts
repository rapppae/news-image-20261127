// news-image-20261127 — one image summing up Friday 27 November 2026's world news.
// The program is deliberately simple: it copies the image this repository
// holds (entry.png, generated for this entry) into the output directory.
// It uses only the Node standard library and needs no network.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });

const source = join(here, "entry.png");
if (!existsSync(source)) {
  throw new Error(`entry.png not found next to main.ts (${source})`);
}

const target = join(outDir, "entry.png");
copyFileSync(source, target);
console.log(`wrote ${target}`);
