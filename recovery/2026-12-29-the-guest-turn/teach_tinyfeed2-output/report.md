# The guest meal and the older local checks

Keep tree 453379e8cdd03518c61ed6f22d3335596e00a24a. This follow-up supplies a fixture loader only. All holds remain.

## Readings taken

In the game, game/core.js defines guesting at line 224. The older local fixtures load player from line 242 or equivalent pieces. They give the local board an online seat or null, without loading guesting. I reproduced the ReferenceError in the bite check. That error precedes its meal assertions.

A common meal event is credible on ordinary boards. The engine clears events each step and engine/food.js emits eat in consume. Except for an ordinary mushroom, it also sets ateTick and credits growth. The guest gets the personal event, without the local growth fields. Locally, a meal can still matter on later steps while growth remains. The last-life line also checks those fields during placement. The existing test for pending growth and the post-step stamp must stay.

I tried letting the personal event supplement the local check as well. The three2 cases passed. In snowread skip, lines 141–143, the ordinary banner then queued after the pickup. The check requires it before the pickup. That case inserts a spill event on a growth move without stamping another meal. A real spill stamps a meal, so the fixture distinguishes the two sources in a way the engine would not. I kept the contract unchanged. No reason to infer a guest from a missing stamp, change the meaning of a spill, or limit meal recognition to one length to pass this case. The existing guest-only check also avoids scanning events for every local hunger decision. I reversed the experiment and verified the original index tree and the ten working files against it.

## Reproduction

Use Node 24.22.3 in the unchanged candidate root. For example, run

    node --import ../teach_tinyfeed2-output/check.mjs ../teach_bite-output/check.mjs

Use the same preload with each named older script in its own process. It supplies the declaration from game/core.js only to a lesson context without guesting. Its online value remains the fixture’s own. No earlier file, assertion, expected result or game script changed.

All twelve passed. The loader supplied the declaration in three2, live2, food, waiting, urgent and bite check.mjs, live2 extra.mjs, snowread2 one.mjs and snowread skip.mjs. It made no additions in hint2, say2 and steer2 check.mjs. The loader syntax check passed.

Without the preload, tinyfeed passed all 24 paired paths. Rivalspace --meal and rivalspace2 passed with real input listeners, human tracks, Chatter and offline tick and apply. Mealjudge, mealjoin and lightbite passed, including local saving and missed moves and delayed or blocked placement. These checks use inert recipients. They establish no device fit or network delivery.

Same project instructions, teaching and security readings as tinyfeed, with the twelve named fixtures, the local player and guest declarations, lesson eligibility, engine step and meal paths revisited. No game patch, live game, browser, rendering, audio, real storage, network play, AI decisions, studies, timing measurements, dependencies, suites, gates, commits or publication.
