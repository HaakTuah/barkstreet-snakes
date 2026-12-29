# Barkstreet Snakes · 29 December 2026 · Where a lesson led the player wrong

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Three failed attempts worth replaying

Do not combine or take these changes forward as written. Each folder preserves a separate attempt, its positive checks and an independent challenge. All three positive checks failed on their immediate predecessors and passed on the corresponding proposals. All three challenges reproduced blockers. A passing challenge here records a problem. No actual display, storage, play session, human verdict or change to main.

Use a separate disposable checkout of `626653aed2edf3842c4e19ae5f5fdf1189582b7c` for each attempt. Start with [first.patch](../2026-12-29-saving-turn/teach_bite-output/first.patch) to reach `c0c67dd0caf98ee85138617352e8abe1fc9fd6ed`. Add just the indicated predecessor and one fix.patch using git apply --index. Verify git write-tree. Use Node 24.22.3 in that checkout with each relevant check.mjs.txt copied out as check.mjs. The adapters drive fixed human actions and inert recipients.

- [Refusal](teach_refusal-output/report.md) after [two rounds](../2026-12-29-two-rounds/teach_firsttwo-output/fix.patch) at `57f88fca74ba1bb1626a01e0d1fbc3244daf26ab` gives `66041ab3bc5281a54caf50706ea415eec53d810f`. The four explanations matched the failed actions and next-turn retries. [Challenge](teach_bumpread-output/challenge.md) found a dash refusal counted on picking up a golden leaf, persisting through a successful golden dash. It can survive a crash and later jump refusal. The delayed edge banner predates this change. The new refusal function also failed the structure gate at 16 branch points against 15.
- [Pickup controls](teach_presscue-output/report.md) after [wrap](../2026-12-29-gold-rescue/teach_mealwrap2-output/fix.patch) at `abbf9c4d25524a81d0bad8e74a734ad2281067db` gives `1db7296f8d64ffcbe25fabc51fdce50215585046`. Six bindings armed in isolation and the structure check passed. [Challenge](teach_cuetrial-output/challenge.md) collected a leaf at (11,9) facing right. Left then up queued up then left. A new left swipe following the arrow dashed upward into an opponent. Skipping that swipe avoided impact. One-step exposure near a hole and dropped queue entries also reproduced.
- [Gold with hunger](teach_rations-output/report.md) after the same two rounds parent gives `6ce2fab6e13a125909ae1ef6f9788a3a53222316`. Structure passed. [Challenge](teach_foodread-output/challenge.md) reached the first dash prompt at time 6210 on a golden bite with stamina depleted and length three. At (23,0), turn down to face a tail or hole with speech blocked. The prompt took the free banner on both boards. A dash or crawl killed the snake. A plain jump saved it at (23,2). The parent announced the refill instead.

For the refusal and gold controls respectively, feed the two rounds parent's game/lessons.js on stdin to the corresponding independent check with --prior or --previous. Both controls were repeated here. The additional approved isolated read for the control challenge is chatter/moments.js.

## Exact copies

Each saved fix.patch omits the single space on otherwise empty context lines. To reproduce the originals put one ASCII space on the following one-based lines. Original SHA-256 values follow.

- teach_refusal 6, 38 — `ff13ec6d83ece99d0b8467257bf36db6786f602490b0de1bc5d95e201d053de3`
- teach_presscue 16, 59, 113, 121, 150, 193 — `c6f054edbb787aa7c6d9f5315e85d9cbd15824ad2d4ca8d76536931d526aed57`
- teach_rations 11, 16, 40, 76, 80 — `be3ad159f6f4e23ce9c2035decbb4ff1e56f37952be84872e630f806567f3dca`

The stored teach_rations check also omits a trailing space on line 276. The stored form passed separately. Restoring that space gives `62fcb8bf2ecae48a4c5a15b03e649d907a555f8da7b47b4b789c88f98fb6a8be`. Preserve each counterexample when evaluating replacements.
