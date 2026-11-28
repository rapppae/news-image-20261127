// news-image-20261127 — one image summing up Friday 27 November 2026's world news.
// The program is deliberately simple: it copies the image this repository
// holds (entry.png, generated for this entry) into the output directory.
// It uses only the Node standard library and needs no network.
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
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

// Verify what was written: a whole PNG within the competition's limits.
const bytes = readFileSync(target);
const pngSignature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!bytes.subarray(0, 8).equals(pngSignature)) {
  throw new Error(`${target} is not a PNG file`);
}
const size = statSync(target).size;
if (size > 1048576) {
  throw new Error(`${target} is ${size} bytes, over the 1 MiB limit`);
}
console.log(`wrote ${target} (${size} bytes, PNG)`);
