# Turns after a stun

Base revision 626653aed2edf3842c4e19ae5f5fdf1189582b7c, warmbank tree 81dd4e2a335a90b286ab18291118caab270c08a7, aimturn parent tree bbc99011e57cf18437aebd67cdebb5c6797ea1ca. Applying fix.patch to that parent gives 8e3e1294c34a87bd242f9503661c3ee478fc4dc0. Only game/lessons.js changes. All holds remain.

## Why the lesson was lost

The host clears the full queue in crashCost. The copied board has no queue, and followTurn retired only the press matching the failed heading. At the first opening for the aiming lesson a guest could thus appear to have committed the last steering move before launch. Earlier checks covered turns waiting for a safe landing and turns pressed while stunned. They missed the combination of multiple inputs before impact and a first placement on waking.

The learner’s crash event now clears the local estimate in followTurn. The engine emits that event alongside crashCost in step and fight, including when a shield saves the tail. The existing same-tick guard protects fresh input. Later stationary moves have no such event, so turns entered during the stun survive. A different player's crash leaves the learner's turns alone. This also keeps obsolete turns out of placement and the jump and dash checks that use the same estimate. No changes to aim eligibility, the first crash or death lesson, controls, saved fields, board copy, transmission or engine.

## Reproduction and checks

Run `node ../teach_clearstun-output/check.mjs` from the candidate checkout on Node 24.22.3. The 14 local and guest pairs cover both keyboard and touch. The test reuses the aimreply helpers and pressjoin2 listeners with two human snakes, engine steps, actual offline tick and apply, and real Chatter with inert recipients and memory-only records. The crash rule is already told.

* At (13,0), after eating at (11,0), enter Up, Right, Down. The edge stops the first move and clears all three. On the parent both this case and aimreply --fixed failed on the guest's first log entry at tick 8. After the change both seats show the bubble, announce and log it once and receive one round flag and one credit. At tick 8 Down fires from (13,1) and hits the other head at (13,5) on tick 11, taking seven segments to three. Right misses at (19,0). The other head follows the same route in both.
* Enter Down then Left immediately after impact instead. Both remain pending through the stun. The launch direction is fixed on waking. Both seats stay quiet and the shot hits as the learner turns left.
* Two plain double jumps cross at (9,10) on move two. A shield saves the learner's tail but the bump still clears Down and Left. Contesting a landing at (11,10) on move four also clears the queue. With only the other player crashing, Up then Right then Down retains both later turns on takeoff and through landing. On foot they take effect on consecutive moves.

The early fixture used a target heading left that left room for the bubble on tick 3. The final target starts at (5,3), faces right and stays in the way through tick 7. An early ground control turned into its own body, so the clear route now turns right after Up. The harness compares coordinate arrays in the same JavaScript context to avoid a prototype mismatch.

Unchanged checks passed on the new tree. aimreply --fixed covered 36 waking and 32 landing pairs after its default reproduction passed on the parent. lastaim --fixed saw zero late guest credits in 64 pairs. aimturn passed eight landing pairs with and without a replaceable turn. warmbank passed 48 pairs. pending2, pressjoin2 and powerheard retained their directional, jump, dash and recovery checks.

redline passed 144 replays and retained its earlier unforced gaps on moves 72–76, 80 and 82–84. gofruit --fixed passed 66 opening paths, confirmed again after patch reapplication. Syntax, scoped whitespace, patch byte comparison and working copy agreement passed. Reversal restored the parent tree. Reapplication reproduced the candidate tree and the 14 paired passes. The changed function was checked against the shape limits by hand.

## Readings and limits

Read AGENTS and imports, other builders, builder and review guides, security and input, bugs, tests, code shape, game design, voice and copy, the teaching entry and handoff, design 30 on voice and relevant rules in 04, 38 and 40. Traced turns, jumps, crashes, shots, ordinary board copying and Chatter placement. Used the aimreply challenge and prior turn examples.

The guest still estimates pending turns from presses and copied moves. Input in transit across a crash could be accepted by the host later. There is no acknowledgment in these checks, which give the same human press to both games before the next move. A synthetic 360 square, 182 by 40 text boxes and tick-boundary centers test placement and credits. Device fit, reading speed and real delivery are unverified. No live play, browser, rendering, audio output, AI decisions, real storage, network play, studies, timing tests, dependencies, suites, gates, commits, delegation or publication.
