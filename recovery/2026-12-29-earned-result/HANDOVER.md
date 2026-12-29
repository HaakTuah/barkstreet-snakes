# Barkstreet Snakes · 29 December 2026 · The earned score after clearing records

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Preserve the achievement without restoring cleared records

The [earlier result check](../2026-12-29-personal-best/HANDOVER.md) forced a redraw after a reset. The [controller trace](best_replay-output/report.md) now establishes how ordinary solo actions can reach it. The badge reads a mutable Best number even though the award belongs to the round.

A player sets 18 over a previous 17 and finishes third with two others alive. While the death card is visible, hiding the tab pauses and keeps the card. On returning, open the Hall while paused, confirm a reset in **invented storage only**, close it and resume. The quiet card can show a best of 0. Blur alone and using the pause key directly on that card are different. A later rival win or draw can produce both a score of 18 and a best of 0 in the announced text. The display header can again show 18 even with the saved Best still cleared. Do not test by clearing anyone’s records.

The [first review](seal_reader2-output/challenge.md) used a different fourth-place result, 11 over 9, and checked more than one wake. The [final review](seal_reader3-output/challenge.md) reproduced 0 on main and 11 with the revised patch. A successful reset leaves the player’s stored Best and stats absent. Later rival rows are separate. Keep the synthetic deletion failure distinct. No real records, device, audio or browser were involved.

## Two alternatives, one result

| Patch against main | Tree | Finding |
| --- | --- | --- |
| [Nested](best_replay-output/fix.patch) | `be8c33ab5446259c4378bf8f09fc5325d1e5e523` | Corrected the number. Fails structure at 71 lines, depth 3 and 41 branches. |
| [Flat](best_replay2-output/fix.patch) | `fde2e23fd2b832fe199859b6a99ebb4d44284bdf` | Uses the earned round’s food value. Preserves entry and celebration guards. Passes the unchanged structure check. |

Prefer the [flat revision](best_replay2-output/report.md) for further assessment. It preserves the original hidden setters and still checks rank independently. A missing result cannot claim the award. The early read takes a reference to an object, not an immutable copy. No focus or reentry advantage is established. Keep both modeled edit cases and the question of actual focus behavior. The existing win cue requests, Hall forecast, small-board space and new-best wording remain separate. This work does not change the storage policy or clear any delivery hold.

## Local reconstruction

Use local Node 24.22.3 and two clean clones of `626653aed2edf3842c4e19ae5f5fdf1189582b7c` with the four restored directories as siblings. Remove only the final `.txt` on the working probes. On clean source the writer command without options should fail on the relevant reset cases. Repeat with `--candidate` to read its sibling patch in memory. Run each independent script only from clean source.

```sh
node ../best_replay-output/check.mjs
node ../best_replay-output/check.mjs --candidate
node ../seal_reader2-output/check.mjs
node ../best_replay2-output/check.mjs
node ../best_replay2-output/check.mjs --candidate
node ../seal_reader3-output/check.mjs
```

For the two expected failures, inspect the actual output and continue only after confirming the intended cause. The other commands passed. The earlier reader’s additional designs are comparisons in memory. Only the final reader checks the revised hunk as submitted. The probes’ environment objects are local synthetic fixtures.

Independently check each patch alone with `git apply --index --check`, stage with `git apply --index`, and check the diff, reverse application and tree. Only `game/cards.js` changes. Both parse. The revised writer also passed without options against the actual staged revision. The non-writing structure check on the flat version read 2,188 functions and 328 imports. No baseline change, integration with the existing card cleanup or assumption of review approval. See the [local index](../2026-12-29-local-guide/HANDOVER.md).
