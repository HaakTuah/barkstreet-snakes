# A first touch Go and a last chance to eat

Local teaching trial only. All holds stand. Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c, tree 540abe9b561eacc56774fbebe7224e378109a5d1. Wateragain parent fd08d8fbd574ad11d3f5f294d58c46591d2c1204. Result af8b6865faf63f33409e832daf402f51cc9267d8. The incremental fix.patch touches only game/lessons.js and game/round.js. The ten-file whole.patch starts at main.

## What failed

On the parent the first touch start with hidden help writes “Tap jumps. Swipe ahead dashes.” and then “Go.” to the same general status. Only “Go.” remains. Checking just the banner misses this. The banner is hidden from assistive technology in index.html at 153. The polite status at 188 carries the cue.

I applied the startwords correction unchanged after reproducing the loss. Lessons.atGo returns the selected lesson and silences only the immediate banner announcement. Its retained options are reset for a normal replay. The go function writes “Go. Tap jumps. Swipe ahead dashes.” once. The banner keeps both controls and its original lesson styling. I read Go as a countdown cue alongside the two-sentence lesson. Counting the entire composite as one narrator line gives three sentence endings, a possible objection under design 09. Ordinary starts still write “Go.” No other change on top of the parent.

## Play it

Use four human tracks, normal season seed 7. Take a fresh touch visit with help hidden. Count moves from 1. Swipe in each direction listed, coasting between presses. The adjacent redline harness supplies the other three players' turns. The keyboard trial uses fresh arrow presses.

- Green starts Right 1, Down 10, Left 18. Guest Orange starts Left 1, Up 2, Right 5, Up 8, Left 14.
- Both then go Up 28, Right 36, Down 44, Left 52, Up 60, Right 76, Down 82, Right 91 and Down 92. The hunger alarm comes on 37. The local voice first writes “At 3, I need food now.” on Green 72, Orange touch 77 and Orange keys 74.
- Swipe Down again on 96. This dashes ahead. At (12,17) after 98, turn Right on 99. At (15,17) the warning is still present and the apple at (15,16) is clear in the synthetic layout. Turn Up on 102. The first meal saves the snake at three, scores one and leaves one growth pending with zero bank.
- Omit Up and the snake starves at (16,17). Or skip the forward swipe on 96 and turn Right at the same corner on 100. At (14,17) before the deadline, keep going and starve at (15,17). Both losses leave the apple. Only the instruction delivery changed. The same actions give the same results before and after.

## Checks and objections

Run separately from the checkout with Node 24.22.3. Add --before to the first three on the parent. All three strict checks failed there at the two writes. Their parent modes and the final strict checks passed.

```sh
node --permission --allow-fs-read=. --allow-fs-read=../teach_redline-output/check.mjs --allow-fs-read=../teach_swipemeal-output/check.mjs ../teach_swipemeal-output/check.mjs
node ../teach_startread-output/check.mjs
node ../teach_startwords-output/check.mjs
node ../teach_wateragain-output/check.mjs
node ../teach_roomread-output/check.mjs --fixed
node ../teach_nextmeal-output/check.mjs --fixed
```

The first runs 12 meal paths. Startread covers seed 12, including Play, Go, forward dash to (7,3), refusal to (8,3), countdown steering, jump, repeat visits and separate guest controls. Startwords covers 40 starts including seed 552 Up during countdown to (5,2), help absent, full, at the threshold and partly obscured, normal wake replay and seasonal queues. Eight starts taught the powers. Wateragain passed 36, roomread 40 and nextmeal 68.

- The unchanged legacy command node ../teach_seconddash-output/check.mjs --go-only passes on the parent and fails here at line 165. It explicitly requires the two old writes on hidden help. It checks opening delivery only.
- Startread reproduces inherited queue losses after an interrupted wake and a cancelled quick restart on both trees. Its --fixed run fails here on the missing restored list. Normal wake replay passes. No pause changes. The separate redline standalone expectations about additional stamina and hunger voice history remain outside this smaller proposal. Only its setup and helper functions serve this meal trial.
- The new replay uses the real listeners, Chatter and engine, inert recipients and memory-only receipts. Orange has Chatter disabled. Its gameplay is copied offline with Online.tick and Online.apply and independent matching host turns. It starts from Go with four scripted humans. No human comprehension, spoken delivery or real geometry is established. No live play, rendering, audio output, network play, real storage, AI work, studies, timing tests, dependencies, suites, gates, commits or publication. No old check edited.

Read AGENTS and imports, other builders, builder and review guides, security and input, bugs, tests, code shape and game design, teaching entry 4 and handoff, designs 09 and 30 and relevant rules in 04, 38 and 40. Checked the opening, banner, gameplay, hunger and status paths against the named earlier work.

Both patches reversed and reapplied to the exact trees above. Syntax, scoped whitespace and scoped worktree agreement passed. The final child-process-free meal check passed with Node read permissions on the parent in --before mode and on the reapplied result in strict mode.
