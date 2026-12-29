# Length 3 food warning and the saving turn

Stance: adversarial.
Score: 10/10 for this focused local check. No blocker in the corrected queue path. All holds remain. This is not a shipping review.

The food warning can stay active. In a lean season a meal restores 8,400 ms, and snow accelerates hunger by 1.75. Even with no time elapsed, the first term of the warning at length 4 is at most 8,400 / (6,000 × 1.75), or 0.8, after eating while starving. The engine takes the larger of the previous reserve and the meal, so this bound depends on starting hungry enough. The second meal in this check follows a starvation loss.

## Reproduction

Run check.mjs from the patched checkout in Node 24.22.3. The two fixed human queues start on a staged lean board during a late clear spell. The board pins earlier hunger and the next weather draw. No warning, growth, event, queue reservation, or later hunger values are assigned by the check. The first bite banks stamina, causing the actual charged lesson to occupy the banner. Growth to four clears hunger. On move 8 the engine changes to snow and a new warning waits behind the lesson.

On move 49 hunger removes one segment and the head arrives at (5,0), heading right with a downward turn to food at (5,1). The reserved cells leave no room for a 140 by 30 line in 360 board units at either end of the step. The queue release falls between this step and the bite and within the lesson wait limit. The engine takes the food on move 50, invalidating the urgent line, and grows on move 51. The same warning remains active. The check uses the game's queue calculations and explicitly invokes the due callbacks on a synthetic clock. No device timings or display sizes were measured.

- The first layer alone, tree 435406eab36ffcc01528d795a6efa09d6babd736, failed the post-growth assertion. The ordinary warning never appeared.
- Both layers, tree c0c67dd0caf98ee85138617352e8abe1fc9fd6ed, passed. The ordinary line was queued, skipped, then shown once. Only one hunger alarm was requested. With room to place the urgent line on a larger synthetic board, that line counts and there is no ordinary follow-up.
- A golden apple instead gave the shield lesson on its pickup tick. The ordinary warning waited behind it once growth completed. Switching the local selector to watch before the bite left no personal offer.
- An interrupted banner saved for a nap resumed once, as designed. A requested note followed by a change to watching skipped the former banner. Neither interrupted copy kept the callback that would release an unseen offer. This tests the queue and the nap save and restore expressions in isolation. Notes normally belong to watchers and napping to offline play. No live transition between seats is inferred.

The three-lesson cap, stale expiry and card policy remain separate pre-existing limits. The check uses inert announcement, sound and placement recorders and manually advances the queue for interruption and pickup controls. It does not run the interface, renderer, network, storage, sound, player AI, a round, project suites or gates.

Read AGENTS and its imports, other-builder and review guidance, security and privacy, bug, game-design, testing and code-shape guidance, entry 4, its queue specification and design 30. Examined the supplied layers, earlier challenge and setup, the rules setup and relevant hunger, food, weather, movement, seat, lesson, toast, placement and nap paths. No helper agent. The combined patch is the staged diff of the supplied layers only.
