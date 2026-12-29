# Taking a landing

Uncommitted step 3 proposal against tree ca32bb49eee68a3974a55cf9b5d574024c77a1ec. Only game/lessons.js and design 40 change. The test stands alone outside the patch. All holds remain.

## Finding and decision

The previous warning told a plain jumper to steer. On a three-hole jump from (8,11) to (12,11), the warning came on move two with another head at (12,10). Up stayed queued. The runner arrived on move three and the jumper fell on move four. The assertion for no bad advice failed on the supplied parent. The same turn lock applies to a quick golden tap and a release before commitment.

A held golden jumper still gets a turn on the landing move. The check for extending the flight comes after the engine takes that turn. No new cutoff on distance flown. An early release cancels even a visible steering line. A release after commitment keeps the turn. The wire description in design 40 gives no guarantee of a held flag, so no steering advice is inferred from gold alone. Guest transport was outside this check.

“My ring at risk? I can turn.” (28) takes priority over the usual steering lesson, including a race that starts later. “I can block a flier’s ring.” (27) teaches the ground player. These state possibilities. The existing ringsInReach tests distance and time only. Neither lesson predicts a clear route or promises a knockout. The standing guide gives the consequence. The old banner availability and every-second or fourth tick restrictions leave with these two banners. The line can now start while the race is live. A shown rule may finish after safe landing. Last-life hunger, first crash, death and shared news keep their precedence. One device receipt per rule per round on first placement, two rounds. No new global, storage key, rule, predictor, coach or renderer change.

## Evidence

Node 24.22.3 ran check.mjs from the staged clone. Fixed human inputs using the existing engine, input queue, announcements, ring query, Chatter selection, reservation, placement and display. Only ringDist and inRingReach were isolated verbatim from the pinned jumps file. Inert receivers and in-memory receipts. No renderer, real screen, timing run or suite. This proves the options, placement decision and delivery under fixture geometry. It does not prove visual legibility or human reaction time.

The jumper starts at (8,11) headed right over two holes, the runner at (14,6) headed down. On move five the runner takes (14,11). Straight on six puts the jumper out against the runner’s body. Up after five lands alive at (13,10). When the runner turns away instead, the straight landing succeeds. Both roles, a late dash, a moved ring, release and tap, a new jump, blocked placement, duplicate placement, two rounds and a third, stale callbacks, seat and round changes, watcher, autopilot, hunger escalation, first crash and first blood passed. The aloft and first-two hunger checks also passed. Syntax, whitespace and patch applicability in both directions passed. The original air function now separates choice, steering and eligibility. No shape baseline change or gate run.

## Readings taken

AGENTS and imports, other-builders and tools, reviewer and project guidance, privacy and SECURITY, bugs, game design, tests, test writing, shape, text bar and voice guide. Teaching queue entry and spec, designs 30 and 40. Supplied parent patches, aloft report and checks, first-two check and wording samples. Relevant sections of game core, banners, input, lessons and toasts, chatter talk and moments, engine core, powers, step, crashes and related landing logic, rules setup and game-files. No delegated helpers.
