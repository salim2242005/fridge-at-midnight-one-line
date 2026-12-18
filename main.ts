import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I opened the fridge at midnight and the leftovers called an emergency meeting: apparently I only visit when I'm too tired to cook and too awake to be trusted with decisions.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
