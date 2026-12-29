# A rider cannot carry another rider

Stance: adversarial.
Score: 6/10.
P1 blocking. Teaching entry 4, step 3, tree b69560a71cd5c91a14edc5f430c71a3b9c00d1e5. All holds remain.

At (10,19) facing up in a pocket, the only way out crosses (10,18). A snake lies across that hole, tail at (9,18). Its head at (17,18) is itself riding a third snake across another hole. “My bridge goes with that tail.” appears and counts, with no jump cue. Crawling dies boxed against the body even though its tail still covers (10,18) on arrival. One press crosses it, lands at (10,17) and leaves room to turn left. The false bridge also counts with too little stamina to jump.

With the supporting head on bark, the same tail holds for the crawl and both routes work. Shorten it by one cell and it leaves on entry. The same lesson counts and the crawl dies boxed against the hole. Shorten it again and the tail has already left. Only then does the jump cue appear. A blocked first placement counts neither line.

Two decisions need attention. game/banners.js:36–42 treats a rider as support, which engine/pits.js:19 excludes. game/lessons.js:694,797 rejects a body even on the hole a jump would clear. Keep the approach and landing clear and retain the nearby head checks. Distinguish support from mere occupancy when only the bridge lesson is available. A jumpable pocket gets its jump cue under design 40, “The plain jump hops islands” and “A snake across a pit is a bridge.” The bridge line promises no safe future move. The defect is spending it on a body that cannot support the player and missing an available jump.
Rule: core/kinds/game/game-design.md: No rule untaught.
Job: asked

Node 24.22.3, check.mjs passed reproduction mode and syntax. --fixed failed on the missing islandHop status. Both inputs use real handlers, rules and Chatter with fixed human moves, inert recipients, synthetic boxes and in-memory receipts adapted from teach_routes. No prediction of rival choices or claim about display fit on a device. No game edits, helpers, suites or live play.

Read AGENTS and imports, other builders, reviewer and both review guidelines, project and input security, bugs, game design, tests and code shape. Consulted the teaching entry and handoff, designs 09, 30 and 40, supplied route and crossing fixtures, related reports and the relevant lesson, banner, Chatter, movement, tuning and setup code.
