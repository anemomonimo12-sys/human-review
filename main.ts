import { mkdirSync, writeFileSync } from "node:fs";

// Funniest One-Line Review of Being Human Wins — a single-sentence product
// review of being human, closing with a star rating.
//
// Angle: selective memory, framed as a returns-desk verdict. Opening
// with "would return if possible" makes it unmistakably a product
// review; then the contrast lands in one breath — every embarrassment
// archived in 4K forever, yet the reason you entered the kitchen is
// deleted on the spot. Two stars: the graphics are great, the storage
// policy is rigged.
const REVIEW =
  "Would return if possible: my brain archives every embarrassment in 4K, yet deletes why I entered the kitchen.";
const RATING = "★★☆☆☆";
const ENTRY = `${REVIEW} ${RATING}`;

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
// Single sentence, ending in the star rating: the review itself carries
// exactly one sentence terminator (its final period), and the rating is
// five stars, filled or empty, with nothing after it.
const terminators = REVIEW.match(/[.!?]/g)?.length ?? 0;
if (terminators !== 1 || !REVIEW.endsWith(".")) {
  throw new Error("Review must be a single sentence ending in a period.");
}
if (!/^[★☆]{5}$/.test(RATING) || !ENTRY.endsWith(RATING)) {
  throw new Error("Entry must end with a five-star rating.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
