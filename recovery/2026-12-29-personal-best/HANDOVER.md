# Barkstreet Snakes · 29 December 2026 · Whose best was it?

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## A player can set a personal record and lose the round

A constructed runner-up ate 18 after a previous best of 17. At a board height of 382 px, with the name row present and no note, the rival’s win, the player’s cause, second place, time and score remain. CSS can hide both the rival line and the **New best** badge. The hidden badge is an intentional trade for space. The [writer](seal-output/report.md) and [independent reader](seal_reader-output/challenge.md) agree. A first 18 or a tie with a prior 18 can leave the same visible facts. Only beating a positive prior best earns this celebration.

| Name row present, no note | Badge hidden through | Quip hidden through |
| --- | ---: | ---: |
| Ordinary or surviving win | 340 px | 403 px |
| Dead player on the final card | 390 px | 419 px |

These are inclusive **board height** conditions. A 382 px screen need not have a 382 px board. A name row already offered can disappear on a later card, unless retained for editing. A note can replace more of the result. Neither the focused-input double nor selector arithmetic proves actual focus retention, fit or clipping.

The announcement text can include the quip and record even when both are hidden visually. In the example the unnamed award comes immediately after the rival’s line. The runner-up case requests a personal-best cue. A winning record case requests both `winBest` and `best` in the isolated controller. No statement about audio output, audible doubling, assistive technology delivery or the player’s interpretation follows.

## Keep ownership explicit

The first reading proposes putting ownership in the existing fact line before the rival speaks, preserving full labels for the announced version and avoiding a second record announcement. Even shortening the sentence can double the length of its last unbreakable group. Treat the wording as a design option only. Preserve the player’s cause of loss, readable name and rank, fast replay, editing and the winner’s name. Do not infer a best from equal numbers. See the separate [replay question](../2026-12-29-rival-return/HANDOVER.md) and [Hall estimate](../2026-12-29-offline-rank/HANDOVER.md).

**A second finding needs separate treatment.** The reader obtained a score of 18 and a badge reporting 0 by invoking a reset on synthetic state and redrawing a card. The round still stored 18. A quiet redraw retained the earlier announcement, while the next end card announced the contradictory values. The check uses constructed controller calls. Reachability through ordinary interactions and the scope of any correction need their own evidence. No actual records were accessed or cleared.

## Local checks

Restore each directory alongside a clean checkout of `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. In working copies strip the last `.txt` from the probe names. The following commands passed from the source root with Node 24.22.3.

```sh
node --permission --allow-fs-read=. ../seal-output/check.mjs
node --permission --allow-fs-read=. ../seal_reader-output/check.mjs
```

They check selected controller slices, class and field state, rules for visibility, requests and text. No drawing, listening, device test, timing, real storage, browser, player trial, held comparison or change to the product. See [earlier coverage](../2026-12-29-player-guide/HANDOVER.md).
