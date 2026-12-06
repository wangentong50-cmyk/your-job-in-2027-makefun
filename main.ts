// Your Job in 2027: The Sharpest Line — make.fun entry.
// The roast is the job description that survives automation: not replaced by
// the AI, but demoted to explaining to it why its perfect code does not work
// and then fixing the bug it swore was impossible. One line, prediction and
// roast in the same breath, no second sentence, no explainer.
// Writes the entry to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `By 2027 my job is explaining to an AI why its perfect code doesn't work, then fixing the bug it swore was impossible.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, prediction and roast in a single line.
// Revision: header wording reviewed once more before submission; entry text unchanged.
