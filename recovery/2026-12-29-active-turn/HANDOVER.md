# Barkstreet Snakes · 29 December 2026 · When a turn still matters

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Two different deadlines

These replace the two first attempts in [last chance](../2026-12-29-last-chance/HANDOVER.md). Work from clean pinned main on separate copies. Use git apply --index and confirm git write-tree after each file. Node 24.22.3, temporary .mjs copies of the saved checks, inert devices and fixed moves. Do not layer these two files or add them to the [golden pickup](../2026-12-29-warning-first/HANDOVER.md) tree.

- Apply [the fire correction](teach_alight2-output/fix.patch) after [the first two rounds](../2026-12-29-two-rounds/HANDOVER.md) at `57f88fca74ba1bb1626a01e0d1fbc3244daf26ab`. Expect `2fec4e6d17d7ac11929dcaab2c7430cedadbeb16`. [Report](teach_alight2-output/report.md) and [check](teach_alight2-output/check.mjs.txt).
- Apply [the aiming and stamina correction](teach_shotjoin2-output/fix.patch) after the corrected [stamina work](../2026-12-29-turn-before-launch/HANDOVER.md) at `a42426df4c846b70c6fe1bff4bc7e5190269673e`. Expect `d313405a80f4878a438e2eebd39a642a70a44af2`. [Report](teach_shotjoin2-output/report.md) and [check](teach_shotjoin2-output/check.mjs.txt).

At three, go right from (7,9) into fire in rain. An apple on move five at (12,9) can keep the player alive. One more square is too late. Double jumping on move three commits the snake until landing on six. The apple stays on the board and the fire kills the snake. The first chance to speak after commitment can warn of danger without telling the player to eat. The routine dash key also waits during the burn. A continuous hunger warning can still lose a turn. Damage timing in the lesson needs checking if engine rules change.

At the corner (23,0), Down and jump survives. Walking and dashing both die. The routine key stays available for later, and the actual dash works after the launch meal. A mushroom can still be aimed before launch. On waking at (11,0) the full queue can already force a straight shot at (12,0). The corrected version checks the neck and saves the message for when an input can still matter. Down while stunned hits from (11,1) and reduces seven to three. After launch the first crash or stamina warning can speak again.

## Checks

Each new focused test failed on its prior proposal and passed on the correction. Both structure checks passed at 2,218 and 2,236 functions respectively. Earlier fire and ordinary hunger, placement, steering and speech checks passed on the fire change. Two old checks do not pass. One requires the earlier Lessons.hunger spelling at line 17, and the burn challenge at 127 requires silence where a previously blocked player now gets danger without food advice. The shot path passed the earlier aiming, first combination, refill, corrected food, both bank controls and independent --fixed challenge. The earlier stamina test still expects silence at line 161 where a new opportunity to aim speaks. These prior checks are preserved. No actual device or player verdict.

For the original bytes restore one ASCII space on each otherwise empty patch context line listed below. SHA-256 before the omission follows.

- teach_alight2, 17 — `5b60c3b7a44e10fc60297fbd8150302daf9217845b0dae06a194cff5bff33b95`
- teach_shotjoin2, 29, 63, 126, 155, 175, 195 — `9d3e4bc02ef287c8d778efead23d43bf5b6fc7fbcdaa400d3ac6973ebc8dc461`
