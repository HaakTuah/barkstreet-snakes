# When the last segment leaves

Challenged 2026-12-29 against main 626653aed2edf3842c4e19ae5f5fdf1189582b7c.

**The ordinary crossing holds.** In the one-cell example, assume clear destinations, ordinary movement and no other changes. From tail to head 9–12, the rival retains 10 over the pit. The rider can move north onto it. From 10–13, the departing tip leaves no stamp at 10. An approaching rider who tries it hits the rim. A rider already there can reach clear bark on that very move, even with its own body still across the hole. If instead stunned over the hole, its head stays and it falls once the last other living occupant leaves.

**Clarify the held tip.** With growth remaining at the movement decision, the rival moves its head and keeps its tail, increasing length. With stun still active, it stays put. Both retain the stamp. Growth is an exception to the example's constant length assumption. Stun ceases to hold the tail at equality. Hunger can spend growth or remove a segment before this decision. Even the rider's own tip matters if it lies there too. Only the part it keeps bars entry.

## A minimum-length counterexample to guaranteed support

Put the rival eastbound on row 10, tail 21, neck 22, head 23. Put a single pit under the neck. A length-four rider heads north from (22,11), body straight south. Both are live and grounded. Assume straight moves, moving tails, no powers, no active wrap or eastbound portal at (23,10), no other hazards, arrivals or support. The rival's destination (24,10) is outside the board.

1. The neck is stamped. Even after the rival's crash is known, the admission calculation keeps 3 − min(3, 3 − 3) = 3 cells, so neck index 1 qualifies. The rider can advance in either processing order.
2. A crash at length three is fatal. The rider moves, the rival is marked dead, and the final check finds no other living occupant. The rider falls on the same tick. At length four with room to turn and ordinary crash cost, the rival can instead survive and retain its neck.
3. Move the pit and rider one column west, under the tip. If checked first, the rider sees no stamp, incurs a rim crash and is skipped on later passes. With room it can bounce. If the rival crashes first, its tail is stamped again and index 2 now qualifies. The rider can enter and fall as above. This order dependence is a candidate for a focused reproduction. The more general advice to avoid a moving tip still holds.

A loss of support making a grounded head fall agrees with design 40, lines 190–211. That passage does not settle whether a doomed snake should admit a new rider or whether processing order should change a bounce to a fall. These are conditional source traces. Actual occurrence on a generated board and a full tick remain unverified. No confirmed engine defect.

## What the cue can tell you

The hanging tip and glints help locate the end. Growth, stun, turns and a crash can change what stays. A player may see the short snake facing the edge. The inspected shading gives no indication of collision processing order. The same geometry can have different outcomes. Human recognition remains untested. Read the tip as a warning and aim to have your head on bark as it leaves.

## Evidence and limits

- Tuning lines 6, 82 and 97–101, engine/core.js 45–61 and engine/step.js 28–37, 46–51, 126–145 establish the edge, tail flags and stamp. Engine/pits.js 12–24 and engine/step.js 193–239 cover admission, other arrivals, collision retries and tail marking. A stamped body that fails admission can itself be the obstacle.
- Engine/step.js 257–286 and 317–356 resolve crashes, movement, death and intervening effects before fallIn. Engine/pits.js 41–50 checks the grounded head and any other live occupancy there. It skips a flier and never rechecks the supporter’s head, flight or admission criteria. The jump estimate at 27–37 and escape check in engine/crashes.js 117–125 answer separate questions.
- Read the bridge report, relevant design index entries and pit passages in 03, 38 and 40, render/bodies.js 120–144 and 288–349 and static pit references in render/core.js. Also read AGENTS and imports, other-builders, reviewer and both review guidelines, SECURITY, bugs, cleaning, tests and relevant test-writing guidance.
- Node 24.22.3 ran check.mjs from the pinned checkout. All assertions passed on the exact isolated bridgeAt function with hand-supplied flags, target stamps and crash membership. No game, tick, rendering, suite, external comparison or project change. All holds remain.
