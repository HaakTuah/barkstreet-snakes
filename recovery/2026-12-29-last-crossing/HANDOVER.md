# Barkstreet Snakes · 29 December 2026 · The last move through a closing portal

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

## One escape left

A three-segment rival is at (0,0) facing left. Its neck is to the right, there is a hole below and up goes off the board. A leftward portal still leads to clear (23,0). In the [corner case](portal_reader-output/challenge.md), about 0.263 ms remain. With fixed tie draws main chose up. Both isolated proposals chose left. In the [other direction](last_crossing-output/report.md), with 1 ms left in a 110 ms step, the engine and display helper allow a southbound crossing. On main a rival misses the immediate head-on threat and estimates 23 moves to the exit. Both alternatives count one move and see the incoming strike.

A portal with a known deadline can be used when the move **starts** before closure. The clock advances and cleanup follows. There is no allowance for a full extra tick once the deadline is reached. Use the current public portal clock even when sightings of other snakes are older.

## Why both drafts need limits

| Case | Main | [First](last_crossing-output/fix.patch) | [Second](last_crossing2-output/fix.patch) |
| --- | ---: | ---: | ---: |
| Already elapsed, defensive input | 0 | 0 | 0 |
| Just under one interval left | 0 | 1 | 1 |
| Exactly one interval left | 1 | 1 | 1 |
| Just over one interval left | 1 | 2 | 2 |
| Available starts from tick 312 in the ramp case | 4 | 5 | 6 |

The first version holds subsequent steps at the current pace. In the worked example the game speeds up. Tick 317 still starts before closure and tick 318 does not. The [second estimate](last_crossing2-output/report.md) matches those start times. It takes at most 23 additions per known deadline at these settings. That cap is a bound, with no measurement of play or performance.

**Hold the second draft.** The [independent review](portal_reader2-output/challenge.md) found it duplicates the opening and ramp formulas. Check whether the existing public tick-duration function can supply them with just public clock fields. The added corner test alone lets the first version through. Keep the sixth-move assertion when judging an alternative. Neither draft changes the estimate for a body holding the portal open, personal wrap, reaction delay or deeper search. A later extension still depends on events. These synthetic decisions say nothing about how often this arises or the strength of a rival.

## Restore and compare

Use fresh, separate checkouts at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, tree `540abe9b561eacc56774fbebe7224e378109a5d1`, LF and local Node 24.22.3. Inspect the four folders before copying them beside the checkout. Remove only the final .txt from each check.cjs.txt. Treat the fixes as alternatives.

In the disposable copy of last_crossing2-output/test.patch put one ASCII space before the LF on the otherwise empty eighth line. This restores the blank context marker. Keep the saved original intact. In Bash from the source root

```sh
sed '8s/^$/ /' ../last_crossing2-output/test.patch > ../restore-last-test.patch
sha256sum ../restore-last-test.patch
```

Require 1,308 bytes and `87190b1ffa07ac4841b0ddf00b0e4225034b4ed37fda12d5ebbdf11c6d307ea5`. The restored bytes matched the file used for the check. Use this restored copy wherever the writer gives the test patch name.

1. On unmodified main run `node ../last_crossing-output/check.cjs` and `node ../portal_reader-output/check.cjs` separately. Both exit 1. The latter first fails on the corner escape.
2. On a separate main with only the first fix applied to the index, require tree `1592eb636671d908875deddfe1056cc285981e58`. The first check passes. The second exits 1 at the forecast of five instead of six.
3. On clean main again, `git apply --check --index ../restore-last-test.patch` then `git apply --index ../restore-last-test.patch`. Require tree `277cbfc25d8ae05c871990ea61f3898e4877a0cd`. Running `node ../last_crossing2-output/check.cjs` gives the wrong corner choice and exits 1.
4. On that test-only copy, apply the second fix to the index as below.

```sh
git apply --check --index ../last_crossing2-output/fix.patch
git apply --index ../last_crossing2-output/fix.patch
git diff --cached --check
git write-tree
node ../last_crossing2-output/check.cjs
node ../last_crossing-output/check.cjs
node ../portal_reader-output/check.cjs
```

Require `a89e51e617943c10384ee1e027fb811e4af685ef`. All three passed. From an **unmodified** checkout, `node ../portal_reader2-output/check.cjs proposal` reproduced the last result in memory. It reads the first reader's restored probe and the second fix. Do not use that argument on an already patched copy.

Both first and second staged comparisons passed the unchanged structure check with 2,188 functions and 328 imports, 18 unresolved. On the second plus test, local `scripts/test.sh rules` passed 691 checks. All 690 earlier result lines stayed in order with the new escape at 497. The rules log hashes to `4f1b9e5bf43a49e86c8ebb90cc6d948a1c76ce1f87c144891100ba8dee934507`. A patch applicability check with the [head-on tests](../2026-12-29-edge-recovery/HANDOVER.md) passed in both orders. No combined suite or approval follows. No play study, tuning, browser, release or runtime change.

The [player guide](../2026-12-29-player-guide/HANDOVER.md) gives earlier restores. Keep the [landing tint](../2026-12-29-contested-landing/HANDOVER.md) and [held jump](../2026-12-29-held-jump/HANDOVER.md) questions separate.

## Recovery

See the [previous handover](../2026-12-29-held-jump/HANDOVER.md) and the [guide](../2026-12-29-recovery-guide/HANDOVER.md).

Parent `9672cb720a34d641fd4d48a53a12975f7bdfe5e8`, tree `4a0bfe1a8d495f3204d634c3846016c332afbaab`. Verify its [manifest](../2026-12-29-held-jump/SHA256SUMS) against SHA-256 `dbb6098b7caa65112b73c379f3a91970314656cb88206f155acf1ee25d3e16bf`. Check all 3,337 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
