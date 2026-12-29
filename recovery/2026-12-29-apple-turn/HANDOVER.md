# Barkstreet Snakes · 29 December 2026 · Leave the apple in view

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Show the turn before it is too late

For the [last-move board](../2026-12-29-first-bite/HANDOVER.md), the default bubble above the east-facing player can sit over the apple immediately north. On a 360 px board it covers 75 of the 225 square pixels of that tile. At 720 px it covers 510 of 900, including the centre. By the time the player queues north, moving the bubble is too late to teach that choice.

I repeated the independent food check against `75d00aece8b4bc542df5ac03e314728425b72f01`. It fails at both sizes and on the crowded board. Swapping in teach_three while retaining the first speech patch and the same proposed news gives `334bd047b499e4a2ec7c0c1c222160c0e54bc041`. The unchanged food check passes. It has zero overlap with the adjacent apple even before the turn. In the crowded example the cue stays hidden and unspent. A second apple two cells away can still be wholly covered. Reserving every apple can suppress a useful cue. These are synthetic box intersections, without browser or player evidence.

## Keep the combined revision out

I applied the revised speech patch teach_say2, the new controller teach_three and the original news patch, in order on pinned main. Tree `c6da552fb1cb7d4d6a9d3178ba592fad573bafe4` changes seven files. Syntax, whitespace, reverse checks and each new recorder passed. The existing local chatter suite returned zero with 7,090 checks. The unchanged structure gate **failed** at game/lessons.js#hunger with 19 branch points against a limit of 15. Keep the gate and baseline. A revision must split by meaning.

The local snake can explain that the next crash at three puts it out. It can also ask for food again after a distinct hungry period. Time spent paused or blocked stops the reading clock. Banner movement is settled before placement. This order can give the steering hint a previous frame's rival positions. The speech now takes current adjacent cells from game.food on placement, without route advice.

Do not turn the old checks green by discarding their assertions. The original food stand-in lacks the observer used by the new layout. The seat fixture injects an array for the former at-three banner where the new words are a string. The movement script counts all attempts on the second line as extra starvation warnings. These scripts stop on the combined revision. Keep the older outcomes and verify the new paths with the current declarations. Separate direct checks now find lost ordinary warnings after feeding during continuous hunger in snow, and a partially read urgent warning displaced by an ordinary retry after obstruction. Both require correction. Use the earlier [hunger evidence](../2026-12-29-hunger/HANDOVER.md) as a comparison only. Never stack the older lesson patches.

## Restore the inputs

In isolated copies strip .txt from the scripts and restore one space on each numbered blank context line in the two fix.patch files. The other inputs, including the prior news.patch, are unchanged. The release date and words in that optional news entry remain provisional.

| Folder | Lines | Original SHA-256 |
| --- | --- | --- |
| teach_three-output | 8 | `0fc66c2e1dab98f4d8d590fab3cf6efbca6740dbd0a558b30dcf8a115fe9b7b7` |
| teach_say2-output | 8, 16, 37, 57, 62, 85, 272 | `d0a02a276b426ced24377dec320fcd6ac774c954543adc490ca9f18784a6d2dd` |

No claim of real rendering, actual assistive output, release readiness or approval.
