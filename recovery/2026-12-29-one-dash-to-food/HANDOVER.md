# Barkstreet Snakes · 29 December 2026 · One dash to food

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## The last move after a pause

**Unfinished.** Start with the [opening and meal proposal](../2026-12-29-first-swipe-first-meal/HANDOVER.md). With help hidden on seed 4, follow [the reader’s turns](teach_swiperead-output/challenge.md). After Left on move 91, either interrupt Ready a second time or cancel a restart. The dash instruction can disappear. Wake once instead and dash on 95. A refused second press on 96 can still leave a false ready message on 98. At (4,8) after move 101 with the dash unused, press Left to eat at (2,8) on 102. Coast and starve at (3,8). The reader reproduced eight saves, eight losses and two early dashes. The stricter return check failed on the parent.

[The last builder](teach_dashwake-output/report.md) kept the interrupted banner separate from the waiting list and checked whether the dash was still available. The [whole patch](teach_dashwake-output/whole.patch) starts at main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. The [two-file increment](teach_dashwake-output/fix.patch) instead starts on tree `af8b6865faf63f33409e832daf402f51cc9267d8`. Both routes gave `360e1e76e860db02d03be1297e766cc38689a276`. Do not stack them.

### Evidence before the stop

- The [builder check](teach_dashwake-output/check.mjs.txt) passed 26 routes. The unchanged structure check read 2,231 functions and 328 imports. The [independent cases](teach_swiperead-output/check.mjs.txt) with `--fixed` passed both wake paths and the early dashes. The opening interruption check also passed with `--fixed`. The other successful checks covered 40 starts, nine returns, 12 opening meals and 32 nearby or late meals.
- Two older standalone checks still fail. [Ready again](../2026-12-29-after-the-dash/teach_readyagain-output/check.mjs.txt) expects false where this variant clears a warning to null. [Nap review](../2026-12-29-keep-going/teach_napread-output/check.mjs.txt) with `--fixed` expects true where it receives a warning object. Keep these failures and the wording concern about three sentences at Go. There is no completed five-suite result for this tree. The run was interrupted.
- The unfinished [opening check](teach_openwin-output/check.mjs.txt) uses the reader’s helper. It carries no verdict. The other interrupted task left no jump check or change to restore. No claim of independent acceptance, live play, real timing, speech or screen coverage.

### Recover the inputs

Keep the named output folders as siblings of a clean disposable source checkout. For later authorised offline use only, inspect the text first and remove the final `.txt` from the required test files in scratch. The builder uses [keepgoing](../2026-12-29-keep-going/teach_keepgoing-output/check.mjs.txt) and [readyagain](../2026-12-29-after-the-dash/teach_readyagain-output/check.mjs.txt). The reader uses [redline](../2026-12-29-a-press-and-a-peck/teach_redline-output/check.mjs.txt) and [startread](../2026-12-29-the-first-touch/teach_startread-output/check.mjs.txt). The recorded environment was Node 24.22.3.

For a byte comparison with the originals only, restore a single ASCII space on blank line 84 of the increment for SHA-256 `c3f53e96328f4ed727f0ae80b693ebb5020f7ccb5e066b6fc356e6723b106d02`. Use lines 8, 16, 37, 57, 62, 85, 311, 410, 434, 755 and 786 in the whole patch for `179ec703a9e650aa94a447b8098ecad1eb6bf974c2e6e4fe679617eb52a882b7`. Restore one final LF in the reader check for `5b13e1bb628737807fe8a43ff8b81c8bcc8414574d61b3f8d2f040835f66ce97`.
