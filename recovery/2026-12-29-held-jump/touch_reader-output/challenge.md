# Held jump through a directed entry

Challenged 2026-12-29 on main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Reviewed candidate `game/banners.js` blob `3c195114f4836c3b8ebc97a8fde5b3e6db94f41c` only. No production edits.
Stance: adversarial.
Assessment: 6/10. Hold this candidate. The original missed request is real. The new scan can convert one later tap into an immediate leap over open ground.

## Independent reproduction

Before opening the candidate or its report I set a three-cell snake facing north at (13,1), with no wrap, a northbound entry at (13,0), exit at (13,23), hole at (13,22) and clear landing at (13,21). The touchstart timer fires after 80 ms with the finger still down. Main leaves the jump unarmed. After advancing onto the entry and then through it, engine `leapPath` gives the expected hop from 23 over 22 to 21. The patch arms at the timer. The other reader's corner and queued-turn fixture is different.

## Findings on changed behavior

**Blocking. A first deliberate tap becomes a double press.** Each row starts on tick 94. Leave one thumb down and tap once after the next two clear moves. Main waits. The patch leaves a request armed through tick 99 and the same tap produces a `leap` event marked `now` on clear bark. The test calls the actual tap, power, jump, occupancy and hop functions. No second physical tap is needed. These are three independent ways to produce the effect.

| Candidate lines | Setup | Why the line is clear |
|---|---|---|
| 139–140 | Replace the hole with fire active on ticks [94,96). | The third cell is reached on tick 96. Fire has ended. |
| 141–143 | Replace the hole with a five-cell eastbound snake from (16,23) back to (12,23), moving once per tick with no growth. | Its segment at the exit becomes the tip on approach and leaves on crossing. The filter ignores only the current tip. |
| 125, 131, 138 | Keep the hole. Face east with north then west queued. | The first turn reaches the entry. The second turns west along the edge. Both turns are legal, queued before the hold. |

The default engine rule lets a second press leap immediately. The bug is counting the resting thumb as a first request for a hurdle off the actual path. For these fixtures the straight crawl, hazard intervals and pending turns are known. See `game/input.js:254–263,297–314`, `tuning.js:254`, `engine/step.js:80–85,128–145,163–164`, `engine/weather.js:108–110,170`, `engine/powers.js:9–13,129–131,153–169` and design 40, lines 98–147.
Job: unforeseen

**New false request at an expiring portal.** Candidate line 131 accepts the entry present now. Give it a shut time 1 ms after the current game time, with no body or flight keeping it open. From one row back, `portals` removes it after the approach. Calling `hop` at the edge now emits a landing fizzle. Main only records the closure in this probe. No difference in crash outcome was established. From the entry itself the same deadline still permits the immediate hop over a hole at the exit. Do not discard this last legal move. See `engine/step.js:385–389`, `engine/portals.js:41–47`, `engine/powers.js:87–98`.
Job: unforeseen

## Residual misses and inherited compromises

- Fire at cell three starting on tick 96 is jumpable on arrival. Both versions miss the hold. Candidate detects fire currently burning through tick 96 and skips fire starting on tick 97.
- A growing or stunned tip immediately at the exit is detected locally. A moving tip correctly gives no request. The guest receives portal, fire and stun data but no growth field. Its initial zero growth can suppress the same growing-tip request. The synthetic guest with a portal and hole sends a leap. The growing-tip guest does not. Both versions miss that growing tip. A guest's own pending turn is also excluded from host plans. These checks model available data only. See `engine/core.js:68,195–196`, `online.js:159–163,186–189,220–225,323–341` and `game/friends.js:375`.
- Existing in-bounds checks also arm for fire expiring before arrival and a second queued turn away. Personal wrap expiring on approach also arms both versions. Those approximations predate the change. The regressions above are on newly scanned portal cells.
- Holding directly at an open entry on its last usable move, a hole beyond the exit, a wrong entry, a mismatched direction, missing portal list, personal wrap, sixth versus seventh cell, a turn away during the timer, and cancellation via `swiped` all behaved as expected on the patch. Flight occupancy, future collisions, growth changes, extensions from other crossings, latency and real finger timing are unproven here.

## Callers

Source command `git grep -n 'hurdleAhead(' -- '*.js' | grep -v 'function hurdleAhead' | wc -l`.
Both counts: 2 callers and 2 lines below.

- `game/input.js:312` uses the queued heading and six-cell horizon. A second request while armed still bypasses the scan.
- `game/lessons.js:142` uses the default heading and eight cells after expiration. It still stops at the unwrapped edge. No lesson change found.

## Recommendation and evidence

Keep the entry direction and immediate crossing guarantees. For later crossings, distinguish arrival from observation using known queued turns, closure before the crossing, the fire interval at contact and segments clearing by contact. Preserve possible extension by a crossing or flight. If a narrower scope is chosen, record which valid future holds it would leave unresolved. A false request is consequential even when no jump takes off at the original obstacle.

Run from the clean revision with the two output folders beside it. The second test takes the reviewed source on standard input. The source checkout stays clean. Each probe exits 1 when the desired behavior is missed. Both exit 1 here for different reasons. Syntax and patch applicability passed.

```sh
node --check ../touch_reader-output/check.cjs
node ../touch_reader-output/check.cjs
git apply --check ../touch_crossing-output/fix.patch
patch -s -o - game/banners.js < ../touch_crossing-output/fix.patch | node ../touch_reader-output/check.cjs candidate
```

Readings taken include startup imports, other-builder, reviewer, security, privacy, input, bug, test and sweep guidance, design 42 touch rules and design 40 jump and wrap sections, tuning, controller, lesson, engine movement, fire, portal and guest snapshot code, then the proposed patch and report. Node 24.22.3, inert handlers with manual time, explicit ground advances and isolated first-party functions only. No full tick, game loop, suite, rendering, browser, network play or AI. No claim about frequency or subjective impact.
