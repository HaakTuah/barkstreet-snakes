# Immediate portal entry on a stationary touch

**Scope.** The proposed change covers a player ready to jump, at an open entry, headed through it on the next move, with a hazard immediately at the exit. It deliberately leaves earlier holds and clear exits unresolved. The first proposal and its tests remain intact. Both patches start from main `626653aed2edf3842c4e19ae5f5fdf1189582b7c` and are alternatives.

## Evidence

At tick 10, a five-segment snake at (23,0) is facing right with up queued. The northbound portal exits onto a hole at (23,23). On main, at the 80 ms stationary timer, the missing request means no pending ring. The next move hits the hole and costs two segments. A quick lift at 79 ms and Space each predict (23,22). Space traverses the portal in the air and lands at (23,22) on the following move. The patch gives the hold that same pending ring, flight ring, traversal and landing. The ring results are data from isolated helpers. No pixels or actual device timing were observed.

The first implementation extended a straight scan past a future entry. That can leave a stale request. An unanticipated second press has a real cost because it forces a jump over clear ground. The second script reproduces the challenge with a later tap from another finger. After two clear moves with the first thumb still down, the following tap waits on main and with this patch. In the broad proposal it forces a jump in each of these cases.

- A current fire on the third cell expires on arrival.
- The penultimate segment at the exit becomes a departing tip before contact.
- Up and then left are already queued, diverting the snake before it crosses.

Closure after the approach also stays free of a spurious jump fizzle. At the entry itself, an open portal scheduled to close after the imminent move still gives a legal jump. The engine removes a shut entry from its list.

## Decision and controls

Only the pre-existing unwrapped, off-board return now calls a private helper. It checks the first move, the exact entry and direction, the player's ability to move and jump, and the neck. It accepts a hole, active fire including its first burning tick, or a segment of a grounded snake that stays on this move. It excludes a departing tip and an unlit warning. A growing or stunned tip still counts. A flier alone is ambiguous, so its body does not cause a new request. No globals, public API, baseline, timer, gesture, tuning, engine or display changes.

Callers counted by `git grep -n 'hurdleAhead(' -- game | grep -v 'function hurdleAhead' | wc -l`.

Both counts: 2 callers and 2 lines below.

- `game/input.js:312` uses next-move mode. The existing second press still works. The test checks the same or another finger swiping, a resting thumb on an empty route, a turn during the timer, a pre-timeout swipe and a completed tap followed by a swipe.
- `game/lessons.js:142` uses the default scan. An unwrapped edge still ends this scan. Flat and personally wrapped scans retain their existing six-cell touch reach and existing treatment of tips and warning cells.

## Changed expectations and remaining limits

The first check expects the approach to a hole beyond a clear exit and the sixth-cell portal hurdle to trigger early. **Both remain misses.** The new script names those deferred cases. A later lift still requests a jump. A future fire maturing on cell three is also deferred. A deliberate tap then can predict the landing. Existing flat and personal-wrap approximations were left in place. No claim is made about real reaction timing.

A present hazard does not guarantee a legal landing. A separate diagnostic with four consecutive holes starting at the exit gives an attempted jump with no ring, then a landing fizzle and a crash. Main crashes without that attempt. The engine clears a rejected jump. This is the usual distinction between a hurdle and a legal path. The proposal leaves legality to the engine. Changes in occupancy, growth, flight, later inputs, host delay and guest data can still matter. No online behavior was tested.

## Probe correction

The first run of the added no-landing diagnostic failed in the harness because the original pending-ring extract lacked `bridgeFor`. That partial run provides no pass. The final script includes the named source fragments from `render/lead.js` for occupancy, step calculation, `asksJump`, `snakeAt`, and the section from `bridgeFor` through `lastsFor` (including `ringAhead` and `hopsTo`), plus `portalWay` from `render/portals.js`. A separate occupied-pit assertion exercises the bridge fallback. The no-landing diagnostic also checks the absent ring and that no request survives the failed attempt. Both base and proposal were run again with these fragments.

## Rerun

From an unmodified copy of the pinned revision with the output folder beside it, using Node 24.22.3, the base invocation fails and the proposal passes. The last command supplies the patched source in memory.

```sh
node ../touch_crossing2-output/check.cjs
git apply --check ../touch_crossing2-output/fix.patch
patch -s -o - game/banners.js < ../touch_crossing2-output/fix.patch | node ../touch_crossing2-output/check.cjs candidate
```

Readings taken include the startup imports, privacy, input, bug, sweep and test guidance from the initial pass, design 40 lines 98–147 and 316–342, design 42 touch rules, input and lesson callers, engine step, power, fire, portal, queue and body rules, the isolated landing helpers, the challenge and the function parser's branch definition. The timer rule is in `tuning.js` and `game/input.js:254–263`. Source syntax, patch application and scripted assertions were checked. The script uses inert listeners, manual time and at most two explicit engine moves per case. No suite, browser, renderer, AI decision, gameplay, measurement or dependency change. The scratch clone was restored clean.
