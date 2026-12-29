# When does a bridge close to a new rider?

**Keep adoption on hold.** If an ordinary crawl must be admitted exactly when the bridge ultimately keeps that cell, the supplied tip case has **no solution**. A different case away from the tip has **two solutions**. The current engine is deterministic on these boards. The ambiguity belongs to that proposed rule.

## A moving tip

A moves east from (9,8) towards B’s last segment on the pit at (10,8). B moves south from (10,11) towards A’s last segment on bark at (10,12). Neither is growing. Both have clear side exits, and B has a shield. There is no head-on, head swap, flight, own-body collision or second support.

- Admit A. Its tail moves, B enters the vacated bark cell and B’s tip leaves the pit. There is no final support.
- Refuse A. Its crash blocks its original tail cell **during collisions**, even though the crash subsequently takes three segments. B bounces and spends the shield. The pit stays covered.

The tempting objection that B can move because A eventually loses its tail contradicts design 41, “Crashes, not deaths”, and `engine/step.js:229–238,317–337`. A late fall after admission is physically possible but drops the equivalence between entry and final support.

On the pin A bounces and B spends the shield. With the pit replaced by bark both advance. Turning B east frees its tip and A still bounces. Extending B to six cells and A to ten reproduces the original result, avoiding any reliance on a short shielded snake. A prior ordinary hop south across the pit could leave that body behind (design 40, “The plain jump hops islands”). These are legal local shapes. No full game history was established.

## A shield with two possible outcomes

Keep only the pit at (11,1) in the supplied blocked-exit setup. A faces west from (12,1) **with (12,2) open**, eliminating boxed death. B hits the north edge at (10,0). South is its neck. East is its own segment 5 of seven, blocked if it spends its shield. To open east it must shed three, taking segment 4 from beneath the proposed crossing. West at (9,0) is A’s segment 10. Indices start at zero.

B first moves again on the sixth move counting this one. With A of length 16, each assumption gives a consistent answer.

| Assume A | West opens on move | B’s cost | Pit support |
| --- | --- | --- | --- |
| Advances | 16 − 10 = 6 | Spends shield, loses zero | Stays |
| Bounces | 5 + (16 − 3) − 10 = 8 | Saves shield, loses three | Goes |

At length 17 the numbers become 7 and 9. Only refusal fits. This uses the engine’s wake forecast, including equal-to-wake clearance. See `engine/crashes.js:117–176`, `engine/step.js:284–307` and design 04, “The golden apple’s worth”, lines 305–308.

**Observed on the pin.** A bounces at both lengths, B loses three. Steering A south instead makes A advance and B spend its shield only at 16. This control changes no cell adjacent to B and gives A the same tail schedule as admission. Actual admission west is a deduction, never forced in the engine. A separate four-cell A bounces whether (9,0) is clear or pit. B spends the shield only with a clear exit. A fixed loss misses the retained cell there, while assuming an active shield guarantees zero loss misses the pit-exit fallback.

## Decision left open

**Can a rider count on support saved by a crash this tick, and if support disappears after entry, does the rider bounce or fall?**

Closing a tip scheduled to leave settles the first board. It can turn away a rider despite a surviving bridge. Away from the tip, the same deadline alone says nothing about a later loss. Committing a crossing early and checking support afterwards can turn a bounce into death and release the rider’s bark tail to a follower. Revising entry after losses can change those losses. Even exact conditional forecasts cannot choose between the two consistent results at 16. Any revision needs an explicit priority for these events, independent of seat order.

Design 40, “A snake across a pit is a bridge”, covers the deadline, riders losing support and lasting jump landings. Design 41 requires bark crash propagation. Neither passage uniquely selects a simultaneous crawl outcome here. The existing crash loop adds decisions and never reopens them. Its order of operations explains what ships. It supplies no general guarantee about other boards. Keep landing, cut and attribution questions separate.

## Evidence

At `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, run `node ../bridge_cycle-output/check.mjs` in the checkout with Node 24.22.3. Ten hand-built one-step cases, two humans, both seat orders, all assertions passed. Rows report A’s head and loss, B’s head and loss, shield spent and probe occupied. Null loss means no crash. The final arithmetic checks the two proposed decisions separately.

Read the brief, AGENTS and imports, other-builders, review and security guidance including privacy, bugs, cleaning and applicable test and decision guidance. Checked the supplied retention report and fixture and pit challenge against the cited designs, bridge rules and setup, loader and seed helper, tuning, and relevant occupancy, power, collision, landing and loss passages in the named engine files. No repository edits, suite, gate or general reachability claim. All holds remain.
