# Barkstreet Snakes · 29 December 2026 · Jump cancellation and earlier round work

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

## Unresolved behavior

Read the [earlier controller alternatives](../2026-12-29-release-controls/HANDOVER.md). These are two different proposals on different sources. **Neither is clear to deliver.** Both change the controller. Keep them separate from the behavior-preserving work in #783. Do not combine the patches. Neither decides what to do with two accepted presses.

- The [optional cancellation guard](cancel_guard-output/README.md) treats cancellation like a lift for the current local mouse holder and associates touch holds with a board. The same 48 stand-in expectations had 40 mismatches on main, 15 with the earlier minimal proposal and one here. These numbers depend on the proposed policy. They cannot establish how many game defects exist. All three comparisons exit 1.
- The remaining mismatch is Space down, wake, blur, then Space up. Both proposals send a second release on the lift. In separate examples the cancellation guard sends two releases for mouse cancellation followed by blur or a left lift during play. The reverse order with blur first sends one. No gameplay effect was tested.
- The [independent challenge](cancel_reader-output/challenge.md) found two more limits. A Space lift on a Tab-focused button can end a paused mouse hold. A swipe begun on a prior board can still retract a newer jump. Both traces reproduced on main. The conclusions about the proposals come from source review. Keep the limits even where a smaller example passes.
- The [adapted minimal version](release_join-output/README.md) preserves the separate readiness guards and round state on the [earlier round combination](../2026-12-29-rounds/HANDOVER.md). The 65 hold probes and two controls matched, including examples of lost cancellation and stale touches. Dispatch uses stand-ins. A fixed charge in a fixture cannot verify charge use.

## Restore separately

Use Node 24.22.3 and LF. Copy the selected evidence directory beside a clean disposable source checkout. Remove only the final .txt from .mjs.txt files. Keep these scripts and all evidence outside the checkout. Apply the selected patch with `git apply --index`. Both saved patches were applied successfully with their one empty context line left unmarked. For tools needing the exact originals, restore one ASCII space on the line in the table before applying.

| Version | Source | Patch and blank line | Tree after application |
| --- | --- | --- | --- |
| Cancellation | main `626653aed2edf3842c4e19ae5f5fdf1189582b7c` | [cancel.patch](cancel_guard-output/cancel.patch) 44 | `257a058ae7317059485117c4563e203245d16506` |
| Earlier round version | tree `0eb761c175dc26f2149529c333bbb2c4c8831304` | [minimal.patch](release_join-output/minimal.patch) 40 | `4d9394ecf99b49c7dbff4e7f9f890a67051b7c0e` |

Only game/input.js changed from each source. JavaScript syntax and whitespace passed. For the earlier round version, reconstruct and check the input tree first. To run its comparison from the patched checkout, use Bash with pipefail and `node ../release_join-output/check.mjs < game/input.js | node --input-type=module`. The structure gate against main still fails on the existing obsolete shiftAlone and updateHud entries. Keep both findings.

For the independent check on clean main use `node ../cancel_reader-output/check.mjs | node --input-type=module`. For the 48 expectations, run `node ../cancel_guard-output/check.mjs | node --input-type=module` on three separate sources, clean main, the earlier standalone minimal and the cancellation version. Retain the exact failures. The unchanged structural check passed on cancellation alone, reading 2,193 functions and 328 imports with 18 unresolved imports. No gate or baseline changed. Local suites on that version passed all 690 rules checks and the online, records and service worker checks. The event sequences remain synthetic. No live control, browser, timing, charge or flight verification.

## Recovery

Parent `abb07c715500d9e7f85c20c407ff6860a18b763d`, tree `5f1a10fe983332b367b35950c54fd6a642373afa`. Verify its [manifest](../2026-12-29-plans/SHA256SUMS) against SHA-256 `6476a0940d0facd62097d6933b7ea2a45166d2d0140aab44da45eb4b667bcde8`. Check all 3,036 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
