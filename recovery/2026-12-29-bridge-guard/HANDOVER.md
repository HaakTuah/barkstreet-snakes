# Barkstreet Snakes · 29 December 2026 · A regression for both bridge seats

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Failing test for the dying bridge

The [proposed regression](bridge_guard-output/test.patch) adds 21 lines only to tools/rules/17-bridges.js. It pairs two ordinary human seat orders, using intact identities, the same input and a fresh seeded board each time. The test asks for equal survival without choosing whether the rider should bounce or fall. It also checks ordinary departure, a surviving neck and a dying neck. See the [source and failure explanation](bridge_guard-output/report.md) and [earlier geometry and four-move reproduction](../2026-12-29-bridge-seats/HANDOVER.md).

The separate attribution difference when a longer bridge survives is **not covered by the survival assertion**. The rotated probe in the previous folder records both causes. Any proposed change also needs scrutiny for shielded tails, other occupants, continued support and landing. No rule is adopted here. Keep this failing test separate from passing cleanups.

## Reproduce on main

Use Node 24.22.3 and a clean checkout of `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Put the files in a sibling bridge_guard-output folder. Restore one space before the newline on blank context line 8 of a copy of the test patch, counting from one. Verify SHA-256 `170aa8f568f21eea32786a76fdb94e4ebe6c8764125fb50d2495d735bfe283db`.

1. Restore [check.mjs.txt](bridge_guard-output/check.mjs.txt) as check.mjs. Before applying the patch run `node ../bridge_guard-output/check.mjs`. It runs only the additions with the normal setup and exact helper declarations. Five checks pass. Only survival at the dying tip fails.
2. Apply the test patch alone. Tree `3bbe6e606b9406d889369ce2db8d749c3c65ebec` passed syntax, patch reversal and the installed read-only structure check at 2,189 functions and 328 imports. No baseline edit.
3. On that tree `scripts/test.sh rules` failed on the same assertion. Rider first gave true and bridge first gave false. The first run also encountered a local process permission error later in the suite and was incomplete. The complete offline rerun with ordinary child-process support had **one failure in 696 checks**, verified by counting 695 passing lines and one failure. The source tree stayed unchanged. No screen, simulation run, release or external work.
