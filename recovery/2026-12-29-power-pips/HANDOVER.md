# Barkstreet Snakes · 29 December 2026 · Power markers at the corner

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Power marks at a corner

The [#843 proposal](power_marks-output/fix.patch) gives the first full fit its own return. If none fits, restore the earliest arc with the least overflow before shifting the group. At a corner with three of each charge the two swings of ±0.20 can tie. The positive one wins in the recorded case. The strict comparison matters. A round jump pip and a diamond flash pip keep their order and the wider separation between kinds. The [writer](power_marks-output/report.md) and [independent reader](powers_reader-output/challenge.md) found no change to the inspected calls. Moving the flag assignment earlier relies on the arc writer never consulting it during the search.

## What was checked

Use Node 24.22.3 and main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Applying only the patch to render/marks.js gives tree `e1c661c96ceb12e79726639142f3205b945461c4`. The isolated structure check passed with 2,188 functions and 328 imports. No baseline edit.

Restore inert checks as .mjs in their matching sibling folders. From their parent run `node --permission power_marks-output/check.mjs` for seven geometry cases and two abstract traces. This [first model](power_marks-output/check.mjs.txt) is independent arithmetic. Keep a clean main source copy named powers_reader beside both folders. Run `node powers_reader-output/check.mjs` to compare the [extracted implementation](powers_reader-output/check.mjs.txt) with the hunk applied in memory. The checker pins the patch and verifies the original source lines. Its initial expected expression grouped additions differently and was corrected before the comparison.

| Paired calls | Count |
| --- | ---: |
| Placements, including full buffer and reuse | 1,161 |
| Draw requests across 16 count pairs | 16 |
| Stun star offsets | 1,536 |

All 2,713 paired calls matched. The test used a stand-in radius for Star. A deliberately oversized head can leave marks outside the board in both implementations. No real screen, renderer or claim about how clearly the shapes read under motion.

## Wider preservation check

Start with the [ledge cleanup](../2026-12-29-ledge-clearance/HANDOVER.md) on the earlier assembly at `5acf058bf9573103394915bc74b3265dd2cdcf32`. Add only the power-mark patch for `0c8129df60df5f0d83afba50ab1e541333650e31`. The resulting render/marks.js is identical to the isolated version. The arithmetic probe, 31 strike cases, 35 steering placements, independent banner cases, 17 focused presses and 26 perch placements passed there. This path excludes the [separate label correction](../2026-12-29-label-clearance/HANDOVER.md).
