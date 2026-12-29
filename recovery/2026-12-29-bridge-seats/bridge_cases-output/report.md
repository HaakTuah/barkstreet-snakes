# Bridge admission on the last move

2026-12-29 · main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`

**Swapping the two human seats changed whether the rider lived.** The difference occurred at the tip of a length-three bridge hitting the edge. Both seats gave the same result at its neck.

## Reproduction

From the pinned checkout use Node 24.22.3 to run `node ../bridge_cases-output/check.mjs`. The script ran offline with the standard local game loader, seeded randomness, two human players and no autopilot. It exited 1 on the final assertion comparing the two rider outcomes. All preceding assertions passed. The failure is preserved.

On a bare 24 by 24 board the eastbound bridge runs from tail (21,10) to head (23,10). Its next head would be off the board. Put a single pit at (x,10) and a northbound rider from head (x,11) to tail (x,14). Both move straight. Each row below took one step from a fresh board. The first two pairs use normal seat assignments and unchanged geometry within each pair.

| Pit | First snake | Rider after the step | Bridge |
| --- | --- | --- | --- |
| Tip, x = 21 | Rider | Alive at (21,11), rim crash, length 3 | Dead, tiny, hit edge |
| Tip, x = 21 | Bridge | Dead at (21,10), fell into hole, length 4 | Dead, tiny, hit edge |
| Neck, x = 22 | Rider | Dead at (22,10), fell into hole | Dead, tiny, hit edge |
| Neck, x = 22 | Bridge | Dead at (22,10), fell into hole | Dead, tiny, hit edge |
| Neck, x = 22, add a tail cell at (20,10) | Rider | Alive at (22,10) | Bounced, length 3, neck retained |

A diagnostic reversed only the snake array on the rider-first tip board, retaining both IDs. The rider fell, matching the bridge-first outcome. This supports an order effect. The diagnostic breaks the usual ID-to-index mapping used by some collision paths, so the normal seat pair supplies the reproduction.

## Cause and scope

The first body marks omit moving tips. A rider checked first therefore hits the open pit. The collision loop skips that rider on later passes. A bridge checked first hits the edge and restores its tip mark before the rider is checked. At minimum length the admission calculation subtracts zero segments from three, so index 2 qualifies. The neck at index 1 qualifies either way. The bridge subsequently dies at minimum length, leaving any newly admitted rider unsupported when the fall check runs. See `engine/step.js` lines 126–145, 205–239, 281–282 and 317–356, and `engine/pits.js` lines 12–24 and 41–50.

**Ordinary controls.** At (10,10) a bridge spanning columns 9–12 supported entry and the rider reached (10,9) on the next step while its own neck remained over the pit. This was the only two-step case. With the bridge starting at 10–13, an approaching rider bounced when stun expired at the current tick. Growth by one or active bridge stun kept the tip and admitted the rider. A rider already stunned over the departing tip fell.

## Readings taken

The bridge passage in design 40, lines 190–211, describes support ending and a grounded head falling. The simultaneous movement premise motivates the seat equality assertion. Which outcome should apply on entry as support dies remains an open rule question. The existing bridge cases cover crossing and a held rider losing support. Those cases do not compare simultaneous fatal edge crashes in exchanged seats. Keep this pair distinct from the neck control when settling the rule. No claim about occurrence in generated play.

Read the supplied challenge, AGENTS and its imports, other-builders, SECURITY, and the core guides on tools, bugs, cleaning, tests and test writing. Checked the design index entry and bridge passage, pits, relevant step and crash passages, tuning, rules setup and bridge cases, game-files and seeded. Only the scratch check ran. No project changes, suite, gate or gameplay study. All holds remain.
