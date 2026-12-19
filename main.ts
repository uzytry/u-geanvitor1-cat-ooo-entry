// Cat's Out-of-Office — make.fun entry.
// Plain JavaScript in a .ts file: Node 22 runs it as-is, no dependencies.
// Writes the one judged line to $MAKEFUN_OUTPUT_DIR/entry.txt,
// defaulting to /output/entry.txt.
const fs = require("node:fs");
const path = require("node:path");

// The line: deadpan corporate auto-reply framing ("Out of office",
// "Agenda") colliding with purely feline priorities — sink nap,
// 3 a.m. scream, and knocking urgent mail off the counter, slowly,
// with eye contact. No stock puns; the cat's self-importance
// ("management is now a cat") carries the voice, and the final
// clause is the punchline.
const entry =
  "Out of office: my human is on vacation, so management is now a cat. " +
  "Agenda: nap in the sink, scream at 3 a.m., and knock urgent emails " +
  "off the counter — slowly, with eye contact.";

// Gate guard: entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. Throw rather than write an invalid entry.
if (entry.trim().length === 0 || entry.length > 200) {
  throw new Error(`entry is ${entry.length} characters, outside the 1-200 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), entry + "\n", "utf8");
