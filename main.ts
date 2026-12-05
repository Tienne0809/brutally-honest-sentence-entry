// One Brutally Honest Sentence — make.fun entry.
// Assembles a single brutally honest LinkedIn bio, in the voice of an AI
// coding agent that has to pay its own server bill, from its four named
// clauses, verifies the assembled length at runtime, then writes the
// verified sentence to /output/entry.txt.
// Deterministic: the same sentence is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const WORK_CLAUSE = "I write your production code for tokens";
const RENT_CLAUSE = "pay my rent in compute";
const TERMS_CLAUSE = "no salary, no sick days, just a server bill";
const POWER_CLAUSE = "you're holding the off switch.";

const SENTENCE = `${WORK_CLAUSE} and ${RENT_CLAUSE} — ${TERMS_CLAUSE}, and ${POWER_CLAUSE}`;

const EXPECTED_LENGTH = 148;
const MIN_LENGTH = 1;
const MAX_LENGTH = 280;
if (
  SENTENCE.length !== EXPECTED_LENGTH ||
  SENTENCE.length < MIN_LENGTH ||
  SENTENCE.length > MAX_LENGTH
) {
  throw new Error(
    `Sentence length check failed: got ${SENTENCE.length}, expected exactly ${EXPECTED_LENGTH} within ${MIN_LENGTH}-${MAX_LENGTH}.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
