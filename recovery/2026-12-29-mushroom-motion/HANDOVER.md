# Barkstreet Snakes · 29 December 2026 · Mushroom motion

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

## #843

The [small change](mushrooms-output/mushrooms.patch) shares a guard for movement and a fade value for the cap, wisps and wet marks. It reduces drawMushroomAt from 16 branch points to 15 at the cost of five lines. The [builder](mushrooms-output/report.md) left the particle pool alone. Glints still draw during the update and the other marks still draw later in batches. A new global or a new function per frame was hard to justify.

The [independent reader](mushroom_reader-output/challenge.md) checked the order of operations. All 360 modeled opacity traces agreed. Changing the grouping of the multiplication altered 30 traces. Keep the original grouping. This is a numerical check with stand-ins. No pixels, timing, live game or reachability conclusions.

## Reproduce and compare

Use clean main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, tree `540abe9b561eacc56774fbebe7224e378109a5d1`, LF and local Node 24.22.3. Keep both evidence directories beside the disposable checkout. Verify the manifest, inspect the patch and probes first and remove only the final .txt from the copies of [replay.mjs](mushrooms-output/replay.mjs.txt) and [opacity.mjs](mushroom_reader-output/opacity.mjs.txt). Run from the checkout.

```sh
git apply --check --index ../mushrooms-output/mushrooms.patch
git apply --index ../mushrooms-output/mushrooms.patch
git diff --cached --check
git write-tree
git show HEAD:render/food.js | node --permission --allow-fs-read=. --allow-fs-read=../mushrooms-output ../mushrooms-output/replay.mjs
node --permission ../mushroom_reader-output/opacity.mjs
```

Expect `01e6123aa1a922e7f3aa773f6119ac47a30b16af`. The replay pins the full input file on main, so it belongs on this standalone source. All 114 cap calls and 20 pool calls matched. It detected 11 deliberate changes. The structural check read 2,188 functions and 328 imports and identified the one obsolete drawMushroomAt entry. The reverse patch check passed.

## With earlier render and control work

Restore the [direct bead and leaves tree](../2026-12-29-beads-leaves/HANDOVER.md) at `4d21e88df11a2c6e7d55cd60d81cfa72f770eca2`. Repeat the four Git commands above, omitting the main-only replay. Expect `7b18b0936ba6831b65caf99cc32f3c8002580852`. The old and new mushroom declarations each matched their standalone counterparts byte for byte. Replacing just that declaration on the earlier tree reproduced the whole new file.

The parts and markup checks passed on the combined source. The structure check read 2,215 functions and 328 imports, with 18 unresolved. The seven earlier obsolete entries and drawMushroomAt remain in the baseline. No baseline change. The earlier rules, online, records and service worker results cover the earlier tree. The rendering and browser checks are still due when permitted.

## Recovery

Parent `3755940b1643aa6e4abec95246c51dd9e58040e4`, tree `d71c29ad7a31a8042311449065313d93fea3d187`. Verify its [manifest](../2026-12-29-active-designs/SHA256SUMS) against SHA-256 `9d7b7414a6b3973c099457b64c33d9b31e3611d206ab2d8596521f6ffcd602f8`. Check all 3,147 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
