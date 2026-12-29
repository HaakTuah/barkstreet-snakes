# One press for a hole, two to jump at once

Teaching entry 4, step 3 only. All holds remain. The increment changes game/lessons.js, the existing island and flier helpers in game/banners.js and the two lesson passages of design 40.

- fix.patch takes the warning candidate 0c48eb41a41944ed94827305e7e8c93455f22b1e to 5be80f90316c2c63c26e6180dfc09cd42103f7fc.
- whole.patch takes main 626653aed2edf3842c4e19ae5f5fdf1189582b7c to that same result. Both forward index applications, returning to the warning candidate and main, reverse applicability, syntax and whitespace passed.

## Readings taken

One press can wait five clear moves. In a pocket, teach it over a run of one to three holes with a clear approach and landing. A flier landing on the approach changes the choice. Offer the double press only over open ground with room for the full jump. A crossing outside the usual four-tick slot or with news already up gets neither cue. The ordinary hole lesson can share the screen with round news. Both defer to personal warnings, pickups and pending controls. A turn or press withdraws the cue. A blocked line stays uncounted.

The two earlier increments were independent. I used their existing words and movement examples on the newer warning code. Both now share one check of readiness, one lane check, a choice of lesson and a separate check of whether it can still speak. This also splits the double-press function that exceeded the branch limit. Used the existing voice holder for both. Only a pickup cue updates pickup tracking. I limited both examples to plain jumps because a held golden jump can fly on beyond the example. No engine, input, Chatter, global, storage key or rule change in this increment.

## Evidence

The new check first failed on the missing island receipt before the lesson change. The final pocket leaves both players space after the crossing. With the player at (11,9) and the other player flying well away, a press carried the player across the hole at (16,9) to (17,9). Shared news stayed up. Moving the other flight to land at (14,9) in three moves made one press lead to a collision at (13,9). Two presses passed above that landing, reached (15,9) and allowed a turn to (15,10). Only the matching lesson counted. Blocking the crossing lesson and turning before placement spent neither. Shared news also suppressed that crossing lesson.

Node 24.22.3 passed check.mjs and the unchanged island, leapnow, crossplay3, crossplay2, crossplay, choices2, expire and choiceread2 --fixed --expiry --expiry-fixed fixtures. Both input modes use actual listeners and Chatter with seeded human moves, synthetic boxes and time, inert recipients and in-memory receipts. The earlier checks cover personal loss, hunger, fire, contested landings and the mixed pickup warning.

Read AGENTS and imports, other builders, reviewer and guidelines, input and project security, bugs, game design, tests, test writing, shape, teaching entry 4, queue handoff, designs 09 and 30 and jump passages of 40. Consulted the supplied patches, reports and fixed checks, the lesson and banner handling, input, Chatter, tuning, setup and movement code. The test adapts the island fixture.

A later action or board change can still spoil a jump. The short crossing cue may be missed. Readability, fit and guest delivery are unverified. No live game, browser, rendering, audio, real storage, AI decisions, network play, studies, timing measurements, dependencies, suites, gates, helpers, commits or publication.
