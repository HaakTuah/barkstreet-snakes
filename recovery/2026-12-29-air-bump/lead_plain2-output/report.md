# A two-snake guard for the extra airborne step

Use this replacement `fix.patch` alone on main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. It changes only `bridgeFor` in `render/lead.js`. The preceding proposal remains separate. This version introduces no global name. It leaves the over-bark guess alone whenever a third snake is alive.

## Replay

The rider queues east from (9,3) after two northbound moves. The jumper is at (10,2) with a retained segment at (10,3). In both seat orders, the isolated preview on main advances east on all five boards. The patch gives these results.

| Pit rows in column 10 | Jumper | Preview | Move three on both trees |
| --- | --- | --- | --- |
| 3 | Already landed | Advance | Crosses |
| 3, 2, 1 | Flying above pit | Hold | Hits hole |
| 3, 2 | Landing from pit | Hold | Hits body |
| 3 | Landing from bark, bent tail | Advance | Crosses |
| 3, 1 | Flying above bark, bent tail | Hold | Hits hole |

Advance means the eastward raw offset after meetings follows a quarter or half cell of lead. Hold means zero. Both are zero at centre. No frame or final pose was observed.

## Cause

The hint accepted any retained segment behind another head. In `engine/step.js` a landing clears flight before occupancy while the head is still at its old position. Under `engine/pits.js` that old head above a pit excludes a bridge even then. Over bark the landing can support the rider. While a flight continues, the rule excludes the whole snake. The lifted path lacks a ground mark, but even a grounded part outside that path can only block a rider.

A plain jump must take its remaining airborne step. Turns wait. A midair bump can still bring it down and restore ground marks before collision checks (`engine/crashes.js`, airBumps). If the rider is making the predicted ground crossing, only a third live snake could supply that other flight. The patch makes no claim about third-party intentions, queued presses or future jumps. A different rider input can change the prediction.

## Counterexamples and limits

- A blanket rejection of flight loses the fourth board. Looking only at the head's terrain misses the fifth.
- Even a distant third living snake preserves the over-bark advance. It can still be wrong. A dead third does not interfere.
- An additional body could support the rider. Overlap keeps the original guess even when that body will move away.
- Above bark the guard requires an explicitly ordinary flight with a remaining step. Gold and unknown kind keep the original guess. A held golden turn may clear the route, and a held flight may extend an empty route. Even a released golden hop can still yield a false advance. A sole flier with its head over a pit is excluded regardless of kind.
- The sibling fallback in hopsTo already requires lastsFor, which excludes a sole flier. With multiple occupants the patch preserves bridgeFor. This reasoning assumes distinct live IDs.

## What let it through

A retained segment alone cannot establish bridge eligibility. A test of a landing from bark alone would miss the one extra airborne move. The paired bent-tail boards now check the offset and actual crossing or crash. Existing suite coverage was outside this check.

## Verification

Use Node 24.22.3 from the pinned checkout. Run `node ../lead_plain2-output/check.mjs base`, apply `git apply ../lead_plain2-output/fix.patch`, then run `node ../lead_plain2-output/check.mjs candidate`. The candidate expectation failed first on clean main. Both intended modes passed ten supplied human replays and thirteen isolated bridge controls each. Controls cover grounded parts, waiting turns, third snakes alive and dead, overlap order and golden or unknown flight. Forward and reverse patch checks and whitespace checks passed. Applied only in the separate scratch clone. No renderer, suite, structural gate or baseline change. All holds remain.

Same pinned readings as the preceding pass, including project and imported builder and privacy rules, bug, cleaning, testing and shape guides, design sections 03, 40 and 42 on preview, jumps and bridges, lead, powers, step, pits, landing, bump and tuning passages, supplied evidence and declared replay loaders. A separate split could let prediction readers skip body drawing code.
