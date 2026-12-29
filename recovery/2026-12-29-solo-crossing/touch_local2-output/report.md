# A held crossing after focus loss

Detached alternative on main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. All holds remain. The earlier handoff is unchanged.

| Same 73 scripted checks | Passed | Failed |
| --- | ---: | ---: |
| Clean main | 56 | 17 |
| Earlier solo proposal | 65 | 8 |
| Revised proposal | 73 | 0 |

## Reproduction

A golden charge is available at (9,0). The player faces north through an open entry with holes at (9,23) and (9,22). Start a stationary touch and let its 80 ms timer fire. Blur the window or hide the page before the move. Wake through the countdown without a touch-end or cancellation. The earlier proposal released the jump on focus loss, then asked for a held jump on waking. The revised proposal sends only the release. A voluntary pause retains the hold. Its projected golden landing is (9,18). Lifting with the second obstacle still ahead shortens that to (9,21). These projections use isolated engine arithmetic.

A second fault surfaced with a late lift. Put an eastbound five-segment snake from (12,23) to (8,23) in place of the holes, with hunger due now. Its tip shrinks and the next one moves clear. Hold the first finger, lose focus, wake, tap once with another finger and then deliver the old finger's touch-end before movement. Main and the earlier proposal count two taps and force a jump over clear ground. The revision discards the late lift for the interrupted portal attempt. The fresh tap waits with its normal window.

## Cause and change

The forced release cleared the engine hold but left the deferred touch eligible. Both focus-loss paths now identify the automatic nap. It invalidates eligibility on existing touches, even before a timer fires or while waking. If a portal attempt was marked, it also cancels that touch's tap so a late end cannot upgrade a new press. A fresh finger has its own state. Unmarked lifts and ordinary pending presses retain their existing handling.

As before, only the solo fallback gets an attempt. The timer checks an immediate hazard at the matched directional exit. A still-valid touch tries the normal jump just before the move. A jump still pending after that move is withdrawn before lessons, and the finger can tap on lift. No speculative pending ring appears before movement. A held jump already waiting follows the original second-press path. The scan, engine, protocol, online controls, tuning and lesson logic are unchanged.

The former combined check counted 20 branches including expression-bodied arrow predicates. Route and hazard decisions are now separate local functions. By hand using the project definition, the counts are 9 for `crossing`, 11 for `hurdle`, 8 for `held`, 4 for its deferred attempt and 1 for withdrawal. The edited `tick` and `napNow` count 8 and 5. No new script binding. No gate was run.

## Siblings

Source command `git grep -n 'napNow(' -- game | grep -v 'function napNow' | wc -l`.

Both counts: 5 callers and 5 entries.

- Hiding the page forces release.
- Losing window focus forces release.
- The countdown nap key keeps a voluntary hold.
- The pause button keeps a voluntary hold.
- Opening the book retains its existing voluntary nap.

Source command `git grep -n 'hurdleAhead(' -- game | grep -v 'function hurdleAhead' | wc -l`.

Both counts: 2 callers and 2 entries.

- Input preserves the flat and personal-wrap scan before the fallback.
- Lessons retain the default scan.

## What let it through

The earlier probe omitted the release listeners and used a one-cell golden hop already committed at takeoff. This one includes real focus listeners, pause, countdown, wake and queue handling. It tests a two-cell hurdle and a late lift after the crossing's hazard clears. It retains the neck, hole, hunger, mushroom, dashing neck, fire, blocked landing, readiness, online dispatch, swipe, pending press, tap window and deferred approach controls.

## Rerun and limits

Use a clean disposable copy of the pinned main beside both output directories. The first two probes exit 1. The third exits 0.

```sh
node --check ../touch_local2-output/check.cjs
node ../touch_local2-output/check.cjs
git apply ../touch_local-output/fix.patch
node ../touch_local2-output/check.cjs
git apply --reverse ../touch_local-output/fix.patch
git apply --check ../touch_local2-output/fix.patch
git apply ../touch_local2-output/fix.patch
git diff --check
node --check game/input.js
node --check game/core.js
node ../touch_local2-output/check.cjs
node ../touch_local-output/check.cjs
node ../touch_reader3-output/check.cjs
git apply --reverse ../touch_local2-output/fix.patch
git diff --exit-code
```

The original 48 controls and the reader's independent script also passed on the revision. Syntax, applicability and whitespace checks passed. The disposable clone is restored clean. Node 24.22.3 with supplied time, inert listeners and isolated first-party functions only. Power resolution stops before collisions. Only safe clear paths advance bodies for a subsequent move. No game loop, AI, suite, browser, renderer, study or network play. No prediction of actual device release delivery. Hazards farther through the entry, approaches, airborne bodies and online holds remain deferred. Existing behavior for unmarked touches, including a late end on an unmarked finger, remains outside this proposal.

Readings taken include the prior startup imports, builder, privacy, security, input, bug, test, sweep and design guidance, the third challenge and its probe, the earlier handoff, controller, focus and round handlers, banner scan, engine extracts and the branch definition.
