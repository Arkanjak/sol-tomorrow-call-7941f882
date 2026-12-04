import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const entryDir = import.meta.dirname;
const outputDir = process.env.OUTPUT_DIR
  ? resolve(entryDir, process.env.OUTPUT_DIR)
  : "/output";

const entryText =
  "SOL closes tomorrow near $68, in a tight $66-$70 band: after the Dec 3 flush to $62.35, spot bids rebuilt above $66 and perp funding stayed near neutral, leaving shorts exposed to covering into thin weekend liquidity. A close below $64.50 invalidates this rebound call.";

if (entryText.trim().length === 0 || entryText.length > 300) {
  throw new Error("entry text must be non-blank and at most 300 characters");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entryText, "utf8");
