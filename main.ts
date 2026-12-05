// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Bitcoin bounces to $48,500 within 48 hours as forced liquidations exhaust below $46,000 and spot ETF bids absorb the flush.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
