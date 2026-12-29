# Barkstreet Snakes · 29 December 2026 · The shot before the landing

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## The charge a shot can take away

[Independent challenge](teach_crosscheck-output/challenge.md) · [test](teach_crosscheck-output/check.mjs.txt) · [correction](teach_incoming-output/fix.patch) · [report](teach_incoming-output/report.md) · [moves](teach_incoming-output/check.mjs.txt).

The previous [bridge and edge warning](../2026-12-29-one-press-or-two/teach_crossing2-output/whole.patch) on main `626653aed2edf3842c4e19ae5f5fdf1189582b7c` gives `c33ba8360de5a7ebf71c9ba921a495d7aba08529`. That parent passed all five offline suites on Node 24.22.3, chatter 7,090, rules 690, records 49 and service worker 79, with 101,837 checks across 5,360 matching host and guest ticks. The eight independent cases below still failed there.

- From (6,9) at length seven, press twice to jump. At (8,9) a mushroom below the head is already flying up. A leaf or mixed spill on the ring at (10,9) would buy a golden cut. The hit costs four segments and fills the mouth. The pickup stays behind. The queued plain dash fails against two layers and kills the player. One jump over the layers or a turn down saves them.
- Observation and --fixed reproduced the same eight errors on the bridge, warning and combined jump proposals. Check the initial and retained hint, the two pickups and both shot positions.
- Apply the correction **only on the bridge parent**. It gives `3a81966c94044660a93efe9c5643458df595fbb1`. All thirteen targeted checks passed including the independent --fixed, earlier expiry --fixed --expiry --expiry-fixed and the new crossing and wrapped shots. Shape passed. An in-progress version of the shot fixture failed at the edge. The final fixture in this folder, SHA-256 starting `94e0a45b`, failed on the parent and passed on the proposed tree including six extra reruns.
- A shot already in flight may cause the reminder to wait even if a blocker would intercept it. No prediction of future launches. A dash the player has already armed stays armed.

## Two ways across

[Moves](teach_jumpjoin-output/check.mjs.txt) · [report](teach_jumpjoin-output/report.md) · [increment](teach_jumpjoin-output/fix.patch) on the [edge warning](../2026-12-29-warning-at-landing/teach_crossplay3-output/whole.patch) `0c48eb41a41944ed94827305e7e8c93455f22b1e` or [whole](teach_jumpjoin-output/whole.patch) on main → `5be80f90316c2c63c26e6180dfc09cd42103f7fc`. This excludes the bridge and the incoming shot change.

A press from (11,9) clears a hole at (16,9). A flier that will land at (14,9) changes the opportunity. One press now leaves the player stunned. Two cross above and allow a turn down from (15,9). The old version missed the lesson. All twelve initial targeted checks and the shape gate passed here, including both earlier jump boards. Separating readiness and placement resolved the earlier branch limit.

**Hold the combined example.** The [independent review](teach_jumpwatch-output/challenge.md) and [check](teach_jumpwatch-output/check.mjs.txt) show both jumps can put the player in a dead end at (23,9). The last column is gone on rows 5–8 and 10–13. Landing is clear. Every next move kills. Opening (23,10) alone saves the jump. Also check a live two-press hint after crawling once moves the landing into the trap. Observation passed, --fixed failed here. A separate earlier-opportunity check found a valid first offer only one move before impact. Give the player the earlier clear chance where possible.

## What if nothing happened?

[Moves](teach_takeoff-output/check.mjs.txt) · [report](teach_takeoff-output/report.md) · [increment](teach_takeoff-output/fix.patch) on the edge warning alone → `47e9f3ac7fb0001d78544e15d991fc26fff413a9`.

A press from (4,9) can clear a hole at 10. With the hole at 11, it expires at 10. Pressing from 5 works, and pressing afresh at 10 saves the move. After an expired press on open log it takes two fresh presses to jump immediately. The line distinguishes these without asking for a jump over uncertain ground. The old banner failed the fixture. The new one and five earlier checks passed. **Shape failed** in game/lessons.js takeoff at 660, 21 branch points against 15. Split that job and check the overlap with the combined jump selector.

Apply each patch with `git apply --index` on the stated tree and check `git write-tree`. Restore any .mjs.txt outside the game as .mjs and run from the matching staged tree. The three proposals overlap. No real-device, comprehension or guest claim. Preserve the earlier banner and contested dash disagreements.

## Original patch bytes

Stored versions apply as saved. For original byte comparison only, put one ASCII space on each listed empty context row. Original SHA-256 follows.

- incoming fix 8 — `1b9e5eac3839009afe389577e0b4380c4120f4e0a1b007516829fcdd0ee42027`
- jumpjoin fix 29,37,74,119,151,228 — `5e2ce4f5634f3f39c44c3ff9c87aea639fb218b3cfd2bd802398cafb021a2905`
- jumpjoin whole 8,16,37,57,62,85,363,411,422,424,449,486,508,529,531,547,584,651,1649 — `ace978565c18ef728dedf55ae7795229d330070d8c6d822f2bb8d1f5e13fcf6f`
- takeoff fix 38,70,101 — `02ad6b3ce44bc9001bf6819a9251739b7317178cc93799d7b97ad2c50796cc66`
