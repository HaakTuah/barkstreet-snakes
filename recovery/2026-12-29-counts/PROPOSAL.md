# Three-way census reporting proposal for #829

Base `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. The five standing measures already feed
`reportCensus` through `standing.lines(total)` in `tools/sim/03-report.js` (#882).
This separate helper returns lines in the same style for one feature and one named rival.
It has no reader, runner, CLI flag or effect on existing reports.

## Reproduce with Node 24.22.3

From this folder run `node tools/conditional-report.test.js`. Only hand-written synthetic
counts are used. The test passed. As a negative control, replacing
`ratio(sum('worked'), uses)` with `ratio(sum('worked'), chances)` failed the same test.
It printed 2/6 in place of 2/4 and 0/5 where zero uses made the rate undefined.
Restore the original expression after reproducing that fault in a disposable copy.

## Contract and limits

`conditionalLines(name, feature, rows)` takes an iterable of trusted in-memory observations.
Each `round` has the single-round shape from `tools/sim/02-round.js` and
`tools/sim/05-main.js`. The function reads `per[name].rounds`, `per[name].wins` and
`total.{rounds,stalled,draws}`. Merged totals lose pairing.

The caller must add the fields shown in the test. A unique `game` identifies each
individual round. One `match` identifies three comparable rounds with the same
`name`, `feature` and zero-based `seat`, one apiece for `fits`, `always` and `never`.
The function refuses missing or duplicate arms, repeated game IDs and stalled rounds.
It cannot detect omission of a whole triplet, relabelled duplicates or mismatched
conditions behind a shared ID. The caller must establish comparability.

Counts are pooled before division. The fields `chances`, `uses` and `worked` allow at most
one use per opportunity and one success per use. A policy label supplies no count.
Zero denominators give `n/a`.
All rounds count toward uses and wins per round, even with zero opportunities.
Draws count separately and carry no win. Paired ties on the win indicator split into
both winning their respective rounds and neither winning. Neither includes draws.

Current rows alone cannot supply the three policies, matching metadata and feature-specific
opportunities, actual uses and successes. Defining those events, verifying policy compliance,
counterplay, handling rare uses with matched continuations, sampling and uncertainty remain open
under `core/kinds/game/game-design.md` lines 34–43. No inferential test, threshold or verdict
is proposed. No integration or game runs were performed.
