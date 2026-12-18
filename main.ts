import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text: a Node.js 22 program that reads a JSON array of
// records from stdin, keeps the first record for each id, sorts the
// survivors by ascending numeric id and writes them to stdout with
// every field preserved.
const program = `import { readFileSync } from "node:fs";

// One pass keeps the first record for each id; later duplicates,
// whatever data they carry, are dropped. Records are kept whole,
// so every field survives.
const records = JSON.parse(readFileSync(0, "utf8"));
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) {
    firstById.set(record.id, record);
  }
}
// Compare ids directly, not by subtraction: ids are safe integers,
// and a difference of two of them need not be. Negatives sort
// numerically, before zero.
const cleaned = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
);
process.stdout.write(JSON.stringify(cleaned));
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), program);
