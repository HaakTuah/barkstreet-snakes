# Does holding a golden jump pay after the stamina and price changes?

Entry 2y++ step 4 returns to #399 after 2u and part 7. A rival may tap for a short hop or hold and steer.
The other rivals still try to take the landing. See [the rule and its counter](../../design/40-powers-and-moves.md#the-golden-jump-flies).

## Plan fixed before reading the results

Use the game at `b6927e6d3ba43581919186119d4dd6eaa3adcdad` for both comparisons. Read each once at its
full size. Give each primary estimate a two-sided 97.5% interval, splitting 5% across the two questions.
These are approximate intervals based on independent seeded boards. Other counts describe how the rivals played.

| Question | Estimate, positive for ordinary play | What counts as practically even |
| --- | --- | --- |
| Does *having* the option help a rival win? | Win rate per snake with the option minus win rate with quick hops alone, in percentage points | Entire interval inside ±3 points |
| When a rival *takes* a flight, how much does it gain from having the option from then on? | Finishing place without the option minus place with it, per sampled takeoff | Entire interval inside ±0.10 place |

The margins come from `tools/abtest.js` (`side.win` and `side.place`). Using the same place margin per takeoff
is a first guess. An interval wholly above or below zero gives a direction, even for a small effect. If an
interval spans zero and goes outside its margin, the answer is uncertain. Only if the flight still comes out
even both ways does #399 reopen the question of a longer flight or an earlier ring.

## Sharing the board

Use two scratch copies, `fit` and `hop`. Leave the rules, the price of a golden jump and the quick hop alone.
In `hop/ai/leaps.js`, replace `golden` with `golden && air` in exactly two places in `leapOpt`:

- the upper bound `k <= (golden ? full : first)` of the straight flight search
- the `if (golden)` immediately after `let turn = null`

This leaves only the first landing at takeoff. An airborne snake can still plan turns. To count launches by
side, add this observer in the scratch copy of `fit/tools/sim/02-round.js` immediately after `const dying = E.step(g);`.
A bump can erase the flight on the launch tick, so read the hold at the leap event.

```js
for (const e of g.events) if (e.type === 'leap' && e.gold) {
  const s = e.snake, held = !!s.jumpHeld;
  if (s.flight && !!s.flight.held !== held) throw new Error('inconsistent flight');
  if (held) per[s.name].flights++;
}
```

Check the copies on separate pilot seeds. With ordinary play on both sides (29101, two pairs), the traces
matched, all eleven side and power differences were zero, and each side held four of six golden jumps. In
six pairs (29147 and 29153, three each), ordinary rivals held eight of ten golden jumps. Their opponents
held none and made twelve quick golden hops. Exclude all pilots from the estimates.

```bash
seeds=()
for seed in {792502101..792502160}; do seeds+=(--seed "$seed"); done
node fit/tools/abtest.js fit hop --head-to-head --metrics side --workers 1 \
  --rounds 30 --batch 30 "${seeds[@]}" --json
```

Each of 1,800 boards is played twice, the sides swapping even and odd seats. The seeds advance by 7,919
per round within each series. The 60 starting values are distinct modulo 7,919. Check the per-round output
of `simulate.js --versus hop` for stalls, matching rivals across the two plays, and held launches by side.
For each pair take the difference in wins between ordinary play and quick hops and multiply by 25
(four snakes per side across the pair). Use the mean and a t interval over those 1,800 differences.
The tool prints the opposite sign and widens the interval to cover all five side rows. Use its exported
`measure` on the `side.win` row alone at 0.025 for the primary interval. At an assumed standard deviation
of 35 points per pair, this gives about 83% power to show practical equivalence for a true tie.

## Playing on from a takeoff

Use the corrected scoring from #858. Run one source round per seed so all uses from a board stay together.

```bash
for seed in {36101..36580}; do
  FORK_CHECK=1 node tools/dev/fork-moves.js fit --move fly --rest \
    --seed "$seed" --rounds 1 --per-round 4 --json > "flight-$seed.json" || exit 1
done
```

The fork tool multiplies each seed by 100,003. These 480 streams are separate from the head-to-head runs.
At most the first four qualifying ticks count, one rival per tick in snake order. This favours earlier uses
in busy rounds. The rival keeps its quick hops in both plays. Removing full flights for the rest of the round
includes opportunities after the chosen takeoff. This cannot isolate the timing of one press.

For each round i, let `u_i` be its number of sampled uses and `g_i` their sum of place gains. Keep empty
rounds with both values zero. Compute `m = sum(g_i) / sum(u_i)`. For the standard error take the sample
standard deviation of `g_i − m × u_i` over the 480 rounds and divide by `sqrt(480) × mean(u_i)`.
Use 479 degrees of freedom. Counting every fork as independent would miss the shared board and later play.
At a standard deviation of 1.5 places and 960 effectively independent uses the design would have about
80% power to detect a gain of 0.15 place. Precision depends on the actual number and clustering of uses.
