# A tail hunger takes before the crawl

Stance: adversarial.
Score: 7/10.
P1 blocking. Teaching entry 4, step 3, tree aaeb838f355f2d63c5bfca0ed6ee7e27cd9ebf49. All holds remain.

In a pocket at (10,19) facing up, let a seven-cell snake face right at (16,18) with its tail on the hole at (10,18). It is still stunned for the next move. Its first hunger loss is already due, with nextStarve equal to game.time. With the player too tired to jump, “My bridge goes with that tail.” shows, reaches the log and live status, and counts for the round and device. Crawl straight on. The support snake stays still, hunger takes its tail, and the player dies boxed against the hole. The result is independent of the other player's next choice.

At game/banners.js:42–47 the delay includes the stun but misses a loss already due. The game advances its clock before lessons run (engine/step.js:385–391). Hunger takes pending growth or a segment before even checking who can move (engine/step.js:31–37,51). Apply that known loss when deciding whether a future crawl can reach the support. Preserve a bridge already holding the player. Design 40, “A snake across a pit is a bridge,” excludes a tail due to leave before entry.
Rule: core/kinds/game/game-design.md: No rule untaught.
Job: asked

## Controls

One more segment, or hunger due one millisecond after the current game clock, leaves the tail on the hole for entry. The player reaches (10,17) on the next move. A loss one millisecond overdue also reproduces the false lesson. The same failure occurs with eight segments waking on entry or nine already moving. Shortening either moving example by one without a due loss correctly gives no lesson. Blocking placement spends nothing. With stamina the pocket cue wins, and one tap or Space jumps the hole and lands at (10,17).

Node 24.22.3 passed check.mjs in reproduction mode and syntax. The same check with --fixed fails at the unexpected log entry. The unchanged planks --fixed and support checks pass, including the rider, growth, stun and departing tail cases. Both inputs used the planks fixture's real handlers, Chatter and rules with fixed human moves, inert recipients, synthetic game clock and in-memory receipts. No device fit or guest delivery claim. No game edits, helpers, live play, suites, gates or publication.

Read AGENTS and imports, other builders, reviewer and both guidelines, input and project security, bugs, tests, game design and code shape. Consulted the teaching entry and handoff, designs 09, 30 and 40, the supplied support and planks checks, reports on routes, crossings and islands, and the relevant banner, lesson, movement, tuning and setup code.
