# Refused moves and interruptions

Teaching entry 4, step 3. This is the replacement increment over staged tree 57f88fca74ba1bb1626a01e0d1fbc3244daf26ab. Apply fix.patch once there. It changes game/lessons.js alone and produces c8d8ffc9e989b463fc994b34e1410f663afa631f. A separate index matched the tested file. The whitespace check passed. All holds remain.

## Decisions

The four short first-person lines explain the engine's reason in the past tense. Stamina may have recovered and an automatic turn may have moved the snake before placement. Each line protects the cell the snake faced and any nearby meal. Its first visible placement counts once per round in each of the first two rounds that show it, using the existing snake-taught map. The offer expires at the next move if unseen. A successful retry on its own leaves a visible line its normal reading interval.

The previous increment let a refusal survive both a new pickup and an injury. It considered only hunger, the minimum length and the offer's age. The revision records the local player's latest pickup or hit on the board before news selection. A simultaneous refusal cannot start and an older one cannot resume, even if layout misses the intervening move. The event check covers eating, crashes, cuts, catching fire, burning, starvation and a mushroom hitting this player. Length loss also invalidates a reading. Another snake's meal does not interrupt. The line choice is separate from interruption detection and placement eligibility. The reported shape failure prompted that split. No gate was run here.

A golden leaf warning can still wait behind the earlier stamina banner. Steering away before a golden dash worked. Dashing straight into the edge immediately after the pickup was fatal before the queued leaf words appeared. The revision clears the conflicting refusal and leaves the existing pickup warning intact. Prompt pickup speech remains a separate lesson change. No coach, guide, first-crash, engine or banner queue change.

## Focused evidence

The supplied challenge reproduced the earlier conflict. The revised positive check failed first on the old simultaneous leaf pickup. Node 24.22.3 passed this check, the original refusal check and the supplied ordinary hunger check on the revised file.

The new check covers the simultaneous and next-move leaf, visible and blocked placement, a skipped layout followed by a safe golden dash, another person's pickup, a crash from eight to five, a second crash with a refused jump, unseen and then repeated dash refusals, automatic turns, ordinary retries and urgent hunger. It uses fixed human inputs and real moves, the seeded rules setup and actual lesson and Chatter placement logic with inert output recorders, synthetic boxes and memory-only records. It does not establish readability or learning in play.

Read the original assignment's AGENTS and imports, other-builder, security, privacy and input, bugs, game design, test and shape guidance, teaching entry and queue, designs 30 and relevant power passages. Revisited the specified challenge and check, lesson, crash, step, power and food events. No helper agents, live game, renderer, sound, persistent storage, computer-player decisions, studies, suites or gates.
