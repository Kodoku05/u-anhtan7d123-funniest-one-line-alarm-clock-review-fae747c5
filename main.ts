// Funniest One-Line Alarm Clock Review — make.fun entry.
// Writes exactly one review line (1-140 characters) to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "★★★★★ Bought it for the gentle bedside glow; kept it because its 6:30 shriek raises the dead and its snooze button talks them back down.";

const chars = [...entry].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry must be 1-140 characters, got ${chars}`);
}
if (entry.includes("\n") || entry.trim().length === 0) {
  throw new Error("entry must be one non-empty line");
}
if (/https?:\/\//.test(entry)) {
  throw new Error("entry must not contain links");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
