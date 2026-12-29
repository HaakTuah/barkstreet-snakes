# Steering in flight

This is an uncommitted step 3 proposal on tree `57f88fca74ba1bb1626a01e0d1fbc3244daf26ab`. The patch changes only game/lessons.js and the two lesson descriptions in design 40. Use the existing landingOf from game/banners.js when isolating the lesson logic.

“I can steer a held golden jump.” begins only on a live, held golden flight. The player has already used jump. It names no key and suggests no direction or safe landing. A release while the plain jump still has cells to cross cancels an unseen offer. A release after commitment leaves steering intact. A shown general rule can finish its reading time after landing. The live ring joins nearby food in the existing bubble reservations. The local queued turn stays in Chatter.

“Ow! A midair bump drops me.” is the urgent response to a later surviving air crash. An unseen response expires with its stun. The existing first crash, personal death and minimum-length hunger take precedence. Each new line counts only on placement in two separate rounds. The count uses the same device record as ordinary hunger, which still allows multiple episodes within a round.

## Evidence

Node 24.22.3, check.mjs from the staged checkout. Fixed two-person boards, actual move, input queue, announcement and Chatter selection and placement logic, inert receivers and in-memory records. The parent failed on the old banner. The new check and the prior ordinary hunger check passed. Whitespace and reverse applicability passed.

From (8,11) facing right, holes at (9,11) and (10,11) are jumpable. The held ring reaches a third hole at (14,11). Straight ahead kills the snake on move six. A turn up after move two shifts the ring to (10,7), where it lands alive. A plain jump, a tap and an early release instead land at (11,11) and only then turn. A separate forward press in the air queues a dash through landing, a meal still announces the charge and the dash fires on the next move.

Other cases cover a blocked bubble, duplicate display, third round, seat, watcher, autopilot, changed round, two flying heads colliding, first crash, stun expiry and hunger. A late placement callback after the last-life warning initially remained eligible. The live guard now rejects it, verified without spending either lesson. No rule, control or shared banner change. Bubble visibility here means placement and log delivery in the isolated logic. No real screen or full suite was run. All holds remain.

Read AGENTS and imports, the other-builders brief and builder and reviewer guidance, the privacy and security rules, bugs and game design, relevant tool, test and code-shape sections, the text bar and voice guide, the entry and queue spec, designs 30 and 40, the two parent changes, the sample wording, and the relevant named game, Chatter, engine and harness sections. No external helpers.
