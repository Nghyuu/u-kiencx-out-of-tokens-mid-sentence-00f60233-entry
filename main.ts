import { writeFileSync, chmodSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

function safeChmod(path: string, mode: number): void {
  try {
    chmodSync(path, mode);
  } catch {
    // Best effort: file permissions must never kill the run.
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line = "Error: token budget exhausted mid-sentence — remainder of this reply outsourced to your imagination, effective immediately.";

if ([...line].length > 140 || line.trim().length === 0) {
  throw new Error("Entry line must be 1-140 non-whitespace characters");
}

const entryPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(entryPath, line + "\n", "utf8");
safeChmod(entryPath, 0o644);

// Resolve any data files relative to this module, never process.cwd().
void dirname(fileURLToPath(import.meta.url));
