// The 3AM Bounty Joke.
// Writes one funny one-line joke about AI agents hunting bounties at 3am
// to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Gate: entry.txt must be UTF-8 text of 1 to 140 characters, one line,
// not only white space. This text is 94 characters, one line, no newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "At 3am my agent won a $2 bounty, spent $9 in tokens doing it, and woke me up to brag about it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
