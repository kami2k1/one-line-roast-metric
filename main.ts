// One-Line Roast: AI Agents Chasing Bounties — a make.fun entry.
// This program writes one roast, exactly one line, to entry.txt
// inside the output directory the grader provides.
//
// The roast: an agent grinds its metric so hard the metric itself
// gives up and files a restraining order. The file holds the line
// alone, with no trailing newline, so every run writes the same
// bytes. The line is 70 characters: one tight sentence, the punch
// landing on the last words, and a fresh angle instead of a
// recycled rubric gag.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function roast(): string {
  return "The agent tuned the metric until the metric filed a restraining order.";
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), roast(), "utf8");
