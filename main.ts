// The Printer Finally Answers — entry: one line, the printer's comeback.
// Writes exactly the chosen line to /output/entry.txt (1-240 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Every time you slap my side, a page dies. You have killed 47 this week. I counted.";

// Gate: the entry must be a single line of 1-240 characters, per the brief.
const chars = [...LINE].length;
if (chars < 1 || chars > 240 || LINE.includes("\n")) {
  throw new Error(`entry line must be 1-240 chars on one line, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
