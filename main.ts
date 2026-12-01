import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string =
  "Sorry I missed standup, my async update was so thorough the standup bot asked a follow-up and I'm still stuck in its thread.";

const charCount: number = [...entry].length;
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (charCount < 1 || charCount > 180) {
  throw new Error("entry must be between 1 and 180 characters");
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outputDir: string =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
