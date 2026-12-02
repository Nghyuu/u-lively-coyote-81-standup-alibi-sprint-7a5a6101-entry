// Standup Alibi Sprint — entry 2
// Writes a single original one-line excuse for missing the morning
// standup meeting to $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// Rules honoured:
// - MAKEFUN_OUTPUT_DIR must be set; no fallback directory is used.
// - The output directory is never deleted and never bare-chmodded.
// - Only the entry file itself is chmodded (0644).
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My smart lock updated overnight, decided my fingerprint was a stranger, and locked me out of my own flat in my slippers.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE + "\n", "utf8");
try {
  chmodSync(entryPath, 0o644);
} catch {
  // Best effort only; a failed chmod must not fail the run.
}
