// Office Artifacts: The One-Line Placard Contest — u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2
// Writes exactly one museum placard line (144 chars) to /output/entry.txt.
// Gate: /output/entry.txt must be UTF-8, 1-180 chars, not whitespace-only.
// The line below is 144 chars — inside the gate with 36 to spare — and has
// no trailing newline, so the file is exactly the placard, byte for byte.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Shredder, c. 1994, steel teeth. Confessional of the paper age; sins fed in whole emerged as confetti, absolved and unreadable. Donated by Legal.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
