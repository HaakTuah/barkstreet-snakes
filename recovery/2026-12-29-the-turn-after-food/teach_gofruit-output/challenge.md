# The first apple and what its bank buys

Stance: adversarial.

8/10 on this question. One blocker on reading time. The first guest estimate misses growth, but I found no harm from that estimate on these paths. All holds remain.

## P1 · Two ordinary jumps can use up both chances to read the bank lesson

After Go, take the apple straight ahead. “I save extra stamina from food.” appears in the bubble, the log and live status. Press Space twice or tap twice for a jump on the next move. The bubble and live status go blank. The log and the device credit remain. The only personal event is the jump. There is no pickup, injury, warning or replacement line. A jump leaves enough stamina for another jump, so there is no shared-stamina lesson either.

At one placement per move the bank line starts at game time 170 and is gone at 323⅓. Its six words call for 3,900 ms. Repeat that opening on the same device and both credits are used. On the third opening the same apple gets no explanation. This works on each seat with either control.

A fresh dash on move 2 gives the shared-stamina lesson. I left that replacement out of the strict failure. To separate spending from a replacement, dash through the apple on move 1 in two fresh starts first. Those dashes teach shared stamina and put nothing in the bank. Now take the apple normally and dash on move 2 or 5. The bank explanation disappears with no new line. Without spending, it stays through move 33 and ends on 34. In a narrower synthetic first-seat case the line never fits before the dash. That one costs no bank credit, as it should.

In game/lessons.js 219–227 and 654–677 a plain power invalidates the reading through both lastStaminaInterruption and the live balance check. In chatter/talk.js 442–447 and 506–515 the first placement already earned the credit, and the next placement drops the line. The words explain a general rule. They stay true after spending. Keep a positive bank necessary to start it, and let an already visible explanation finish across a spend with nothing to teach. Keep real interruptions, replacement lessons and no-fit handling.

Rule: docs/design/30-teaching-by-showing.md 174–186, Your snake's voice, How long and How often
Job: asked

## A move the bank makes possible

Use four human seats and natural food, spawns, weather, season and acts. Count moves from 1. In each path double-tap or press Space twice for one immediate jump on move 2, then press or swipe right ahead for a dash on 31. The check drives the other seats through fixed turns.

* Seat 0, seed 552. Eat at (6,3). Turn up 10, right 13, down 16 and right 27. The dash from (21,11) takes the apple at (23,11). To skip the first apple, turn up 1, right 2, then up 11 instead of 10. Keep the jump and subsequent inputs.
* Seat 1, seed 1578. Eat at (20,6). Turn left 12, up 22 and right 27. The dash from (14,11) takes the apple at (16,11). To skip the first apple, turn left 1, down 2 and left 13 instead of 12. Keep the jump and subsequent inputs.

The jump draws 300 from the bank. It leaves the full bar due at 5,670 instead of 5,970. Neither path can dash on move 30. By the start of move 31 both routes reach the same departure cell facing the same way. At game time 3,686 the paid-up dash goes through and the control is still 284 short. The refusal is for resting and leaves the second apple uneaten that move.

## The first observation

Game creation fills the board. The first copy and Go make no guest meal observation. On the opening step the engine moves, eats at tick 0 and time 0, then increments to tick 1 and time 170 before lessons. See game/round.js 14–46 and 144–154, game/friends.js 384–416, game/core.js 436–457, engine/step.js 334–346 and 383–387 and game/lessons.js 45–59. With no old score the guest records pending zero against actual growth one. Its bite marker still covers the step. On move 2 the tail grows, bringing both to zero. The bank and the ability to use it agree.

A golden apple can start on the log. For an opening bite it would need to be within one cell, or two by plain dash. It takes the farthest from a head of eight draws, so all eight must be within that reach of some head. There is no hard minimum gap for gold in engine/food.js 47–57 and 87–105. I did not establish a seed for a first-move golden bite or prove one impossible. I used no forced placements.

Seed 887 starts with a mushroom at (12,0) and gold at (13,0). Shrink to three, loop around and eat gold on the move the mouth clears. Seat 0 reaches it on 19 and seat 1 on 22. The guest estimate tracks 3, 2, 1, 0 as the tail grows to six. On the third opening the at-three warning is visible before the bite and clears immediately. Turn right a move earlier and the snake stays at three. On move 25 it gives the genuine hunger warning instead. This checks later observation independently of the first apple.

## Evidence

Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c with bitewide, snowcopy and snowcopy2 gave tree b956eb3f667be3a3e2e783cfb898a83fdf610ea2. Node 24.22.3 syntax and 66 opening paths passed. Run node ../teach_gofruit-output/check.mjs from the candidate. The same command with --fixed requires the unchallenged reading to persist and failed as expected at the first jump.

Read AGENTS and imports, other builders, reviewer and both guides, security, input, bugs, tests, game design, the teaching entry and handoff, and relevant rules in designs 04, 09, 30, 38 and 40. Checked the growstep finding against the engine, offline copying, Go, listeners, controller and Chatter. Adapted the snowmeal and firstdash fixtures. The check uses newGame and go, actual engine steps, offline tick and apply, keyboard and touch listeners, inert recipients and memory-only records. The guest's same actions are replayed at the host through its input functions. Fresh starts retain only session state already earned. No score edits, pre-observations, completed rounds, real storage or network. The fixed boxes and game clock test decisions, with no claim about real screens, reaction speed, frequency or perception. No game changes, browser, rendered output, sound output, AI decisions, suites, gates, commits or publication.
