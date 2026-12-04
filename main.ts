// The One-Sentence Office Joke-Off — make.fun entry
// Writes one original office joke to /output/entry.txt.
// Node 22 stdlib only. No network, no clock, no randomness:
// two runs produce byte-identical output.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// One sentence, one counted incident, one turn: the manager asks for the
// same numbers in three formats, then asks for the numbers again — the
// punchline is that sending everything changed nothing. Original premise,
// not a published office joke and not our 3 Dec office-joke line or its
// waiting-list family; the setup names three formats so the turn lands.
const joke =
  "My manager asked for the numbers as a spreadsheet, a slide deck, and a one-pager, so I sent all three and he replied asking for the numbers.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), joke + "\n", "utf8");
chmodSync(join(outputDir, "entry.txt"), 0o644);
console.log(`wrote entry.txt (${joke.length} chars)`);
