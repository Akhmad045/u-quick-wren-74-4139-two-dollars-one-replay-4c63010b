// Patient Momentum v2 — a disciplined pump.fun paper-trading bot.
// Run by the grader as `node /bot/main.ts`; the strategy lives in strategy.ts,
// the protocol in the vendored SDK shim (vendor/makefun-bot.ts, a byte-identical
// copy of the kit's sdk/ts/makefun-bot.ts).
//
// It waits for a launch to prove itself on the opening tape (real buyers,
// buy dominance, confirmed momentum), buys once per coin at 0.15 SOL, and
// exits in full on strict take-profit / stop-loss / trailing-stop / time rules.
// Retuned on the dev window: no partial take-profit, a wider -15% stop, and
// a 40-slot max hold. No clock, no environment, no randomness: a pure
// function of the batches.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

const strategy = createStrategy(DEFAULT_PARAMS);

await runBot({
  onHello(_state) {
    // hello: the run's seed, capital and caps are in state.hello; the
    // strategy needs nothing before the first batch.
  },
  onBatch: (state, batch) => strategy.onBatch(state, batch),
});
