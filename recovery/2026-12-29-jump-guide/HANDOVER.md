# Barkstreet Snakes · 29 December 2026 · A fresh press and a way out

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Which part can a player use?

Nothing in these proposals has reached main. The first independent, reproducible player change is still the [turn for food at three](../2026-12-29-voice-guide/HANDOVER.md). That guide restores the nine-file proposal and twelve checks without any worker folder. Keep delivery on hold.

| If a player asks | Use this first | What remains open |
| --- | --- | --- |
| When can I leave the bridge? | [The last safe turn](../2026-12-29-one-press-or-two/HANDOVER.md) | Straight on eight means stun then a fall. The separate [seat question](../2026-12-29-bridge-seats/HANDOVER.md) stands. |
| Can I use the charge at the ring? | [The incoming shot](../2026-12-29-two-ways-across/HANDOVER.md) on top of the corrected bridge | A visible mushroom can fill the mouth. A launch yet to happen can still change things. |
| Was my jump too early? | [The new chance](teach_jumpjoin2-output/report.md) below | The joined example can still lead into a trap. |
| Can I get off the landing? | [The two exits](teach_wayout-output/report.md) below | This separate guard covers the original two examples only. Check the later bare-bark prompt too. |

## A new press after a missed jump

[Moves](teach_jumpjoin2-output/check.mjs.txt) · [increment](teach_jumpjoin2-output/fix.patch) on [jumpjoin](../2026-12-29-two-ways-across/teach_jumpjoin-output/whole.patch) `5be80f90316c2c63c26e6180dfc09cd42103f7fc` or [whole](teach_jumpjoin2-output/whole.patch) on main → `442d61e33990760b7317f273ae47a6c9575acc60`.

Press at (7,9) facing a hole at (20,9). The waiting press expires at (13,9). At (14,9), one fresh press can reach (21,9). Now the opportunity interrupts the old explanation. Move the hole to (19,9) and the press works on the expiry move itself. A completed turn also clears a bare-bark prompt. The parent missed the line. Fourteen targeted checks passed here. Splitting the earlier takeoff method passed the shape gate, 2,329 functions. The separate [dead end check](../2026-12-29-two-ways-across/teach_jumpwatch-output/check.mjs.txt) still reproduces the bad hint here. It fails with --fixed.

## One way out

[Moves](teach_wayout-output/check.mjs.txt) · [increment](teach_wayout-output/fix.patch) on the same **jumpjoin parent alone** → `31d987aeadc20d749abc74768e7171718cd7348a`.

On the last column at (23,9), opening (23,10) alone changes a certain fall into a safe turn. Facing up on a different board, (9,1) has holes on both sides. Keep the key when (9,0) is free. Withhold it for a hole, fire, a marked strike or a falling cell. The old version failed. Six checks passed here including jumpwatch --fixed. Shape passed, 2,325 functions. A separate timing issue can still leave only one move to make both presses. Check that and the third cue before combining the increments.

## Reproduce without worker folders

Use a separate clean source checkout of main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Read the selected checks and copy the named files from their saved folders into sibling folders, removing only .txt from the script copies. Use `git apply --check --index`, then `git apply --index` for each stated step, compare `git write-tree` and run from the source tree with Node 24.22.3. The following three examples were recovered this way from the preceding commit.

- [Bridge whole](../2026-12-29-one-press-or-two/teach_crossing2-output/whole.patch) then [incoming increment](../2026-12-29-two-ways-across/teach_incoming-output/fix.patch) → `3a81966c94044660a93efe9c5643458df595fbb1`. Nine checks passed including [crosscheck](../2026-12-29-two-ways-across/teach_crosscheck-output/check.mjs.txt) --fixed and [expiry](../2026-12-29-changing-power/teach_choiceread2-output/check.mjs.txt) --fixed --expiry --expiry-fixed.
- Jumpjoin whole on main as above. Six replays passed, including two observations reproducing the shot and blocked landing defects. Preserve their separate failed corrections on that parent.
- [Edge warning whole](../2026-12-29-warning-at-landing/teach_crossplay3-output/whole.patch) then [takeoff increment](../2026-12-29-two-ways-across/teach_takeoff-output/fix.patch) → `47e9f3ac7fb0001d78544e15d991fc26fff413a9`. Three checks passed. Its standalone gate failure remains recorded. Use the new timing explanation above for further work.

None of these trials establishes guest delivery of the cue, device fit or a person's reading time. The five offline suites last checked the bridge parent, before adding the incoming shot guard. Keep earlier contested reminder and banner objections.

## Original patch bytes

Stored versions apply directly. For original byte comparison only, put one ASCII space on these empty context rows. Original SHA-256 follows.

- jumpjoin2 fix 26,45,90,116 — `d0b1dacd83d8459981407a337cd10f9271ad194d35995752f4a5fe730bee56e5`
- jumpjoin2 whole 8,16,37,57,62,85,363,411,422,424,463,500,522,543,545,561,598,665,1271 — `2f6673f7526fe2747c894c19e7498c90a851bbcb75199bc4fe99b6c4d5547c3e`
- wayout fix 8,47 — `6292b450d1f7b2005ffb76bc0db8b9c4a45c614a6f1ba0524d2be33c9b923fac`
