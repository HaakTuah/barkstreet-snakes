# A clear turn from jump to dash

Teaching entry 4, step 3. All holds remain.

The supplied pressjoin2 patch on main 626653aed2edf3842c4e19ae5f5fdf1189582b7c produced 545ad40c0f2aa2996f1432ec2c2709c4d0996996. The clearturn increment applied cleanly. The resulting fix.patch takes that parent to e81e548f1e74a1d210707ebca395fc45863a20e7. The twelve-file whole.patch takes main to the same result. Reversed and reapplied both with the normal index, verifying each tree. Scoped whitespace and syntax passed.

## Readings taken

The guest’s live control correctly yields to a turn, yet the count bubble can hide that same turn. The new check failed on the starting tree at the first cell to the right in seat two. The copied snake’s queue is empty. In game/lessons.js and chatter/talk.js placement looks up the existing private directions when that queue is empty. It uses them for both the three protected cells and next-step side preference. A press heard after an offer can change the placement before another step arrives. No new tracking or changes to the parent’s input, control selection, game, copies, messages, timers or wording. No further edits to the placement fix.

## Fixed moves

Run check.mjs with Node 24.22.3 from the candidate root. Both local and guest learners use the keyboard and touch listeners. Ordinary in-memory board copies drive the guest’s view. The same human moves steer the moving board. The inert recipients adapt pressjoin2. No waiting or clock changes in the play sequence.

1. Jump with two presses from (10,5) going Down. Land on the leaf at (10,9). In the visible case, seat two reads E or right-click, or Swipe ahead pointing down. In the blocked case, the control remains pending.
2. Turn Right before the next move. The copied snake stays unchanged. Both screens leave the head, three cells below and three cells right clear. The guest’s bubble and live text keep only the count and warning. The log names the control only if it was displayed. With initial placement blocked the fallback teaches the key at (11,9) or a fresh forward swipe at (13,9).
3. At (13,9) the three cells ahead, including the apple at (15,9), remain clear. Use E or a fresh right swipe. The learner eats the apple, reaches (16,9) and keeps one golden dash. Without that press the learner reaches (14,9), keeps both and leaves the apple on the board.

All eight branches passed, including on the reapplied whole patch. The unchanged nextsquare --fixed, pendingread --fixed, sideways --fixed, clearturn, pressjoin2, turnlane, firstdash, pending2, pressjoin, supportread --fixed, support, hungrytail and startfresh examples passed.

Same project instructions, security, privacy, bugs, game design, test and shape readings as clearturn, with the teaching queue, handoff, designs 09, 30 and the relevant moves in 40. Checked the combined lesson, placement, input and movement paths, the supplied turn and jump materials and the neighboring hunger, bridge and dash examples. The passive turn record still cannot prove actual delivery or cover a press beyond its bound. No claim of device fit or human response. No live game, browser, rendering, audio, real storage, network play, AI decisions, studies, timing measurements, dependencies, suites, gates, delegation, commits or publication.
