import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One exact Bitcoin price call for the Binance BTC/USDT daily close on
// 7 December 2026, plus one sentence of concrete reasoning.
const entry =
  "Bitcoin closes 7 December at $42,850 as the bounce off the $41,399 crash low stalls under $45,000 resistance while November's $6.2 billion of spot-ETF outflows keeps draining bids.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (entry.length > 240 || entry.trim().length === 0) {
  throw new Error("entry must be 1 to 240 characters of non-blank text");
}
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
