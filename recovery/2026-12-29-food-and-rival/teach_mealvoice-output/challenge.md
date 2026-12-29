# Green can turn while full, but cannot eat

Stance: adversarial.

Score: 9/10 for this opening. No blocker to recovery. The larger proposal preserves the choice but still leaves a learner to work out why the apple went uneaten. All holds remain.

## One warning, two ways to reach the apple

From the candidate root run `node ../teach_mealvoice-output/check.mjs` under Node 24.22.3. The clearturn2 whole patch applied to 626653aed2edf3842c4e19ae5f5fdf1189582b7c produced e81e548f1e74a1d210707ebca395fc45863a20e7. Syntax, scoped whitespace and all eight replays passed.

Each opening begins at Go on the untouched normal seed 7 board with four humans and Chatter on. Green uses the keyboard or touch listeners. The three other seats use the same turn function and outside paths as openmeal. Count from one, turning before the move. Green turns Down 11, Left 19, Up 29, Right 37, Down 47, Left 55, Up 65, Right 73, Down 79. No powers or collisions.

- On 37 at four, Green says “I need a snack soon.” First placement records one ordinary lesson. The one alarm request is here. The line is gone on 67. The only banners through 102 are Go and the dash prompt, each shown once. Touch gets the powers version of Go.
- On 87 at (11,12) a mushroom leaves Green at three. “At 3, I need food now.” takes the voice. Placement marks that same warning spoken. It adds a second log entry and no device credit. The mouth stays full through 95. Green can steer to aim until launch is fixed, with no separate spit press. The mushroom leaves before movement on 96 and lands on 98.
- Right 93 puts Green at (15,17) on 96. The adjacent apple is clear before and after queuing Up. Up 97 eats it at (15,16). Without Up, Green starves on 102.
- Right 92 puts Green on the apple on 95, still full. The apple remains under Green, the score and bank stay at zero and the warning continues. The shot starts from the apple on 96 and Green moves off it. Going straight loses on 102. Down 97, Left 99, Up 100 returns to eat the same apple on 101.
- On either meal the warning clears and “I save extra stamina from food.” takes its place immediately, earning the third log entry and a single stamina receipt. Score rises to one, the bank gains one food increment and the tail grows to four next move. On either death the live line clears, two log entries remain and the ordinary hunger receipt stands alone.

## Nonblocking finding · the warning omits the full mouth

In game/lessons.js 388–397, 447–453, 475–490 and 1241–1251, the controller remembers the shot but refuses the aim line while starving at three. No aim lesson is waiting in the banner queue. The urgent line holds the voice, and a meal gives it to stamina. Neither aiming nor sliding over a wet mushroom earns a receipt in these openings. The guide row at 1428 also omits the restriction. Design 40, “Swallow, keep moving”, and engine/food.js 126 and 217–222 explain the missed apple. Hunger is settled after eating in engine/step.js 345–351.

The need is real, yet “now” gives no clue why the direct turn fails. Keep the alarm and consider the afterspit wording while full. Aiming advice would explain steering alone. The separate afterspit and showmeal proposals are absent from this combined tree. The extra speech and credit here explain why the earlier opening assertions cannot serve unchanged as acceptance criteria.

Job: unforeseen

## Nonblocking finding · the distant apple can still disappear

On 91 the synthetic box covers the entire apple four cells to the right. Adjacent food, the aim line, wet mushrooms and turns have explicit protection in game/lessons.js 101–123 and chatter/talk.js 389–435. On the return path at 99 Green at (15,18) faces left. The path blocks left, the edge pushes a right box onto Green, another head at (15,20) blocks below and the wet mushroom at (20,16) blocks above. Speech hides but retains the live words. It resumes on 100 without repeating the log. Reserving a farther apple when another side fits could help detection. This fixture cannot establish device visibility.

Job: unforeseen

## Evidence and limits

The check reuses only openmeal's inert fixture and helpers. It supplies the controller with records.js in a fresh isolated context with no localStorage, using its memory fallback. Engine steps drive the clock, due callbacks, Chatter update, announcement and placement. The box is 140 by 30 on a 360 board. No changes to the board, history, time, inputs, source or other checks. No live play, browser, rendering, audio output, real storage, network play, AI decisions, studies, timing tests, dependencies, suites, gates, delegation or commits. No claims about comprehension, actual screen readers, later rounds or frequency.

Read the project instructions and imports, other builders, reviewer and both guides, security, privacy, input, bugs, game design, testing and code shape, the teaching entry and handoff, designs 09, 30 and the mushroom rules in 40. Checked openmeal, clearturn2, firstdash, startfresh, afterspit and showmeal evidence against the rules setup, Go, controls, Chatter, lessons, toasts, Records, hunger, spit and stamina.
