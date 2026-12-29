# Barkstreet Snakes · 29 December 2026 · The last nick before an island stands

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Follow the island through the last nick

The [independent review](cut_verify-output/challenge.md) identified two synthetic ways the solid rim could disappear at the change from a plan to a strike. The [follow-up](cut_verify2-output/challenge.md) checks those assumptions against the actual rule. A live target makes progress nonnegative. At the exact last nick, with a standing piece and unchanged board and act, the strike adds whole falling components. It still predicts the standing island. The initial empty and negative controls therefore do not establish a missed warning there.

On the fixed board only nick 33 remains. The plan outlines 7–9 and washes 57. The successful strike marks **both 33 and 57**. It requests the same five island sides with opacity 0.7 after the plan requested 0.65. The marker and falling layer come later. Check visibility where 9 touches 33 at a future permitted observation, including reduced motion. No generated round, screen measurement or observed player behaviour.

The [#843 change](cut_read-output/report.md) uses one test for a remaining nick, then makes the no-target, island and fight paths explicit. Only fights reach the progress check inside drawCut. The island helper still checks progress itself. The five added lines and retained global are intentional. The change preserves the warning requests rather than correcting an observed lapse.

## Checks

From clean main I checked [the patch](cut_read-output/fix.patch) alone, tree `098a52029737840ccd9455d274b0b6e45d440c37`. Both recorders passed in Node 24.22.3, with 3,073 matching ordered trace pairs and eight fixed expectations per version. Diff, syntax, independent reverse and unchanged structure checks passed. The function entry for drawCut is gone or moved, the only such note, with 2,188 functions, 328 imports and 3,079 listed entries. No baseline write or suite.

In disposable sibling copies remove just .txt from script names. Append one line consisting of an ASCII space and LF as line 57 of fix.patch to restore its original final context marker. Verify SHA-256 `3265d39b25a21bd193d24df60d0981d842e0fa50a6833a79aa6d8cbdb3f00b2e`. After applying to clean main, pipe `git cat-file blob HEAD:render/cut.js` into each check separately. Pass render/cut.js as the first argument to the builder’s check. Keep both the first controlled examples and the follow-up on the reachable conditions.
