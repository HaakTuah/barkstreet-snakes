# A turn already pressed on the guest screen

The patch applies to aaeb838f355f2d63c5bfca0ed6ee7e27cd9ebf49 and produces e064c944814ee33655dc3745d00c4fc5b0a5fdf5. The starting tree is the support patch on 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Local candidate only.

## Cause

A guest sees the new heading when a move arrives. The copied board clears the remaining queue. At tick 41 the learner reaches (10,9) facing Right with the other player's landing three moves ahead at (13,9). The board alone cannot tell whether Down has already been pressed. The lesson could speak and spend a teaching round just before the learner turned away.

## Reading taken

Design 40 says to retire the line when the opportunity goes. The guest's own directional press is evidence available on that screen. After the normal send, the input handler notifies Lessons. The existing turn helper classifies these presses using the current head, neck, heading and stun, with a separate queue and reversal record. It never turns the guest snake. The lesson record belongs to that snake alone. A matching heading on a later move retires the corresponding press. A new snake in that seat starts clean. The same readiness check governs a new jump hint, a blocked hint and a line already showing. The guard covers the introductory crossing and island jump and a missed jump. Dash advice is outside this patch.

There is no confirmation of acceptance. I chose to forget unmatched presses after a full queue of copied moves, currently three. This bounds a stale hold. An unusually late turn may outlast the hold, and a turn that never takes effect may briefly hide a valid hint. This change cannot recover input that the screen never saw.

## Evidence

On Node 24.22.3 the separate check failed before the fix with one wrong receipt at tick 41 for Right then Down. It passed after the fix on keyboard and swipe. Right alone still shows one cue and two jump presses reach (14,9). Right then Down leaves the log, round flag and receipt unused and reaches (10,10) next. Repeated Right, replacing Down with Up, a rolled reversal, a refused reversal, blocked placement, turning after display, one and two moves of delay, expiry, replacing the board in the same seat and continuing locally passed. The two-move delay caught an early expiry in the first draft. Each observed match now renews the wait for the remaining directions.

The unchanged friend --fixed check still fails at tick 41, before and after this patch. It plays the presses only on the board that moves the snakes. Its guest never receives a local press. Without that information the copies offer the same evidence for Right and Right then Down. Altering the fixture or suppressing both would conceal the distinction. The separate check keeps the board copies and additionally exercises the local game listeners with an inert recipient. It checks neither message contents nor delivery.

The unchanged support, routes2, planks --fixed, earlylook2, island, jumpjoin2 and takeoff examples passed. Syntax and scoped whitespace checks passed. Both new methods fit the shape marks by inspection. The notification adds no branch or line to the existing steering function. No gate run.

Read AGENTS and imports, other builders, project and input security, bugs, game design, tests, code shape, teaching entry and handoff, design 09, 30 and 40 and relevant lesson, input, movement, board copy and setup code. Adapted the supplied friend and support fixtures with in-memory receipts, synthetic boxes and inert listeners. No live game, real guests, network play, render, storage, audio, AI decisions, studies, measurements, suites, dependencies, delegated work, commits or publication. Real device fit and delivery remain unverified. All holds remain.
