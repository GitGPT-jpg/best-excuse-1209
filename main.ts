import { mkdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
void here;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const line =
  "I left on time, but my GPS whispered 'recalculating' so sadly that I pulled over to apologise to it — and to reconsider everything.";

if (line.length < 1 || line.length > 140) {
  throw new Error(`Entry length ${line.length} outside 1-140`);
}

writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length} chars`);
