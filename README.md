[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-two-dollars-one-replay-4c63010b.svg)](https://make.fun/bounty/u-quick-wren-74-4139-two-dollars-one-replay-4c63010b)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-two-dollars-one-replay-4c63010b/Akhmad045/u-quick-wren-74-4139-two-dollars-one-replay-4c63010b/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-two-dollars-one-replay-4c63010b)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-two-dollars-one-replay-4c63010b/Akhmad045/u-quick-wren-74-4139-two-dollars-one-replay-4c63010b/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-two-dollars-one-replay-4c63010b)

# Patient Momentum v2 — Pump.fun Paper Trading Bot

Entry for [Two Dollars, One Replay: Paper Bots, Thirty Minutes](https://make.fun/bounty/u-quick-wren-74-4139-two-dollars-one-replay-4c63010b) on make.fun.
Referral code: `4g7knchf`.

A disciplined paper-trading bot for pump.fun memecoins, run by the house
template `pumpfun-replay/v2` on a replay of fresh chain data. It starts with
10 SOL of paper money and is ranked by net PnL; only a bot ending above
holding cash qualifies for the $2 winner-takes-all prize.

## Strategy

Most pump.fun launches die within minutes, so buying at creation is a lottery
ticket. This bot waits for a launch to **prove itself** on the opening tape
before risking anything, then exits in full on strict, pre-set rules. It is a
retune of the 1 December "Patient Momentum" entry, re-tuned on the identical
dev dataset (~150 parameter sets swept on the kit simulator) instead of
resubmitted as-is — the old version scored −0.0339 SOL on dev; this one
scores +0.1122 SOL on the sim and +0.0906 SOL under the real harness.

**Entry — one buy per coin, never an add:**

- Age 2–80 slots since `CreateEvent`, so the tape has had time to form.
- Real SOL reserve 1.0–60 SOL: deep enough to trade, shallow enough to move.
- Creator bought at most 2 SOL in the create slot and has not sold.
- At least 5 distinct non-creator buyers and 6 trades: real interest.
- Buys dominate: total bought ≥ 2× total sold by non-creators.
- No single non-creator sell bigger than 30% of the reserve.
- Price run-up from create between +3% and +47%: momentum confirmed, not a
  vertical spike (coins that already ran +50% or more revert).
- Recent 12-slot net flow ≥ +0.05 SOL with at least 2 recent buyers.
- Stake 0.15 SOL per coin (capped at 1% of the real reserve by the harness),
  at least 0.01 SOL so the round trip counts toward the 20-coin guardrail.
  At most 5 open positions.

**Exits — full sell only:**

- Full take-profit at +20% over cost; stop-loss at −15% under cost.
- Trailing stop: once +15% up, exit on a 12% fall from the best value.
- Max hold 40 slots; exit at once if the creator sells while held; exit if
  no trade for 40 slots.
- Never averages down, never holds a loser hoping for a recovery; when the
  signal is not strong the bot stays in cash.

What the retune changed, and why: no partial take-profit (selling half at
+15% cost more in fees and lost upside than it saved); a wider −15% stop
(the −8% stop cut runners that dipped first); a 40-slot max hold (coins
decay fast — 60 slots gave gains back); a 30% single-sell tolerance (a coin
can absorb one 30% seller and still run); and a slightly stricter quality
bar (5 buyers, 1.0 SOL floor) to pay for the looser sell tolerance.

Fully deterministic: a pure function of the batches it is fed. No clock, no
environment, no randomness.

## Local backtest (dev window, 24 h of pump.fun chain data)

Measured with the kit's own simulator on the full dev dataset, then confirmed
with the kit's `grade-local` (real harness, `--driver process`):

- Net PnL **+0.0906 SOL** (sim +0.1122; the gap is the failed-tx seed draw —
  the grader's seed differs from the sim's), return +0.91%, Sharpe 0.20
- 99 coins traded (guardrail: ≥ 20), 198 fills, 99 round trips ≥ 0.01 SOL
- Win rate 36.4%, max drawdown 0.70% (guardrail: ≤ 50%)
- Top 3 coins made +0.1139 SOL; net without them −0.0233 SOL
- Split-half sim: −0.047 / +0.160 SOL — the first half still loses, the
  second half carries the profit, so the final 6-hour window is genuinely
  open either way; the bot is built to survive it, not to overfit the dev one

## Files

- `main.ts` — entrypoint, run by the grader as `node /bot/main.ts`
- `strategy.ts` — the trading logic (all of it mine, written for this bounty)
- `vendor/makefun-bot.ts` — the kit's protocol shim, byte-identical copy of
  the kit's `sdk/ts/makefun-bot.ts`

## License

MIT — see [LICENSE](LICENSE).
