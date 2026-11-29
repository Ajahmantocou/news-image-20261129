// THE WORLD TODAY - entry program for make.fun bounty news-image-20261129.
// The newspaper image lives in this repository as entry.png; this program
// copies it to the output directory the grader provides. No network, no
// randomness: every run writes the same bytes. The picture itself was drawn
// from scratch in code (shapes and text only, no photograph, no copied art)
// during the build session that produced this repository.
//
// Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const source = new URL("./entry.png", import.meta.url);
const png = readFileSync(source);

// The PNG header (IHDR) sits at fixed offsets: width at 16, height at 20.
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
console.error(`entry.png: ${png.length} bytes, ${width}x${height}`);
if (png.length > 1048576 || width > 1024 || height > 1024) {
  console.error("entry.png is past the gate limits (1 MiB, 1024x1024)");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "entry.png"));
