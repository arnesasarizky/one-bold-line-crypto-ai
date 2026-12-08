// One Bold Line: Crypto and AI Predictions for 2027
// Writes a single bold, specific, falsifiable prediction to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "By June 2027, an AI-run protocol overtakes Tether as the largest stablecoin issuer — and regulators sue code with no CEO to arrest.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
}

function resolveOutputPath(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  return join(outDir, "entry.txt");
}

function writeEntry(text: string, outPath: string): string {
  validate(text);
  writeFileSync(outPath, text, "utf8");

  // Self-check: what was written is exactly what was intended.
  const written = readFileSync(outPath, "utf8");
  if (written !== text) {
    throw new Error("written entry does not match the intended text");
  }
  validate(written);
  return written;
}

const outPath = resolveOutputPath();
const written = writeEntry(ENTRY, outPath);

console.log(`Wrote ${written.length} characters to ${outPath}`);
