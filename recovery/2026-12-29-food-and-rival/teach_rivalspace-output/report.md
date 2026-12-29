# Keep the turn clear while a lesson shows

Optional placement change for teaching entry 4, step 3. All holds remain.

## Readings taken

Design 30 expressly protects the path from the learner’s own bubble. It also says that rivals make way. Under the narrower reading, keeping rivals off that bubble’s rectangle was enough and the starting patch passed. I recommend keeping the path clear of their words too, only during a successful placement. Otherwise the food warning can move for a pressed turn and another speaker can hide the whole apple in its place. This example establishes an obstruction. The learner still ate and survived.

The starting placement released all the learner’s reservations before placing rivals. In chatter/talk.js, reserve now marks where the head, three straight cells and pressed path end. On a successful fit, place retains just that part alongside the existing banner, hint and lesson box. The other heads, subjects and faded notice remain constraints for the learner alone. A failed fit releases the entire path as before.

The same small set of cell boxes is checked against the rival’s actual rounded position before the stationary shortcut. A line already moving or with no clear side can hide until clear. The existing side choice, nudge, glide, near treatment and restoration do the rest. A new placement reads fresh cells. No other file, speech choice, membership, log, direction tracking, input, timing, controls, movement or board copying changes. No new globals. The three edited functions are within the requested bounds by inspection.

## Evidence

Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c plus clearturn2 whole.patch gave e81e548f1e74a1d210707ebca395fc45863a20e7. Applying only fix.patch there gave 2f40f62491e77d7b6763e37caa5b6a00cce1eee6. The tracked increment matched the saved patch. Reverse application check, scoped whitespace and syntax passed.

Using Node 24.22.3 from the candidate root, busyturn first confirmed the reported overlap. Its --fixed mode failed before the change at cells two and three. The new check.mjs failed before the change at (11,8) with the other head in column 17 and space on its right. Both now pass, including the original near, third-cell, distant, quiet and already speaking cases. Unchanged nextsquare --fixed, clearturn, clearturn2, firstdash, startfresh and pending2 examples also passed.

The new check adapts busyturn’s inert recipients and ordinary in-memory tick and apply. The same legal human moves drive the local board and the guest’s moving board. At tick 112 press Right from (10,8) using the actual key or swipe listener. Replay a short line on the other human’s track either now or a step earlier. Check the head, straight and pressed cells through the approach, the bite and pending growth, one log entry per line and the same rival bubble visible again. The guest press leaves its copied snake alone. A clear alternative keeps the speaker visible. An intentionally oversize lesson that cannot fit leaves the speaker alone. The adjacent apple checks the first step after the warning. The in-memory learner has already seen the extra stamina line twice.

## Separate observation

Run check.mjs --meal for a deliberately failing example on both trees. With the same human tracks and no rival words, press Right at (10,8) on tick 112 and eat at (12,8) on tick 114. Both moving boards show the bite and one growth pending. The local status clears. The guest’s status says “At 3, a crash knocks me out.” on that step. The ordinary placement check verifies withdrawal of the food warning on the bite and empty status after the next step. The extra diagnostic asks for empty guest status on the bite itself. This is separate from rival placement and remains unchanged.

Read the project instructions and imports, builder guidance, privacy and input rules, security, bugs, game design, tests and shape, teaching queue and handoff, designs 09, 30 and the bubble rules in 13. Consulted busyturn, nextsquare, clearturn, clearturn2 and say2 materials and the relevant placement, input, hunger, step, meal, lesson, setup and ordinary board copy paths.

Logical cells and inert synthetic boxes only. The replay supplies speech without selecting a speaker or move through AI. No claim about device fit, delivery or when a rival would choose to speak. No live game, browser, rendering, audio, real storage, network play, AI decisions, studies, timing measurements, dependencies, suites, gates, commits or publication.
