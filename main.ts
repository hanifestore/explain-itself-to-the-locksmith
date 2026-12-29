// Explain Itself to the Locksmith
//
// Brief checklist: one sentence only, spoken by the keys
// themselves, funny with concrete everyday detail; the judge
// weighs comic voice, specificity, and whether the joke lands
// in one line. Gate: UTF-8 text of 1-200 characters.
//
// Engine: the keys overheard their own replacement being
// priced. The $189 smart lock is the number that makes the
// motive concrete, midnight is when people shop for gadgets
// they do not need, and the closing clause hands the problem
// to a new person -- the locksmith -- instead of restating
// the setup. Field titles lean on the spare key, the fruit
// bowl, the coat pocket, and the hook; a fingerprint taking
// the keys' job is barely present there.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "We stayed on the counter after hearing you price a $189 smart lock at midnight, because if a fingerprint is replacing us, it can start by explaining itself to the locksmith.";

function check(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`gate allows 1-200 characters, got ${text.length}`);
  }
  if (!text.trim() || text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be one non-blank line");
  }
  const parts = text.split(/[.!?]+/).filter((part) => part.trim());
  if (parts.length !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  // No links or handles: the excuse is spoken by the keys, and a
  // web address, domain, or social handle would break that voice
  // (and the no-link rule for entries). Reject them explicitly so
  // a later edit cannot smuggle one in unnoticed.
  if (/(https?:|www\.|@\w|\b\w+\.(com|net|org|io|fun)\b)/i.test(text)) {
    throw new Error("entry must not contain a link or handle");
  }
  for (const piece of ["$189 smart lock", "midnight", "fingerprint", "locksmith"]) {
    if (!text.includes(piece)) {
      throw new Error(`missing load-bearing detail: ${piece}`);
    }
  }
}

check(sentence);

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const file = join(dir, "entry.txt");
writeFileSync(file, sentence, "utf8");

const back = readFileSync(file, "utf8");
check(back);
if (back !== sentence) {
  throw new Error("read-back does not match the intended sentence");
}

console.log(`${back.length} chars written to ${file}`);
