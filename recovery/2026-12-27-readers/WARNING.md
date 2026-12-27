# What the warning asks to draw

The original drawing routines requested the last three pulses and stopped the warning before a pit. Two deliberate changes made the comparisons fail in different ways. The six count and phase pairs in the existing test would miss the final pulse omission. An open board alone cannot show whether a line stops at a pit.

These are isolated drawing requests on supplied state. No canvas, projectile, live game or browser was used. The comparisons do not establish color contrast, pixel visibility, gameplay frequency or the result of the full render test. See [source ranges](sources.tsv) and [stream sizes and digests](results.tsv).

## Which pulse was missing?

[The eight paired rows](pulses.tsv) record both radii in cell units. The two sides matched in every observation. Let n be the scheduled spit tick minus the current tick. At zero wobble the reduced radius was 0.12 + (8 − n + phase) / 90. Ordinary motion added the following amount, with the same reduced growth underneath.

| Moves remaining | Start, phase 0 | Late, phase 0.95 |
| --- | ---: | ---: |
| 3 | 0 | 0 |
| 2, 1 and 0 | 0.06 | 0.00015 |

The original test counts green pixels halfway through counts 8, 6, 4 and 3, then twice at count 1. The detached recorder measured only requested radii at those six positions. With wobble fixed at zero, the radii agreed across both versions. Changing just the lower bound from `n >= 0` to `n > 0` in a detached copy removed both increments at zero. This is the expected status-one result. At count 3 halfway through, separate inputs at opposite sine peaks shifted only ordinary motion by ±0.015. The comparisons used an absolute tolerance of 1e−12 before rounding to eight decimal places.

The fixture supplies a cheek even at zero. There is a reason to check that boundary. On the main step path, the due check in `engine/food.js` 212–223 runs via `engine/step.js` 42 before the tick increment at 387. If the stored cheek survives the step just before it is due, the increment leaves zero remaining until the next step. The next due check releases it if still present on a living snake. No observation here shows whether the player sees a frame at that exact state.

## Where does a line stop?

[The five board comparisons](dots.tsv) use a stationary six-cell body headed right from (8, 8) on a 24-cell square. The warning is two ticks from release. Positions use grid coordinates starting at zero. An empty list is shown as a dash.

* The same board with the warning off requested no marks, with or without the pit.
* Open ground requested marks at x = 9 through 13.
* A pit at (11, 8) gave a lookup at key 203 and stopped the line after x = 10. There was no mark on the pit.
* Returning false for that lookup while leaving the pit present extended the line to x = 13. This was the only failed row and was required for the comparison to exit zero.

The recorder checked the order of calls, finite positive radius and fill identity. It used two units per cell. Coordinates in the table are downstream grid positions. The original pit rule checks flight. That separate check alone cannot establish these drawing positions.
