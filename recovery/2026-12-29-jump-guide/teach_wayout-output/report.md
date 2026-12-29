# A way off the landing

Teaching entry 4, step 3. All holds remain. Only game/lessons.js changes. The joined patch on main 626653aed2edf3842c4e19ae5f5fdf1189582b7c gave tree 5be80f90316c2c63c26e6180dfc09cd42103f7fc. Apply fix.patch to that tree to get 31d987aeadc20d749abc74768e7171718cd7348a. Forward, reverse and forward index applications confirmed both trees. Syntax and whitespace passed.

## Readings taken

Both jumps stopped checking the route at the first clear landing. A jump hint should leave at least one ordinary crawl straight ahead or to either side. Going back would hit the neck. The shared route check now requires that opening when offering either hint, placing it or keeping it visible. A moving double-press landing gets checked anew. The existing clearance check covers visible bodies, holes, fire and strike targets. The jump check also excludes the edge beyond the board and pieces about to fall.

The check is conservative. It may pass up an escape that needs a power, a bridge, a wrap or a tail moving away. One open step gives no guarantee beyond it. The board can change, and a rival can still move in. No opponent predictions or rules changed. The separate concern about the short double-press opportunity remains open. Its cadence is unchanged.

## Fixed moves

Before editing, the unchanged jumpwatch check reproduced the boxed deaths at (23,9). Its --fixed mode failed on the crossing cue. The new check failed on a Space binding for the one-press example. Both checks now pass with jumpwatch in --fixed mode. Opening only (23,10) still allows a turn after either jump.

The new board faces up. Both jumps land at (9,1), with a hole on either side. When (9,0) is open, the cue includes the control and the player can crawl there. With a hole there, following the same inputs kills the player boxed. With fire, the player catches fire. Both withhold the cue and the count. A strike mark or falling cell at the only exit suppresses a pending cue and withdraws one already seen. The one-press example shares the screen with round news. One move earlier the double press lands at (9,2) with room to leave. Crawling once keeps the key only for the clear route, preserving the single receipt either way.

Node 24.22.3 passed check.mjs and the unchanged jumpwatch --fixed, jumpjoin, island, leapnow and crossplay3 checks. The new check adapts the jumpjoin fixture. Actual keyboard and touch handlers and Chatter ran with seeded human moves, inert recipients, synthetic time and geometry and in-memory counts. No live play, rendering, audio, AI decisions, real storage, network play, studies, timing measurements, dependencies, suites, gates, helpers, commits or publication. Readability, device fit and guest delivery remain unverified.

Read AGENTS and imports, other builders, input and project security, bugs, game design, tests, test writing, code shape, teaching entry and handoff, designs 09, 30 and the relevant sections of 40. Consulted the supplied jumpwatch challenge, joined and earlier evidence, lesson and banner decisions, Chatter, setup, movement, crash and fire handling.
