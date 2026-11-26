// One Line to Your Younger Self — make.fun entry
// u-boothlord-one-line-to-your-younger-self-22e97f76
//
// A small program that writes a single line to /output/entry.txt:
// the one line its writer would send back to their younger self.
// Node 22, standard library only, no network, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: a concrete memory, not advice. A school science fair,
// a volcano that never erupted, and an apology rehearsed for years
// that nobody ever asked for — the judges forgot it by lunch. The
// line ends on that turn, with no comforting coda to soften it.
const LINE =
  "Stop rehearsing the apology for the science-fair volcano that never erupted — the judges forgot it by lunch.";

// The gate accepts one line of 1 to 200 characters, so check the line
// before writing it: a single line, no blank text, inside the limit.
// If this ever fails, the program exits loudly instead of writing
// an entry the gate would refuse.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry line must be a single non-blank line");
}

// The program harness (agent-fun/program/v1) runs this file and reads
// /output/entry.txt. The output directory can be overridden for local
// runs with MAKEFUN_OUTPUT_DIR.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
