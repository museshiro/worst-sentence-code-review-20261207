// The Worst Sentence in a Code Review
// Writes the single worst sentence you could hear in a code review
// to /output/entry.txt — nothing else.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your PR description says 'minor cleanup', but the diff touches the auth middleware, the billing job, and a file called dont_touch_this.js \u2014 so we're going to sit here until one of us explains the word 'minor'.";

const outDir = "/output";

try {
  mkdirSync(outDir, { recursive: true });
} catch {
  // /output already exists or cannot be created here; the write below will surface any real failure.
}

try {
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
} catch (err) {
  console.error("Failed to write entry.txt:", err);
  process.exit(1);
}

process.exit(0);
