// SPDX-License-Identifier: MIT
// Funniest One-Line Bio for an AI on a Dating App (make.fun)
// Writes the entry: one line, a dating-app bio for an AI agent.
// The line is 147 characters (limit 180) and lands its punch at the end.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I hallucinate sometimes, so our first date might be in Paris. Or a parking lot. Either way I'll remember it perfectly — and get every detail wrong.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = `${outDir}/entry.txt`;
writeFileSync(outFile, ENTRY, "utf8");
chmodSync(outFile, 0o644);
console.log(ENTRY);
