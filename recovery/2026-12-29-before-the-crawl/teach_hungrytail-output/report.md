# Hunger before a crawl

Teaching entry 4, step 3. All holds remain.

The incremental fix.patch takes aaeb838f355f2d63c5bfca0ed6ee7e27cd9ebf49 to 4167871e10225168b149d55429a89a8a630f9434. Only bridgeNear in game/banners.js changes. The flat whole.patch takes main 626653aed2edf3842c4e19ae5f5fdf1189582b7c to the same tree. Reverse and forward applications with the normal index verified both paths.

## Readings taken

The original supportread reproduction passed and its unchanged --fixed failed on a false log entry. The new test also failed on the starting tree with a stun longer than the approach. The lesson counted the stunned moves toward the time a tail would last, even when hunger would take that tail before movement.

Use nextStarve against the current game clock, including equality. The step already advanced that clock and applied any winter adjustment. Before the next crawl, one loss spends pending growth first, then a segment. Only movement waits for a stun to end. At minimum length with no growth, skip a future crossing that would depend on a rescue meal. Count a bridge already under the player’s head. Placement still protects every nearby body over a hole. Design 40 already excludes tails that leave before entry.

Count only hunger already due. The distance remains a lower bound. The lesson cannot promise a future route, meal or choice. Hidden growth is still treated as zero. No engine, gameplay, lesson text, jump priority or storage change.

## Checks

With the player at (10,19), the tail at (10,18) and its owner stunned through the next two moves, hunger takes that tail before entry. The player dies boxed. One unit of growth pays the loss and restores the crossing. When the owner wakes on entry, one unit is too little and two suffice. A separate case blocks the offer until the player is on the tail, then walks off safely. At minimum length a stunned support starves and the player falls, unless growth pays.

Node 24.22.3 passed check.mjs, unchanged supportread --fixed, planks --fixed, support, routes2, crossing2, island and earlylook2, plus syntax and scoped whitespace. The new check adapts the supportread pocket and inert harness, with a single hole for the rider so that the bubble fits. Fixed human moves, actual Chatter, synthetic clock and boxes, inert recipients and in-memory receipts only. Device fit, reading time and guest delivery remain unverified. No live play, browser, rendering, audio, real storage, network play, AI decisions, studies, timing measurements, dependencies, suites, gates, helpers, commits or publication.

Read AGENTS and its imports, other builders, privacy and project security, input, bugs, tests, code shape, game design, the teaching entry and handoff, designs 09 and 30 and relevant moves in 40. Consulted the supplied challenge, support and neighboring reports and fixtures, and the relevant lesson, banner, setup, movement, pit, hunger, weather and tuning paths.
