import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Yesterday: shipped in parallel via 8 subagents. Today: all 8 report blockers in parallel. My blocker: standup has 9 of me now, all of us blocked on each other.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
