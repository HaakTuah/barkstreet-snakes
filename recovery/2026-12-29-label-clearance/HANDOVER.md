# Barkstreet Snakes · 29 December 2026 · Revised ledge contact and both integration routes

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Preserve exact gaps in the button row

The [revised correction](perch_bound2-output/fix.patch) keeps the original edge arithmetic and allows roundoff at the scale of the board. It fixes the one-edge rejections, preserves both exact fits the [first proposal](../2026-12-29-label-contact/HANDOVER.md) lost and restores the nearer choice in the case both old versions missed. Keep that first proposal and its two integrations blocked. The [writer](perch_bound2-output/report.md), [second independent review](label_reader2-output/challenge.md) and [revised integration](perch_join2-output/report.md) agree on the examples. The nominal bird box stays clear in those synthetic layouts. There is no observed device result.

The allowance is four times Number.EPSILON times board size on each padded horizontal edge. On a 384 px board the reader deliberately moved both labels inside the padded limits by 6 × 2⁻⁴⁴ CSS px. This was admitted. The next step was rejected. The roughly 3.41 × 10⁻¹³ px admitted at that scale comes out of an existing 1.5 px margin. A gap just 10⁻¹² CSS px too narrow failed in the 382 px controls. Do not claim zero mathematical overlap or a general proof for all inputs.

## Keep the fix independent of the cleanup

From main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, use the first row if correcting behavior alone. The two second patches are alternatives on their stated bases. They are unnecessary for the standalone correction.

| First step | Tree before any follow-up | Optional second step |
| --- | --- | --- |
| [Revised fix](perch_bound2-output/fix.patch) | `37336a086e4860155cbdd39850e70f84a1a4a9fb` | [Cleanup after fix](perch_join2-output/after-fix.patch) |
| [Original cleanup](../2026-12-29-ledge-clearance/perch_space-output/fix.patch) | `b8fc4a94cc3fff357cd4fee2500e72988eb8ba16` | [Revised fix after cleanup](perch_join2-output/after-clean.patch) |

Both routes yield tree `eed0802ee2ea649bc7a2741f7f53ec15f17d5ed3`, render/bird-perch.js SHA-256 `3daaabe4421bbf9dcc74ba44f9c067d2ca68624c73dac158e049d764d226a296`. Byte comparison and reverse checks passed. The installed structure checks on the standalone and combined change both passed, 2,188 functions and 328 imports, without a baseline write.

## Local checks

Use Node 24.22.3. Restore each .mjs.txt file as .mjs under its named sibling directory. These checks are calculations using invented dimensions.

- From clean main run `node ../label_reader2-output/check.mjs` for the [independent contact and fallback challenge](label_reader2-output/check.mjs.txt). This substitutes the exact comparison in memory. Both faces, rim, foliage, ranking, wider, narrower, exact and contact limits passed.
- Pass the original and proposed source paths to each of the [28 new cases](perch_bound2-output/check.mjs.txt) and the [26 existing placements](../2026-12-29-ledge-clearance/perch_space-output/check.mjs.txt). Give just the proposed source path to the earlier [19 boundaries](../2026-12-29-label-contact/perch_bound-output/check.mjs.txt) and [eight contacts](../2026-12-29-label-contact/perch_join-output/check.mjs.txt). All 81 passed on the second fix and on each combined route.
- On the [earlier assembly](../2026-12-29-ledge-clearance/HANDOVER.md) at `5acf058bf9573103394915bc74b3265dd2cdcf32`, add only after-clean.patch from this folder. Tree `8677e2b2f3d2ff0256355fcc4000a50776c1d0e2` contains the same combined source. The 81 cases, 31 strike checks, 35 placements, independent banner checks and 17 focused presses passed. This last assembly includes a behavior correction. Keep the earlier preservation result identifiable.
