// Indonesia in One Line — make.fun entry
// Reads entry.txt (the one-line entry) and writes it byte-for-byte
// to /output/entry.txt using only the Node standard library.
// (Node 22 port: the original used Deno APIs, which the grader does not run.)
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The output is written byte-for-byte: no trailing newline is added or
// stripped, so /output/entry.txt matches entry.txt exactly.
const entry = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "entry.txt"));

// The harness points here with MAKEFUN_OUTPUT_DIR; fall back to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry);
// Grader reads /output as another user: the file must be world-readable
// no matter what umask the run has (locally this came out 660 once).
chmodSync(join(outDir, "entry.txt"), 0o644);

console.log("Wrote /output/entry.txt");
