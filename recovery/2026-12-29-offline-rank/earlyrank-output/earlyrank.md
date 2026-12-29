# Offline Hall rank on an early death card

Local bug proposal against main `626653aed2edf3842c4e19ae5f5fdf1189582b7c` (development build). Independent of #843. Only `yourRank` in `game/cards.js` changes. No checkout edits or delivery.

## Reproduction

At 62 seconds, eliminate a player with five food and a rival in the same tick. Two rivals remain. Both eliminated snakes place third. In the fixture one survivor wins at 80 seconds. These are overall ranks, with 0 denoting a result outside the top ten. Personal rank is 1 throughout this table.

| Prior rival wins | Rival food | Original estimate | Proposed estimate | After finish |
| ---: | ---: | ---: | ---: | ---: |
| 0 | 4 | 3 | 3 | 3 |
| 0 | 5 | 3 | 3 | 3 |
| 0 | 6 | 3 | 4 | 4 |
| 6 | 6 | 9 | 10 | 10 |
| 7 | 6 | 10 | 0 | 0 |

With six food against five and no prior rows or new best, the original early card offers a name field at rank 3. Its final eligibility check hides the row even with the field marked active. The proposal avoids that ineligible offer. With a new best it offers rank 4 immediately and keeps the active draft on transition. At seven prior wins the new best qualifies through the personal list. An inactive field is still offered only once. These are property checks, without real focus events.

## Cause and scope

`game/core.js` lines 463–472 give snakes eliminated together the same place. `game/round.js` lines 291–313 save the player immediately and hold rival results until the offline round ends. `game/cards.js` lines 83–90 add survivors to the saved rank but omit rivals with pending results. The stored order in `records.js` lines 53 and 126–157 still breaks a shared place and equal survival by food, then date.

Count a pending offline rival ahead for a better place, or for more food at the same place. In this round equal places mean simultaneous losses, with identical win flags and elapsed times. Equal food leaves the earlier player row ahead, including stable insertion on equal dates. This assumes ordinary in-range game scores and a clock that does not move backwards between the two writes. No comparison against another round is reconstructed. Existing rows and both top tens still use the records code.

The sibling case is a later elimination while watching. A pause can retain the early card and restore it in the running state (`game/round.js` lines 166–200). A former survivor who now holds a better place must still count. The fixture reopens the same offer after that elimination. The original estimate drops from 4 to 3, the proposed one stays at 4. A search of game rank lookups found only the shared card caller. No change to the offer logic, text, online rules, placement, sorting, saved data or privacy. Abandonment still leaves only the immediate player row, at rank 1 on an empty Hall. The estimate predicts a completed round.

## What let it through

The desktop death-card test checks a terminal loss and the guide. The phone test checks card fit and carving.
Neither section compares the estimate with the later Hall after a simultaneous early loss.
The focused regression checks both ranks, eligibility and an active draft across the transition.

## Local proof

The first isolated comparison failed on unmodified main for zero and seven prior wins. The expanded script reports 26 mismatches in 246 checks on main (exit 1), then 0 in 246 with the patch (exit 0). These are repeated assertions across fixtures, including the neighboring food values, earlier and later losses, terminal draw and win, missing and saved results, sorting by survival and date, top-ten boundaries, countdown and online seats. A snapshot also checks that estimating twice changes no rows or results and repeating the flush adds nothing.

From a clean pinned checkout with the three files in the sibling output directory, use Node 24.22.3. The first regression invocation should fail.

```sh
git apply --check --whitespace=error ../earlyrank-output/earlyrank.patch
node --check ../earlyrank-output/earlyrank.mjs
node --permission --allow-fs-read=game/cards.js --allow-fs-read=game/round.js --allow-fs-read=game/core.js --allow-fs-read=records.js --allow-fs-read=../earlyrank-output/earlyrank.patch ../earlyrank-output/earlyrank.mjs
node --permission --allow-fs-read=game/cards.js --allow-fs-read=game/round.js --allow-fs-read=game/core.js --allow-fs-read=records.js --allow-fs-read=../earlyrank-output/earlyrank.patch ../earlyrank-output/earlyrank.mjs --patch
```

Syntax and patch checks passed. The script verifies source and patch digests and assembles the one hunk in memory. It uses only selected placement, result, flush, record, rank and offer code with fake rows, controls and dates. The board swap, focus, pause restoration and partial save are scripted boundaries. No real game, engine, worker, storage, scores, network play, browser, dependencies, suites or simulations were used.

## Readings taken and work still due

Design 43 governs rank and delayed saves, 42 governs typing and 22 limits online results. Also read AGENTS and its imports, other-builders, tools, bugs, users-data, input, code-shape and test-writing guidance, project security and data map, the cited sources, shape settings and relevant desktop, phone and records test sections. No new package is needed for this local calculation. The proposal creates a short filtered array at card display.

Keep the existing holds. A future integration needs a lasting project regression, browser evidence of focus, blur and naming, the player-visible news entry, project checks including shape and independent reviews. This local comparison does not establish release readiness.
