# Barkstreet Snakes · 29 December 2026 · Restore the first lessons from Git

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Restoring the first player patch without worker folders

Use [the corrected proposal](../2026-12-29-saving-turn/HANDOVER.md). It supersedes the earlier failing queue case listed in [the play guide](../2026-12-29-play-guide/HANDOVER.md). The live handover and owner hold still apply. These records do not put a change in the game.

I restored only the 14 files below from the earlier checkpoint, using Git blobs in the original repository. Each file digest matched its manifest and each of the seven manifests matched its saved digest. The twelve scripts passed with Node 24.22.3. No original worker folder, account data, network or browser was needed.

1. Read the code and checks. In a fresh scratch directory keep the relative names shown below. Remove only the final .txt suffix from the script copies. Put a separate clean source checkout beside the named folders. Pin main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`.
2. In that checkout use `git apply --check --index ../teach_bite-output/first.patch`, then `git apply --index ../teach_bite-output/first.patch`, `git diff --cached --check` and `git write-tree`. Use the file exactly as saved. Expect `c0c67dd0caf98ee85138617352e8abe1fc9fd6ed`. Do not add the older layers. This is the same nine-file tree that passed the unchanged structure gate and five offline suites.
3. From that checkout run each numbered .mjs file under Node, using its relative path with ../ in front. The two teach_live2 files must be together. No real display, delivery, storage or timing evidence follows. The [saving turn](../2026-12-29-saving-turn/teach_bite-output/challenge.md) explains why the last check needs an actual meal.
4. Only for a separate design comparison, add docs.patch after the code in the scratch index. The resulting tree is `87c70dbe21526871f3c7330ab0c085b58c178a79`. Keep this distinct from the tested code. The date and tone remain open.

| Check | Copy into scratch | Manifest prefix |
| ---: | --- | --- |
| 1 | [teach_hint2-output/check.mjs](../2026-12-29-steer-first/teach_hint2-output/check.mjs.txt) | [c6a53f94528e](../2026-12-29-steer-first/SHA256SUMS) |
| 2 | [teach_three2-output/check.mjs](../2026-12-29-last-meal/teach_three2-output/check.mjs.txt) | [a99b93401eee](../2026-12-29-last-meal/SHA256SUMS) |
| 3 | [teach_live2-output/check.mjs](../2026-12-29-last-meal/teach_live2-output/check.mjs.txt) | [a99b93401eee](../2026-12-29-last-meal/SHA256SUMS) |
| 4 | [teach_live2-output/extra.mjs](../2026-12-29-last-meal/teach_live2-output/extra.mjs.txt) | [a99b93401eee](../2026-12-29-last-meal/SHA256SUMS) |
| 5 | [teach_food-output/check.mjs](../2026-12-29-apple-turn/teach_food-output/check.mjs.txt) | [d826e1c1e118](../2026-12-29-apple-turn/SHA256SUMS) |
| 6 | [teach_waiting-output/check.mjs](../2026-12-29-missed-warning/teach_waiting-output/check.mjs.txt) | [f39486414173](../2026-12-29-missed-warning/SHA256SUMS) |
| 7 | [teach_urgent-output/check.mjs](../2026-12-29-last-meal/teach_urgent-output/check.mjs.txt) | [a99b93401eee](../2026-12-29-last-meal/SHA256SUMS) |
| 8 | [teach_steer2-output/check.mjs](../2026-12-29-steer-first/teach_steer2-output/check.mjs.txt) | [c6a53f94528e](../2026-12-29-steer-first/SHA256SUMS) |
| 9 | [teach_say2-output/check.mjs](../2026-12-29-apple-turn/teach_say2-output/check.mjs.txt) | [d826e1c1e118](../2026-12-29-apple-turn/SHA256SUMS) |
| 10 | [teach_one-output/check.mjs](../2026-12-29-first-dash/teach_one-output/check.mjs.txt) | [15f2e5082d2a](../2026-12-29-first-dash/SHA256SUMS) |
| 11 | [teach_skip-output/check.mjs](../2026-12-29-food-again/teach_skip-output/check.mjs.txt) | [6c37d505c941](../2026-12-29-food-again/SHA256SUMS) |
| 12 | [teach_bite-output/check.mjs](../2026-12-29-saving-turn/teach_bite-output/check.mjs.txt) | [77d3125d3155](../2026-12-29-saving-turn/SHA256SUMS) |
| Code | [teach_bite-output/first.patch](../2026-12-29-saving-turn/teach_bite-output/first.patch) | [77d3125d3155](../2026-12-29-saving-turn/SHA256SUMS) |
| Design | [teach_packet-output/docs.patch](../2026-12-29-steer-first/teach_packet-output/docs.patch) | [c6a53f94528e](../2026-12-29-steer-first/SHA256SUMS) |

Keep the first crash as a banner. The urgent line can still run out of room, the ordinary queue can expire, and food two cells away can be covered. The later golden pickup, expiry, shield and frequency changes are separate proposals. Applying them can change both behavior and the test inputs. Recheck the contracts and use the cases built for each tree.
