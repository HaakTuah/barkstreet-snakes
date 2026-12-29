# A stationary touch misses a jump through an open entry

**Confirmed on main 626653aed2edf3842c4e19ae5f5fdf1189582b7c.** No personal wrap. At tick 10 a five-segment snake is at (23,0), facing right with up queued. A northbound portal leads to (23,23), a hole, with clear bark at (23,22). At this corner an eastbound portal at the same coordinates would lead elsewhere. This checks both direction components and the queued turn.

The timer in `game/input.js` and `TAP_JUMP_MS` in `tuning.js` say a stationary touch jumps before lift if there's something to hop. A press can wait for a hurdle. The legal jump crosses a hole and lands on the first free cell, and anyone may follow through an open entry. See design 40 lines 98–147 and 316–342 and the touch rules in design 42 lines 95–111.

| Input | Pending ring from the helper | First engine move | Next move |
| --- | --- | --- | --- |
| Main, still down after 80 ms | None, no jump armed | Crashes at the hole, remains at (23,0), loses two segments | Not advanced |
| Main, lift at 79 ms | (23,22) | Not advanced | Not advanced |
| Main, Space | (23,22) | Leap and through events, airborne at (23,23), flight ring at (23,22) | Lands alive at (23,22) |
| Patch, still down after 80 ms | (23,22) | Same as Space | Lands alive at (23,22) |

A player can lose tail and be stunned while holding a valid jump. The missing early landing cue follows from the missing request. The predictions above come from the actual ring calculations on data. No pixels or device timing were observed.

## Cause and proposal

`held` checks the first queued direction via `hurdleAhead`. That scan stops at an unwrapped edge. The engine's `ahead` and the pending ring's `stepOn` already follow an open entry in that direction. The proposed `fix.patch` changes only `game/banners.js`. At a boundary without personal wrap, only the next-move scan may continue, and only when the entry cell and both direction components match. The engine removes shut entries from the list. No new API or access across private module boundaries.

A plain extension of the existing body and fire checks failed two controls. A departing tip alone or an unlit fire warning at the exit armed an invisible jump until tick 15. After crawling through, the first deliberate Space became a second press and forced a jump over clear bark. On main and with the final patch the thumb leaves the first press available, and Space waits. The patch therefore tests current fire and ignores tips leaving this move only on the new segment through a portal. A growing or stunned tail still counts. Existing flat and personal-wrap behavior, including their coarser detection, remains as it was.

## Siblings and coverage

Source of direct callers is `git grep -n 'hurdleAhead(' -- game | grep -v 'function hurdleAhead' | wc -l`.

Both counts: 2 callers and 2 entries below.

- `game/input.js:312` uses next-move mode. The timeout, current jump window plus one, second-press behavior, lift and swipe logic are untouched.
- `game/lessons.js:142` uses default mode for the expired jump message. Its scan still stops here. Checked with the snake facing up and no queue.

The existing touch control checks use a flat hurdle and cover resting and swiping. A directional entry removes the assumption that the board edge ends the line. The separate regression checks also cover an approach with clear cells on either side of the entry, the scan limit, active fire, personal wrap, a different entry cell, the wrong direction, removal on closure, no portal, an empty exit, one- and two-finger swipe cancellation, a swipe before timeout and a completed tap surviving a later swipe.

## Rerun in an isolated clean copy of the stated revision

Use Node 24.22.3 from the project root, with this output directory beside the copy. The first invocation fails the open-portal cases. The second passes. The reverse step restores just this patch.

```sh
node ../touch_crossing-output/check.cjs
git apply --check ../touch_crossing-output/fix.patch
git apply ../touch_crossing-output/fix.patch
node ../touch_crossing-output/check.cjs
git apply --reverse ../touch_crossing-output/fix.patch
```

The script uses inert listeners, supplied time, real input functions, isolated ring arithmetic and at most two explicit engine moves per scenario with no decisions by rivals. Engine startup uses a fixed seed, fixed season and acts, and a human-only board. The extra body in tail controls follows its fixed direction. The ring helper checks the existing request on the scripted legal heading. The test does not exercise screen prediction of invalid turns. The separate script is evidence for a proposed change and is outside the repository test suites.

## Readings taken and limits

Consulted project and core startup instructions, builder and privacy rules, security and input rules, bug, sweep and test guidance, applicable controls and powers sections, input test setup and touch assertions, crossing constraints, input and lesson call sites, portal representation, tuning, engine movement, powers and occupancy, and the data helpers for impending landings. The scripted assertions, syntax and patch checks passed after the proposal. No suite, browser, drawing, live play, network play, study, benchmark, tuning change or commit. The clone was left clean.

The scan remains a snapshot. It does not predict future closure, changing fire, crashes, aerial body occupancy, stamina or future landings. A current obstacle can still disappear, and a later obstacle can appear. Existing differences between the six-cell input scan and the five-cell pending ring, or between flat input and a departing tip, are outside this proposal. No conclusion about frequency or subjective feel follows from these examples.
