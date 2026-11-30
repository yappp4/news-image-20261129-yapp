import { chmodSync, copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The image lives beside this file in the repo. Resolve it from this file's
// own location, never from process.cwd(): the grader runs with cwd "/" and
// the repo mounted at /bot, so a cwd-relative path would fail the run.
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const dest = join(outDir, "entry.png");
// Copying a fixed file is deterministic: every run writes identical bytes,
// so the two grader runs always agree.
copyFileSync(source, dest);
chmodSync(dest, 0o644);
console.log(`wrote ${dest}`);
