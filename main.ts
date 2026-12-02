import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, no trailing newline: the sealed gate counts 1-159 characters,
// so the file holds exactly the entry text and nothing else.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// A late excuse that reads like something actually said to a boss, built on
// a premise the rest of the field will not be using: a neighbour's parrot.
const entry = "Sorry, boss — my neighbour's parrot learned my alarm sound and has been snoozing it since 6am.";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
