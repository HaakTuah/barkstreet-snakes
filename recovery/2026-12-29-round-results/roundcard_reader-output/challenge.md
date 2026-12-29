# Independent challenge of #843, round card

Base `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Local findings only. No behavior change found in the proposed extraction. The ranking discrepancy below occurs on the unmodified base too. This evidence leaves delivery, broader tests, integration and shape verification on hold.

## Early shared elimination

Four synthetic seats, no prior scores, two still alive. The player and a rival go out together at 62 seconds, in third place. The player ate five. At 80 seconds a different rival wins. Both versions gave the following results.

| Rival food at 62 s | Player's immediate Hall row | Death card estimate | Hall after finish | Personal |
|---|---:|---:|---:|---:|
| 4 | 1 | 3 | 3 | 1 |
| 5 | 1 | 3 | 3 | 1 |
| 6 | 1 | 3 | 4 | 1 |

- **Pre-existing discrepancy, outside the extraction.** `game/core.js` 463–472 assigns the simultaneous losses the same place. `game/round.js` 291–313 saves the player at once. `game/cards.js` 83–90 adds living opponents to the early estimate, missing the dead rival whose entry is still pending. At `endRound` 258–260 the state becomes over and the offline flush inserts all three rivals once. The final order in `records.js` 53, 126–157 compares food after place, win and survival. Equal food favors the earlier player row, including a stable insertion tie with identical timestamps. Seven existing wins move the estimate to 10 and the higher-food finish outside the overall ten (0), with personal rank still 1. The promise of equal ranks in design 43, “The Hall of Fame ranks by place, then time alive, then food”, fails for this baseline case. It should be tracked separately from cleanup.
- **One offer on the ordinary path.** At `game/cards.js` 34–59 and 94–100 the first offer records the death title on the shared reward. A different final title suppresses a second prompt and its announcement when the input is inactive. A second visible rank is therefore not automatic. When the input stays active and eligible, the draft survives and a new best can update the displayed rank from 3 to 4. With no new best and a fall to 4 the row is hidden before the focus exception applies. This conflicts with design 42's typing guidance at the level of the visibility flag. Actual browser focus, blur and saving were not exercised. An unshown early card does not consume the offer in the synthetic call order. That order tests a boundary, without asserting it occurs during ordinary offline play.
- **Abandoning before finish** leaves only the player row at 1. No rival has been saved. The stand-in swaps the board and drops the pending card without calling `endRound`, reflecting the reset in `game/round.js` 21–34. No real restart or persistence was invoked.

## What the helper can change

`game/round.js` 268–273 supplies text and the reason used to gate the offline guide. Both cards report third place in the example. The last one adds the 1:02 duration and retains score 5 and the hunger guide. Hall position comes from the later card display. The unchanged flush in `endRound` affects which scores that display can see. The new helper never reads the Hall or sets a rank.

The inner declaration closes over the same local player and reward, runs once after celebration and before the lobby branch, and never escapes. It takes the result reference before reading the cause, preserves won-before-draw precedence, reads place only for a loss, and reads elapsed time before the player's current food. A nonwinner without a result or reward still gets empty text, with the guide possible when a cause exists. A synthetic local winner without a reward still throws before playing sound. No claim that this invalid state occurs in play. The guide spread, online role recheck after sending, action references, reward identity, deadline and control update remain in the caller. No new input, markup, storage, or network path.

The supplied probe was read only. It stubs the flush and guide, uses an isolated invocation and checks reference-sensitive snapshots. It cannot establish ranking, changes across cards or visibility during typing. The desktop UI test at `tools/ui/02-desktop-death-and-round-cards.js` 51–63 checks a terminal loss and guide, without this shared early elimination. A future project test can separate the placement text, final ranking and active input assertions. No baseline or tests were edited.

## Reproduction and limits

Run from the pinned clean checkout with the two sibling output directories.

```sh
git apply --check ../round_card-output/round_card.patch
node --check ../roundcard_reader-output/challenge.mjs
node ../roundcard_reader-output/challenge.mjs
```

Node 24.22.3 passed **64 summary comparisons, 24 offline cases per version and 16 detected controls**. The first nine controls disturb evaluation, missing data, text, guide or references. The remaining seven disturb flushing, ordering, rank or offer logic. Four summary modes cover 16 inputs each, including changed collaborators, thrown calls, swapped references and contradictory flags. Eight offline setups each vary rival food three ways. The script verifies source and proposal digests, assembles only the two changed spans in memory and runs synchronous extracts. It uses the placement tail of `afterTick`, the two card builders, score completion and flush, guide, formatting, sorting, retention, rank, offer and announcement code. Valid fake rows, IDs, dates, state transitions, controls and element properties stand in for surrounding systems. No game launch, real records, browser, audio playback, live services, storage, engine, supplied probe, dependency installation, project suite or simulation.

Read public #843, AGENTS and its imports, other-builders, review rules, security and input guidance, users-data, cleaning, relevant code-shape and game design guidance, design topics 9, 12, 21, 22, 30, 33, 42 and 43, and the referenced source and test sections. The candidate removes a repeated formatting suffix at the cost of a local helper and short-lived pair. Its branch estimates are plausible, pending the project check and cleaning baseline reconciliation. No release judgment.
