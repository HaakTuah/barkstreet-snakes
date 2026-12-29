# Second seat spends a jump lesson after a turn is queued

Stance: adversarial.
Score: 7/10 for this focused review.
Severity: P1, blocking the claim of equivalent personal jump teaching. All holds remain.

## Finding

At game/lessons.js 822–825 and 846–863, the crossing offer and its placement both rely on knowing whether the player already queued a turn. On the copied board the lesson lacks that pending direction. The guest sees a key or tap for a crossing the player is already steering away from. It disappears on the next move, but the log, round flag and one of the two teaching rounds have already counted it. The next real crossing that round cannot teach it. The missing prerequisite is the player's pending turn at the lesson decision.

Rule: docs/design/40-powers-and-moves.md, Leap now, lines 151–154. The lesson goes with the opportunity, including when turning.
Job: asked.

## Two choices

At tick 40, two four-cell human snakes face up. The learner starts at (9,9). The other human at (13,13) presses twice. Compare the learner locally in the first seat with that same learner in seat two on the game's own copy. The same saved moves drive each comparison.

- Right alone puts the learner at (10,9) with three moves to the other's landing at (13,9). On tick 41 both give the learner the correct words and control. The other player's jump does not consume the learner's key. Two presses now clear the cue on takeoff at tick 42. Both land at (14,9), with one log entry and one receipt.
- Right then Down before the same step puts the learner at (10,9) with Down already queued. Local play stays quiet. Seat two announces and logs the double jump for that player at tick 41, with one receipt. The learner turns to (10,10) at tick 42. The cue clears, the receipt remains. The next move stays clear.

## Evidence and limits

Checked main 626653aed2edf3842c4e19ae5f5fdf1189582b7c plus routes2 whole.patch, tree d80b4bc3312314c9d8eccf6e411dcd0578e72a8e. Node 24.22.3 check.mjs reproduced both label variants. With --fixed it requires equivalent delivery and fails at tick 41 on the queued turn. The printed values show visibility, receipts and whether the learner has jumped.

The check uses the normal rules setup, game turn helper, engine and unchanged Online.tick and Online.apply in memory. Lessons.announce and real Chatter with chatter off drive inert recipients with synthetic boxes, time and receipts. The adapter comes from routes2. This checks the decision after each copied move only. It does not test input transmission, an actual session, a physical screen, fit, reaction time or frequency. No game changes, storage, audio, network play, AI decisions, suites, gates or commits.

Read the project instructions and imports, other builders, reviewer rules, input and project security, bugs, game design, tests, code shape, teaching entry and handoff, design 09, 30 and jump passages in 40. Checked the player, turn, lesson, banner, speech, game copy and movement paths and the relevant prior jump examples.
