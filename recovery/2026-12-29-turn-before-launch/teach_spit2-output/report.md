# Aiming a mushroom, second proposal

This replaces the earlier mushroom patch. Applying fix.patch to the index at 57f88fca74ba1bb1626a01e0d1fbc3244daf26ab produced 76a69755c454d56fc7154eee611d563902b1452f. Only game/lessons.js changes. The earlier outputs remain intact. All holds remain.

## Decisions

“My turns aim my spit at heads.” and “Hit! I turn to aim my spit back.” explain a rule in the first person. Only a real hit gives the second line. A new line needs a chance to turn. A shown line can finish its 4,200 ms reading hold, even after launch. A player joining the line late still has very little time to act on that particular shot. I assume the message can teach the next shot too.

The local player and launch tick identify a mouthful across a jump. A turn queued for the launch tick arrives too late. Before launch the last queued turn can be replaced. Earlier turns are fixed. During a stun the player can revise the wake-up turn if it occurs before launch. Flight defers a new offer until landing. The reserved cells stop at the edge or a hole, or continue across an edge for a wrapping snake.

Hunger at three takes precedence both at announcement and first placement, including ticks that also need a banner. A steerable shot can replace an ordinary line. “I slide over my wet mushroom.” gets 3,900 ms when it can start on a fresh mushroom of the player's own. It yields to a displayed aim, reply or crash warning. The unrestricted replacement in the first proposal could cut those words to one interval. On consecutive open boards, aiming therefore speaks in the first two rounds and a wet landing in the next two. Each count still requires placement. A reply covers the general lesson for that round only. No new storage key or external input.

## Fixed actions and verification

Run check.mjs from the staged checkout with Node 24.22.3. The supplied challenge reproduced the first proposal's failures. The new positive test failed first on the locked queue. Revised checks passed, as did the earlier ordinary hunger check. The incremental diff passed the whitespace check. No structure gate run here. The former mushroom branch is split into selection, eligibility, reservation and placement.

* A player at (13,1) on tick 8 has a first available side on a synthetic 360 square. With Up then Right still queued, Down cannot change the shot. It misses from (13,0) and the aiming lesson neither logs nor counts. With only Up queued, Down replaces it and the shot from (13,2) hits (13,4), shortening seven to three. No correction misses. A separate case locks the queue between offer and placement.
* A hit at tick 9 as the second person jumps gets its reply on landing at tick 13 with five turns left. Down at 16 fires a strength-five return from (22,11) at 18, shortening the other player from eight to three at (22,13). Up misses. Both were checked against the ordinary grounded reply.
* Hunger at three crossing on the same step as the wrap countdown gets the food warning, alongside the banner. The blocked shot spends nothing. Right on the launch tick collects the apple at (14,2). A different board checks urgent takeover after a visible aim.
* The reservation from x 22 is 23, 0, 1, 2, 3 with wrap and 23 alone without it. A shot from x 23 hits x 1 or leaves the board. Wake-up at tick 8 permits the turn and at 9 does not.
* A clear landing and a deflection off an apple both leave the aim readable. Separate boards exercise wet words through drying, blocked and removed food, full reading holds, loss of the seat, board or life, autopilot, changed cheek, first two shown rounds, quiet later rounds and golden mushroom exclusion.

Read the earlier bite and aiming challenge reports, the aiming challenge check, the earlier staged work and the relevant lesson, input, voice, engine, banner and tuning passages under the same AGENTS, floor, security, builder, testing, game design, shape and voice guidance as the first proposal. The new check adapts the challenge's fixed human actions. The supplied original checks and reports were left alone. Tests use a seeded board, inert receivers, synthetic clocks and boxes, and no real-time measurement. They do not verify human readability, actual screen geometry, intermediate frames or online delivery. No browser, real game, renderer, AI decision, sound, live storage, network play, study, suite or gate.
