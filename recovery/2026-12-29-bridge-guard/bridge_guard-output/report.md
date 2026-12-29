# Bridge survival should be independent of seat order

At main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, the rider survived in seat 0 and fell in seat 1 on identical approaches to the tip of a dying bridge. Only the tip comparison failed.

## Reproduce

From the pinned checkout, run `node ../bridge_guard-output/check.mjs` with Node 24.22.3. The script loads the game's local rules, the rules setup and the specific helper declarations. It executes only the additions in `test.patch`. The run exited 1 with five checks passing and one failing. `git apply --check ../bridge_guard-output/test.patch` succeeded. The patch proposes 21 extra lines in `tools/rules/17-bridges.js`. The checkout remains unmodified.

Each board starts at seed 1 with two humans, no autopilot, no food and one pit at (x,10). A four-cell rider heads north from (x,11). The bridge heads east on row 10. Each board runs one tick. The paired trials exchange the roles assigned at board creation, preserving normal snake IDs and array order.

| Bridge head x | Length | Pit x | Rider seat | Rider after one step |
| --- | --- | --- | --- | --- |
| 22 | 3 | 20, departing tip | 0 | Alive on rim, length 3 |
| 23 | 4 | 22, retained neck | 0 | Alive over pit, length 4 |
| 23 | 3 | 22, dying neck | 0 and 1 | Both fell |
| 23 | 3 | 21, dying tip | 0 | Alive on rim, length 3 |
| 23 | 3 | 21, dying tip | 1 | Fell, length 4 |

## Readings taken

All snakes move simultaneously under `engine/step.js`. Design 40's bridge passage says support lasts only while the body remains. The test requires equal survival in both seats for each dying part. Whether the rider should bounce or fall on entry remains open. The ordinary controls check the rider's position and survival when the tip moves away and when the neck survives a crash.

The initial body marks omit a moving tip. A rider checked first can already be marked as crashed when the edge crash restores that tip. A bridge checked first restores it before entry is tested. The length calculation in `engine/pits.js` counts all three segments as retained at minimum length. The bridge then dies, leaving an admitted rider unsupported. The neck is marked from the start in both orders. Existing crossing and stranded-rider tests miss this simultaneous entry case.

Read AGENTS and imports, other-builders, SECURITY, the core bug and cleaning guides, applicable tool, test, structure and developing guidance, the design index and bridge passage, bridge_cases report and check, rules setup, crashes, quiet declaration, bridges, game-files, seeded, pits, step passages and tuning constants. No product change, suite, simulation, gate or commit. All holds remain.
