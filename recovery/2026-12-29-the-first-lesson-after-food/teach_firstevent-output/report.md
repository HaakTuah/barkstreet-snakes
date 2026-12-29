# Teaching entry 4, step 3 · First feedback after a meal

A first event after growth can teach its own lesson. The alarm still sounds once on the first eligible move, and urgent speech at three still comes first. An ordinary warning that first arose during feeding gets its turn when earlier news, personal events and a newly expired jump have left room. Older offers keep their place and their original skip and expiry rules.

## Cause and scope

The early return for a new warning prevented the event loop from seeing a first refusal, a hit or a wet landing. The exception for tired moves left those exposed. A jump that runs out also has only one turn and no event row. I let the existing selectors and their once-per-round checks decide what actually needs that turn. A repeat makes room for hunger immediately. I kept the ordinary priority outside this case, including the existing stamina exception and the dash reminder’s priority outside a deferred warning.

Two flags on the local warning record distinguish a warning begun during feeding and whether its alarm has sounded. As before, leaving warning range retires the episode. The record can now exist before any alarm. A banner offer clears the deferral so a skipped offer can resume in its old place. No global, save, board copy, rule, control, clock, wording, first crash or death change. The change is confined to game/lessons.js. Existing priority among competing events, finite queue and expiry still limit what can be seen.

## Evidence

Pinned main 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Frostturn whole.patch gave 059ff08171ba0de50b72166852de4235219d3d1a. Applying fix.patch there or whole.patch on main gave df03654fae86538a1adad72bdc86c6a89c4d1bba. Scoped comparisons, whitespace, reverse and fresh applications and syntax passed. The changed helpers fit the size and branch limits by inspection. The long existing news selector shrank.

Run from the candidate root with adjacent fixtures and Node 24.22.3.

- node ../teach_firstevent-output/check.mjs with --before on frostturn and without on this tree. Both runs passed 16 paired paths. The strict check failed first on frostturn at the missing jump lesson. Two humans start on open tracks. The learner presses jump, eats on move 525 at three as snow starts and reaches four on 526 as the jump request expires. A clear path and a newly approaching body give different lessons. The alarm is requested on 526 and hunger queues on 527, or 528 if an immediate tired dash needs 527. An earlier jump expiry already taught on 526 leaves room for hunger on the second expiry at 532. Manual drains on growth or three turns later check queue order and live text. During drafting the second human’s tail made a different jump lesson correct on a repeated press. I routed the repeat clear and checked the approaching body separately.
- node ../teach_icewake-output/check.mjs --fixed failed first on frostturn at the incoming mushroom hit. All 26 paired paths passed here, including the hit, wet landing, refusal, repeats, stamina and shield.
- node ../teach_frostturn-output/check.mjs passed 12 paired growth and 8 callback and priority paths. node ../teach_snowsmall-output/check.mjs --fixed passed 56 pairs with no missing first tired dash.
- node ../teach_tinyfeed-output/check.mjs passed 24 pairs. node ../teach_twomouth-output/check.mjs passed 40 paths. node ../teach_mealjoin-output/check.mjs passed 12 openings per control.
- node --import ../teach_tinyfeed2-output/check.mjs ../teach_snowread2-output/one.mjs and node --import ../teach_tinyfeed2-output/check.mjs ../teach_snowread-output/skip.mjs passed. The preload supplies the guesting helper only to these fixtures. These cover saved queue position, renewal, pickup order and limits.

The extra recorder reuses snowsmall and snowmeal. Actual keyboard and touch listeners, engine steps, Chatter, inert recipients, in-memory records and offline Online.tick and Online.apply. The checks measure requests and scripted placements. Actual device fit, delivery and reading are unverified. No live game, browser, rendering, audio output, real storage, network play, AI decisions, studies, timing tests, dependencies, suites, gates, commits or publication. All holds remain.

## Readings taken

AGENTS and imports, other builders, reviewer and both guides, security and input, bugs, tests and code shape, game design, teaching entry and handoff, designs 04, 09, 30, 38 and 40. Reviewed the smaller proposal, frostturn and icewake evidence against the hunger, jump, input, meal, announcement, Chatter, board-copy and queue paths. No further feature proposed.
