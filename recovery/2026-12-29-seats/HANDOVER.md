# Barkstreet Snakes · 29 December 2026 · Late arrivals and seat controls

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

These are two independent investigations on different sources. Only the first contains a patch. Neither clears a change.

## Host controls with the earlier round work

The [standalone cleanup](../2026-12-29-host-controls/HANDOVER.md) cannot be applied directly after the data move in #783 step 4. This [adaptation](dispatch_round-output/fromFriend.patch) keeps the per-board lookup, seated players, rivals line, round ID and chosen flag. See the [source comparison](dispatch_round-output/proof.md). Its 60-line outer function is at the length limit. No timing claim.

The [independent check](round_reader-output/challenge.md) changes the active board during the arrival notice. Both handlers look up the later board, keep the two seated people and leave the arriving spectator out of that round. The replacement during the notice distinguishes early from late reads. It is a test device. These local stand-ins provide no transport or admission assurance.

### Restore

1. Reconstruct the [assembled source](../2026-12-29-rounds/HANDOVER.md) in a clean disposable checkout at main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Require the input tree `0eb761c175dc26f2149529c333bbb2c4c8831304` and the source blob in the comparison. Use Node 24.22.3 with LF.
2. Keep both evidence directories beside that checkout. Include [the earlier controls probe](../2026-12-29-host-controls/host_dispatch-output/presses.mjs.txt) under host_dispatch-output. Remove .txt from .mjs.txt copies only. Keep patch bytes exact. Before changing the source, run `node ../round_reader-output/board.mjs ../dispatch_round-output/fromFriend.patch < game/friends.js`.
3. Run the controls probe and the adapted arrival probe before and after `git apply --index ../dispatch_round-output/fromFriend.patch`. Both sources passed 1,120 controls and eight arrival cases. The only file changed relative to the assembled source was game/friends.js. Syntax and whitespace passed. The staged result was `ad1bb92cba63812ea6c4071532387122a4a80044`.
4. The 690 rules checks and the online, records and service worker suites passed on the adaptation. **The structure gate against main failed.** It reports three obsolete entries. Two were already present, shiftAlone and updateHud. The third is fromFriend. The earlier assembly already changes its baseline. No new baseline edit here. Preserve the failure and recheck the actual integration separately.

## #904 and #906 on pinned main

Read the [start card analysis](pinned-output/pinned.md) with the [independent review](pin_reader-output/challenge.md). On a small board under ordinary borders the nominal 26 × 36 CSS pixel pin area reaches four pixels into the name. This is consistent with the reported final-letter hits. The 44 × 44 touch floor cannot fit within that area. Forced borders change the overlap. On a coarse board at least 375 pixels wide, a 30-pixel seat minimum can leave just 42 pixels of vertical reach with those borders. Actual height and occlusion are open.

For the mouse report, if the measured list width and text metrics stay fixed, the transition to a second row implies that the first pair still fits. The lower pin is one candidate for intercepting the 20 percent sample under the stated conditions. There is no identification of the missed point or the actual receiving element. Check all three points on the failing baseline before any edit. The reported horizontal excess begins before any pin. Keep the keyboard hint and other overflow sources separate.

No rendered evidence, input delivery, UI test, style, layout or selector change. Keep the browser and prior comparison holds.

## Recovery

Parent `0e7840e23d84d09fc7d372796ea304899e07d066`, tree `40d8a58152dc253f65072ed341046e31963ff8d0`. Verify its [manifest](../2026-12-29-design-records/SHA256SUMS) against SHA-256 `21a726c16129cdfaf0cb2ac3adb02eccb3c65810f47dae3de8db7820baba079d`. Check all 3,070 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
