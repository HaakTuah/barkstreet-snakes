# Barkstreet Snakes · 29 December 2026 · How many segments remain after a flash

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## A false bridge survives the existing tests

**Block the [second proposal](bridge_policy2-output/fix.patch).** It passes the new two-seat regression, the earlier three-human cases and the local rules and online suites. The [independent challenge](pit_authority-output/challenge.md) still found a fatal regression. Leave it out of the cleanup assembly and do not treat the suite pass as a decision.

### What the earlier checks missed

On a hand-built board put pits at (10, 3) and (10, 4). A approaches east from (9, 3). B flashes east from (12, 3), clearing the shared pit. C flashes north from (10, 1), hits the edge and loses **five** segments. Seat order CBA places the rider last. At length eight C keeps only rows 0–2. At nine it still covers row 3.

| Case | Main | Second proposal |
| --- | --- | --- |
| CBA, length 8 | A bounces and survives | A enters and dies |
| CBA, length 9 | A bounces | A crosses alive |
| BCA, length 8 | A enters and dies | A enters and dies |

A shared mark can disappear on main. The [second approach](bridge_policy2-output/report.md) looks at bodies on each pit directly but still deducts the usual three segments. A failed flash loses five. That puts the crossing deadline in the wrong place. This also affects a follower on bark, since an approaching snake that bounces keeps its tail in the way. The follower hits that tail on main and passes unharmed on this proposal. A separate neck cut can leave a removed head vetoing entry to a real support. The new code changes the blame from the rim to the supporting snake in that case.

### Reproduction and limits

Use Node 24.22.3 and clean source `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Applying just the patch with SHA-256 `bce445dbfe63229cb4d087d180f6b8d2edf944e2b17ed621e78eaefd56fcc0b8` changes engine/pits.js and engine/step.js to tree `7fc02f75dd370f28d6688fea7e29ede0ea5f969c`. The installed read-only structure check passed at 2,189 functions and 328 imports. No baseline change.

- Restore the [independent check](pit_authority-output/check.mjs.txt) as check.mjs in a sibling pit_authority-output folder. Run `node ../pit_authority-output/check.mjs` from each source. Both exit 1 with the differences above. Inspect the rows, since exit status alone hides the new death.
- On the candidate the [earlier controls](../2026-12-29-bridge-tip-trial/HANDOVER.md), [one-step and four-move approaches](../2026-12-29-bridge-seats/HANDOVER.md) and [isolated guard](../2026-12-29-bridge-guard/HANDOVER.md) all passed. The five-move landing probe now has equal outcomes, assigning both deaths to the hole. The effect on shields, landings and attribution is still a policy question.
- Add only the restored [regression patch](../2026-12-29-bridge-guard/HANDOVER.md). The combined tree is `9f5806bb776a02e562aac08aad0f08bf8a6dbb70`. In a separate disposable copy with an empty temporary directory, `scripts/test.sh rules online` passed 696 rules checks and 101,837 online checks. The simulated guest matched the host across all 5,360 ticks. The tree stayed unchanged. Both can agree on the same bad outcome.

Keep the failed-flash length boundary and the removed-head case in any further review. The proposed helper now returns an object and can scan occupants twice. Its cost is unmeasured. No screen, frequency, performance or delivery claim.
