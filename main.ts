// Save the Burnt Rice: A Three-Step Kitchen Rescue — make.fun entry. Writes $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Zero dependencies, no network, deterministic.
// Writer notes: character gate checked before the file is written,
// keeping all three rescue steps inside one short entry.
// Local runs use MAKEFUN_OUTPUT_DIR for byte-identical checks.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { entry } from "./entry.ts";

const MAX_CHARS = 280;
const chars = [...entry].length;
if (chars < 1 || chars > MAX_CHARS) throw new Error(`entry length ${chars} outside 1-${MAX_CHARS}`);
if (entry.trim().length === 0) throw new Error("entry is only whitespace");
if (/https?:|www\./i.test(entry)) throw new Error("entry must not contain links");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
