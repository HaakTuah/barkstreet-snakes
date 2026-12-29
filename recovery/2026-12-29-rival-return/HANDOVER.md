# Barkstreet Snakes · 29 December 2026 · Which rival returns after Play again?

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Play again deals another round

A rival’s line can be the reason to try again, but an unpinned solo restart deals from the current deck. Neither a new opponent nor the same one is promised. The original trio can even return in the same order. The [first reading](rematch-output/report.md) traces the button, keyboard, seat changes, Watch and return to the ready card. It distinguishes a key that was dealt, a face actually seated and an accepted start.

The [independent challenge](deal_reader-output/challenge.md) extends the fresh-deck example. Count successive accepted **solo player** starts after seeing an unpinned target. Keep the same pins and the same preserved deck. No intervening reseating, returns, Watch draws or outside changes. These are possible orders from 18 invented keys, not odds, real round counts or time spent.

| Other held seats | Eligible rivals | Draws each time | Most starts missed | Returns by subsequent start |
| --- | ---: | ---: | ---: | ---: |
| None, always aligned | 18 | 3 | 10 | 11 |
| None, partial remainder allowed | 18 | 3 | 11 | 12 |
| One | 17 | 2 | 16 | 17 |
| Two | 16 | 1 | 30 | 31 |

After the first of six groups of three, five groups finish that deck. Another five groups can pass before a rival drawn last in the new deck. That gives ten misses. To see eleven without any held seat, choose Any again on the ready card, drawing one extra key before the counted series. Four three-key starts then leave two keys. A split refill can put the target in that deal while leaving 17 eligible others. The source and fixed draws in the challenge give both witnesses. A held target stays. With three seats held there is no unpinned target in that lineup.

## A wording decision to leave open

The first reading considers “Deal & play” for unpinned solo results only. That can signal a fresh draw but evokes cards and does not give a rematch. The reviewer prefers preserving the familiar **Play again** and explaining a new draw in the existing Any choice. This keeps the quick action and variety, but someone who never opens the picker might never see it. Keep both views and the [shared-phone opening](../2026-12-29-first-turn/HANDOVER.md) separate. No new control, commitment to a fixed lineup, change of rules or player test.

## Local checks

Restore the reader and writer directories as siblings of a clean source root at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Remove only the final `.txt` from the two probes in working copies. The following commands passed on Node 24.22.3.

```sh
node --permission --allow-fs-read=. ../rematch-output/check.mjs
node --permission --allow-fs-read=. ../deal_reader-output/check.mjs
```

Both operate on isolated helpers and invented deck state with fixed shuffle choices. The checks establish the witnesses. The bound also needs the deck argument in the challenge. No real storage, device, game session, study, rendering, comprehension or frequency evidence. Keep the [prior index](../2026-12-29-player-guide/HANDOVER.md) for earlier controls.
