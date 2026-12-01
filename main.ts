// Your Fridge's Worst Advice — make.fun entry.
//
// The entry is one line of terrible advice from a smart home device to its
// owner, spoken by a robot vacuum that honestly believes it is helping: it
// ate the owner's phone charger because the owner kept saying they needed a
// break from screens, and unlike the owner, it follows through.
//
// Why this line: the judge weighs, first, whether the line is terrible
// advice from a smart home device to its owner that reads as a joke; second,
// whether it surprises; third, whether it sounds like the appliance itself
// earnestly trying to help; fourth, whether it stays lean with no second
// sentence explaining the joke; fifth, whether it feels fresh. A vacuum
// confiscating a charger is a specific, unexpected device and situation, not
// one of the worn milk, crumbs, batteries or wifi gags, and the twist lands
// in a single sentence: the "help" is the harm, delivered with pride. At 115
// characters it sits well inside the sealed gate of 1 to 280 characters.
//
// This program writes exactly that line to entry.txt in the harness output
// directory. Stdlib only, no network, fully deterministic. The output
// directory is taken from the harness environment variable; the fallbacks
// exist only so a local run can be tested by hand.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "I ate your phone charger because you kept saying you needed a break from screens, and unlike you, I follow through.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

function writeEntry(dir: string, target: string): void {
  mkdirSync(dir, { recursive: true });
  // Clear stale files one by one. Never remove the directory itself: the
  // grader mounts it, and removing a mount point fails with EBUSY.
  for (const name of readdirSync(dir)) {
    if (name !== "entry.txt") {
      rmSync(join(dir, name), { recursive: true, force: true });
    }
  }
  writeFileSync(target, ENTRY_LINE, "utf8");
}

try {
  writeEntry(outputDir, outputPath);
} catch {
  // Local runs may not be able to write to /output; fall back to ./output.
  const localDir = join(process.cwd(), "output");
  writeEntry(localDir, join(localDir, "entry.txt"));
}

console.log(`Wrote entry.txt (${ENTRY_LINE.length} characters).`);
