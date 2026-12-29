# Barkstreet Snakes · 29 December 2026 · Where to resume

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

## Find the evidence

The [previous index](../2026-12-29-design-pointers/INDEX.md) reaches 36 folders through `9e8c779c`. These seven bring the parent to 43 folders, with 604 payloads and 43 manifests in addition to 2,566 unchanged entries from main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. The [independent reading](restore_audit-output/challenge.md) covered the 32 additions of 29 December through `a018b571`. It checked retrieval and found three problems with the routes below. The later files were checked separately.

| Handover | First saved | Files including manifest | Keep in view |
| --- | --- | ---: | --- |
| [Design references](../2026-12-29-design-pointers/HANDOVER.md) | [12693f9c](https://github.com/HaakTuah/barkstreet-snakes/blob/12693f9c833ee95dbe188925461c9f3d71482d87/recovery/2026-12-29-design-pointers/HANDOVER.md) | 9 | 62 files. Keep the date and ownership limits. The preceding index is beside this handover. |
| [Round results](../2026-12-29-round-results/HANDOVER.md) | [97bfaa08](https://github.com/HaakTuah/barkstreet-snakes/blob/97bfaa082f288357a6252fb1940a1103287fb8b5/recovery/2026-12-29-round-results/HANDOVER.md) | 7 | The endRound split and incorrect early Hall position are separate. The controller assembly still fails structure with four obsolete entries. |
| [Steering beyond the board](../2026-12-29-gesture-controls/HANDOVER.md) | [def8eed0](https://github.com/HaakTuah/barkstreet-snakes/blob/def8eed02bfddb7e34e18f6cab09367822fc48ee/recovery/2026-12-29-gesture-controls/HANDOVER.md) | 9 | Keep the script loading requirement. The wider check with ten obsolete entries used a different parent. No live input proof. |
| [Offline Hall estimate](../2026-12-29-offline-rank/HANDOVER.md) | [98beecdd](https://github.com/HaakTuah/barkstreet-snakes/blob/98beecdd0bd2d9bc8f1b2347f8c4152bd8bdb453/recovery/2026-12-29-offline-rank/HANDOVER.md) | 7 | Proposed correction with two independent comparisons. Preserve the backward-clock counterexample and open focus and naming checks. |
| [Conditional counts](../2026-12-29-conditional-counts/HANDOVER.md) | [a018b571](https://github.com/HaakTuah/barkstreet-snakes/blob/a018b5719cee172e25f4123d2fa76c829b13dfff/recovery/2026-12-29-conditional-counts/HANDOVER.md) | 8 | #829 synthetic data only. Keep the zero-opportunity control and the reader’s asymmetric cases. No study evidence. |
| [Five regression cases](../2026-12-29-rank-regression/HANDOVER.md) | [916bc0aa](https://github.com/HaakTuah/barkstreet-snakes/blob/916bc0aa28bd5f53ec0fb0090f37b85831c06e7b/recovery/2026-12-29-rank-regression/HANDOVER.md) | 5 | Separate test-only patch. Its third new case fails on main. All 54 assertions pass locally with the proposed correction. |
| [Source comments](../2026-12-29-source-comments/HANDOVER.md) | [9f225b75](https://github.com/HaakTuah/barkstreet-snakes/blob/9f225b759e37be0d1e403d44ce1b292f59c99534/recovery/2026-12-29-source-comments/HANDOVER.md) | 14 | Two reviewed JSON lists change 32 lines in 15 files. Titles and dialogue stay intact. Recheck the unresolved attribution before touching it. |

This note gives a shorter route from [conditional counts](../2026-12-29-conditional-counts/HANDOVER.md) back to [offline ranking](../2026-12-29-offline-rank/HANDOVER.md) and the indexes. A parent checksum by itself does not describe which proposal applies to which base. Read each named handover before using its material.

## Corrections to earlier recovery directions

**Watch checks.** In [controls](../2026-12-29-controls/HANDOVER.md) and [interactions](../2026-12-29-interactions/HANDOVER.md), replace the two `cat` pipelines with the following procedure. A missing last input can let only the earlier cases run. A missing first input can leave an empty module. The last command in a pipeline can still report success.

1. Verify the individual manifests first. Keep all evidence intact. Copy the named groups to a clean, separate working directory as directed in their handovers. Use LF. Remove only the final `.txt` from the working script names. Check that each named input is a regular, nonempty file, identical to its verified source. Use an absolute path for the working directory.
2. Use Bash with `set -euo pipefail`. For just the chosen group, concatenate the listed scripts in order with no separator into a fresh file outside the source checkout. Stop on any read or write error. Verify its length and SHA-256 against the table **before** feeding anything to Node. Do not reuse an old joined file. No result can be inferred from a partial copy.
3. Only where permitted, on the specific checkout prepared for that group, use Node 24.22.3 from the source root with `node --input-type=module < "$joined"`, where `joined` is the absolute path of the verified copy. Require both a successful process and the full expected count with no skipped, cancelled or failing cases on the specified candidate. Preserve all observed failures separately. Keep the other independent commands separate as in the original notes.

| Group in working order | Bytes | SHA-256 of joined bytes | Expected on that candidate |
| --- | ---: | --- | --- |
| First Watch only. `watch-output/watch.mjs`, `button-reader-output/probes.mjs` | 10,491 | `1b941de5c7b65ba6474d238bf6623f15785698bbe98e6c034d220c12c39e2717` | 16 + 4. The four describe observed behaviour, including two unwanted starts. Do not adopt this candidate. |
| Watch 4 only. `watch-output/watch.mjs`, `watch2-output/contacts.mjs`, `button-reader-output/legacy-pen.mjs`, `watch3-output/boundary.mjs`, `button-reader-output/mash.mjs` | 15,814 | `015a7c7ba0fe60e9734acead61d25efd16bb583024ed5f53787d14752f7af36f` | 43 on the specified combination. The earlier 22 of 43 on main remains a separate observation. |

Both joined byte checks used the manifest-verified files. Omitting each fragment in turn, reversing each group, truncating its final byte and supplying empty input all missed the corresponding digest. No saved script was executed during this check. The step 10 fixture is a separate input.

**Display checks.** In [display](../2026-12-29-display/HANDOVER.md), set `scripts` to the absolute path of the already prepared core scripts directory before entering the checkout. In Bash one way to resolve an existing relative assignment is `scripts=$(cd -- "$scripts" && pwd -P)`. Stop on failure. Confirm `"$scripts/shape-readers.mjs"` remains the same readable file after changing directory. Keep the prepared parser beside its own core. Do not install a different parser or change any baseline for this check.

## Recovery

Parent `9f225b759e37be0d1e403d44ce1b292f59c99534`, tree `90d3c0ec571905b6c55594af51b063d5c36cd606`. Verify its [manifest](../2026-12-29-source-comments/SHA256SUMS) against SHA-256 `7bd0539aeecde83dfcb6c6c8da738ef3fb1728f5a3af5710151a21bbfcc7c543`. Check all 3,213 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
