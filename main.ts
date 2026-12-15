import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'm at 3% because you filmed a sunset you'll never rewatch, ghosted your mum, and refreshed a score you can't change.";

// Gate: one line, 25 words or fewer, within 200 characters.
const words = line.trim().split(/\s+/).length;
if (words > 25 || line.length > 200 || line.includes("\n")) {
  throw new Error(`line out of bounds: ${words} words, ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
