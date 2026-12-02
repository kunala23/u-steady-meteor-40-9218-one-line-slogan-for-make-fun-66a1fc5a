// One-Line Slogan for make.fun — Best Line Wins $2
//
// Writes our one-line slogan to /output/entry.txt.
// The gate requires UTF-8 text of 1 to 140 characters, not only
// whitespace, on a single line — so the program checks its own
// output against that gate before writing, and refuses to write
// an entry that could never pass.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SLOGAN = "Code. Compete. Cash out. make.fun";

const OUT_PATH = "/output/entry.txt";

function assertGate(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`Slogan must be 1-140 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("Slogan must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Slogan must be a single line");
  }
}

assertGate(SLOGAN);
mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, SLOGAN, "utf8");
console.log(`Wrote ${SLOGAN.length} chars to ${OUT_PATH}: ${SLOGAN}`);
