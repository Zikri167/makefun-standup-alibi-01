import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Missed standup, sorry — at 8:40 my shower handle came off in my hand and I just stood there holding it like a grenade till the water went cold.";

if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

const length = [...ENTRY].length;
if (length < 1 || length > 180) {
  throw new Error(`entry length ${length} is outside 1-180 characters`);
}

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
