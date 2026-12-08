import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
const line = "Please prove you're human by getting this one wrong on purpose. Robots never miss — and neither did the last three humans.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
