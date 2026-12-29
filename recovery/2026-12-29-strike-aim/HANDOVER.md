# Barkstreet Snakes · 29 December 2026 · Keep the strike aim function unchanged

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Retain the current aim function

The #843 [proposal](aim_cache-output/fix.patch) separates the original strike plan from a change of grip while the woodpecker waits. The [writer](aim_cache-output/report.md) shared the flight scale calculation. The [independent reader](aim_reader-output/challenge.md) recommends keeping the current function. The proposed wrapper adds 36 lines, removes entry-time availability of aimPlan and fails the installed structure check. Its enclosing anonymous function has 66 lines against 60. The old aimPlan listing becoming obsolete does not cancel that failure. No baseline or source change.

## From the warning to the strike

The previous patch, watched cell and arrival fallback determine the starting place. On opposite lateral sides the prior perch can be used directly. The same eight values control plan reuse. Once the hop is over, reconsidering the grip can consume a tick even if the change is rejected. A later accepted grip keeps the original hop. In a constructed case, a longer replacement flight left about 170.06 ms in a nominal 260 ms look phase. The check uses invented inputs near a strict cutoff. It challenges a universal inference from the calculation. It does not show a real shorter warning or justify a change to the artwork or pacing.

## Verification

From main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, the rejected proposal alone would produce tree `a46fa178486ebec8cedebbbc77df99b0f9fa7a59`. Restore both inert files as .mjs outside source in their named sibling directories. With Node 24.22.3, on each tree run `node --permission --allow-fs-read=. ../aim_cache-output/check.mjs` with and without `--trace`. The [writer's probe](aim_cache-output/check.mjs.txt) passed 26 isolated calls each. The full traces matched byte for byte, SHA-256 `921e45508256c7d5e79c27378965049d20f9d79babc341862ed2ff7a7b467f72`.

Place a clean pinned main copy named aim_reader alongside those folders and preserve the patch in aim_cache-output. Run `node aim_reader-output/check.mjs` from their parent. The [independent checker](aim_reader-output/check.mjs.txt) passed 22 comparisons, including cache misses, exact thresholds, previous perch, identity and retained fields. These are isolated call traces and arithmetic only. No device, sound, gameplay, rendering, performance measurement or release verification.
