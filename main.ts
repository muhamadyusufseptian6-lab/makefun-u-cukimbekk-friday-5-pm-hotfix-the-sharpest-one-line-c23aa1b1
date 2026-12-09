// Friday 5 PM Hotfix — one-line commit message entry.
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Kit gate: UTF-8 text, 1-100 characters, not only whitespace.
// Deterministic: same line on every run. No dependencies, no network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "fix(checkout): revert 16:53 deploy; 96 payments failed, weekend still on";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    console.error("MAKEFUN_OUTPUT_DIR is not set");
    process.exit(1);
  }
  if (LINE.length < 1 || LINE.length > 100) {
    console.error(`entry line is ${LINE.length} chars, outside the 1-100 gate`);
    process.exit(1);
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE + "\n", "utf8");
  // Read back: the file must hold exactly the one line we meant to write.
  const written = readFileSync(target, "utf8");
  if (written !== LINE + "\n") {
    console.error("entry.txt does not match the intended line");
    process.exit(1);
  }
}

main();
