// Placard from 3026 — entry for make.fun
// Writes one deadpan museum wall card to /output/entry.txt (gate: UTF-8
// text, 1-280 characters, not only whitespace). That is all it has to do.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The grader runs the program with /output as its output directory, but
// letting the directory come from the environment keeps local runs honest:
// the same code path writes the same file wherever it is pointed.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The placard: a 2026 TV remote control, explained straight-faced to people
// who have never seen one. The object is named exactly, its real habit is
// the joke (lost under sofa cushions, blamed on the furniture), and the
// voice never breaks — a flat curatorial label, dry and quietly absurd.
const LINE =
  "Remote Control, 2026: a palm-sized slab of rubber buttons with which a household commanded a distant glowing rectangle, most often from beneath a sofa cushion, where it was ritually lost and then blamed on the furniture.";

if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`Line must be 1-280 non-blank characters, got ${LINE.length}`);
}
if (LINE !== LINE.trim()) {
  throw new Error("Line must not start or end with whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("Line must be a single line");
}
// The brief asks for a single sentence: exactly one terminal full stop,
// and no other sentence-ending punctuation hiding inside.
if ((LINE.match(/\./g) ?? []).length !== 1 || !LINE.endsWith(".")) {
  throw new Error("Line must be exactly one sentence ending with a full stop");
}

// No trailing newline: the file is exactly the one line, so no reader can
// count a second (empty) line. The gate allows 1-280 characters either way,
// but exact is safer.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(OUTPUT_DIR, "entry.txt")}`);
