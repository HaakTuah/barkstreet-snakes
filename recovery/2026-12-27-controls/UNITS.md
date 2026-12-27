# Distinguish ticks from elapsed time

This is a reading of the [selected source](sources.tsv). It uses no trial records or measured outcomes.

| Rule | Included boundary | Next case |
| --- | --- | --- |
| Death after a recorded mark in `tools/sim/02-round.js` 164–172 | Age 30 ticks counts | Age 31 does not |
| Survival in `tools/sim/01b-endgame.js` 14 | First live check at age 50 or later counts once | A death at exactly 50 does not count |

For a prior mark and nondecreasing ticks, ages 0 through 30 allow 31 integer observations across 30 intervals. Replacing a mark changes the reference tick. A nearby death alone does not show which decision caused it. The survival check deletes a dead entry at any age.

At a constant 100 ms per interval the two thresholds represent three and five seconds. At 90 ms, 30 intervals are 2.70 seconds, 31 are 2.79 and 50 are 4.50. At variable speed add the individual durations. Keep tick windows and elapsed times separate when comparing results. Nothing here changes a reporting rule, measure or acceptance threshold.
