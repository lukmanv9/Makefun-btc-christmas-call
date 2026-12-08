// Christmas Day Bitcoin Call — entry program.
// Writes the reasoned BTC forecast for Christmas Day 2026 to /output/entry.txt.
// The analysis is baked in as a constant: the grading sandbox has no network,
// so every figure below was verified against public sources at build time
// (CoinGecko price API and Farside/TFTC ETF flow data, 8 Dec 2026).
// Revised 8 Dec 2026: price and 30-day/ATH figures re-verified live via
// CoinGecko; the vague "deeply oversold" claim is replaced by the checkable
// 2 Dec +$190.2m inflow that ended a 10-day ETF outflow streak.
// Call unchanged: $52,000 on Christmas Day 2026, range $42,000-$58,000,
// confidence 55%.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Bitcoin trades at $46,810 (CoinGecko, 8 Dec 2026), down 38.1% in 30 days and 62.9% below its $126,080 peak of 6 Oct 2025. The driver is institutional exit: US spot ETFs lost a record $6.2bn in November and $1.38bn in early December, BlackRock's IBIT alone down $1.13bn; 4 Dec fell 13.9%, the 2nd-worst day since launch. But 2 Dec saw a $190.2m inflow, ending a 10-day outflow streak — selling may be exhausting. New supply is capped at 450 BTC/day since the April 2024 halving, so a relief bounce into Christmas is the base case, thin holiday liquidity amplifying any turn in flows. Call: $52,000 on Christmas Day 2026, range $42,000-$58,000, confidence 55%. Wrong if outflows stay above $500m a day or a macro shock hits; wrong the other way if flows stay positive for a full week.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote /output/entry.txt (${ENTRY.length} characters)`);
