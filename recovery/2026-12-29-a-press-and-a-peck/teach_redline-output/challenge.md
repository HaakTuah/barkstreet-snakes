# A refused dash still leaves the saving turn

Stance: adversarial.

10/10 for this narrow question. No new finding. Keep the current priority. All holds remain.

## The choice

Seed 7, normal season, four humans from Go. Count moves from 1. Start with the forward key or swipe. Green turns Down 10, Left 18. Orange in guest seat 2 turns Up 2, Right 5, Up 8, Left 14. Both continue Up 28, Right 36, Down 44, Left 52, Up 60, Right 76. The outside tracks and this approach are from twomouth. The snake is at three from 71. Each route below keeps the same apple at (15,16).

* Full mouth. Down 82, forward Down 96 and 97, Right 98, forward Right 101. The mushroom at (11,12) fills the mouth on 93. The dash on 96 works. Both retries fizzle.
* Empty mouth. Down 82, Right 91, Down 92, forward Down 96 and 97, Right 99. This skirts the mushroom. The first dash here works and the next fizzles.
* Earlier swallow. Down 82, forward Down 86, 87 and 92, Right 98, forward Right 101. The dash on 86 works. Its first retry, the swallow and the spit all have genuine refusals.

Each reaches (15,17) on 101, facing right. Press forward Right again on 102. **Also turn Up before that move** and the engine refuses the dash but moves one cell up onto the apple. On the full route it spits before moving. Eating wins over hunger, score rises by one and growth is pending. Omit just Up and the snake steps to (16,17), leaving the apple and starving. This is a real stamina refusal on both endings, including on the copied board. The input guard did not merely swallow a repeat.

## What the player hears

The live status gets each shown line once. The log attributes it to the learner. The single hunger alarm request covers the whole episode. “At 3, I need food now.” gives way to “At 3, I must eat once I’ve spat.” The refusal cannot spend its lesson over a pending or active warning. First space on 97 or 101 still works. First space after eating or starving on 102 earns neither warning. The warnings use no device credit. A visible bubble leaves the adjacent apple and queued path clear on 101.

The interesting exception is the earlier swallow. Block only 92–100 after “now” showed. On release at 101 the unheard full-mouth explanation is obsolete. Pressing forward can now earn “I needed more stamina to dash.” once. Omit that press and the slot stays empty. Block through 101 and the refusal earns nothing. If neither food line has shown, “now” wins on release. If the full-mouth line had shown, it can resume and finish through release without another announcement. Every case clears on 102. Repeating “now” when it already showed would change the existing one-episode decision. “Once I’ve spat” fits the engine order. Whether a learner realizes they should turn before seeing the spit is a question of understanding.

The saving bite on a tired dash has no bank lesson to take over. That refusal requires a deficit over 2,000 and the apple restores 300. For a positive control, take Down 83 and Right 99 with no second dash. The same apple on 101 gives 300 banked, “I save extra stamina from food.” and one device credit, even if blocked until the bite. Growth on 102 reaches four.

## Evidence and limits

Run node ../teach_redline-output/check.mjs from the patched checkout with Node 24.22.3. Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c plus bitewide whole.patch gave tree 83cb5e5390cbd1c42d1825dadfb1ce32316043b6. All 144 fresh replays, syntax and scoped whitespace checks passed.

Adapted twomouth’s inert recipients, real listeners and human tracks. Chatter on for the plain, full and bank open controls, off for all others. Local and guest, arrows and swipes. The guest input sink only counts requests. The same human direction applies independently on the authoritative board. Ordinary offline Online.tick and Online.apply supply the guest copy. No transport or delay claim. Synthetic 360 square with 140 by 30 lessons and whole-board blocking. A top-edge placement can hide briefly before 86. The test retains history checks there and checks every requested placement from 86 onward. No device, comprehension or playback inference. Memory-only records. No browser, actual game, rendering, audio output, AI decisions, studies, suites, gates, game edits, helpers or commits.

Read AGENTS and imports, other builders, reviewer and both guides, security and input, bugs, game design, tests and shape. Applied the teaching entry and queue section, designs 04, 09, 30 and 40. Checked twomouth, bitewide, refusal, rations, feedcopy, growcopy, afterspit, openmeal and mealjudge evidence. Grounds include game/lessons.js 393–408, 642–679, 1109–1114 and 1263–1298, chatter/talk.js 312–325 and 475–515, game/input.js 64–69, engine/powers.js 42–69 and 226–231, engine/food.js 126, 174–182 and 217–222 and engine/step.js 28–42 and 345–351.
