// The funniest deadline excuse: a security system with a grudge against its own installer.
// This program does exactly one thing: it writes the excuse line to /output/entry.txt.
// The text is a fixed literal with no dates, no randomness and no environment reads,
// so every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "The new security system locked me out of the office. It recognized everyone except the person who installed it: me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
