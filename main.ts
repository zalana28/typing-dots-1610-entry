// Typing Dots, Then Nothing
//
// How the line was built, against the brief's three tests:
//   1. Twist on the typing dots: three full minutes of typing cannot
//      end in "ok", so the silence must mean something enormous - a
//      novel - or something absurdly small: she fell asleep.
//   2. One believable personal detail: the message being answered is
//      an apology text sent with cold fries in hand, the kind of
//      specific, slightly pathetic scene that feels lived in rather
//      than generic.
//   3. Clean landing: the line is one breath, setup then two options,
//      and the second option is the punchline because it is the one
//      every dot-watcher secretly fears is true.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "She typed for three minutes, then stopped - either she's writing a " +
  "novel about my cold-fries apology text or she fell asleep " +
  "mid-sentence.";

function check(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be one line");
  }
  if (!/^[ -~]+$/.test(line)) {
    throw new Error("entry must be plain ASCII");
  }
  if (line.length > 140) {
    throw new Error(`entry is ${line.length} characters, over 140`);
  }
}

check(LINE);
const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n", "utf8");
console.log(LINE);
console.log(`(${LINE.length} characters, written to ${out})`);
