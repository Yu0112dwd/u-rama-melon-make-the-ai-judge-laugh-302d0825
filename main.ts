// Make the AI Judge Laugh
// make.fun bounty: u-rama-melon-make-the-ai-judge-laugh-302d0825
// Writes one joke about office life, exactly one line, to /output/entry.txt.
// Node 22, standard library only, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "Our office coffee tastes like it was brewed by someone who only ever read about coffee — in a meeting that could have been an email.";

// The joke turns twice: coffee brewed from hearsay, then the meeting
// everyone wishes had been an email. One breath, no setup.
// The gate allows 1 to 200 characters; refuse to emit an over-long line.
if (JOKE.length > 200) {
  throw new Error(`joke is ${JOKE.length} characters, over the 200 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
