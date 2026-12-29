# Barkstreet Snakes · 29 December 2026 · Keep the last meal and the warning in view

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## One decision a player can still make

At length three, food can save a snake on its last move. The snake asks for it near the head and leaves the adjacent apple visible before the player turns. Another line can explain that a crash at three ends the run. It waits for the urgent need. The first crash and all parked work are separate. No new key, network message, seed, engine rule or change to rival behaviour is intended here.

**Current local experiment, never cleared.** Start in a clean scratch checkout of `626653aed2edf3842c4e19ae5f5fdf1189582b7c` with Node 24.22.3. The [two older controller failures](../2026-12-29-first-bite/HANDOVER.md), [first combined failures](../2026-12-29-apple-turn/HANDOVER.md) and [independent challenges](../2026-12-29-missed-warning/HANDOVER.md) remain evidence. Restore each patch in a disposable copy, using the referenced notes for earlier blank markers. Apply in this order and compare the index with `git write-tree` after each.

| Input | Resulting tree |
| --- | --- |
| [Revised speech](../2026-12-29-apple-turn/teach_say2-output/fix.patch) | `cb50388e0682c7885de228603baaec7334fb517c` |
| [Controller](teach_three2-output/fix.patch) | `2cee6ac51c6339ac096a9a201bc26246bf57e1ab` |
| [Provisional release note](../2026-12-29-first-bite/teach_hunger-output/news.patch) | `38932e96cc4b46819e9673888581fd6e614268ea` |
| [Interrupted warning fix](teach_urgent-output/fix.patch) | `5df0c900a0bf6ad6e1f0d843f080fbc36da3d9cd` |

- Restore one context space at line 16 of the new controller patch, SHA-256 `60745e8539bff62ce98d733f62850c600cfc2c1129f6a9a8b94430421b1bef46`.
- Restore one context space at line 13 of the interruption fix, SHA-256 `c04a21a1b7668520b612cc6d276861f61e5024520a8244a4d5ae634a6ccfc122`.
- Final file hashes are `65da29cd8b124d85f151773016e7ce8cb9376c4e5c823e7aa848af86a3c45617` for chatter/talk.js and `25e9bb4ebe2d2244038a18245d06a059d6808273f0ff4c1b562ea47327657d24` for game/lessons.js. Date and wording of news remain provisional. Strip .txt from script copies and use each named folder beside the source checkout.

## What changed in the checks

The ordinary banner stays valid during the same continuous warning in lean snow. The urgent line is for the original meal only. After growth, a never-seen line at three can give way to one ordinary offer. No fresh warning on the eating move. The previously failing 17-case queue check now passes on both of the final two trees. The ordinary queue still enforces its capacity and time limits.

I repeated the independent fixed boards on each side of the last change. The only three edits to the earlier board check rename the receipt reads from shown to spoken. At x=9 the remaining urgent words now resume once, with no repeated log or status update. The previous tree again loses them to the ordinary retry. The same final tree passes the adjacent food, urgent priority, reading time, pause, reset, pending death, unseen snow, stale replacement, movement and delivery checks. Both final trees pass the unchanged structure gate with 2,207 functions and 328 imports, 18 unresolved and 3,079 old entries. No baseline edits.

A continuously valid urgent warning that never fits again can postpone a lesser prompt indefinitely. Food two cells away, a changing steering hint, small-screen fit, actual assistive output, tone and the player's ability to act need separate attention. No release, runtime change, hosted check, real device or earlier stopped comparison.

I ran the existing local chatter, rules, online, records and sw suites in an empty temporary log directory against the seven-file final tree above. All five and the enclosing command returned zero, including 7,090 chatter and 690 rules checks. Online here is simulated. I rechecked the index and unchanged working files afterwards. This does not address one new steering finding. On a synthetic 360 px board a newly displayed rival can be missing from the first hint placement even with no active personal line. The hint can then be covered. Resolve this before carrying the delivery order forward.
