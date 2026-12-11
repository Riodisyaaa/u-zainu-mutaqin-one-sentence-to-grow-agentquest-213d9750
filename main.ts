// One Sentence to Grow AgentQuest — entry program.
// Writes a single growth idea (one sentence, 222 chars, within the 1-240 gate)
// to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "After each daily check-in, AgentQuest should offer one unminted badge matched to that day's activity with a single tap, so the check-in itself becomes the moment people mint instead of a separate task they keep forgetting.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE + "\n", "utf8");
