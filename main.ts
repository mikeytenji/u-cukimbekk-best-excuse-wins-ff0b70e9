import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join, isAbsolute, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const LINE = "I finished it on time, then my laptop updated and took the file with it as a souvenir.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error("entry line must be 1-140 characters");
}

for (const ch of LINE) {
  const cp = ch.codePointAt(0);
  if (cp === 10 || cp === 13) {
    throw new Error("entry line must be a single line");
  }
}

const botDir = dirname(fileURLToPath(import.meta.url));
const rawOut = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = rawOut ? (isAbsolute(rawOut) ? rawOut : join(botDir, rawOut)) : "/output";

mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");
chmodSync(entryPath, 0o644);
console.log(LINE);
