import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The GPS announces surrender with the precision it never gave the route.
const ENTRY = "Destination reached: the inevitable result of your last seven turns.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
