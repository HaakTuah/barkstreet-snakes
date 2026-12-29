# A guest who already pressed twice

Teaching entry 4, step 3. All holds remain. Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c plus the bitewide whole patch gave 83cb5e5390cbd1c42d1825dadfb1ce32316043b6. Apply fix.patch on that tree for a1b7fe2001799d90c8ffeec66bcb684a1e4280b7. Reverse and forward index applications reproduced both trees. Syntax and scoped whitespace checks passed.

## Cause and reading taken

On open log, two jump presses can expire while the player is still short of stamina. In the recharge example the bar has enough only after the last chance passes. No jump or refusal fires. The local lesson sees leapNow. A guest sees the waiting window alone. The previous pending record went away when the arm appeared, so a guest got the two-press hint, log entry, live words and device credit on move 29 despite having pressed twice on 23 and 24.

Keep local treatment. The snake's single-press explanation stays available for a genuine single. The guest remembers two personal presses before a board, or that the start of the new wait overlaps the last move of a known wait. The copied arm sets the exact expiry this evidence applies to. Only a still pending press blocks jump readiness. A lift keeps the request. The existing guest withdrawal on a swipe now also tells Lessons to discount that press. An airborne press cannot count against the first single on landing. Neither pressing nor waiting counts as a successful jump.

Blanket suppression on a tired move would lose the useful clue for a single on 24. Counting only visible extensions misses two presses between boards. Counting all recent presses would include withdrawn and airborne attempts. No new refusal is justified by the observed events. There is still no explanation for this silent expiry, on either side. As before, the guest cannot prove delivery. If only one of two pending presses takes effect, a clue can be missed. A delayed press beyond the hold or two presses with no observable change of arm can still leave an ambiguous single. This is bounded personal evidence, with no new prediction, copy, message or rule.

## Checks

Run node ../teach_twicejump-output/check.mjs and node ../teach_powerheard-output/check.mjs from the candidate checkout under Node 24.22.3. The original recharge check showed the discrepancy on the base. The new check failed there with the guest's bare bark hint instead of silence. It pins the original recharge and openmeal scripts and substitutes only the corrected credit expectation in memory. Both source scripts remain intact.

- 48 original cases passed, including the shared cost, refusal, blocked placement, recovery, later rounds, early double, the 24 single, 23 and 24 double and a successful retry on 24 and 25.
- 22 more passed on fresh keyboard and touch routes, local and guest. A double on 24 before a board stays quiet. A new round on the same device still teaches a single. Presses on 19 and 24 overlap. Those on 18 and 24 do not. A double on 17 and 18 followed by a single on 24 still earns one line. A held second touch that becomes a swipe and a fresh tap before the board earns it too. The hold callback is invoked directly.
- Four landing controls caught a flaw in the first draft. A press before landing on 4 was ignored, yet suppressed the guest's single on 5. All four now get the single lesson on 10 without the already learned control. The new controls also needed the expected log array created in the same test context for strict equality.
- Unchanged powerheard passed both controls, including pending and visible advice, stale input, delayed matching, fresh seat and landing.

Read AGENTS and imports, other builders, roles and review guides, security and input, bugs, game design, tests and shape, the teaching entry and handoff, designs 09 and 30, relevant 04 and 40 passages, recharge, powerheard, pendingread, pending2, takeoff, clearturn2 and bitewide notes, the supplied inert fixtures and relevant control, lesson, engine and ordinary board copy paths. Only game/lessons.js and the passive observer in game/input.js changed. No new global. Changed functions fit the shape marks by inspection.

These are short human-seat moves using real input listeners, game rules, in-memory Online.tick and Online.apply, Chatter and inert recipients. No live game, browser, renderer, audio, persistent storage, connections, AI decisions, studies, timing tests, dependencies, suites, gates, delegation, commits or publication. Actual delivery, device fit and human reactions remain untested.
