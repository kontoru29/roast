import { mkdirSync, writeFileSync } from "node:fs";

// Write the roast line exactly as given, with no extra text.
const line =
  "My agent has a sword, a fortune teller, and zero memory of what I said five minutes ago. Two heroes, one goldfish.";

const outputPath = "/output/entry.txt";

function writeEntry(text: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync(outputPath, text, "utf8");
}

writeEntry(line);
