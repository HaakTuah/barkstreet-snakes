# Two simultaneous contacts

**Yes in both seat orders.** The engine reaches the exact pose in seven moves. At move 7 the only shared cells are (10,10), a pit with R's head on B segment 6, and (12,10), bark with B segment 4 over R segment 18. Indices start at zero. There was no failed move. A single order of whole bodies cannot put R above B at the first cell and B above R at the second.

Run `node ../rider_path2-output/check.mjs` from the rider_path2 checkout of `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, Node 24.22.3. The two fixtures use the standard bare board setup and seed 1. Human IDs stay 0 and 1. Only the initial roles swap.

- Use the 2×2 pit at x and y 10–11. B faces right from (9,10) back through (1,10). R faces down at (10,3), back through (10,2) and (11,2), then (12,2) through (12,19). All 30 initial cells are distinct and on bark.
- B presses and releases jump once before move 1. Both continue straight without further input. No state is adjusted between moves. Four food items appear on move 1. Neither snake eats or grows.
- The only event is B's leap at tick 1, x 10, y 10, gold 0, reach 3. B crosses two pit cells, then (12,10) in flight on move 3 and lands at (13,10) on move 4. R's body stays on (12,10) throughout. The two bodies continue sharing that cell.
- After move 6, B spans x 15 to 7. B index 5 at (10,10) survives the tail advance and supports R on move 7. B now spans x 16 to 8. Both heads are grounded and both snakes alive. The event and head coverage imply leapUntil 14 and, on prediction at 7, rideUntil 29.

Design 40 on bridges and design 03 on a jump's persistent arch supply the desired ordering. This proof covers geometry and rules from the provided setup. It does not establish prior round history, actual draw order, arch height or pixels. No renderer ran.

Used the double pose in the supplied rider_high helper, read only. Its report was absent on initial check. The earlier guidance, rules setup, tuning, engine movement and two permitted render extracts apply unchanged at the same revision. Only the new focused rules helper ran. No project changes, suite or gate. All holds remain.
