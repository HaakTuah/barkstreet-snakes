# Both snakes start on bark

Both seat orders passed all nine moves on revision `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. There was no movement failure. One literal qualification to the example is that the empty board gains four food items on move 1 from `fillFood` in `engine/step.js`. Nothing is eaten and neither snake grows. No post-step board corrections were needed.

Run `node ../rider_path-output/check.mjs` from the rider_path clone with Node 24.22.3. The script uses the rules setup's normal season, fixed acts and seed 1 with human seats 0 and 1. It swaps the roles at setup, preserving the IDs and order. Both start entirely on bark beside the existing pit at x and y 10–12. B extends from (9,10) left to (1,10), faces right and presses and releases jump once before move 1. R extends from (11,3) up to (11,1) and faces down. After that the only inputs are R's left turn for move 8 and up for move 9.

## What reaches the drawing code

At tick 1 the sole event has type leap, x 10, y 10, gold 0, reach 3 and snake B itself (ID 1 with R first, 0 with B first). B has length 9 and neck (9,10). Its head advances one cell per move and lands at (13,10) on move 4. No further events occur. The expression at `render/events.js` line 133 gives leapUntil 14. Landing on 4 and that expiry are different facts.

| Move | B head to tail x on row 10 | R head | Distinct snakes at R head | B index there, counting from 0 |
| --- | --- | --- | --- | --- |
| 5 | 14 to 6 | (11,8) | 1 | — |
| 6 | 15 to 7 | (11,9) | 1 | — |
| 7 | 16 to 8 | (11,10) | 2 | 5 |
| 8 | 17 to 9 | (10,10) | 2 | 7 |
| 9 | 18 to 10 | (10,9) | 1 | — |

Before entry, (11,10) belongs to B alone at index 4 on move 6. Before the left turn, (10,10) belongs to B alone at index 6 on move 7. Both indices survive the next tail advance, as required by `engine/pits.js` lines 12–24. Both snakes survive unstalled and keep their lengths. With this head coverage, the ride write in `render/lead.js` lines 84–110 would give 11 on move 7 and 12 on move 8 if prediction runs then. R's head leaves the pit on move 9 while its body still overlaps B.

## Limits and readings

This checks the exact movement from the supplied board. It establishes neither how such a board forms during a round nor drawing order, pixels or visibility. Coverage is counted from actual bodies. The expiry values are deductions from the two permitted render passages. No renderer, suite, gate or full game ran. No product edits. All holds remain.

Read the brief, AGENTS and imports, other-builders, reviewer and both review guides, floor topic 9, SECURITY, bugs, tests and test-writing. The AGENTS pointer to `core/tasks/game-design.md` was absent. Current design 40 on plain jumps and bridges and design 03 on pit spans supplied the applicable rules. Also read the supplied challenge and bridge reach helper, rules setup and bridges, tuning constants, game-files and seeded, movement and bridge passages in engine pits, step and powers, and the two render extracts. The only helper run was the accompanying script.
