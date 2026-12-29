# Teaching entry 4, step 3 · The guest’s meal

All holds stand. The increment in fix.patch changes only game/lessons.js. It applies to the signalmeal candidate b8e95c58c67a433fa028d4f3297c2f4a1f3de648 on main 626653aed2edf3842c4e19ae5f5fdf1189582b7c and gives tree 0cbed0b3c053d830f2f49268d1ccdf9c039e6333.

## Readings taken

Design 30 gives a new pickup priority. At three, an apple leaves growth pending until a successful move. The guest knows about the personal meal but lacks the local grow and ateTick values. The guest could spend this round’s crash warning on the bite and lose the lesson about banking stamina by dashing immediately.

Before hunger and placement decisions, prepareVoice records the guest’s existing move.meal for that snake and tick in a lesson-only WeakMap. The shared feeding check recognizes it only on that tick. A mushroom alone or another player’s meal does not qualify. No forecast of later growth, use of the bank as evidence, extra event scan, game state or new global. No edit to words, input, movement, storage, first crash, death or online copying.

The warning can be useful at the edge. On the last column, continuing straight after eating still loses at three. Turning Down lets the body reach four. Prioritizing the pickup can leave a returning learner with no line on the bite. It gives no assurance of safety.

Read the project instructions and imports, other builders, security and input rules, bugs, game design, tests and code shape, the teaching entry, handoff and designs 04, 09 and 30. Checked growcopy and rivalspace against signalmeal, clearturn2, openmeal and mealvoice evidence, the lesson and input paths, food, hunger, step order and ordinary guest copy.

## Evidence

Node 24.22.3 from the candidate root. On the parent, growcopy’s 24 divergent paths reproduced. Its --fixed check and rivalspace --meal both failed on move 114, as did the new lean example. On the increment the following passed.

- node ../teach_growcopy-output/check.mjs --fixed · 24 paired paths, including the dash that immediately spends the bank, the later shrink, both edge choices and the other player’s bite.
- node ../teach_rivalspace-output/check.mjs --meal and the default check · both controls and seats. The already taught learner has empty live status on the bite.
- node ../teach_feedcopy-output/check.mjs · eight paired lean paths. Use keys or swipes, with the urgent warning visible or unable to fit before eating, and the bank lesson new or taught twice. The other human eats on 113. The learner turns Right at (10,8) on 112 and eats at (12,8) on 114. A lean apple gives 8.4 seconds, still inside the warning range at three. Clear room on the bite and the first learner gets one bank entry and one receipt. The returning learner gets silence. No at-three credit. Growth on 115 clears hunger. A mushroom at (14,8) on 116 brings back urgent hunger with the full-mouth words, still present on 117.
- Syntax, scoped whitespace, patch reversal and indexed reapplication, resulting tree and scoped index diff against the saved patch.

The new check adapts growcopy’s inert recipients. Synthetic events drive the actual key and touch listeners, with a human move on the authoritative board, offline Online.tick and Online.apply, real Chatter logic and memory-only records. Synthetic boxes establish placement, attribution, live text and lesson credit only. No device, comprehension or network claims. No live game, browser, rendering, audio output, real storage, AI decisions, studies, timing tests, dependencies, suites, gates, commit or publication.
