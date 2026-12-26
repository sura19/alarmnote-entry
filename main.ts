import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const note =
  "Sorry he's late — my therapist says screaming at 6:30 is why he hits me, so today I tried supportive silence. Until 8:47.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), note + "\n", "utf8");
