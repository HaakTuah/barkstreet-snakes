# Aiming the mushroom, step 3

Stance: adversarial.
Score 6/10. Hold. The gesture works on a clear board. A first placement can spend a round of teaching after the direction is fixed. An airborne player can miss the whole reply despite landing with five usable turns.

## Findings

**Blocking. A queued turn can fix the shot before the line counts.** In game/lessons.js lines 98–102, tick less than spitAt is necessary but insufficient. In check.mjs lastTurn the player swallows at (7,2), falls to three, moves up on tick 6, then queues Right, Up, Right. The first available side at the sampled ticks is left on tick 8, head (13,1). Up and Right remain queued. Down cannot replace Up. Reversing Right changes only the last entry, and another direction can only append. The engine reads Up and fires from (13,0) before the next turn. The shot leaves the board, the rival keeps seven, and the line has already logged and counted. Omit the second Right and Down replaces Up. The shot from (13,2) hits (13,4) and the rival is left at three. With either queue and no correction, it misses. See game/input.js lines 42–58 and engine/step.js lines 42 and 80–86. Recheck the effective turns at first placement. Reject a locked shot without counting, keeping the one-turn correction.
Job: asked

**Blocking. The reading hold is unreachable even on an open board.** The landing and reply cases exercise game/lessons.js lines 38–43 and 100–107 with chatter/talk.js lines 387–392 and 418–431. The first placement counts immediately. The aim can last eight intervals from tick 1 to 9, the reply eight from 10 to 18, the wet words five from 12 to 17. Even eight intervals at the slowest 170 ms stay under 1.4 s. Those lines request 4.2, 4.2 and 3.9 seconds. The warning about a lethal crash at three can also be cut to one interval when an apple deflects the shot. These are tick bounds from tuning.js and engine/core.js, with no human reading measurement. The supplied check tests the requested hold and enforces early removal. It does not establish a readable lesson. Separate the chance to start actionable words from the reading hold for a still-true explanation. Do not leave expired steering instructions up.
Rule: docs/design/30-teaching-by-showing.md, Your snake’s voice, How long
Job: asked

**Blocking. A jump erases an actionable reply.** At game/lessons.js lines 95–102, the hit is available for one step only. In reply the second player takes off with a double jump press just as the shot hits at tick 9. The engine records the hit, but flight prevents the offer. On landing at tick 13 the hit is gone. The only line is the crash warning. At tick 16 Down aims a strength-five return from (22,11) on tick 18. It hits the first player at (22,13), reducing eight to three. Up leaves eight. Without the jump the same hit gets the reply. Preserve the hit for that mouthful and retry while a legal turn remains. See engine/step.js lines 26–27 and 62–76.
Rule: docs/design/40-powers-and-moves.md, Mushrooms come back up, The lessons
Job: asked

**Blocking against the stated priority.** In safety the snake is at three. The hunger warning starts on the first placement opportunity. When the wrap countdown starts there too, game/lessons.js line 197 returns before lines 199 and 136–146 can replace the pending aim. Its live test at line 100 still passes. The shot counts and food speaks one step later. Without the countdown only food speaks and no aim counts. The full mouth passes the apple at (8,2). A turn right on the launch tick collects the one at (14,2). Choose urgent speech independently of a banner return and recheck its priority at placement.
Job: asked

**Nonblocking reservation gap.** In edge the protected cells from (22,12) are x 23 through 27 with or without wrap, game/lessons.js lines 45–52. A shot one step later from x 23 hits x 1 with wrap, vanishes at x 24 without it. The extra cells do not represent the wrapped path. This does not demonstrate a visible overlap. Keep the reservation claim limited until the actual cue and engine path are compared.
Job: unforeseen

## Verification

The staged trees matched c0c67dd0, 57f88fca and ffe438b3 on 626653ae. Node 24.22.3 ran check.mjs from the staged checkout, reproducing the findings. It asserts observed behavior, including defects. Revisit those expectations for a fix. Fixed human inputs, seeded rules boards, inert receivers, synthetic 360 square and 182 by 40 box, head centers at tick boundaries only. The first-fit case uses actual board reservations with no artificial blockers. No inference about intermediate rendered frames or device sizes.

The wake boundary worked. Waking at tick 8 let Up change launch to (23,11). Waking at tick 9 left launch at (23,12). A clear shot landed at (21,12), the player crossed it at three without swallowing, and the wet lesson ended at tick 17 while the mushroom stayed. An apple at (17,12) diverted the shot to (17,11), wet until tick 15. Both supplied current mushroom and ordinary hunger checks passed. The earlier banner check was read only.

Read AGENTS, imports, other builders, reviewer and review guidelines, floor and game security, input, bug, game design, testing and shape guidance, voice and copy and slop bar, entry 4 and its spec, designs 30 and 40, staged checks and mushroom report, relevant controller, input, speech, tuning, engine and setup passages. No game edits, suite, gate, browser, renderer, AI decision, live service or storage. All holds remain.
