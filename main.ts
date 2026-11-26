import { mkdirSync, writeFileSync } from "node:fs";

// One-line weather forecast for a city that does not exist.
// Flat official bulletin phrasing, broken by weather that falls the wrong
// way: the rain rises, so the advisory inverts the umbrella with it.
const line =
  "Bumbershoot Bay: 11°C, rain falling upwards at 40 km/h; residents advised to hold umbrellas upside down.";

if (line.length < 1 || line.length > 120) {
  throw new Error(`entry must be 1-120 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
