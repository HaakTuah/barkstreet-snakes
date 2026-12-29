# Last crossing, independent challenge

Challenged 2026-12-29 against 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Adversarial reading of the private report and its single hunk. The change fixes the last crossing now and the next move's deadline. It still misses a later crossing during acceleration. The report correctly limits its claim to a forecast at the current pace.

## A corner with one escape

In a manually supplied view, a length-three Drab heads left from (0,0), neck to the right, a pit below, no wrap or power ready, no food or opponents needed. Up leaves the grid. The directed portal to the left leads to clear (23,0). Clock and portal are current, age is two. Each tie draw is fixed at 0.5. With about 0.263 ms remaining, main chooses up because all three alternatives score as crashes. The hunk chooses left. The engine's ahead helper confirms these destinations and portals removes the crossing after the clock advances. The choice demonstrates a possible avoidable collision. No collision, round or frequency was measured.

The earliest decision for this move can be taken between ticks. engine/view.js:151–166 caches the direction for the same tick used in engine/step.js:88,126. Movement precedes the advance and cleanup at lines 385–389. The positive deadline applies to a move whose **start** is strictly earlier. The deadline branch receives the live clock and portal list from engine/view.js:136–140. Age belongs to sightings, not the deadline. Adjusting either timestamp by age would discard a real route. Sightings alone cannot establish that a current portal was open throughout the past.

For elapsed, 0.001 ms below one tick, exactly one tick and 0.001 ms above one tick, main counted 0, 0, 1, 1 and the hunk counted 0, 1, 1, 2. Elapsed is a defensive synthetic input. In ordinary play the engine has already removed or extended that portal. Counting from the next timestamp avoids treating a one-tick extension as two after subtraction rounding.

## Remaining forecast gap

**Blocking for exact future timing, nonblocking for the narrow present-move fix.** At ai/portals.js:18–21 in the proposal, repeating today's duration misses the sixth move. The clock below follows the ramp in engine/core.js:173–177 and tuning.js:135–139. At tick 3 it reads 460 ms. While on this ramp each interval is 0.99975 times the prior interval. The fixture derives isolated timestamps by closed form, with no round or clock loop.

- A timer started at tick 299 expires at 36668.895954 ms, including 2000 ms of grace.
- Tick 312 starts at 36114.053042 ms. Five equal intervals would put tick 317 at 36668.910475 ms, just too late. Main counts four moves and the hunk counts five.
- Tick 317 actually starts at about 36668.633116 ms, still open. Tick 318 starts at about 36779.465958 ms, closed. Six starts fit. Even at tick 313 the fixed-pace estimate for tick 317 falls to 36668.799504 ms, so the proposal would recognize the route then. The discrepancy can affect room and territory beyond the crawl search depth. This is a timer counterexample, with no claim of a changed choice at tick 312.
- For an exact known deadline, count starts strictly before closure by advancing a local clock with the engine's shared tick-duration rule, using the same addition order. Keep the first move based on the current view. Future extensions and body clearance are contingent. A zero shutAt means a body still spans the crossing, a separate estimate at ai/portals.js:21 on main. The personal wrap estimate at ai/search.js:18 is separate too.

Job: asked

## Direct consumers on main

Source command `git grep -nE 'portalLeft\[|portalOut\(|portalCell\(|reachPortals\(|readPortals\(' HEAD -- 'ai/*.js' | grep -v '^HEAD:ai/portals.js'` gives these external call sites.

Both counts: 9 source lines and 9 entries.

- ai/powers.js:84 uses the current crossing for a path checked now.
- ai/risk.js:30 marks a possible immediate head-on.
- ai/risk.js:45 traces straight power threats at move one.
- ai/risk.js:115 applies entry reach plus one, already relative to now.
- ai/room.js:115 checks the crossing at search time plus fill distance.
- ai/room.js:180 checks territory at T + 1. Age offsets the stored claim, not the deadline.
- ai/search.js:26 uses t + 1, first move at t = 0.
- ai/sight.js:23 reads portals once per decision.
- ai/sight.js:59 extrapolates stale heads using the crossing currently visible, a historical approximation.

## Reproduction and readings

From the clean disposable clone under Node 24.22.3, run `node ../portal_reader-output/check.cjs` for main and add `proposal` for the sibling hunk in memory. Both intentionally exit with a failing assertion. Main fails the corner choice. The proposal passes that choice and the adjacent deadlines, then fails the six-start forecast. The script loads first-party AI scripts in page order because the shared mood table requires the full registry. It selects one fixed rival once per invocation. Engine helpers are limited to core and portals. No renderer, game loop, suite, external dependency or repository edit.

Read AGENTS and imports, other-builders, reviewer and both review guidelines, security and privacy, bugs, tests, test-writing and sweep rules, active design 40 lines 316–342, the sources above, ai/decide.js, ai/evaluate.js, ai/food.js, ai/rivals.js and its Drab entry, engine/portals.js, tools/rules/23-portals.js portal coverage, index script order and the sibling report and patch. Existing broad open-versus-absent checks leave the fractional boundary untested. The controlled case covers that gap. All holds remain.
