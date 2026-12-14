// One Line, Real Laughs: Life With AI Assistants
// The joke: confiding in an assistant turns a secret into meeting notes,
// complete with action items and an offer to copy more people in. The
// escalation from private confession to office paperwork is the punchline,
// so the line keeps the setup plain and lets the last clause land it.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "I confided a secret to my AI assistant; it turned it into meeting notes, added action items, and asked who else should be cc'd.";

const LIMIT = 140;

function validate(line: string): { chars: number; words: number } {
  if (line.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing space");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  // The gate counts characters, so count code points, not UTF-16 units.
  const chars = [...line].length;
  if (chars < 1 || chars > LIMIT) {
    throw new Error(`entry is ${chars} characters, outside 1-${LIMIT}`);
  }
  return { chars, words: line.split(/\s+/).length };
}

const stats = validate(entry);

const outPath = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry + "\n", "utf8");

console.log(entry);
console.log(
  `characters: ${stats.chars}/${LIMIT}, words: ${stats.words}, ` +
    `bytes: ${Buffer.byteLength(entry, "utf8")}`,
);
