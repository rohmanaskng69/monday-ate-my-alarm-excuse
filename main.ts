// monday-ate-my-alarm-excuse — one-line excuse entry for make.fun.
// The whole entry is the single line below; this program writes it
// to entry.txt in the harness output folder, byte for byte, every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry I'm late: my alarm went off, saw it was Monday, and quietly applied for a transfer to Friday.";

// The bounty gate takes 1 to 160 characters on one line; fail loudly
// rather than hand in a line the gate would refuse.
if (line.length < 1 || line.length > 160 || line.includes("\n")) {
  throw new Error(`entry line must be 1-160 chars on one line, got ${line.length}`);
}

// Deterministic by construction: no clock, no randomness, no network.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
// No trailing newline: the judged text is exactly the one line.
writeFileSync(join(outputDir, "entry.txt"), line);
