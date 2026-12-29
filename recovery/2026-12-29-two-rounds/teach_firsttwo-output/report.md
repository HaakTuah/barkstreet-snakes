# Ordinary hunger in the player's voice

Local teaching step 3 proposal only. All holds remain. Apply fix.patch after the supplied first.patch at staged tree c0c67dd0caf98ee85138617352e8abe1fc9fd6ed. The increment edits game/lessons.js and game/toasts.js.

## Reading and decisions

“I need a snack soon.” uses the same voice as the two last-life lines. Its five words give it 3,450 ms. Only the first visible placement of ordinary hunger in a round increments youHungry. A new hunger episode within either taught round can speak again. Once two rounds count, later rounds keep the alarm, the unchanged bar and urgent escalation at three. Seeing urgency alone uses no ordinary count.

The current player, board, meal tick, hunger episode and length must still match at placement. A saving bite ends the old claim. When growth leaves the same episode active, an unseen ordinary line can be offered again unless urgent speech already covered it. The existing voice chooses the active line and records the first placement. The extra callback in the banner queue only served unseen hunger banners in the staged patch. Removing it restores the existing stale and irrelevant banner handling. Hunger no longer claims the banner turn, so simultaneous snow news gets through.

Only Records.kept handles the planned snake-taught map. Its single lazy read accepts numeric counters of 1 or 2 and retains other such entries. This patch updates only youHungry. The existing records adapter supplies the tab fallback. Concurrent tabs are not coordinated. Future guide reset work will need to clear the local cache and pending offers as well. No guide reset, records change, other key, dependency or additional script here.

## Focused evidence

Run check.mjs with Node 24.22.3 from the patched checkout. The staged tree failed at the first ordinary line on move 8. The increment passed. The check uses the rules setup, normal game-file loader and seeded helper, two fixed human queues, an in-memory records fake, inert output recorders and a synthetic clock. It exercises the actual lesson, banner queue, voice selection, reservation, spot and display logic with a simulated box and head position.

The supplied saving turn shrinks to three on move 49, eats on 50 and grows while snow keeps hunger active. The narrow board blocks urgent placement at both ends of the turn. A larger board can fit it. Checks cover blocked offers, delayed placement after growth, urgency shown instead, urgency after ordinary speech, the pellet and shield lessons, weather, switching to watch, board replacement, autopilot and repeated placement. A second board starts one cell farther back at length four so the pellet separates two real warnings in the second taught round. The two placements preserve a single round count. Reloading through the fake into a third round leaves ordinary speech quiet and urgency available. Other counters survive, malformed counts do not qualify. The incremental diff is whitespace clean and applies to the stated index.

Read AGENTS and imports, other-builder guidance, floor privacy and input, SECURITY, bug, game design and screen, tests, test writing and code shape guidance. Used entry 4, its queue specification and design 30, the supplied device, memory, challenge, line and saving-turn materials and relevant local player, record adapter, lesson, toast, round, chatter and rules setup passages. No unrelated bug identified. No live interface, renderer, player AI decisions, sound, storage, network play, full rounds, studies, project suites or gates exercised. The actual display and bar were not visually checked.
