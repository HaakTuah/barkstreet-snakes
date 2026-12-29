# Barkstreet Snakes · 29 December 2026 · The winner and the personal record

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Whose celebration is it?

At 382 px board height, with a visible name row, an eliminated runner-up who set a personal food record can see the rival win title while the personal badge is suppressed. See the [card comparison](../2026-12-29-personal-best/HANDOVER.md) for the evidence and limits. The [result trace](result_signal-output/report.md) and [independent visual review](winner_flash-output/challenge.md) explain why counting the effects does not settle attribution.

| Example with a new best | Round end | First eligible record card |
| --- | --- | --- |
| Local win | Wide, strong gold | Wide, strong gold |
| Second place | At the winner’s head, weaker gold | Wide, strong gold |
| Shared first | No winner burst | Wide, strong gold |

A record requires beating a positive previous best. The last death before one winner leads straight to the result. An earlier death can have its own card while two rivals remain. That card can spend the record effect before the eventual winner gets theirs. The personal award can still appear again. A quiet redraw of that earlier card is a separate [retained-result case](../2026-12-29-earned-result/HANDOVER.md).

The screen edge has one shared color and opacity target. Reduced motion and animation support affect the requests. A broad burst requests 108 pieces and a targeted burst requests 36. The pool is finite. The sound dispatcher can cover the later record request with the earlier winning record request. Muting and eligibility are separate conditions. Neither visible pulses nor audible overlap follow from the totals.

## Evidence

From main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, with Node 24.22.3, restore the [inert check](winner_flash-output/check.mjs.txt) as check.mjs in its matching sibling directory. Run `node --permission --allow-fs-read=. ../winner_flash-output/check.mjs`. The isolated fragments passed with 108 + 108, 36 + 108 and 0 + 108 requested respectively. They check the changed target, repeated card, earlier award, reduced guards, missing animation and fallback for an empty winner body. They do not execute audio, rendering or a round. Dispatch, pool capacity, CSS, layering and wake behavior are source readings only.

When ordinary play is permitted, the useful questions are whose achievement the player noticed, what the headline told them, and whom they expect on [another try](../2026-12-29-rival-return/HANDOVER.md). Keep winner, place and the personal food record distinct. No design decision, defect in playback or new trial follows from these checks.
