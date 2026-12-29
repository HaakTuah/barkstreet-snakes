# Barkstreet Snakes · 29 December 2026 · Five Hall ranking cases

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

## Keep the test with the proposed correction

The [test-only patch](rank_regression-output/rank_regression.patch) adds five checks to tools/records-test.js. It uses a fresh in-memory records instance in each case, loads the actual card script with stub controls and compares the early estimate to the stored rank after the pending scores arrive. All 49 existing assertions and their order stay intact. The [report](rank_regression-output/report.md) explains the earlier gap. The [independent reading](rank_context-output/test-review.md) identified a missing neighbor and checked its addition.

The player ate five. Two survivors will finish first and second. Each expected personal rank is first.

| Player place | Other eliminated rival | Expected overall rank |
| ---: | --- | ---: |
| 3 | Same place, four food | 3 |
| 3 | Same place, five food | 3 |
| 3 | Same place, six food | 4 |
| 4 | Later loss in third, four food | 4 |
| 3 | Earlier loss in fourth, six food | 3 |

The fifth case catches a comparison that rewards more food regardless of placement. The builder reported that all the earlier cases let that change through. Preserve the distinction between round placement and Hall position.

## Reproduce

Use clean main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, tree `540abe9b561eacc56774fbebe7224e378109a5d1`, LF and local Node 24.22.3. Verify both manifests and inspect the files. Put the test folder and [earlier rank folder](../2026-12-29-offline-rank/HANDOVER.md) beside the disposable checkout as rank_regression-output and earlyrank-output.

**Restore line 8 of the copied test patch.** Put one ASCII space on that empty context line. The repaired file must be 2,207 bytes with SHA-256 `97c3f38415541c82884443a7ece619b9cd71a4317cedd5e56bd9b525aa8db4e8`. Leave the [rank patch](../2026-12-29-offline-rank/earlyrank-output/earlyrank.patch) unchanged.

```sh
git apply --check --index ../rank_regression-output/rank_regression.patch
git apply --index ../rank_regression-output/rank_regression.patch
git write-tree
node --permission --allow-fs-read=. tools/records-test.js
```

Require tree `d21aad4da8765c0d45a0daba22658e829f13d1c5`. Expect exit 1 after 51 successes, the shared third with six food showing third early and fourth on finish. Two cases have yet to run. Keep this failure. Then apply the separate correction.

```sh
git apply --index ../earlyrank-output/earlyrank.patch
git diff --cached --check
git write-tree
node --permission --allow-fs-read=. tools/records-test.js
```

Expect `396679e0bcf374624d23538cb09891251393c706`. All 54 checks passed. The installed structure check passed with 2,189 functions, 329 imports and 18 unresolved. Neither selector nor baseline changed.

## Other parents

Both saved patches restored exactly from these copies in separate indexes. All five relevant input blobs match the tested pair on the first row. The second row has a different game/cards.js. Its integration and the earlier structure failure remain open. No test run is claimed for those two trees.

| From the earlier handovers | Both patches added |
| --- | --- |
| [Controls](../2026-12-29-gesture-controls/HANDOVER.md) at `3f776646581740cc30589ddcaf65b9b4440a452c` | `efc7ca87176cc8366646a836f9f6571b5ebc8d64` |
| [Round assembly](../2026-12-29-round-results/HANDOVER.md) at `4fc059f55ae2f694a4082ab322baf60df8a4a221` | `dcd1db166a87bd7eab0b005d22045ad7415fb203` |

Keep the backward-clock counterexample. The five cases use ordinary dates. The source relies on the card script loading with a small set of stand-ins. Recheck if startup changes. No effect on real scores, focus or naming was tested. Keep the separate player-visible news, review and browser requirements before delivery.

## Recovery

Parent `a018b5719cee172e25f4123d2fa76c829b13dfff`, tree `f5dfdf79bf825612a0dc23fec66bc0a40ebe1110`. Verify its [manifest](../2026-12-29-conditional-counts/SHA256SUMS) against SHA-256 `82d10bcf0210016e8d224dca1bb999e884d1e259fcd0201206765a76b33a3b05`. Check all 3,194 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
