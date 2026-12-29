# Barkstreet Snakes · 29 December 2026 · Where the woodpecker struck

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

## One message for two kinds of strike

A grounded head at minimum length beside the marked tile can die in a fight while its own tile remains. The strike also kills heads directly on the mark. A direct cut can remove the tile under the head. All three verdicts reach the same message. The card currently claims an exact impact location it cannot infer.

The proposed line is **The woodpecker’s strike caught your head**. It keeps the verdict, both titles and all gameplay intact. Read the [eight cause matches and three formatter routes](strike_words-output/report.md), [independent challenge](strike_review-output/challenge.md), [revised test notes](strike_words2-output/report.md) and [second reading](strike_review2-output/challenge.md). No change to shading or the affected tiles.

## Which test to use

**Exclude the [first UI patch](strike_words-output/test.patch).** Together with the wording patch it gave tree `f40853e85348feb0ac24a8bee148bef0944a01d6`. The unchanged structure check rejected two shared names, peck and fall. The revised UI test scopes both to a block. It tests the formatter with two literal verdicts. A card bypassing the formatter could still pass.

The new rules case forces impact at (9,9) with the head at (8,9), minimum length, grounded. It checks the fatal verdict and cause, the single new hole at the mark and the surviving head tile. The original two centred cases stay intact. This is a controlled strike on an already prepared zone. It does not establish how the bird chose a mark or whether the present head position was available at aim time.

## Reproduce on pinned main

Start at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, tree `540abe9b561eacc56774fbebe7224e378109a5d1`, with Node 24.22.3 and LF. Verify the manifest and inspect the inputs. Copy the output folders beside a separate clean checkout. Remove only the last .txt from the two working check.mjs.txt files. Keep the original evidence intact.

1. In the working copy of [adjacent.patch](strike_words2-output/adjacent.patch), restore one ASCII space on each of the empty lines **6 and 25**, counting from one. Require 1,874 bytes and SHA-256 `0ea97343f11d6be2a00037e8bc2cbfff9920625719fdf946eaa4341bc2b67b43`. The restored patch exactly matched the checked input.
2. On unchanged main run `node ../strike_review-output/check.mjs`. This [independent check](strike_review-output/check.mjs.txt) substitutes the new text in memory. It reproduced the old failure and checked six fact lines and four announcement strings per version. It relies on specific source lines.
3. Apply the [revised UI test](strike_words2-output/test.patch) and the restored adjacent case. For every patch require `git apply --check --index`, `git apply --index`, the staged whitespace check and the expected `git write-tree`. The tests alone give `dc53568c2daa9417d37eef710d16845a3be81141`. Run the [formatter check](strike_words-output/check.mjs.txt) with `node ../strike_words-output/check.mjs`. Expect exit 1 on precisely the three peck lines, with the fall and rival controls passing.
4. Apply only the [wording change](strike_words-output/feedback.patch) on top. Require `e51e4eda7ac124c982c80577930a42b4d61ef931` and all five formatter cases passing. The eight UI parts compiled together under their shared names. They did not run. The unchanged structure check passed with 2,188 functions and 328 imports, 18 unresolved. The local `scripts/test.sh rules` passed 691 checks. All 690 earlier result lines remained in order with the new case inserted at 568.
5. Reproduce the [two design fragments](strike_copy-output/report.md) exactly as [reviewed](strike_copy_review-output/challenge.md). This adds designs 09 and 41, giving five files and tree `891c0fec8e94df33d8f0f73d82b2793efc0a99ef`. The proposed news line takes 44 characters before the prefix. Leave version.js unchanged here. Any delivery needs the actual date and applicable editorial, screen, browser, accessibility and other reviews. No real announcement, focus or visual fit was tested.

## Applying to earlier proposals

Directly stacking the earlier diffs over these five files failed at two points. Recover each of the following separately, starting from its named input. Derive the five-file difference locally from the verified main rehearsal. Keep all earlier checks, limitations and holds.

| Earlier input | How to preserve both edits | Checked result |
| --- | --- | --- |
| [77-file wording rehearsal](../2026-12-29-source-comments/HANDOVER.md) at `50a0f40da6c633962a3491d4a46781c53a0fad36` | Keep design 09 lines 3, 4 and 16 as rehearsed. Line 17 still matches main. Replace only its specified fragment. The design 09 blob is `3bf18dbd2de571ece7607da974eaa0912f38b1cc`. The other four file diffs apply directly. | `9ac5bc65d74703121442bc6229ad73fcabb35761` |
| [Round assembly](../2026-12-29-round-results/HANDOVER.md) at `4fc059f55ae2f694a4082ab322baf60df8a4a221` | Preserve the 26 appended card lines, then append the nine new UI lines as the [order check](strike_order-output/challenge.md) specifies. Require 125 lines and blob `c7b1c35806ca12684d33d2e9f1c2a2f0511d888b`. The other four file diffs apply directly, including the shifted design 41 text. | `70fe136e2aae32c32dbca076b6623a9097f9f0e9` |

Both staged differences contained 18 insertions and five deletions across five paths. The five isolated formatter cases passed on each. The respective eight and nine UI parts compiled without execution. No equivalence of the surrounding software follows. Keep the earlier assembly’s failed structure check and open screen questions.

## Recovery

See the [preceding controller notes](../2026-12-29-round-cues/HANDOVER.md) and [recovery guide](../2026-12-29-recovery-guide/HANDOVER.md).

Parent `1339da8789915d08e3fb3ed6b65761d0a2fded6d`, tree `54813f0b5be6a2816596455152eb0a27e098d0d7`. Verify its [manifest](../2026-12-29-round-cues/SHA256SUMS) against SHA-256 `54deda8adb37880e34ffccc3133369ab04dc1b5d2f6bb6ec52667693396fb2ab`. Check all 3,233 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
