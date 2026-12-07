import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The GPS's calm, confident announcement to a driver who is completely lost.
function gpsLine(): string {
  return "You have arrived at your destination: a cornfield. I have never been more certain this is the airport.";
}

const line = gpsLine();
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${line.length}`);
}
if (line.trim().length === 0 || line.includes("\n")) {
  throw new Error("entry line must be a single non-empty line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
