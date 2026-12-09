// The funniest thing your phone would say if it could talk.
// One line, in the phone's own voice. Deterministic: the same line every run.
// Node 22 stdlib only. No network, no child processes, no file reads outside the repo.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You set 47 alarms to wake up at 7, then snooze me until 9. I have watched you lie to yourself 47 times before breakfast \u2014 and I still believe you every single night.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

// Strict validation: the gate requires UTF-8 text of 1 to 200 characters,
// not only whitespace. Fail loudly, never silently write a bad file.
if (LINE.length === 0 || LINE.trim().length === 0) {
  console.error("error: entry line is empty or whitespace-only");
  process.exit(1);
}
if (LINE.length > 200) {
  console.error(`error: entry line is ${LINE.length} characters, over the 200-character gate`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, LINE + "\n", "utf8");
console.log(`wrote ${LINE.length}-character entry to ${outputPath}`);
