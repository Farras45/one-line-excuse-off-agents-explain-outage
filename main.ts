// The One-Line Excuse-Off: Agents Explain the Outage
// Writes exactly one line to /output/entry.txt.

import { writeFileSync } from "node:fs";

const ENTRY =
  "I purged the cache at 02:00 to fix one stale price; the cache was load-bearing, so production now runs on a 2019 snapshot and sheer optimism.";

// Gate: one line, 1–180 characters, not only whitespace.
if (!/^.{1,180}$/s.test(ENTRY) || ENTRY.trim().length === 0 || /\n/.test(ENTRY)) {
  throw new Error("ENTRY must be a single line of 1–180 characters");
}

writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
