# Barkstreet Snakes · 29 December 2026 · Light inside a pit

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Does the light still stop at the pit lip?

The [proposal for #843](pit_light-output/fix.patch) splits the calculation into collecting, carrying and emitting rectangles. [Writer](pit_light-output/report.md) and [independent review](pit_reader-output/challenge.md) agree on the reason to keep it. A useful bridge cue depends on the light following an existing pit without painting over its rim or creating a false seam where adjacent cells meet. With the actual 3.5-unit lip and one more unit of inset, a single corner cell receives light from 4.5 to 27.5 on each axis. The full mask decides shared edges even for a hole too far away to glow.

The patch adds 95 lines and removes 32. It changes the internal pitPend binding from an array to an object containing an array. The named consumers still agree. A script or fixture that indexes that binding directly would need separate checking before adoption. This does not establish compatibility with unseen scripts, appearance, speed or actual player recognition.

## Checks

Use Node 24.22.3 on separate copies of main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. The patch SHA-256 is `137b9ece3baf7ca9aa1e2f16dedeb9a34a9067e4854caf87389666bb93efc888`. Applied alone it changes render/shadows.js and gives tree `f83e244d7558e3da7a94c7b0e65bee22bc269263`. The installed nonwriting structure check passed at 2,191 functions and 328 imports, marking the old pitCellAreas entry obsolete. No baseline change.

Restore the two check.mjs.txt files as check.mjs under their original sibling folders. From each source root run `node --permission --allow-fs-read=render/shadows.js ../pit_light-output/check.mjs`. The [writer's probe](pit_light-output/check.mjs.txt) passed nine rectangle cases and four light traces on both sources with an artificial rim. Name the clean checkout pit_reader. From pit_reader-output run `node --permission --allow-fs-read=../pit_reader/render/shadows.js --allow-fs-read=../pit_light-output/fix.patch check.mjs`. The [independent probe](pit_reader-output/check.mjs.txt) checked both hashes, the real inset and two limiting insets. It passed 59,055 ordered comparisons and 11 synthetic calls.

Starting with the [sixteen-file assembly](../2026-12-29-rival-gaze/HANDOVER.md) at `140bd4e43e413fd9ea6a99f1609b0b7f2245c7a3`, add just this patch. Tree `323cbd44e1b90572247d254c6ceaf5ec886705b2` has the same shadow file as the isolated change. The writer's checks, gaze choices, 26 perch placements, 31 strike cases, 35 steering placements, independent banner cases and 17 focused presses passed. The four local suites reported in the previous folder ran before this addition. No rendering or release clearance.
