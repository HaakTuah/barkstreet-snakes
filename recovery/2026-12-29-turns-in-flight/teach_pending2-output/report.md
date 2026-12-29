# A turn that waits for landing

This is the full directional fix on aaeb838f355f2d63c5bfca0ed6ee7e27cd9ebf49. Verified tree 5462daeb2bb43ac569ad94d38db934c955e13aca. Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Earlier candidate e064c944814ee33655dc3745d00c4fc5b0a5fdf5 remains separately available.

## What failed

The guest board omits the queue. The earlier candidate used the learner's own directional presses and gave up after three copied moves without seeing a matching heading. The landing check reproduced a false lesson against that candidate. After takeoff from (6,9), the learner presses Down at tick 41. At 44 the learner lands at (10,9) facing a crossing at (13,9). All three copied moves followed the flight. Down was still queued. The guest saw and logged the line and spent a receipt. Local play stayed quiet. At 45 both turned to (10,10).

## Reading taken

Design 40 says a plain jump lands where it was headed and then takes a turn. The lesson now records whether a ground turn was possible before each step. Flight, including the move that lands, and stun no longer spend the wait. A matching heading still retires the first press, including a turn seen in a golden flight. Three unmatched ground opportunities retire stale input. The bound uses the ordinary queue length. A turn delayed longer than that can still be missed, and an unaccepted press can temporarily withhold an opportunity.

The only input edit adds a directional notification after the guest's original send. The lesson uses the existing turn helper on separate fields. No movement, control, message, board copy or engine changes. No power or dash changes. The independent reader's single jump press finding is outside this fix.

## Checks

Node 24.22.3 passed the extended action check. On keyboard and touch, Down on ticks 41, 42 or 43 kept the cue, log and receipt clear at tick 44. With no turn both players saw one line without a redundant key. A delayed direction through landing expired only after three ground opportunities. Down then Left during a stun remained pending until the second turn took effect. The ordinary Right, repeated Right, queued, rolled, replaced and refused turns, blocked placement, withdrawal after display, delayed processing, same-seat replacement and continued local play also passed.

The unchanged support, routes2, planks --fixed, earlylook2, island, jumpjoin2 and takeoff examples passed. Syntax and scoped whitespace passed. The unchanged friend --fixed still fails at tick 41. That receiver alone sees no local presses and cannot distinguish the two choices. The action check uses actual human input handlers with inert recipients and ordinary game copies in memory. No input acceptance or delivery assumptions beyond the staged controls.

Read the supplied pendingread challenge and fixture, prior directional work, and relevant design, movement, turn, lesson, stun and copy paths under the same project readings and holds. No live play, renderer, audio, real storage, network play, AI decisions, studies, timing measurements, suites, gates, new dependencies, delegation, commits or publication. Device fit and real delivery remain unverified.
