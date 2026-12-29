# Barkstreet Snakes · 29 December 2026 · Woodpecker ledge placement and a label boundary

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Clearing a place for the woodpecker

The [#843 proposal](perch_space-output/fix.patch) in render/bird-perch.js returns early after ordinary side placement. On a ledge it passes the same active obstacles to the search and rim check. A label level with the bird first counts as an obstacle along with foliage. If there is no place at that size, placement may fall back to clearing the foliage alone. The [writer](perch_space-output/report.md) and [independent reader](perch_reader-output/challenge.md) found no introduced difference in the checked geometry. There is no proof of visibility or measured savings.

Two inherited limits matter. The nearer lateral threshold in CSS units cancels growth in real arithmetic, but qualifying for a whole top perch can change with growth. The landscape override can also pick a smaller farther perch on an artificial rectangle with two open sides. There is no evidence of that rectangle in an actual layout. And an apparently blocked word can have a legal placement rejected solely by rounding.

## The counterexample

Use an invented screen 390 CSS px wide, a 360 px board beginning at 15, free space 240 below, growth 2.72, target column 8 and a label spanning 100 to 163 at the bird’s height. Subtracting to find the contact point and then adding back to check it produces an error of about −5.68 × 10⁻¹⁴ board units. Both neighbouring label ends, 162 and 164, yield the opposite sign. The nominal fallback box overlaps the label. A separate 19-case boundary regression failed the same seven cases on clean main and this cleanup, with byte-identical output. Do not layer the main-based contact correction directly on this change. Its applicability check failed at line 160 because both edit the clearance predicate. Keep the behavior question separate.

## Reproduction

Use Node 24.22.3 and clean main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Apply only this cleanup in a second copy to reach `b8fc4a94cc3fff357cd4fee2500e72988eb8ba16`. Restore the saved .mjs.txt files as .mjs in their matching sibling directories. The [writer’s checker](perch_space-output/check.mjs.txt) takes two positional file paths, first the original render/bird-perch.js and then the proposed one. All 26 fixtures matched expected outcomes and returned key order. Run the [independent checker](perch_reader-output/check.mjs.txt) with `node --permission` and no arguments. It checks the arithmetic separately from the implementation. The installed structure check on the cleanup passed, 2,188 functions and 328 imports. No baseline write.

On the [strike assembly](../2026-12-29-strike-planning/HANDOVER.md) at `cbb7a5957a97dac491b381be3528ed3e153c1492` the cleanup yields `5acf058bf9573103394915bc74b3265dd2cdcf32`. The 26 geometry fixtures, 31 strike cases, 35 steering placements, independent banner checks and 17 focused presses passed on the resulting tree. No rendered board, font measurements, device testing or judgment of legibility.
