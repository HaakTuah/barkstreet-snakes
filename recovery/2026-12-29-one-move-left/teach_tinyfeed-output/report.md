# Teaching entry 4, step 3 — a guest’s bite

All holds stand. Keep the local priority in this smaller trial. The two added lines are in game/lessons.js, in Lessons.hunger.

## Readings taken

Design 30 gives the new pickup priority. In this trial the stamina lesson remains a banner. The old guest could also spend the round’s atThree warning in the bubble, log and live words on a bite. The local player cleared that voice. Growcopy and feedcopy concern a larger proposal where a bank lesson also competes for that voice. I used their examples and the edge fixture, without bringing over the other proposal’s lesson system or device credit.

The guest board lacks grow and ateTick. The existing copy carries the current move’s eat events, each with its own snake. As in engine/food.js, the ordinary mushroom shrinks and gives no meal. The guest skips hunger teaching on its own meal move only. The check runs in the announcement, outside repeated placement. The existing eaten check retires the old line. No saved state, prediction or new help. The first crash and death still take their usual precedence. No new globals, rules, controls, timers, copy or protocol changes. The changed function stays inside the shape limits by inspection.

There is a cost at the edge. The fourth segment arrives only on a successful move. Going straight from (23,8) still loses at three before growth, whereas turning Down reaches four. The prior guest warning was true there. This patch leaves the learner the same information as locally and reserves the warning for the next eligible moment.

## Evidence

Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c. The indexed bite, smallturn, mealjoin and lightbite trees matched c0c67dd0, bc1ed657, 4d825166 and 77a0d814a9e7b90ca426405387accc446ce36de5 in order. Apply fix.patch to the last one, or whole.patch directly to main. Result 453379e8cdd03518c61ed6f22d3335596e00a24a. Scoped whitespace, working files against the index, syntax for the nine scripts and check.mjs, and reverse application checks on the files and index passed. After a working-file reversal, combined indexed reapplication reported an index mismatch. The scoped diff was clean, so I checked and applied separately to the files and index. The indexed increment matches fix.patch.

Run node ../teach_tinyfeed-output/check.mjs with Node 24.22.3 from the candidate root and the adjacent edgebite fixture. The fixture supplies inert recipients and the edge board. The assertions follow this trial’s banner and voice. Both the new check and rivalspace --meal failed before at guest tick 114, with the crash line on the apple. Both passed after.

- 24 paired paths with early or blocked placement. Two are one-move controls per input mode. When only the other human eats on the first move, the learner still gets a hunger warning. A mushroom on 113 earns the full-mouth words. A different player’s apple on 113 leaves urgent hunger in place.
- Keyboard and touch turns to a personal apple in normal and lean seasons. No atThree on 114, one stamina banner request, growth on 115, then a mushroom on 116. Normal hunger leaves room for the saved crash line, lean hunger gives the full-mouth line. The edge paths check the same bite, a safe turn and a fatal continuation up to the engine verdict.
- Unchanged rivalspace with and without --meal, rivalspace2, lightbite, mealjudge and mealjoin passed. These include four saving turns with rival speech, sixteen spit and hunger routes and twenty-four opening cases.

Read project instructions and imports, other builders, reviewer and both guides, security and input, bugs, tests, code shape, game design, the teaching entry and handoff, designs 04, 09, 30 and 40. Checked related examples, the lesson, banner, Chatter, input, hunger, meal and movement paths and ordinary guest copying.

Human tracks, actual listeners, Chatter, synthetic boxes, memory-only records and offline Online.tick and Online.apply. No claims about real device fit, delivery or comprehension. No live game, browser, rendering, audio output, AI decisions, real storage, network play, studies, timing tests, dependencies, suites, gates, commits or publication.
