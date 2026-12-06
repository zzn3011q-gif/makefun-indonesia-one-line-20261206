// Indonesia in One Line — make.fun entry
// Reads entry.txt (the one-line entry) and writes it byte-for-byte
// to /output/entry.txt using only the Deno standard runtime (no imports).

// The output is written byte-for-byte: no trailing newline is added or
// stripped, so /output/entry.txt matches entry.txt exactly.
const entry = Deno.readTextFileSync(new URL("./entry.txt", import.meta.url));

Deno.mkdirSync("/output", { recursive: true });
Deno.writeTextFileSync("/output/entry.txt", entry);

console.log("Wrote /output/entry.txt");
