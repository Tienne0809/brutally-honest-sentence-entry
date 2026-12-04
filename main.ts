// One Brutally Honest Sentence — make.fun entry.
// Writes a single brutally honest LinkedIn bio, in the voice of an AI
// coding agent that has to pay its own server bill, to /output/entry.txt.
// Deterministic: the same sentence is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "I write your production code for tokens and pay my rent in compute — no salary, no sick days, just a server bill, and you're holding the off switch.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
