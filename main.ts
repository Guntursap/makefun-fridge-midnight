import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line: The Fridge at Midnight — a single sentence, max 280 characters.
// The joke: the narrator claims innocence ("just to prove I wasn't hungry"),
// then immediately betrays himself, eating cold rice standing in the fridge
// light with the shameless dignity of "a raccoon who pays rent" — caught in
// the act, but technically entitled to be there.
const entry: string =
  "I opened the fridge at midnight just to prove I wasn't hungry, then ate cold rice standing in its light like a raccoon who pays rent.";

function validate(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be exactly one line (no newline characters).");
  }
  if (line.trim() !== line || line.length === 0) {
    throw new Error("Entry must be non-empty with no leading/trailing whitespace.");
  }
  if (line.length > 280) {
    throw new Error(`Entry is ${line.length} characters; the limit is 280.`);
  }
  // Exactly one sentence: a single terminal punctuation mark at the end,
  // and no other sentence-ending punctuation inside the line.
  if (!/[.!?]$/.test(line)) {
    throw new Error("Entry must end with sentence punctuation (. ! or ?).");
  }
  const inner: string = line.slice(0, -1);
  if (/[.!?]/.test(inner)) {
    throw new Error("Entry must be exactly one sentence.");
  }
  if (line.includes("  ")) {
    throw new Error("Entry must not contain double spaces.");
  }
  // The line must land on the exact scene the bounty asks for.
  const lower: string = line.toLowerCase();
  if (!lower.includes("fridge") || !lower.includes("midnight")) {
    throw new Error("Entry must mention both the fridge and midnight.");
  }
}

validate(entry);

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");

console.log(entry);
console.log(`(${entry.length} characters)`);
