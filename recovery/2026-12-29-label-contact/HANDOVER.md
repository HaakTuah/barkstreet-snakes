# Barkstreet Snakes · 29 December 2026 · A ledge regression despite matching patch orders

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Hold this first correction

The [original label fix](perch_bound-output/fix.patch) resolves the single-edge cancellation in the [ledge investigation](../2026-12-29-ledge-clearance/HANDOVER.md). It can introduce a worse failure between two labels. The [independent review](label_reader-output/challenge.md) supersedes any suggestion to apply either route in the earlier reports. Keep the failed proposal, both integration paths and all controls for comparison. No change to the shipped code.

## An exact gap that matters

Use invented 390 × 610 CSS geometry with board x 4, y 164.453125 and width 382. Take target center (560,16) and the review's six label intervals and rims. Only one gap fits the 42.0625 px padded box. Main chooses [239.921875, 281.984375]. In the proposed test, subtracting two offsets independently leaves the lower bound one representable step above the upper. The fallback goes to [246, 288.0625], 6.078125 px into a label. With the gap enlarged by 1/64 px both accept it. With the gap narrower by 1/64 px both fall back. When another clear place exists, the same defect can instead send the bird unnecessarily far away. A different exact fit at y 163.96875 is already missed by both and leaves a clear alternative.

The [writer's one-edge correction](perch_bound-output/report.md) has value. In another three-button example main can put the nominal beak tip inside a word despite room to avoid it. Those two conclusions coexist. No font, screen or actual button geometry was measured.

## Reproduce the disagreement

Use Node 24.22.3 and separate copies of main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Restore inert checks in their named sibling directories with the final .txt removed. Keep both original patches under their own paths. The [reader's check](label_reader-output/check.mjs.txt) runs from clean main with `node ../label_reader-output/check.mjs`. Its assertions reproduce the failure in memory. A passing checker confirms the counterexample.

| Route in render/bird-perch.js | Intermediate tree | Follow-up |
| --- | --- | --- |
| [Cleanup](../2026-12-29-ledge-clearance/perch_space-output/fix.patch) first | `b8fc4a94cc3fff357cd4fee2500e72988eb8ba16` | [after-clean](perch_join-output/after-clean.patch) |
| First label proposal first | `ed11d11d132e528f2960a15a38dba824a4f06f10` | [after-fix](perch_join-output/after-fix.patch) |

The isolated label proposal passed the installed structure check with 2,188 functions and 328 imports. The original patches do not stack directly. The two [integration routes](perch_join-output/report.md) above give the identical tree `a20b01160b852489863d380e25a2b42a90e4da97`, source SHA-256 `b7b95f7ef690229f95411fe802ae2512df7b2fcf3485579b0f25545ea8cb513c`. Each reverse check passed.

Use the [26 placement cases](../2026-12-29-ledge-clearance/perch_space-output/check.mjs.txt) with original and candidate source paths, the [19 label cases](perch_bound-output/check.mjs.txt) and [eight contacts](perch_join-output/check.mjs.txt) with just the candidate source path. Original and cleanup each passed 26, 12 and two respectively. The first correction alone and both combined routes passed 26, 19 and eight. These three probes all miss the added exact-fit challenge. Recheck both sides, genuinely blocked gaps, rim snap, alternative distance and the isolated overlap before relying on a revision.
