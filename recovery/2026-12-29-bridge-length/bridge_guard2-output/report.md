# Support after a failed flash

A rider can die in **both** seat orders on the second proposed fix. Equal survival alone misses this failure. The bridge survives and loses five segments. The rule asks whether a retained segment actually covers the pit at the end of the move.

## Reproduce

Pinned main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. From that checkout under Node 24.22.3, run `node ../bridge_guard2-output/check.mjs`. In a disposable checkout, apply `git apply ../bridge_policy2-output/fix.patch` and run the same check. Each run exited 1 with six checks passing and two rider checks failing. All support assertions passed. The test proposal applies to main alone and after the first test proposal, verified by `git apply --check`. The earlier tests remain unchanged. Temporary patches were reversed and all three named files matched the pin.

The check runs only the proposed additions, under the local game loader and the rule helpers for setup, line, K, feed and quiet. Seed 1, three human seats, ordinary IDs, no autopilot, no food. Each row uses a fresh board and one step. A rider in seat 2 walks east from (9,3) at length four. The northbound snake flashes from (10,1) to the edge at (10,0), where it loses five. An eastbound snake starts at (12,3), followed by (11,3), (10,3), (10,4). Only the two shared cells are pits.

| North length | North seat | East move | Body left at (10,3) | Expected | Main | Second fix |
| --- | --- | --- | --- | --- | --- | --- |
| 8 | 0 | Flash | Neither | Bounce | Bounce | Fall |
| 8 | 1 | Flash | Neither | Bounce | Fall | Fall |
| 9 | 0 | Flash | North | Cross | Bounce | Cross |
| 8 | 0 | Walk | East | Cross | Cross | Cross |

Bounce means alive at (9,3) with length three. Cross means alive at (10,3) with length four. Fall means death over the pit. The walking control changes just the second snake's move and keeps an independent bridge under the rider.

## Readings taken

Design 40's failed-flash and bridge passages and the ordinary pit collision in `engine/step.js` support the expectations. Both potential supports survive. No shield, jump, cut or fatal bridge is involved. A failed flash at length eight leaves rows 0–2, while nine also retains row 3. The second proposal counts three segments lost during admission in `engine/pits.js` even though the observed loss is five. The rider enters unsupported and subsequently falls. Which snake or wall should receive credit for blocked entry stays open. The tests also leave open entry onto a dying bridge and shield-retained tips. These are isolated geometries, with no claim about generated play.

Used the same pinned project rules and named readings as the first guard, plus both shared-pit challenges and checks, the second fix, the first test proposal, the failed-flash design passage and the named rule helpers. No implementation, suite, gate, simulation or commit. All holds remain.
