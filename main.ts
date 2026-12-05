// The Excuse You Blurt Out After Wiping Production
// Entry for https://make.fun/c/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae
// Writes one original line (max 140 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Good news: the migration ran perfectly. Bad news: it ran on production, the backup is from Tuesday, and the replica was just for show.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
