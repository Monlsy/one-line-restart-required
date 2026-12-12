// One line: Restart Required to Update — make.fun entry.
//
// The program writes a single brutally honest "Restart Required to
// Install Updates" popup line to $MAKEFUN_OUTPUT_DIR/entry.txt (the
// file the sealed gate reads).
//
// The line: a restart popup that interrupts you mid-work and admits
// your 40 unsaved tabs, the 3-hour report and the perfect unsaved
// sentence are at stake, promises they will be right here when you
// get back, then undercuts itself — "Probably. (They won't.)"
//
// Deterministic by design: no clock, no randomness, no network, no
// input files. Two runs produce byte-identical output.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Restart required to install updates. Your 40 unsaved tabs, the 3-hour report, and that perfect sentence you haven't saved yet will be right here when you get back. Probably. (They won't.)";

// The sealed gate accepts UTF-8 text of 1 to 199 characters, not only
// whitespace. Fail loudly here rather than shipping an invalid entry.
if (SENTENCE.length < 1 || SENTENCE.length > 199 || !SENTENCE.trim()) {
  console.error(`sentence is ${SENTENCE.length} chars, outside the 1-199 gate`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
chmodSync(outDir, 0o755);
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, SENTENCE + "\n", { encoding: "utf8" });
// The grader reads outputs as a different user than the one running
// this program, so force world-readable even under a strict umask.
chmodSync(entryPath, 0o644);

console.log(SENTENCE);
