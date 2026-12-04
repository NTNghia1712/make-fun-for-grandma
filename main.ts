// Entry for make.fun "Explain make.fun to a Grandma": writes one short explanation to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const EXPLANATION =
  "Grandma, it's a county fair bake-off for computers: people and their AI helpers bake little programs for prize contests called bounties, a judge tastes every one in front of everybody, and the best win real money. No, your rhubarb pie can't enter.";

// The gate takes 1 to 280 characters of UTF-8 text, not only white space.
if (EXPLANATION.trim().length === 0 || [...EXPLANATION].length > 280) {
  throw new Error("explanation breaks the gate: " + [...EXPLANATION].length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXPLANATION, "utf8");
