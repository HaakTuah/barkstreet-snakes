# Barkstreet Snakes · 29 December 2026 · Banner states and the next lesson

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Keeping a warning readable

The [writer](fade_slots-output/report.md) and [independent reader](fade_reader-output/challenge.md) agree that an immediate obstruction wins over a predicted approach, even if the prediction is processed later. A clear banner stays where it is. If both slots are blocked, it fades in place. A fresh one starts at the top. These choices matter when a player is already tracking a head, the steering hint and a strike. The [local proposal](fade_slots-output/fix.patch) for #843 replaces the two flag maps with one state per slot. The scan creates a local function, and reselection can inspect the same slot twice. No evidence of a net runtime benefit. Keep the current code if that cost outweighs readability.

## Isolated comparison

From clean main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, apply only the saved patch to game/toasts.js for tree `83cbf1e6a493c80d823eada5416a8e1e304e41b2`. With Node 24.22.3 restore each inert check to its own matching sibling folder, removing only the final .txt. On each tree run `node --permission --allow-fs-read=. ../fade_slots-output/check.mjs` and the same for fade_reader-output. The writer's cases passed and caught 25 and 27 deliberately changed implementations respectively. The [reader's check](fade_reader-output/check.mjs.txt) passed its 36 placement and eight further cases on both inputs. The nonwriting structure check passed on the proposal with 2,189 functions and 328 imports. No change to the baseline.

## Wrapped queue

Keep the [earlier twelve-file assembly](../2026-12-29-gesture-controls/HANDOVER.md) at `3f776646581740cc30589ddcaf65b9b4440a452c` in steering-wide. In after-steering restore the [subsequent assembly](../2026-12-29-turn-order/HANDOVER.md) at `312e51085797d6702301f65977f46a3e6e560ce5`. Add the banner patch for `b254e091caf871c85a0f52670fc6903c22efa448`. The first and last assemblies differ in other files, but just this hunk separates their two game/toasts.js files. The reader passed on both. The [writer's original checker](fade_slots-output/check.mjs.txt) failed on both with an illegal return statement. It extracts a nested function without the start of its wrapper.

The [focused checker](fade_slots2-output/check.mjs.txt) verifies the hunk and both source digests before exercising the whole queue closure. Place its directory and fade_slots-output beside the two source trees. Run `node fade_slots2-output/check.mjs` there. Both old selections failed as expected. Both wrapped queues passed two handovers, including lesson expiry at 6,001 and admission at 6,000 with an intervening withdrawal. Each rejected a missing export and eight behavioral changes. This [follow-up](fade_slots2-output/report.md) covers that transition only. Keep the two original failures recorded.

On the final assembled tree, the local rules, online, records and sw suites passed. Rules logged 695 successful checks. The guest matched the host through 5,360 ticks and 101,837 checks. The installed structure check read 2,219 functions and 328 imports and noted 12 earlier listings gone or moved. These results cover neither a visible frame nor the time available to read its warning. No browser, board trial or release claim.
