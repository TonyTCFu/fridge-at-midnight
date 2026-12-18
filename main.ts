// One Line: The Fridge at Midnight — one line, 221 of 280 characters.
// Consensus raccoon-with-a-mortgage base, escalated past snacking: tonight he brought a chair, so the fridge reads it as moving in.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const fridgeLine =
  "12:47am, Marcus, fourth night running: shredded cheese by the handful, barefoot in my light, eating like a raccoon with a mortgage — and tonight you brought a chair. A chair. You're not snacking anymore. You're moving in.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), fridgeLine, "utf8");
