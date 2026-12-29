# Shared-pit checks with explicit expected outcomes

At main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, the original shared-pit test exceeded the branch limit. This revision puts the expected rider action, x and length in the four case rows. It removes one logical OR and three conditional expressions. The anticipated branch count is 13, pending the lead's shape check. No global helper, weakened check or changed board. The patch contains the eight new assertions alone. It applies independently and after the earlier six checks, verified by `git apply --check`.

## Isolated proof

From the pinned checkout use Node 24.22.3 and `node ../bridge_guard3-output/check.mjs`. For the second proposal apply `git apply ../bridge_policy2-output/fix.patch` on a disposable copy before running it. The loader, fixture checks and all four seeded three-human one-step inputs remain unchanged. Both runs exited 1 with the same six passing checks and two failures as the preceding test proposal. The rider stays in seat 2.

| North length and seat | East move | Expected | Main | Second fix |
| --- | --- | --- | --- | --- |
| 8, seat 0 | Flash | Bounce | Bounce | Fall |
| 8, seat 1 | Flash | Bounce | Fall | Fall |
| 9, seat 0 | Flash | Cross | Bounce | Cross |
| 8, seat 0 | Walk | Cross | Cross | Cross |

## Readings taken

All four support checks passed. The failed flash costs five, leaving both potential bridges alive. At length eight the northbound body no longer spans (10,3). Nine retains it. The eastbound body retains that cell only on a walk. An unsupported rider approaching from (9,3) should bounce and survive at length three. A supported rider should arrive alive at (10,3) at length four. Credit for impact and entry onto a dying bridge remain open.

Used the prior named project and design readings, isolated setup, shared-pit proposal and supplied branch-limit finding. Reversed all temporary patches and verified the three named checkout files match the pin. No suite, gate, implementation or commit. All holds remain.
