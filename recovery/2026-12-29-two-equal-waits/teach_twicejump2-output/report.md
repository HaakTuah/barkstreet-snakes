# Two presses with the same wait

Teaching entry 4, step 3. Apply fix.patch to a1b7fe2001799d90c8ffeec66bcb684a1e4280b7. The result is ce63ea3e747c6473f74eae6e36a44afd7efc800d. Reverse and forward index applications reproduced both trees. Only game/lessons.js changes. All holds remain.

## Cause and reading taken

On the supplied board the learner wakes on tick 18. Every jump asked for during that stun, through the press at tick 18 itself, waits through 23. The second request can set leapNow without extending the wait. The guest saw no extension and lost the personal press record before checking the single-press lesson on 24.

The board already gives the end of the wait. Subtracting the jump window gives its start. If a fresh guest press is pending and the wait starts on or after that press, the existing rule for deciding single or double now also runs when the expiry stays put. The equality includes a press just as movement resumes. The single after a withdrawn hold still starts fresh. An unarmed board gives a negative start. An older wait started before the fresh press. Either must leave the pending hold alone. Accepting every unchanged expiry would release it early.

This keeps the earlier assumption that local presses and the ordinary copied board provide evidence of use. It cannot verify remote acceptance. A second press lost while the first wait still starts at wake could hide a useful clue. A late response can outlast the existing hold. No new prediction, control, text, event, timer, global, or stored field. Changed functions fit the shape marks by inspection.

## Checks

Node 24.22.3 from the candidate checkout. The original scripts remain unchanged.

- node ../teach_singlejump-output/check.mjs reproduced nine extra guest credits in 46 routes on the base and zero after the change. Singles on 15, 18 and 19 taught once. Doubles early and on the last two moves before resuming, three presses, and a second held touch lifted or interrupted stayed quiet. Withdrawing a held touch and tapping once on 17 or 18 still taught once. Two fresh taps after withdrawal stayed quiet. The later retry launched on 25.
- node ../teach_twicejump2-output/check.mjs passed eight new open-ground routes before and after. From tick zero, a single arrived immediately or a move later. A further single on 6 or 7 arrived a move later against an unchanged old board. On 6 the pending input kept the old expiry quiet. On 7 the previous offer had been obstructed. Each learned once from the genuine single. The check pins the powerheard helper and uses real key and touch listeners. Its isolated context needed the platform structuredClone function supplied explicitly.
- node ../teach_twicejump-output/check.mjs passed all 74 earlier cases. Node also passed the unchanged powerheard check on both controls. Syntax, scoped whitespace and working copy checks passed.

Used the original project, role, security, input, tests, shape, bugs, teaching and design readings, plus the singlejump finding and script, previous personal jump checks and the wait and lesson code. The supplied human-seat checks use in-memory board copies, Chatter and inert recipients. No new impact scenarios or assessment of their presentation. No live game, browser, rendering, audio, persistent storage, connection, AI play, studies, timing measurements, dependencies, suites, gates, commits, delegation or publication.
