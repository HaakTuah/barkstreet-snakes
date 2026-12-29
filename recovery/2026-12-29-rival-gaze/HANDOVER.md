# Barkstreet Snakes · 29 December 2026 · Reading the rivals’ eyes

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## A rival's glance can have two explanations

The [#843 cleanup](gaze_target-output/fix.patch) makes the remembered-target and fallback choices easier to follow. The [writer](gaze_target-output/report.md) and [independent reader](gaze_reader-output/challenge.md) demonstrated that remembering a particular head and simply finding the nearest one can return exactly the same point. A farther remembered live target can take precedence. The eyes suggest interest. They cannot identify an intended move.

There is a pre-existing discrepancy in the general fallback description. With no eligible food, the player, Gobbler and Drab look forward even with a nearby head. The proposal preserves this. A pressed direction can bypass focus choice. The independent reader verified the unchanged eye-update source by inspection and equality only. The writer exercised pressing and easing with inert inputs.

## Reproduction

Use Node 24.22.3 and clean main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. In a separate copy of the patch, restore one space before the newline on the blank context lines numbered 6, 8, 48 and 53, counting from one. Check SHA-256 `ffd5c049d0925519b8e343b06dab1a83178930650ee3677e5d25c09a46692866` before use. Applied alone to render/gaze.js, the result has tree `caea924e63e4bba70455e2304204c7e7dde6d966`. The installed structure check passed and marked the old focusOf entry obsolete. No baseline change.

Restore each .mjs.txt probe to .mjs under its own named sibling directory. Run `node --permission --allow-fs-read=render/gaze.js ../gaze_target-output/check.mjs` on each source. The [writer's check](gaze_target-output/check.mjs.txt) passed 36 target identities and its additional motion, distance, press and idle cases on both. From clean main run `node --permission --allow-fs-read=render/gaze.js ../gaze_reader-output/check.mjs` with the candidate render/gaze.js on standard input. The [independent checker](gaze_reader-output/check.mjs.txt) verified both source digests and passed 89 assertions apiece.

## Sixteen-file assembly

Starting with the [power-mark assembly](../2026-12-29-power-pips/HANDOVER.md) at `0c8129df60df5f0d83afba50ab1e541333650e31`, add just this restored patch. Tree `140bd4e43e413fd9ea6a99f1609b0b7f2245c7a3` has the identical isolated gaze file. The writer's checks, 26 perch placements, 31 strike cases, 35 steering placements, independent banner cases and 17 focused presses passed.

With an empty dedicated temporary directory, the local `scripts/test.sh rules online records sw` run passed all four named suites. It logged 695 rules checks and 101,837 online checks across 5,360 ticks, with host and guest matching on each tick. The tree remained unchanged. The installed nonwriting structure check read 2,220 functions and 328 imports. It noted 14 old listings gone or moved and 18 unresolved imports. This path excludes the separate [ledge correction](../2026-12-29-label-clearance/HANDOVER.md) and [first direction change](../2026-12-29-first-direction/HANDOVER.md). No rendering, browser, player observation, performance or release claim.
