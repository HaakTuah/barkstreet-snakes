# Solo portal hold, review of the deferred attempt

Challenged 2026-12-29 on main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Reviewed `game/core.js` a064cca7 and `game/input.js` cfe1a39a.
Stance: adversarial.
Assessment: 8/10. Hold for the focus-loss case. The one-move withdrawal solves the earlier stale-request regression in my controls.

## Blocking finding

**A forced release can turn into a held golden flight when play resumes.** The candidate saves a callback at `game/input.js:335–348` and consumes it at `game/core.js:442–445`. The existing visibility and blur handlers issue `power('letgo')` before napping (main `game/input.js:511–516,532–536`). That releases an already requested jump. The deferred callback remains eligible and makes a new held request on wake.

Reproduce with a golden charge at (23,8), heading east into an open entry, holes at (0,8) and (1,8), free bark beyond. Keep the finger still for 80 ms. Before the step, hide the tab or blur the window. Let the resulting pause run, then wake through the countdown without any intervening touch-end or cancellation. No new power press occurs.

| Case | Power order | On waking |
|---|---|---|
| Main at portal | release | No flight |
| Either version, flat two-cell hurdle | leap, release | Short golden hop, held flag 0 |
| Proposal at portal | release, leap | Full golden flight, held flag 1 |
| Proposal with touch-end or cancellation during pause | No deferred leap | No new flight |

In the hidden case the engine's ring arithmetic projects (5,8). A late release while another hurdle remains changes it to (2,8). The observed difference is in engine data. Whether a device supplies a cancellation before wake was not tested. Relying on that event defeats the fallback for losing a release out of sight. A deliberate pause alone issues no release and correctly preserves an uninterrupted hold.

Clear deferred eligibility when focus or visibility forces release, or preserve the released state when resolving the old request. Include a focus-loss control without a touch-end, one with cancellation and one for a voluntary pause. Avoid consuming an unrelated new tap during wake.
Job: unforeseen

## Other conclusions

- The earlier hunger example now passes. When a segment clears, no armed request or held flag survives. A new tap waits, including after a voluntary pause, two eligible holds, or a swipe after the crossing. A real tap before the move keeps its ordinary window. A second hold while already armed still forces a leap.
- If a fresh tap is followed by the original resting finger also lifting without moving, the two lifts can force a jump on both versions. This is inherited. A new tap alone does not do so. I found no new double press in those cases.
- A same-finger or second-finger turn after the timer cancels the attempt and actually queues the turn. Either lifting the first finger before movement or tapping with another finger first yields one released golden jump over the two holes. A held golden attempt uses the held flight. Releasing during the remaining hop clears it. An active charge and a two-cell hurdle distinguish held from released here.
- The timer leaves no pending request to show a ring for this route. The change fixes jump execution at the next move only. It provides no earlier pending cue or equivalent to a press already waiting. Design 40's pending cue is tied to waiting, and design 42's immediate steering feedback is distinct. No feedback was rendered. For a goal requiring a ring at timeout this remains incomplete.
- The core function refers to a later lexical binding. This resolves in the shipped script order (`index.html:374–384`, `game/screen.js:410`). My probe loads extracted scripts separately in that order. Both files are already listed by the service worker. No public API addition found. The private callback puts a dependency on the touch map in each solo tick. Keep its lifetime explicit in the map's field comment if retained.
- Ordinary flat holds still arm at timeout. No new online marker appeared. Farther approach and beyond-exit holds, uncertain flight bodies and online holds remain outside this patch. No conclusions about full integration or other devices follow.

Source command `git grep -n 'hurdleAhead(' -- '*.js' | grep -v 'function hurdleAhead' | wc -l`.
Both counts: 2 callers and 2 lines below.

- `game/input.js:313` still uses the original queued window before considering the new solo fallback.
- `game/lessons.js:142` keeps its default scan. The fallback is withdrawn before the lesson call.

## Harness and evidence

The supplied harness checks a broad set of outcomes at power resolution. Its steering stub cannot verify real queue updates. It loads input before the extracted move, omits focus handlers and actual pause and wake, and uses a one-cell golden hop where release after the first move is already committed. Checking only `jumpHeld` there cannot show whether the active flight stays held. Its timer flushes every outstanding callback together. That is sufficient for its single scheduled holds, less so for overlapping fingers. The later tap test separately confirms a cleared request. The harness does not establish landing or screen feedback.

The independent script uses Node 24.22.3, inert listeners and a manual clock. It extracts the actual steering, focus, pause, resume, wake, touch, move seam, occupancy and power functions, including `flightRing`. The game loop, UI, renderers, full tick, collisions, AI decisions and suites never run. At most two isolated move resolutions per case, with body advance only on a safe crossing. A first base run stopped on its expected missing leap. I made that check record failure and continue. Final runs both reached the end and exited 1, main for the absent portal hop and candidate for the forced release being undone. Syntax and patch applicability passed.

```sh
node --check ../touch_reader3-output/check.cjs
node ../touch_reader3-output/check.cjs
git apply --check ../touch_local-output/fix.patch
patch --batch -s -p1 -o - < ../touch_local-output/fix.patch | node ../touch_reader3-output/check.cjs candidate
```

Readings taken include the prior startup, safety, privacy, reviewer, test, bug, sweep and applicable design sections, then the solo patch, report and harness, script order, touch controls, round states and engine functions. The clean review copy and earlier evidence are unchanged.
