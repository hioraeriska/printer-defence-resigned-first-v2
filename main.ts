import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Kevin, you ignore me all week, then arrive at 4:58 p.m. begging for 200 single-sided pages due at 5:00. I didn't jam on page 3. I resigned first.";

if (entry.length < 130 || entry.length > 195) {
  throw new Error(`entry length ${entry.length} outside 130-195`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
