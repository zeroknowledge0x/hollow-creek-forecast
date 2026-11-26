// Deadpan Forecasts for Cities That Do Not Exist - deterministic entry.
// One forecast line for an invented city, written to /output/entry.txt.
// The joke: the moon is treated as a poorly parked driver causing a routine
// traffic delay, so the broadcast closes with an ordinary commuter advisory.
// No clock, no network, no randomness: two runs must produce identical bytes.
import * as fs from "node:fs";

const FORECAST =
  "Hollow Creek: overcast, 11 degrees, winds light. At dusk the moon pulls into the left lane to ask for directions; drivers should allow extra time.";

const chars = Array.from(FORECAST);
if (chars.length < 1 || chars.length > 160) {
  throw new Error("forecast must be 1 to 160 characters");
}
if (FORECAST !== FORECAST.trim()) {
  throw new Error("forecast must not carry outer whitespace");
}
if (/[\r\n]/.test(FORECAST)) {
  throw new Error("forecast must be a single line");
}
if (Buffer.byteLength(FORECAST, "utf8") > 640) {
  throw new Error("forecast exceeds the byte budget");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outDir + "/entry.txt", FORECAST, "utf8");
