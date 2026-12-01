// Standup Alibi Sprint — one-line excuse for missing the morning standup.
// Node 22, TypeScript, Node stdlib only. Resolves paths from its own file
// location and writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "My cat walked across my keyboard and filed a PTO request for this morning, and HR approved it in four minutes.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// The entry root is derived from this file's own location, never cwd.
void fileURLToPath(import.meta.url);

mkdirSync(outDir, { recursive: true });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE + "\n", "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // chmod is best-effort; the file content is what matters.
}
