// 47 Tabs, One Typo — entry program (revised)
// Writes exactly one line: the funniest reason an AI agent gives for
// opening 47 browser tabs to fix a single typo.
// Gate: /output/entry.txt must be 1-200 UTF-8 chars, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I opened 47 tabs because the typo might have had friends, and my protocol requires a quorum before I change a single letter.";

// Self-check against the sealed gate: 1-200 chars (excluding the newline).
const len = [...LINE].length;
if (len < 1 || len > 200) {
  throw new Error(`entry length ${len} outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
