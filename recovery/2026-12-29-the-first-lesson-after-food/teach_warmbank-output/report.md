# Teaching entry 4, step 3 · Spending stamina near fire

All holds remain. Straight integration produced tree 81dd4e2a335a90b286ab18291118caab270c08a7. No edits beyond the two supplied increments. Apply fix.patch to blizzard tree 6e267d964f0ce34a078041285f14d8472e00f895 or whole.patch to main 626653aed2edf3842c4e19ae5f5fdf1189582b7c. The incremental change touches only game/lessons.js.

## What changed

An unseen bank lesson needs a positive balance. Once the player has seen it, a quiet spend lets it finish on the original deadline. Another useful lesson or a hit can interrupt it. A local interruption tick distinguishes these cases. Fire advice now expires on the learner’s own meal for a guest too. The guest sees the score rise before growth and lacks the local meal tick. No new stored or transmitted state. No change to rules, controls, first crash, death, wording or durations in these increments.

## Evidence

From the patched checkout beside the snowmeal fixture, run node ../teach_warmbank-output/check.mjs on Node 24.22.3. All 48 local and offline guest pairs passed. Both controls use real keyboard or touch listeners on human seats, actual engine movement, tick and apply, Chatter, in-memory records and inert recipients. Each move checks the learner’s body, bank, food, fire, speech, live status, log and credit. No credit before placement.

* An apple on move 4 banks 300. Jumping over the first ember on 5 spends it. The line lasts through 39 and clears on 40, its original 3900 game milliseconds. With no room on 4 it never earns credit. A dash on 5 extinguishes the fire and teaches shared stamina. Going straight catches fire on 5 and costs a segment on 10.
* After the first jump a second jump on 8 leaves both powers tired and teaches shared stamina. Walking into the second ember instead interrupts the bank lesson even when the fire rule has already been taught. A turn on 9 misses the second apple and fire costs a segment on 13. Eating on 9 stops the fire instruction. If it had no room on 8 it gets its first credit on 10 when growth completes. If it already showed it stays retired.
* With finishbank alone, tree 120fdb2e7d0c4cdf1632d54cfbb34a99ec4fcf80, the guest still showed fire advice on the second apple. With firemeal alone, tree 4769772d05771911e64722455dfee81cd7317dd6, the bank lesson disappeared on the first jump. Restoring both resolved each failure.
* Unchanged gofruit --fixed (66), finishbank (32), shieldfood --fixed (42 pairs), firemeal (12 pairs and shield alternatives), blizzard (32), growstep --fixed (22 pairs) and redline (144) passed. Shieldfood still records 12 quiet screens during the separate forced outcome after the shielded stun. No change to that priority and no --danger run.
* Each patch reversed and reapplied with the ordinary index to the stated trees. Scoped whitespace, patch bytes, working copy agreement and JavaScript syntax passed. Function shape inspected by hand.

## Readings taken

Read AGENTS and imports, other builders, builder and reviewer guidance, both review guides, security and input, bugs, tests, code shape, game design, voice and copy, teaching entry and handoff, design 30 lines 174–186 and relevant parts of designs 04, 38 and 40. Traced the movement, burning, eating, lesson, input and Chatter paths and the named fixtures. A fresh injury or actionable lesson gets priority over the quiet reading. No further defect confirmed in these crossings.

The first exploratory board used a seed that triggered an unrelated banner outside the fixture’s vocabulary. Seed 42 keeps the two-fire path isolated. The game clock and inert boxes check decisions only. No live play, browser, renderer, emitted audio, real storage, AI decisions, network play, studies, timing measurements, dependency changes, suites, gates, commits, delegation or publication.
