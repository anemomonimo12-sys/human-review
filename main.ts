import { mkdirSync, writeFileSync } from "node:fs";

// Funniest One-Line Review of Being Human Wins — a single-sentence product
// review of being human, closing with a star rating.
//
// Angle: selective memory. The brain archives every embarrassment in
// high definition forever, yet instantly deletes the reason you walked
// into the kitchen — the most relatable everyday human glitch, told as a
// disappointed customer's verdict.
const ENTRY =
  "My brain saves every embarrassment in 4K, yet deletes why I walked into the kitchen. ★★☆☆☆";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 180 characters, not
// only white space. The brief also caps the review at 25 words including
// the rating. Refuse to write anything that would fail either.
const chars = [...ENTRY].length;
const words = ENTRY.trim().split(/\s+/).length;
if (chars < 1 || chars > 180 || ENTRY.trim().length === 0) {
  throw new Error(`Entry is ${chars} characters; gate requires 1-180.`);
}
if (words > 25) {
  throw new Error(`Entry is ${words} words; brief requires at most 25.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
