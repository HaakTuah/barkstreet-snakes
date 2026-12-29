# Barkstreet Snakes · 29 December 2026 · The meal that can still save you

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Short recovery guide

Use **one** of these entry points in a separate copy of clean main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Check the saved hashes, read the files and use git show on the local recovery branch. Copy each check out as .mjs by dropping only the last .txt. Use Node 24.22.3 from the matching staged tree. No worker folders are required.

- Smallest proposed player change, [the warning at three](../2026-12-29-voice-guide/HANDOVER.md). Turn up for food and live, or go straight and starve. Twelve focused checks, five offline suites. This leaves the later device counting out.
- [Golden pickups with stamina](../2026-12-29-after-the-bite/HANDOVER.md). The refill can displace an obsolete refusal. Restored from Git alone with four focused checks. The ordinary dash key has a confirmed problem below. Do not use it as a safety reference.
- [Aiming a mushroom while burning](teach_heatjoin-output/report.md). Apply [whole.patch](teach_heatjoin-output/whole.patch) **alone** using git apply --index. Expect git write-tree `197733323538ea00ed8d757508d5ac849b0d3031`. This is a separate route without the combined golden pickup changes. The alternative [fix.patch](teach_heatjoin-output/fix.patch) starts at [the corrected shot](../2026-12-29-active-turn/HANDOVER.md) `d313405a80f4878a438e2eebd39a642a70a44af2`. Both routes matched.

## One move early enough

Start at three after taking a mushroom at (8,12). The apple at (14,12) passes untouched. Down on move nine sends the shot from (15,13) into the rival, taking seven to three. Straight misses. Right after Down, or Down after straight, reaches (16,13) on move ten. The shot leaves before eating. Entering fire on six lets the new segment absorb the damage on eleven. Entering fire on five makes the same bite too late. A jump committed beyond the deadline gets danger without food advice. The timing follows the current engine and needs checking when that changes.

The [new test](teach_heatjoin-output/check.mjs.txt) failed on the previous aiming tree. The new tree passed this and the following older checks. Look in the named recovery folder under the worker name for each inert script. Use control.mjs twice for the two answers about ring reach.

| Folder | Worker and file | Arguments |
| --- | --- | --- |
| active-turn | teach_shotjoin2-output/check.mjs | none |
| last-chance | teach_shottrial-output/check.mjs | --fixed |
| turn-and-refill | teach_rations2-output/check.mjs | none |
| lessons-at-risk | teach_foodread-output/check.mjs | --fixed |
| turn-before-launch | teach_spit2-output/check.mjs | none |
| turn-before-launch | teach_rests2-output/control.mjs | --fixed, then --fixed --reachable |

Structure passed at 2,243 functions. The earlier fire-only check still fails at 247. It expects an immediate dash key beside an unseen warning at three. This version delays the key until the warning can fit. It checks a successful dash afterwards. No actual device, human reaction or live online verification.

## Kept failing cases

The following two independent checks are in observation mode. **A pass reproduces the faults.** I repeated both against the respective [saved trees](../2026-12-29-after-the-bite/HANDOVER.md).

- [Routine dash](teach_gainsread-output/challenge.md) and [check](teach_gainsread-output/check.mjs.txt) on `8ec3f2790d6c412dc6f3d93e6ac37038ab5d6c4b`. After banking twice the next landing can leave a forward swipe or repeated direction within the turn guard. It fails to dash. Tap or E survives. At the rim, the dash fires and kills the snake. At the earlier tree, use --prior with its game/lessons.js on standard input. The earlier banking banner occupies this slot. Reserve --fixed for a correction.
- [Cuts and pockets](teach_tailread-output/challenge.md) and [check](teach_tailread-output/check.mjs.txt) on `abfced565acda7058c77c65fa8d65f2ac6ad526e`. Two cuts of four left ten then six. Each loss got a reaction. A stale key can survive a cut to three. On another board only a dash lives. In two unsafe pockets the escape prompt recommends a fatal dash. A jump lands at (10,10) and lives in both.

For byte comparison restore one ASCII space on each otherwise empty patch context line listed here. Original SHA-256 follows.

- whole.patch 8, 16, 37, 57, 62, 85, 297, 480 — `6d1be993289823f8df5b7ab4d69e557154a93006972b885d3c09e946fdb93034`
- fix.patch 29, 42, 56, 126, 149, 159 — `2c3f463d763f51342f10974f17f7310a647026adf29d4fd65f169a4f4efd3be0`
