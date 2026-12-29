# The turn that buys a meal

Stance: adversarial.

On the smaller tree, redline stops checking on 71. The first crash at (5,0) just took the tail down to three. Its existing banner gets that move. Stamina and ordinary hunger are still banners in this proposal. Green on keys has already had both by 71. The crash rule and the narrower voice scope explain the empty voice history. Redline's untouched first assertion expects both earlier lines and the urgent one already in the log because it tests the wider tree.

Keep playing, with room from Go. Green gets “At 3, I need food now.” on 72 with either input. Guest Orange sees it on 74 on keys and 77 on touch. Orange on touch therefore cannot use that line to choose Right on 76. All four can act on it on 77–79. Press Down on 81 and the snake takes the first apple at (10,1). Waiting one move misses it. The bubble hides on 80, leaving the adjacent turn clear. Before then its box reaches 5 units into the lower part of the synthetic apple tile on 77–79. The centre stays clear. Treat this as a limit on claims about finding food.

Continue instead past that apple. On 101 both players are at (15,17) facing right. A further Right before 102 requests a dash with insufficient stamina. Up before the same move still turns the snake onto (15,16) and it eats. On the mushroom path, the full-mouth line has been visible since 93 and the spit happens before movement on 102. On either path the warning is visible on 101 and leaves the turn clear.

Omit just Up on 102. The same tired dash is refused and the head goes to (16,17). The apple remains where it was and hunger ends the round for that snake. The successful turn earns one point and a segment pending. Both outcomes clear the voice. Waiting to see the mushroom leave before deciding would be too late.

## Judgment

10/10 for the narrow question. No actionable urgent omission found and no --fixed case. The earlier touch banner for ordinary hunger is queued at four and skipped when already at three. Stamina does reach the banner. Retain the separate redline check for its intended tree. This result does not certify a complete voice conversion, a bubble throughout the stun, or an entirely unobscured distant meal. With the higher priority first crash held, the urgent line takes its next chance. The 5-unit overlap comes from the fallback for farther apples. I would keep the warning available over hiding it completely. That is a judgment about this placement trade-off.

## Replay

Run node ../teach_freshseat-output/check.mjs from the smaller checkout alongside the unchanged redline fixture. Node 24.22.3. All 32 paths passed. Four humans in seed 7 normal season from Go. Move numbers start at one.

- Green presses Right 1, Down 10, Left 18. Guest Orange presses Left 1, Up 2, Right 5, Up 8, Left 14. Both then take Up 28, Right 36, Down 44, Left 52, Up 60, Right 76. The other humans take redline's outside tracks.
- Nearest meal. Down 81 or coast through 81. Another pair with chatter off presses Right 72 during the stun instead of Right 76 and Right again 79 to dash. Down 80 eats, coasting misses. Orange on either control gets the first visible warning on 77 here. The apple still grows the snake to four the move after eating.
- Later meal. Take Down 82. For the plain route press Right 91, Down 92, Down 96 and 97, Right 99. For the full route press Down 96 and 97, Right 98 and 101. Both take Right 102 with or without Up in the same move. The urgent line is visible from 84 onwards until the outcome, changing to “At 3, I must eat once I’ve spat.” on 93 on the full route. Single alarm request, single log and status entry per shown line under the correct name. On 101 the head, the three cells ahead, the apple and the three queued upward cells stay clear.

## Evidence and limits

Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Reversing wateragain whole.patch returned 540abe9b561eacc56774fbebe7224e378109a5d1. Reapplying gave fd08d8fbd574ad11d3f5f294d58c46591d2c1204 again. Scoped whitespace, working copy against index, changed JavaScript and scratch check syntax passed. The unchanged redline failed at check.mjs 221 and 297 before proceeding past move 71. Its 71 expectation derives from the open flag and route, with no first-crash exception. My initial harness comparison of log arrays from different JavaScript contexts failed on prototype identity. Copying the text entries with Array.from preserves the exact comparison.

Grounds include game/lessons.js 109–169, 204–221, 290–298 and 342–343, chatter/talk.js 345–365 and 399–447, game/input.js 22–69, engine/step.js 28–42 and 345–351, engine/food.js 126, 174–182 and 216–222. Read AGENTS and imports, other builders, reviewer and both review guides, security and input, bugs, game design, tests and shape, teaching entry, handoff and designs 04, 09, 30, 38 and 40. Checked wateragain, redline, nextmeal and twomouth evidence and earlier notes on apple visibility.

The adjacent redline helper supplies human key and swipe listeners, real Chatter and offline Online.tick and Online.apply. An inert guest sink counts requests. The authoritative board independently receives the same direction. No transport or delay tested. Engine steps drive inert timers. No forced openings or banner advances. Synthetic 360 square with 140 by 30 lesson boxes, fixed cell centres and synthetic banner bounds. No inference about real fit, comprehension, audio playback or screen-reader delivery. In-memory records only. No live game, browser, rendering, network play, AI decisions, studies, suites, gates, commits, publication or edits to the proposal or prior checks. All holds remain.
