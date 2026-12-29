# When the second warning costs the next lesson

Stance: adversarial.

Score 8/10. One blocking finding on the smaller teaching proposal. All holds remain.

## P1 · An obsolete warning crowds out the first wet mushroom lesson

On both screens a first dash refusal at four on move 140 earns its explanation. Ordinary hunger queues on 141. On 142 the first mushroom drops the player to three, the snake says “At 3, I must eat once I’ve spat.” and the aim lesson queues. The ordinary line can never show now. Its own eligibility check rejects it because this warning has spoken. Yet it counts as one of three waiting lessons on 153 when the spit lands. The wet lesson is marked told and dropped. Green and Orange both slide over their own mushroom at (18,16) on 155 with no explanation eligible.

The drop happens before any manual queue operation. Omit only the extra forward press on 140 and the wet lesson queues on 153. Main also accepts the wet lesson with the press, losing the refusal instead. On a manual drain on 154 both controls can show the wet lesson before the crossing. The proposal shows refusal and aim and skips hunger, too late to save the wet lesson. Ordinary hunger was still current on 141. A drain there can show it. Turning away on 142 also keeps the warning useful. Blocking the urgent bubble until release on 151 still reproduces the drop.

See game/lessons.js 129–163, 182–216 and 318 and game/toasts.js 164–174 and 213–221. Reclaim the slot once the same episode's urgent line has actually spoken. Keep the existing queue limit, a waiting line that could still become useful, and the ordinary skip and expiry distinctions. Removing the refusal loses its only explanation again. I count this as a blocker because a permanently disqualified line consumes a first lesson, even though only two waiting lessons can still show. The comparison establishes lost eligibility. It gives no evidence the old game would normally get through all those banners by 155.

Rule: core/kinds/game/game-design.md, No rule untaught. See also design 30, Your snake's voice, How long, and design 40, Mushrooms come back up, The lessons.
Job: unforeseen

## Reproduction

Run node ../teach_nextmeal-output/check.mjs in the checkout. Node 24.22.3. The default reproduces the finding and --fixed requires the wet lesson with the refusal and aim preserved. Use --main on unpatched main and --trace for selected observations. Both default and main passed 68 fresh paths. The strict check failed on the proposal with the drop at 153. Revision 626653aed2edf3842c4e19ae5f5fdf1189582b7c, tree 540abe9b561eacc56774fbebe7224e378109a5d1. The firstreturn whole patch yielded c69c3dd39d44b8637be2e7184c9f86d486a066bb. Index reversal and reapplication, scoped whitespace, working copy comparison and syntax passed.

Seed 7, normal season, four humans from Go. One-based moves. Use fresh arrows or swipes. The redline fixture supplies the input listeners, outside tracks and inert recipients. Green starts Right 1, Down 10, Left 18. Orange in guest seat 2 starts Left 1, Up 2, Right 5, Up 8, Left 14. Both continue Up 28, Right 36, Down 44, Left 52, Up 60. Other humans follow outside. From 103 Peach takes the apple at (5,0) with Right 109, then Down 112, Left 118, Up 122 and turns every four moves. Both other humans starve on 115.

* Continue Right 76, Down 82, Right 91, Down 92, Down 96, Right 99, Up 102. At (15,17) on the deadline, Up saves the snake at three. The apple gives one point, zero bank, length four next move. On both controls the alarm comes on 37, the warning clears on 102 and stays clear through 139.
* Left 108, Down 114, Right 125, Up 130. Press Up then Left on 140. The engine refuses the dash and turns left at once. The second alarm comes on 140. The head reaches (11,12) on 142. Down 144, Right 148. The spit leaves on 151. On 153 it lies two cells ahead. The snake continues straight over it.
* First refusals on 139 and 141 also keep their lesson. With an extra forward press before Up on 102, that refusal earns it first. The repeat on 140 leaves room for ordinary hunger immediately. No third alarm or extra receipt. The early warning's first visible placement after the crash was Green 72 on either control, Orange 74 on keys and 77 on touch. The new full-mouth warning shows on 142 or, held out until 151, gives the empty-mouth words on release.
* Take the mushroom on 138 instead. A new urgent warning at three preempts the first aim and any simultaneous refusal on both revisions. A new refusal on 139 gets its lesson. This earlier loss is inherited. The new deferred selector covers ordinary starts. The urgent warning still takes the move.

## The banked deadline

From Up 60 take Right 68, Down 79, Left 88, Down 93, Right 98, Up 102. The first mushroom on 92 puts the snake at three, the spit leaves on 101 and the same saving turn on 102 banks 300. Bank and wet lessons queue on 102 and 103. Here Peach turns Right 104 and presses ahead 108 for another apple. The learner takes Right 108, Up 109, Right 118, Down 120, Left 127. At (18,9) the next mushroom drops four to three on 126. The crash warning speaks. Hunger returns on 127, the second alarm, and immediately replaces it with the full-mouth line. With no space on 126, first placement on 127 gives only that urgent line. With no space until the spit on 135, it says “At 3, I need food now.” The log and local live status name the correct player and no line goes to shared speech or earns device credit.

## Readings and limits

Read AGENTS and its imports, other builders, reviewer and both guides, security and input, bugs, game design, tests and shape, teaching entry and handoff, designs 04, 09, 30, 38 and 40. Checked the firstreturn, returnwarn, firstevent, snowmeal, snowsmall, redline, twomouth, firstdash, edgebite, mealjoin and afterspit evidence against the game and engine. Earlier turns hit extra food on the east approach or missed the first press inside the input guard. An earlier straight spit left the board. The final test asserts real refusals, the second crossing, a landed mushroom and a slide.

Real Chatter, synthetic 360 board, memory only, consecutive engine steps and offline Online.tick and Online.apply. Human input on the authoritative board mirrors the guest direction independently. Inert recipients and manual queue advances test eligibility only. No claim about real delivery, fit, reading or comprehension. No board or game edits, renderer, live game, audio, real storage, connections, AI decisions, studies, timing measurements, suites, gates, commit or publication.
