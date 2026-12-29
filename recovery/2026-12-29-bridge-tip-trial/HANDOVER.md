# Barkstreet Snakes · 29 December 2026 · A departing tip can hide another bridge

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Reject the first collision proposal

The [hypothesis](bridge_policy-output/report.md) treats a tip scheduled to leave a pit as absent for anyone entering this move, even if a shield saves it. The [first patch](bridge_policy-output/fix.patch) stops a crash from marking that tip again over a pit. This removes the [two-seat survival split](../2026-12-29-bridge-seats/HANDOVER.md) in the reported examples but can introduce another one. Keep this version out of all assemblies.

### A separate support is still there

The [independent three-player challenge](bridge_overlap-output/challenge.md) holds the rider A last and swaps the other two humans. A moves east from (9, 3). B extends down from (10, 1) and flashes north into the edge. C points east from (12, 3) and still covers (10, 3) with its own tip. That target is pit. A failed flash can clear the shared mark. Removing the write after the crash can leave no record of C.

- With C growing, A crosses in BCA and CBA order on main. The candidate bounces A in CBA order and costs a segment.
- With A at minimum length, C stunned for one more tick and another pit at (13, 3), A survives both orders on main. **The candidate kills A in CBA order** even though C still covers the pit. The main engine also loses a mark in a different arrangement. These are focused one-step boards, with prior history unconfirmed.

### A landing can change who gets credit

In the [five-move challenge](bridge_landing-output/challenge.md), a flash changes the tip after a real jump starts. Both jumpers die at (19, 1). On main one is credited to the bridge and one to the hole. The candidate credits both to the hole, even when the bridge spends a shield and keeps the tip. An existing rider can stay supported. Equal outcomes between seats do not settle whether the new rule is desirable. This path shows a change of credit. The more artificial inputs in the writer's examples also raised a position question.

## Reproduction

Use Node 24.22.3 and a detached copy of `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Append a final context line containing only a single space and newline to a copy of the patch. This restores line 50. Verify SHA-256 `b42625f3deae38d4fd34f61536c4729f206265450163386ab12235ea1d4c92e8`. Applied alone it changes engine/pits.js and engine/step.js for tree `26587968d6865b49357c4a5ca8af87998c274141`. The installed nonwriting structure check **failed** on the new shared name blockCrashedTail. No baseline edit.

Restore .mjs.txt files to .mjs in sibling folders. From each root use `node ../NAME-output/check.mjs` with the corresponding name. All comparisons were reproduced.

| Probe | Main | First proposal |
| --- | --- | --- |
| [bridge_policy](bridge_policy-output/check.mjs.txt) | Six of 17 pairs miss the proposed expectations | All pass |
| [bridge_overlap](bridge_overlap-output/check.mjs.txt) | Four mismatches | Three mismatches including both new CBA failures |
| [bridge_landing](bridge_landing-output/check.mjs.txt) | Landing and walking credit differ | All pairs agree under this policy |
| [Bridge regression](../2026-12-29-bridge-guard/HANDOVER.md) | One of the six added checks fails | All six pass in isolation |

The original eastbound, rotated and four-move replays also pass on this version. The three-player regression and the structure failure remain decisive. No full-suite claim for this version.
