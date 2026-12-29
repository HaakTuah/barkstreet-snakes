# What holds a rider

Teaching entry 4, step 3. All holds remain.

- fix.patch takes d80b4bc3312314c9d8eccf6e411dcd0578e72a8e to aaeb838f355f2d63c5bfca0ed6ee7e27cd9ebf49. Its scope is bridgeNear in game/banners.js, game/lessons.js and the Bridges lesson in design 40.
- whole.patch takes main 626653aed2edf3842c4e19ae5f5fdf1189582b7c to the same tree. Applied both with the normal index, verified the reverse increment and reverse applicability of the full patch. A scoped index refresh after reversing the working copy restored the file timestamps in the index.

## Readings taken

The lesson checked for a body over a nearby hole without asking if it could support the player. The jump hint excluded that same cell as occupied. The supplied planks board reproduced both failures on the combined parent. The unchanged --fixed check failed at the missing islandHop status. The new board also caught a bridge receipt for a tail due to leave on arrival.

The bridge example now requires a grounded snake whose head is on bark. A rival head or the player’s own body in the way rules out the cell. Support already under our head counts. The tail must last past the minimum crawl distance, including visible growth and stun delay where known. The distance is a lower bound. It makes no promise of an unobstructed route or another snake’s next choice. Bubble placement still protects all the nearby bodies over holes.

A body already crossing a hole can be jumped. The approach, head clearance, landing and way off remain guarded. The earlier island check introduces a body on a previously clear hole after the lesson is offered. That still retires the old cue. The offer remembers which holes were already occupied, so a departing tail need not withdraw a valid jump. No tests changed. No engine or query change.

## Fixed human moves

One clear step from (10,19) leads to (10,18), facing a body across the hole at (10,17). While resting, the player hears the bridge line only when the tail still covers the hole on arrival. Shortening that body by one makes the crawl fatal. Growth or stun delaying the tail by a move restores the crossing. With stamina, a press at (10,18) lands at (10,16) on either route. The check covers both inputs, shared news, local speech and receipts. The planks check covers the distant rider on another snake and the adjacent tail.

Node 24.22.3 passed check.mjs, planks --fixed and the unchanged routes2, routes, crossing2, crossing, jumpjoin2, jumpjoin, island, wayout2 and earlylook2 checks. Syntax and scoped whitespace passed. By inspection the changed functions have at most 14 branch points, under four nested blocks and fewer than 60 lines. No shape gate run.

Read AGENTS and imports, other builders, project and input security, bugs, game design, tests, code shape, the teaching queue and handoff, designs 09, 30 and the relevant moves in 40. Consulted the supplied route, crossing, island and jump material, planks challenge and fixture, and relevant lesson, banner, engine, tuning and setup paths. Adapted the planks inert harness with real Chatter and human input listeners. Synthetic geometry and in-memory receipts only. Device fit, reading speed and guest delivery remain unverified. No helper agents, live game, browser, rendering, audio, real storage, network play, AI decisions, studies, timing measurements, dependencies, suites, commits or publication.
