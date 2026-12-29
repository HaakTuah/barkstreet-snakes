# Jump opportunities, entry 4 step 3

Stance: adversarial.
Score: 6/10. Hold for the landing defect.

## P1 blocking — both examples can jump into certain death

In game/lessons.js 764–783, jumpPath stops at free bark. Neither return asks whether the head has any way off it. The same check at 810–812 keeps an example live when its landing moves into a dead end. No rival choice or change in the board is needed.

Fixed moves on a 24-cell board, heading right. On the last column x23, cut away rows 5–8 and 10–13. The landing at (23,9) is clear. The neck is behind it, the edge ahead, and the holes on both sides are too wide for a plain jump.

- At (19,9) a flier is coming up to (22,9) in three moves. The two-press cue appears and counts. Two presses clear the crossing and land at (23,9). Straight, up and down each kill the player boxed on the next move. Turning down when the cue appears reaches (19,14).
- Start one cell earlier at (18,9) with the crossing at (21,9). The first example works. Jumping then lands at (22,9) and allows a turn down. One crawl later the cue still shows, now pointing into the same trap.
- In a pocket at (19,9) with a hole at (22,9), the one-press cue appears and counts. It lands at (23,9) and the next turn kills the player. Turn down and jump immediately instead to clear the side hole and reach (19,14).

Opening only (23,10) lets both original jumps land and turn safely. Keep these controls. Check for an onward move past the landing at offer and retention, including the changed landing on a later double press. This needs only visible terrain. It asks for no prediction of other players.

Job: asked

## P2 advisory — both presses can be due before the very next move

game/banners.js 63–68 and game/lessons.js 797, 815–817. With the other player's takeoff at tick 40, the first slot is tick 43 at (10,9), one move before both heads reach (11,9). The line counts immediately. One press before that move leaves the player stunned, both presses in that same interval clear the crossing. This is a valid jump but a poor first example. Prefer the earliest clear crossing to spending a lesson on the final move. Even a three-move crossing is brief. I did not measure a person's reading speed.

Job: asked

## Evidence and limits

Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c plus the joined patch verified as tree 5be80f90316c2c63c26e6180dfc09cd42103f7fc. Node 24.22.3 passed check.mjs and syntax. The same file with --fixed fails on the unexpected crossing cue. That mode expects both unsafe examples suppressed and the unsafe retained line withdrawn, and keeps the positive controls. The cadence observation is separate.

The check adapts the joined fixture's inert receivers and uses real Chatter, keyboard and touch listeners, seeded human moves and in-memory receipts. Synthetic board states, no claim about frequency, screen fit or online delivery. No game changes, live play, AI decisions, real storage, rendering, audio, timing measurements, suites, commits or publication. All holds remain.

Read the project instructions and imports, other builders, reviewer and guidelines, security and input, bugs, tests, test writing, code shape, game design, teaching queue and handoff, designs 09, 30 and jump sections of 40. Checked the supplied joined, island and leap-now evidence, lesson and banner decisions, Chatter, setup, tuning and engine move, power and collision handling.
