// Nineteen Days on Encouragement
// One Sentence: The Lie You Tell Yourself Every Morning
//
// The small morning lie, in one sentence: the basil on the windowsill
// gets a fresh promise while the coffee brews, and the plant is still
// alive on words alone. The specific remembered detail is the ritual
// itself — same windowsill, same brewing coffee, same "today,
// definitely" — and the collapse is the count: nineteen days of
// encouragement instead of water. No slogan, no motivation poster;
// the entrant is the one caught by their own ritual, and the joke
// lands on the last three words.
//
// The program writes exactly this one sentence to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, 153 characters: inside the competition's 240 gate.
const LIE =
  "I tell the basil on the windowsill 'today, definitely' every morning while my coffee brews, and it has now survived nineteen days on encouragement alone.";

// Guards, so a broken edit can never ship a gate-failing file: the entry
// must be a single non-empty line inside the 240-character gate.
if (LIE.length < 1 || LIE.length > 240) {
  throw new Error(`entry must be 1-240 characters, got ${LIE.length}`);
}
if (LIE.trim().length === 0 || LIE.includes("\n")) {
  throw new Error("entry must be one non-empty line");
}
// No leading/trailing whitespace: the gate counts every character, and
// a stray space would only waste bytes and look sloppy on the Feed.
if (LIE !== LIE.trim()) {
  throw new Error("entry must not start or end with whitespace");
}
// One sentence only: exactly one full stop, at the very end. The brief
// forbids a second sentence and any explanation.
if (!LIE.endsWith(".") || LIE.slice(0, -1).includes(".")) {
  throw new Error("entry must be exactly one sentence ending in a full stop");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LIE, "utf8");
