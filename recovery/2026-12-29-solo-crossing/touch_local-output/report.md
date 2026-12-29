# A solo hold at an open entry

Detached proposal against main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. All holds remain. No delivery or merge recommendation.

## Reproduction and result

At tick 134 the player faces north from (9,0) at a northbound entry. Another snake travels east on the opposite edge. Its neck occupies (9,23). The player has enough stamina. Start a touch and keep it still through the 80 ms timer and the next move. Main issues no jump for this crossing. The proposal produces a plain jump over the neck with the head going to (9,23) in the air and landing planned at (9,22). An exit hole gives the same result. These assertions stop at power resolution. They do not assert the outcome of a subsequent landing.

The 48 final checks gave 36 passes and 12 failures on clean main. The proposal passed 48. Ten misses on main were legal immediate hops. The other two were missing landing refusals when four holes or an arriving head ruled out the landing. The proposal lets the engine give its normal landing fizzle and disarm the request in those cases.

## Cause and scope

The held timer uses a straight scan that stops at an unwrapped edge. A portal works for the actual move. Extending that scan can arm a jump on a cell that clears before jump resolution. Hunger, spit and even a dash that moves a three-segment snake's neck clear can do this. A later tap would then count as a second press and spend stamina on an open-ground jump.

Only the new case uses a one-move attempt. On a stationary hold the existing 80 ms timer marks the touch if the player can jump through an exact directional entry now. The exit must show a hole, active fire or a grounded body other than an ordinary moving tip. A lift still taps in the usual way. A swipe by either finger revokes the eligibility. The mark lives on that touch and disappears when the touch ends. In solo play, immediately before the next move, the controller consumes the mark and rechecks the player, route, hurdle and any intervening real jump request. It uses the normal tap and engine calls. Any request still waiting immediately after that move is withdrawn before lesson processing, the held power released, and the stationary touch can still tap on lift. A successful jump or refusal already consumed it.

The new hold has **no speculative pending ring before the move**. Only eligibility is established at 80 ms. The engine determines the actual jump and landing during that move. This keeps an intervening deliberate tap from turning into an open-ground leap. A jump already waiting at the timer retains the existing immediate second-press behavior. Two deliberate taps still force a leap. No timer, ordinary five-move jump window, engine, protocol, tuning, lesson, dependency or public binding changes.

## Neighbours and siblings

Source command `git grep -n 'hurdleAhead(' -- game | grep -v 'function hurdleAhead' | wc -l`.

Both counts: 2 callers and 2 entries.

- `game/input.js` retains the existing scan and pending-press priority. The fallback is solo only. It excludes personal wrap, stun, active flight, the player's neck, a different entry or direction and an unready jump. Scripted controls cover a queued turn, a turn away before or after timeout, cancellation, either thumb swiping, early lift, later lift and a tap followed by a swipe. Host and guest dispatch are unchanged in the inert probes.
- `game/lessons.js` retains the default scan and expiry rule. The probe checks that the scan still stops at the edge, and that the new attempt leaves no pending jump after a cleared exit. It does not run the lesson system.

The next deliberate tap waits after a hungry tip, mushroom hit, ordinary departing tip or dashing neck clears the exit. The check also covers one millisecond before hunger, growing and stunned tips, a final open move, golden stamina, first and last burning tick together, warning and expired fire, a hole beyond the exit, closure on approach, an approach turn and the flat six-cell reach.

## What let it through

The touch checks in `tools/input/03-touch.js` exercise flat hazards and resting or swiping fingers. An unwrapped edge with an open directional entry requires a separate case. The new probe follows the input through power resolution and tests the next tap after the original hurdle clears.

## Verification and limits

Run in an isolated clean copy of the pinned revision with the output directory beside it. The first probe exits 1. The second exits 0.

```sh
node --check ../touch_local-output/check.cjs
node ../touch_local-output/check.cjs
git apply --check ../touch_local-output/fix.patch
git apply ../touch_local-output/fix.patch
git diff --check
node --check game/core.js
node --check game/input.js
node ../touch_local-output/check.cjs
git apply --reverse ../touch_local-output/fix.patch
git diff --exit-code
```

One initial test assumed a doused fire left the exit empty. The dasher actually occupied that cell on its way through. The corrected test requires both the dousing event and a legal jump over the replacement body. The final probe was run on both versions. Syntax, applicability and whitespace checks passed. The disposable clone is clean.

The probe uses Node 24.22.3, inert touch listeners, supplied time, extracted controller calls around the move, isolated power, weather, food and portal functions and the move through power resolution. Only safe clear paths advance the scripted bodies for a later press. All snakes use scripted human directions. The steering callback is inert, with queue changes supplied directly. No suite, full game, renderer, AI, browser, live input, study or network play was run. No actual pixel, arrival timing or incidence claim.

Approach cells, hazards farther beyond a clear exit, segments of snakes in flight, future fires and delayed online input remain deferred. The earlier flat and personal-wrap approximations remain. Real tap timing, simultaneous powers beyond the scripted cases, visual feedback and integration checks remain unverified. The two earlier candidates and both challenges were read as findings only.

Readings taken include AGENTS and imports, other-builder and role guidance, privacy, security and input, bug, test, test-writing and sweep rules, controls design 42, jump and portal sections of design 40, tuning, input tests, controller, lesson and engine source for the functions above and the branch-count definition.
