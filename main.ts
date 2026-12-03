// Adulthood, Reviewed in One Sentence — make.fun entry
// Writes exactly one file: <output>/entry.txt containing a single
// one-sentence store review of being an adult. Deterministic: the same
// fixed text on every run, no randomness, no clock, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Would not recommend: adulthood's wildest Friday night is falling asleep on the sofa before nine.";

// Sealed-scorer gate, checked before writing so a bad entry fails loudly
// instead of scoring 0: UTF-8, 1-160 chars, non-whitespace, one sentence,
// at most 25 words, single line, no links.
const words = ENTRY.trim().split(/\s+/);
if (
  ENTRY.length < 1 ||
  ENTRY.length > 160 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n") ||
  words.length > 25 ||
  /https?:\/\//.test(ENTRY)
) {
  throw new Error("entry violates the competition gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
