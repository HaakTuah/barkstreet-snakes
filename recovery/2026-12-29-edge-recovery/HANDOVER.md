# Barkstreet Snakes · 29 December 2026 · One collision and a way out

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

## One turn missed can cost two crashes

Two heads meet at a board edge, lose tail and sit out four moves. With no new steering, the lower-priority head can immediately take the same hit again despite an open side exit. A minimum-length survivor can die. The [worked examples](edge_recovery-output/report.md) include a third snake opening the portal. A separate [vertical check](edge_reader-output/challenge.md) confirms the error under a different approach and exposes the limits of the correction.

The [proposed change](edge_recovery-output/fix.patch) affects just shutTo in engine/crashes.js. The original flat distance test cannot see the priority head one legal step away across the board edge. Use that head's own current one-step movement to check the meeting cell, including wrap or an entry in the correct direction. Keep present length then seat priority, inactivity and stun checks. If the route closed, the head on the exit side can return. A queued direction can still choose another hit.

| Case with room to turn | Main | With proposal |
| --- | --- | --- |
| Equal 8s, first seat has personal wrap | 5 and 5 after one hit, then 3 and 3 | Both keep 5 on recovery |
| 10 and 8, longer head has a live portal | 7 and 5, then 4 and 3 | Keep 7 and 5, either seat order |
| Either route closed before recovery | Head on the exit side can return | Same |

**Limits.** If the lower-priority head is boxed in, recoil can still default to straight. Both trees repeat the crash in the two-hole control. If the priority head steers away on the recovery move, the contested cell can still be reserved. In the independent case the flat head returned on main and neither returned after the change. This follows the existing flat-board convention without predicting simultaneous input. A dash request also uses this reservation. Do not infer the frequency of any outcome, a change to general recoil ranking or proof of device input. The [news suggestion](edge_recovery2-output/report.md) is conditional on later delivery.

## Restore the tests first

Use a clean disposable checkout at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, tree `540abe9b561eacc56774fbebe7224e378109a5d1`, LF and local Node 24.22.3. Copy all four folders beside the checkout. Inspect the probes and remove just the last .txt from both check.cjs.txt files. Keep the stop check. Apply **one** test version. The [third test](edge_recovery3-output/test.patch) supersedes both earlier forms. Use the unchanged fix from the first folder only.

```sh
git apply --check --index ../edge_recovery3-output/test.patch
git apply --index ../edge_recovery3-output/test.patch
git write-tree
node ../edge_recovery-output/check.cjs
node ../edge_reader-output/check.cjs
```

On the test-only tree `31df94f73bf9154eeeef832218ba481d04d93ea2` expect exit 1 from each probe. Run them separately. Three open cases fail while both expiry controls pass. The actual portal, vertical survival and dash examples fail too. The other probe misses three of ten expectations and prints one extra observation. On this same tree continue with

```sh
git apply --check --index ../edge_recovery-output/fix.patch
git apply --index ../edge_recovery-output/fix.patch
git diff --cached --check
node --check engine/crashes.js
node --check tools/rules/23-portals.js
git write-tree
node ../edge_recovery-output/check.cjs
node ../edge_reader-output/check.cjs
```

Require `a3db8c7616bcf7e13eaf3f1a582e2b57c6681ca5`. Both probes passed. The extra boxed case still prints repeat. The local `scripts/test.sh rules` run passed 695 checks. All 690 previous result lines matched in order with five added at 486–490. The resulting rules log hashes to `9925203a711aae3dff4d31f3562575fbf849e45f3c8a99ed943f27567b94159c`. This is local regression evidence only. No browser, hands-on play, balance comparison, hosted check or deployment.

## Keep the failed structure checks

The [first test](edge_recovery-output/test.patch) plus fix gave `64b57d38cdca215bb6d7b42ae5e98ac13d64b868`. Its helper had 16 branch points. The [second](edge_recovery2-output/test.patch) added wrap expiry and a second-seat portal case for `8be05761721692ca409d6e458251049eacd7209c`, with 17 branch points. The installed limit is 15. Neither was accepted. The [third version](edge_recovery3-output/report.md) separates outcome from setup, preserves all five cases and passes the unchanged structure check at 2,191 functions and 328 imports, with 18 unresolved imports as before. No baseline change. No review or release clearance.

## Recovery

See the [previous handover](../2026-12-29-phone-focus/HANDOVER.md) and the [guide](../2026-12-29-recovery-guide/HANDOVER.md).

Parent `af6c4060d0eff19e837e609b2db0e124693b0a7c`, tree `fc96619851351787b2f5e3d12ed1f3cc81c4f03c`. Verify its [manifest](../2026-12-29-phone-focus/SHA256SUMS) against SHA-256 `8ccd546ae88c3c8847da67a913c42c6b542953c896a4c3d8fe5478e7c44f5b75`. Check all 3,299 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
