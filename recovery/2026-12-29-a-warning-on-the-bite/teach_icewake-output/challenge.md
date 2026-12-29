# A first refusal or mushroom lesson on the move after eating

Stance: adversarial.

**7/10, blocking.** The guest's estimate matched the engine on every consecutive move checked. One priority problem remains in both seats with both controls.

## P1 · Deferred hunger can take the only turn for a lesson

At game/lessons.js 170–183 and 235, the first eligible hunger warning normally returns before the event loop. The new exception covers a tiring power whose lesson is due. Other first events can still be lost. The examples below start outside the warning, eat as snow arrives, and remain in warning range the next turn. Main used the bite for the warning. Now the bite correctly has its own lesson, but the warning on the following move costs another one.

- **Refusal.** Start at four heading right from (3,10). Crawl one step. Dash through the apple at (6,10) on 522. Press ahead again on 523. The dash fails for lack of stamina, while growth reaches five. Main shows hunger, then queues and can show “Your dash needs a moment.” The candidate shows stamina, then queues hunger alone. The first refusal never reaches the queue at lines 283–284. Also reproduced at three with the first dash on 521, the apple on 522 and refusal on 523. A second refusal on 524 gets the lesson then. Without the repeat the lesson is missed.
- **Incoming spit.** Start at five heading right from (3,10). The other human eats a mushroom on 521. On 530 that snake spits and you take a golden apple at (13,10). On 531 its hit takes all three pending segments and one more, leaving four. Main shows hunger then queues the lesson about aiming it back. The candidate shows the shield, then queues only hunger. At line 268 the first hit never gets a turn. In each of these two main examples at four or more there is only one banner ahead of the lost lesson.
- **Own spit.** Start at six, take a mushroom at (6,10) on 521 and turn down as you spit on 530. At three, eat the apple at (14,12) on 531. On 532 the mushroom lands at (19,10). Main requests the wet lesson at line 277. The candidate queues only hunger after the bank lesson. This case checks the request and a manual drain. With more than one banner ahead, actual delivery on main is uncertain.

Keep the alarm and urgent speech separate from which banner gets offered. Let the first relevant event take its turn before a newly deferred ordinary warning, with a later opportunity for hunger while still current. Preserve an older waiting warning's place. Already taught events need no extra turn.

Rule: docs/design/30-teaching-by-showing.md, Lessons, Once a round. docs/design/40-powers-and-moves.md, Mushrooms come back up, The lessons.

Job: unforeseen

## Controls and reproduction

Normal season, two scripted human tracks, seed 7 and every engine turn from 520. Each setup has the dash key reminder already taught. No stamina, refusal or mushroom lesson is preset. The real listeners take key presses and touch. Chatter, memory-only records, inert recipients and the actual toast queue run locally and on a guest board copied by offline Online.tick and Online.apply. The check compares the two player histories, alarm requests, queue and live words. Manual queue drains show eligibility only.

- A second plain jump after landing on an apple leaves the snake tired. Weather shows on 524, stamina queues on 525, hunger on 526. If the refusal was already taught on the bite, hunger takes the next turn. A prior spoken warning also leaves the refusal intact.
- From three, a golden meal followed by a jump and landing on an apple, or a dash through another apple, keeps the guest aligned through the real end of warning range during growth. With stamina taught by a prior dash, a golden apple allows another dash. No duplicate stamina. The warning ends and comes back on 526, when one alarm is requested.
- At four instead of five before the incoming hit, it leaves three. The urgent full-mouth voice is correct. No second alarm within a continuous warning.

Pinned main 626653aed2edf3842c4e19ae5f5fdf1189582b7c and indexed frostturn tree 059ff08171ba0de50b72166852de4235219d3d1a. Verified reverse and fresh application. Node 24.22.3 syntax passed. From the respective checkout roots with adjacent snowsmall and snowmeal fixtures, run node ../teach_icewake-output/check.mjs with --main on main or no option for current behavior. Both passed 26 paired paths. Add --trace for banner order. Use --fixed for the strict player outcomes. It fails first at the missing incoming hit lesson on move 11. During drafting I corrected an out-of-bounds tail, aligned the weather change with the intended bite and distinguished the shield's queue entry from its later display. The final fixture checks bounds and unique starting cells.

Read AGENTS and imports, other builders, reviewer and guides, security and input, bugs, game design, tests, teaching entry and handoff, designs 04, 09, 30, 38 and 40. Checked the candidate against the movement, eating, spit, stamina, input, guest copy, Chatter and queue paths. No game changes, browser, actual delivery checks, real storage, emitted sound, connections, AI decisions, studies, timing tests, suites, gates, commits or publication. All holds remain.
