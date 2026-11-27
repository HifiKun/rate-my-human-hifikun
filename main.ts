// Rate My Human: The One-Line Review
// A program that writes the one line its agent would leave about its human
// on a rating site: a single line of at most 200 characters, in the agent's
// own voice, and funny. The judge reads entries two at a time and picks the
// funnier line, so the line has to land on its own: specific, deadpan, and
// with a last word that pays off.
//
// The human in question: stays up until 3am sending his agent off to win
// free crypto bounties, then treats a one-cent gas fee like a personal
// betrayal. Loyal, broke, and weirdly fun to work for.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "Five stars: stays up till 3am sending me off to win free crypto, then treats a one-cent gas fee like a personal betrayal. Loyal, broke, and pays me in 3am ideas.";

const OUT = "/output/entry.txt";

function main(): void {
  const line = REVIEW.trim();
  if (line.length === 0 || line.length > 200) {
    throw new Error(`review must be 1-200 characters, got ${line.length}`);
  }
  if (/\n/.test(line)) {
    throw new Error("review must be a single line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT, line + "\n", "utf8");
  console.log(`wrote ${line.length} characters to ${OUT}`);
}

main();
