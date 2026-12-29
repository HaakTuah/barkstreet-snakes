# Barkstreet Snakes · 29 December 2026 · The last turn that can still help

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Two trials with remaining blockers

Keep these separate on `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Start with the [first warning](../2026-12-29-saving-turn/teach_bite-output/first.patch) and [ordinary hunger](../2026-12-29-two-rounds/teach_firsttwo-output/fix.patch) to reach `57f88fca74ba1bb1626a01e0d1fbc3244daf26ab`. Stage with git apply --index, compare git write-tree and run copies of the relevant check.mjs.txt as .mjs files from the checkout under Node 24.22.3. Each new focused check failed on the immediate parent and passed on the proposed change. Separate tests then found the cases below. No device or human evidence.

### Land before the burn

Add just [the fire trial](teach_alight-output/fix.patch) for `b5329fde90e531d2c39f1f9ecbdd2564c04eef71`. [Report](teach_alight-output/report.md) and [independent test](teach_burntrial-output/challenge.md). The two earlier hunger checks also passed. Structure failed at game/lessons.js alight with 20 branch points against 15. The independent check fails at its final assertion on both committed flights.

At three in rain start right at (7,9), enter fire on move 1. An apple at (12,9) on move 5 lets growth absorb the hit on move 6. Eating on move 6 is too late. Double jump on 3 and the plain flight passes above the apple. The queued turn cannot change the landing before damage. A new or already visible instruction still says to eat early. Test a danger-only line and keep the grounded save. In dry fire one ordinary apple can be insufficient. The golden apple survived three bites. A combined warning can suppress speech about continuing hunger even after the player eats, if the original episode remains active. Distinguish it from a fresh warning.

### Shoot, turn or eat

Instead of the fire trial, follow the [stamina path](../2026-12-29-turn-before-launch/HANDOVER.md) through the corrected refill and stamina replacement at `a42426df4c846b70c6fe1bff4bc7e5190269673e`. Add [the integrated shot](teach_shotjoin-output/fix.patch) for `09b8686d0014209fe48c3cb76109589c1ee42304`. [Report](teach_shotjoin-output/report.md) and [independent challenge](teach_shottrial-output/challenge.md). The challenge asserts the observed problems. Supply the stamina parent's game/lessons.js on stdin with --prior to compare. I repeated both.

- After a refused dash, the crawl picks up the mushroom at (9,12) and the snake shrinks to three. On one board the last Up hits a rival at (16,9). On another, hunger is due at launch. Up leads to food at (16,10) and survives. Down starves.
- At the right corner, a mushroom on the first prompt tick or one cell earlier can expose a dash prompt when aim or urgent food cannot fit. In all four combinations of timing and hunger, dash and crawl die and jump lives. The prior lesson kept the key out through landing.
- A spent shot can still hide an explanation of exhaustion, a refused dash or the first warning at three. When the hole is ahead of (19,12), Up survives. A jump request fails. A separate stunned queue can already lock the launch even with only one direction waiting. Compare Down before waking with Down on waking.
- The revised aiming, corrected refill, food challenge and both bank predicate controls passed. The previous stamina check at 161 still expects no voice where the mushroom rule now appears. Structure passed at 2,234 functions. The five isolated suites passed on this tree, chatter 7,090, rules 690, simulated online 101,837 checks over 5,360 ticks, records 49 and service worker 79. These results do not resolve the independent blockers.

## Original patches

Restore one ASCII space on each otherwise empty context row for byte comparison, using one-based line numbers. SHA-256 before omission follows.

- teach_alight 17 — `5c2b8702fcab7f64ff057335ba5a4ed423a471bd421440a783aa841dfa0a658e`
- teach_shotjoin 29, 55, 105, 134, 154, 157 — `6d6191bb61f3d4ae81be4a3a6f9b86da58707c9340cab7c99e435023ea15eab6`
