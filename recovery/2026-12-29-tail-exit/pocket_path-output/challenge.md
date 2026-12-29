# Human tail-drop hint, independent challenge

At 626653aed2edf3842c4e19ae5f5fdf1189582b7c the proposed Map simplification preserves the observed behaviour. It also preserves a misleading hint. No blocker for a behaviour-preserving simplification. Blocking if offered as a remedy for that hint.

## Observed outcome

The ordinary rules fixture on the 24×24 grid starts with one human, the five fixed holes and the predecessor of the supplied coil. A single right turn reaches the exact eleven-cell coil on tick 1 with a plain flash ready. The four food placements are off the route. Coordinates start at zero.

| From the same coil | Exit | Moves | Length left |
| --- | --- | ---: | ---: |
| North, north, east, south, south, east, east | (6,3) | 7 | 11 |
| Plain flash east, continue east | (6,3) | 2 | 7 |

All seven crawl steps were event-free. On step five, (5,3) was vacant. The flash instead produced a self-cut there and lost four segments. The physical escape is real in these rules. Speed may still favour a flash.

## Finding

At game/banners.js lines 101–110 the search reaches (4,3) on step one and tests (5,3) on step two, before it opens on step five. It counts five cells beyond the head. It discards the later approach to (4,3) that allows crossing on step six. Design 40, Dropping your tail, excludes a coil with room to crawl out after the tail. This case exposes a pre-existing mismatch. A fix would need to account for later legal arrivals. Simply permitting the snake to wait in place would invent a move.

Job: unforeseen

The exact condition in game/lessons.js line 148 reached a sentinel toast in both versions with news available and a successful first-use check, and in neither with news unavailable. Those two checks and presentation were stand-ins. The actual player, tick, flash readiness and body came from the fixture. This proves eligibility at that line under the stated conditions. It establishes neither delivery through the full lesson flow nor frequency or natural occurrence of the starting board.

## Change assessment

Map iteration appends discoveries in first-in order and no entry is deleted. Each reached key after the head corresponds to exactly one increment of the old counter. The comparison after a cell's neighbours therefore stops at the same boundary. A finite distance below length minus last body index blocks the same taken cell. A missing own index still blocks it, and equality admits it. The straight scan remains unchanged. I found no new divergence for ordinary engine states. Neither a timing claim nor a wider rules change is justified.

## Reproduction

With Node 24.22.3 from the pinned checkout and both output folders alongside it, the following command passed.

```sh
{ sed -n '148p;148q' game/lessons.js; sed -n '91,120p;120q' game/banners.js; } | node ../pocket_path-output/check.mjs
```

Read the project instructions and imports, other-builder guidance, review and security rules, bug, cleaning, testing, test-writing and code shape guides. Checked the current cut and tail-drop design, tuning constants, allowed hint and lesson excerpts, step and power handling, fixture, loader and seeding helpers, and the supplied report, test and proposal. Only the fixed local rules example ran. The fixture loads ordinary dependencies with no rival in play. No project files changed or suites run. Holds remain.
