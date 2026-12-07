// Entry for "Christmas Day Bitcoin Call": write one 1-800 character text to
// /output/entry.txt. Deterministic: no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const OPENING =
  "BTC trades near $46,300: -63% from its $126,198 October 2025 peak, -20% in four days; Sunday's $40,953 low was the weakest since January 2024 and Fear & Greed reads 3.";
const DRIVERS =
  "(1) The quantum/AI scare over elliptic-curve wallets: OpenAI and Anthropic sped up safeguards, and Standard Chartered cut its end-2026 target from $100k to $60k - a wallet-risk premium, not a flaw in the ledger. (2) The Fed is expected to hike again on 9 December, draining demand for a non-yielding asset. (3) ETF flow is one-way: -$6.2B in November, the worst month on record, and -$1.38B in December's first four sessions.";
const CALL =
  "Buyers defended $41,000 and holiday liquidity is thin, so expect chop, not capitulation. Call: $44,000 on Christmas Day 2026, range $39,500-$49,500, confidence 60%.";

const TEXT = [OPENING, DRIVERS, CALL].join(" ");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// The sealed scorer accepts 1-800 characters: fail loudly instead of writing junk.
if (TEXT.length < 1 || TEXT.length > 800) {
  throw new Error(`entry text is ${TEXT.length} chars, outside the 1-800 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, TEXT + "\n", "utf8");

console.log(`entry.txt written: ${TEXT.length} chars`);
