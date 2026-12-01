// One-Line Language Roast — make.fun entry
// Writes a single roast line (<= 160 chars) about one programming
// language to the harness output file, /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The roast itself. Target: Rust, whose compiler errors are famously
// long, courteous, and footnoted like an academic review — so being
// rejected by rustc feels less like a compile error and more like
// having a paper bounced by reviewers.
const LINE =
  "Rust's compiler rejects your code so politely, with footnotes and suggested readings, that getting owned feels peer-reviewed.";

// The harness grades /output/entry.txt; OUTPUT_DIR is honoured when
// the runner provides one, otherwise the documented path is used.
function outputDir(): string {
  const fromEnv = process.env.OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

// Write the line exactly once, with no trailing newline, so the file
// the gate measures is the line and nothing else. The output folder
// itself is never removed (it may be a mount point); it is only
// created when missing and then written into.
function main(): void {
  if (LINE.length < 1 || LINE.length > 160) {
    throw new Error(`roast line must be 1..160 chars, got ${LINE.length}`);
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
  console.log(LINE);
}

main();
