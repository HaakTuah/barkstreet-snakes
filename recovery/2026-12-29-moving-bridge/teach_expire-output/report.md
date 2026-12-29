# A dash after a fixed jump

Teaching entry 4, step 3. All holds remain. The choices2 whole patch on main 626653aed2edf3842c4e19ae5f5fdf1189582b7c yielded 7552debc4de525fe1b7aef1e6858bd26f49a9b9d. Apply fix.patch there. Reverse and forward index applications verified that base and the result 8a6898e4a2f95f62d251cdc2743244a906e6b6c4. Only game/lessons.js changes.

## Readings taken

The reminder counted any leaf or spilled dash on the ring as a golden dash. The food can disappear before landing. This both let a dangerous plain dash into two layers earn the key and hid a safe plain dash at the edge.

The next move uses the current tick. The landing move uses that tick plus the remaining moves minus one. The snake eats before expiry on that move, so equality counts. A pickup without an expiry lasts. The same check runs before offering the reminder and while it remains visible. A jump-only spill still gives no dash. A fresh mouthful already withdraws the key through controlWaits. No new move prediction or global. A rival or other new hazard may still change the outcome after a player has pressed.

## Fixed moves

Before editing, the independent choiceread2 check with --fixed --expiry reproduced the defect. Adding --expiry-fixed failed for both the first and retained key on each pickup. The new check.mjs also failed where an expiring leaf left a safe plain dash along the edge.

After editing, both checks passed on Node 24.22.3, the independent one with --fixed --expiry --expiry-fixed. The earlier choices2, choices, gains2, both2, bothread --fixed and goldjoin2 cue fixtures passed unchanged. Syntax and whitespace checks passed.

- On both inputs and each pickup, expiry 122 before landing at 123 kept the plain dash to 23 available. The same expiry withheld the dash into two layers. Forcing that dash at length three killed the player. Turning down lived.
- Expiry 123 or 124 allowed the golden cut to 13 and withheld the fatal third cell at the edge. The key was checked at each remaining distance, and the pickup warning still appeared.
- A fresh mushroom hit during flight withdrew the key. The charge stayed on the ring when the player landed with a full mouth, and turning down lived.

The local check uses the independent fixture's inert harness with real keyboard and touch listeners, seeded fixed human moves, Chatter, synthetic time and in-memory receivers. No device, browser, rendering, live game, network play, real storage, audio, AI decisions, studies, timing measurements, suites, gates, helper sessions, commits or publication. Device fit and guest delivery remain unverified.

Read the project imports, other builders, reviewer and both review guides, floor privacy and input rules, project security, bugs, game design, tests and test writing, shape and player text guidance. Checked the teaching entry and handoff, design 30, relevant moves in 40, choices reports, independent challenge, fixture and related checks, the lesson and ring paths, and engine step, powers, food and expiry order.
