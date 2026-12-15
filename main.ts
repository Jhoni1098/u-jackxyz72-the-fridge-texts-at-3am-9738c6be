// The Fridge Texts at 3AM — one dry, needy, observant line.
// Revised for specificity: the handful-of-cheese ritual everyone denies,
// the spinach quietly becoming soup, and a needy sign-off instead of a nag.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "3:07am. you've opened me four times, eaten cheese by the handful, and called it 'just looking.' the spinach is soup now. I love you, but close me.";

function validate(text: string): void {
  if (text.trim().length === 0) throw new Error("entry is blank");
  if (text.length < 1 || text.length > 160)
    throw new Error(`entry is ${text.length} chars, gate is 1-160`);
  if (text.includes("\n")) throw new Error("entry must be one line");
}

validate(line);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
console.log(`wrote ${line.length} chars: ${line}`);
