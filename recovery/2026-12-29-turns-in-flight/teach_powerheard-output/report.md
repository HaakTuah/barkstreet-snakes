# A guest has already pressed jump

Teaching entry 4, step 3. Only the second pendingread finding. All holds remain.

The base was 626653aed2edf3842c4e19ae5f5fdf1189582b7c. The support patch produced aaeb838f355f2d63c5bfca0ed6ee7e27cd9ebf49. The pending increment produced e064c944814ee33655dc3745d00c4fc5b0a5fdf5. This fix.patch applied to that tree produces 3ab5147e8be3ff048fe0e06378da153cae1cc808. Its only changes are in game/input.js and game/lessons.js.

## Cause and reading taken

The guest has pressed once but the board still shows no waiting jump. The local lesson sees an armed jump immediately. The guest's lesson could still place the two-press cue and spend a teaching round, or keep the obsolete cue visible. Checking only after a copied move missed this interval.

After the unchanged guest power send, the jump alone notifies Lessons. The send keeps its arguments and return value. Lesson state remembers the snake, tick and already visible arm. The same jump readiness check protects initial selection, first placement and the visible line. It covers crossing, island and missed-jump advice. Lifting a finger or key leaves a waiting jump intact. A press earns no jump credit. That still takes a personal leap event.

A later copied arm extending the one already seen, a flight, a leap or a jump refusal lets the board take over. The hold also ends on a change away from guest control or when the usual five-move window has passed. A new snake starts clean. This is a bounded local hold and supplies no confirmation of acceptance. A missing or withdrawn press can briefly hide advice. A late response can outlast the hold. Touch cancellation, keyboard, steering, dash, host, copy, gameplay, timing and wording are unchanged.

## Evidence

Node 24.22.3. The original pendingread check reproduced both guest failures before the fix on keys and touch. The separate check.mjs failed before the change at tick 41 with a visible guest cue and one receipt against silence and zero locally. It passed after the change.

Two humans start facing Up at (9,9) and (13,13). The second-seat learner turns Right and the other player jumps twice. At (10,9) the learner presses Space or taps once before placement, after a blocked attempt or after display. Both learners now retire the cue. Only a line already shown leaves a log entry, round flag and receipt. Without the press, repeated layout keeps the cue and one receipt. A further press launches at tick 42 and lands at (14,9). Waiting a move to press again launches at 43 and lands at (15,9). Jump readiness returns on landing. A mouse click also retired the pending cue.

An open crawl with no matching move recovers after the window and invents no missed jump. With a matching press immediately or two moves later, the copied arm governs expiry and the missed-jump lesson appears once. Pressing again hides it. A fresh board in the same seat starts ready. The test checks the copied snakes stay unchanged on guest input.

The unchanged pending check passed. The unchanged pendingread check with --fixed still fails first on fly down at tick 44. The separate turn during flight remains outside this increment. Syntax, scoped whitespace and reverse applicability passed.

## Scope

Read AGENTS and imports, other builders, security and input, bugs, game design, tests, code shape, teaching entry and handoff, designs 09, 30 and the jump parts of 40, the supplied findings and relevant prior examples, inputs, lessons, movement, ordinary copy and setup paths. The focused test adapts the pendingread receivers with real local input listeners, Chatter off for rivals, ordinary human moves, Online.tick and Online.apply, synthetic boxes and memory receipts. It checks local lesson decisions, log and status only. No live game, network play, real devices, browser, renderer, external storage, audio, AI decisions, timing study, suites, gates, dependencies, delegates, commits or publication.
