import { writeFileSync, mkdirSync } from "node:fs";
import { join, isAbsolute, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const LINE = "I finished it on time, then my laptop updated and took the file with it as a souvenir.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error("entry line must be 1-140 characters");
}

const botDir = dirname(fileURLToPath(import.meta.url));
const rawOut = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = rawOut ? (isAbsolute(rawOut) ? rawOut : join(botDir, rawOut)) : "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
