# Guest turns during a jump

Stance: adversarial.
Score: 7/10 for this focused review. Two blocking gaps in equivalent guest jump teaching. Both concern lesson delivery. Neither changed the moves played.

## P1. A turn expires before the first chance to turn

At game/lessons.js 850–857 the limit counts copied steps. A plain jump can spend all three of them without taking a turn. The head is still following the jump on the landing step (engine/step.js 62–84).

At tick 40 the learner jumps twice from (6,9) facing Right. At tick 41, with three moves left to land, the learner presses Down. The other player moves up from (13,16) and presses twice at (13,13) on tick 43. On tick 44 the learner lands at (10,9). The other landing at (13,9) is three cells straight ahead. Down is still queued. The local learner stays quiet. The guest sees and logs the double jump lesson, spends one teaching round and marks the line told. The control is correctly absent after the earlier jump. At 45 both learners turn to (10,10), leaving the crossing behind.

Moving the same Down one step later keeps both silent. Omitting it lets both speak. These neighbours rule out blanket suppression on landing. Keep the turn through a known plain flight and its landing. Count the bounded wait for an unmatched turn only where it could have been taken. No delay or missing local press is needed to show this failure.

Rule: docs/design/40-powers-and-moves.md, The plain jump hops islands, 111–113 and Leap now, 151–154.
Job: asked.

## P1. A single jump press leaves the two-press instruction in place

At game/input.js 108–113 and game/lessons.js 860–864, 889–895 the guest can see their own jump press before the next copied step. The lesson checks only the copied power state. This related omission already existed in the surrounding candidate.

Start at (9,9) facing Up. Press Right while the other player jumps twice from (13,13) facing Up. After tick 41's offer, before the first placement, press Space once or tap once. The local line is dropped. The guest now sees the two-press instruction and control and spends the receipt. Pressing once after placement also leaves that instruction visible for the guest. The existing receipt belongs in that case. In both cases one further press alone launches the jump on tick 42. The two-press line no longer describes the remaining input.

Retire pending and visible jump advice when the guest asks for a jump. Keep the hold local and bounded until ordinary evidence arrives. Release alone does not withdraw an armed jump. Avoid counting a press as a successful launch. Keep the actual input path unchanged.

Rule: docs/design/40-powers-and-moves.md, Leap now, 151–154.
Job: unforeseen.

## What to carry

Keep the local evidence. Right twice still teaches and Right then Down stays quiet, with the matching local result on both controls. Testing the countdown listeners alone, a rejected reversal, a repeated direction, a queued pair and a rolled pair all recovered readiness with the real queue. The guest's copied snake stayed unchanged on input. The private queue uses the game's turn classification without firing a power. A bound for unseen acceptance is reasonable. These two gaps can be addressed with information already available to the learner. Neither requires predicting a remote choice.

## Evidence and limits

Node 24.22.3, base 626653aed2edf3842c4e19ae5f5fdf1189582b7c, support tree aaeb838f355f2d63c5bfca0ed6ee7e27cd9ebf49, pending tree e064c944814ee33655dc3745d00c4fc5b0a5fdf5. check.mjs reproduced both findings on keyboard and touch. With --fixed it requires parity and failed first on fly down at tick 44. Output records visibility, receipt count and whether the learner has jumped. Syntax and scoped working copy checks passed.

Adapted the pending inert receivers, ordinary copy adapter and rules setup. Fixed human input uses real key and touch listeners, the ordinary movement helpers, Online.tick and Online.apply in memory, Lessons and real Chatter with synthetic boxes and in-memory receipts. Countdown checks cover input and readiness alone. No assumptions about delivery, real devices or reaction time. No live game, browser, network play, renderer, real storage, audio, AI decisions, studies, suites, gates, source edits, commits or publication. No delegates. All holds remain.

Read AGENTS and imports, other builders, reviewer and both guides, floor and project security, input, bugs, game design, tests and code shape, teaching entry and handoff, designs 09, 30 and relevant parts of 40, friend challenge, support and pending reports, pending check and the relevant turn, power, copy, movement, lesson, speech and setup paths.
