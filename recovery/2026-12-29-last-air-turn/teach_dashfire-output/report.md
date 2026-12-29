# Dash lessons at the head

Entry 4, step 3. All holds remain. Applied the supplied whole.patch on main 626653aed2edf3842c4e19ae5f5fdf1189582b7c and checked tree 394811fa3ca73119d6bd0d93a780eb673b41fa56. Applying fix.patch to that index produced 476e084eea7254daca0e9d41cb97ea14302ca06a. Only game/lessons.js and the two lesson descriptions in design 40 changed.

## Decisions and evidence

“My golden dash douses log fires.” (32) names what the crossing can clear. The douse event has coordinates alone. It cannot identify the snake, so this describes a power without claiming a particular fire went out. A golden dash cleared all three burning cells it crossed. With another stripe ahead, spending the remaining charge cleared it too. Crawling instead set the snake alight. The same choice worked after six intervening moves on clear bark, with the line heard on the initial dash. A plain dash cleared the first of two and caught fire in the second. Dashing through two more flames while already burning left the pending lightning alone and the burn deadline intact. The next bite took a segment.

“A failed dash stuns me longer.” (30) applies even when the tail loss varies. The board begins with the first crash already explained. A golden dash crossed a body two thick with free log beyond. The plain dash failed there, and the golden one failed at three thick. At length 9 the latter lost 5 and left 4. At 8 or 7 it left 3 and the existing last-life lesson took priority. A shield saved all 7. All failures stunned for 6 ticks, against the normal 4. No first-crash, generic crash, death or recovery changes.

Both lessons use the local snake's complete move. A later failed dash has priority over the golden lesson, including when both events occur. It is urgent. A successful golden dash is ordinary. Neither asks for a press. Both yield to pickups and warnings. An unseen line expires with the move. Only the first actual placement logs the line and counts the round, independently for two rounds per rule. The shared power-line helper keeps the earlier refusal behavior. My first version let the golden line block the next plain dash's stamina lesson. A fresh stamina interruption now ends dash speech and a refused dash can explain itself too.

## Verification

The new check first failed on the parent with empty local speech after a golden crossing under shared news. Node 24.22.3 then passed the following checks, JavaScript syntax, whitespace, and index application. The new check uses fixed E presses and forward swipes through the game's input listeners, human-only boards, Chatter and inert recipients adapted from both2. It covers blocked placement, stale delivery after changing seats to autopilot, chatter off, log and spoken text, independent receipts, consecutive success and failure, shared news and priority under hunger and returning edges.

    node ../teach_dashfire-output/check.mjs
    node ../teach_goldjoin2-output/cue.mjs
    node ../teach_gains2-output/check.mjs
    node ../teach_gainsread-output/check.mjs --fixed
    node ../teach_heatjoin-output/check.mjs
    node ../teach_both-output/check.mjs
    node ../teach_both2-output/check.mjs

Read AGENTS and imports, other builders, reviewer and guidelines, floor privacy and input rules, SECURITY, bugs, game design, tests, test writing, code shape, copy and voice guidance, teaching entry and handoff, designs 30 and 40, relevant lesson, input, Chatter, banner, movement, fire, cost and tuning passages, rules setup, previous fixtures and reports, and earlier candidate lines. No helper agents. Only focused local fixtures. No live game, browser, rendering, audio, real storage, AI moves, network play, studies, timing measures, suites, gates, commit or publication. No claim about actual device fit, comprehension, reaction time or guest delivery. Existing guide wording remains for its separate step.
