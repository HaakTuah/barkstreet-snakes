# The jump over Peach

Stance: adversarial.

**8/10. P1 against a claim of useful jump teaching before the saving press.** No change to holds. There is a real priority conflict on the authored route. I cannot sign off on the jump there. I also cannot recommend cutting an active injury warning on the evidence here.

## What the player gets

On all four authored replays, after move 154 the snake faces right at (17,16) with three segments. Peach is at (19,16). The jump can be paid for. The first attempt from 149 expired with leapArmed 153. The bubble, personal live line and latest log entry still say “At 3, I must eat once I’ve spat.” The line first appeared on 142 and remains through a safe landing on 158. The snake did spit on 151. The words still describe the need for food, but give no reason to press again. No jump expiry, aim or wet explanation was credited. Only shared stamina and ordinary hunger have device credit.

Hunger sounded on 37 and 140. The earlier attempt from 93 expired at 98 under “At 3, I need food now.” A jump really was unaffordable then after dashing at 96. At 102 the saving meal cleared hunger. At 140 the new ordinary warning won over the dash refusal. Swallowing the mushroom on 142 took the snake to three as it needed food. The first aim opportunity then lost to the full-mouth warning. The shot landed on 153 and remained the learner’s wet mushroom on 155.

In game/lessons.js 418–427 and 1218–1222 an already placed full-mouth warning may finish after the spit. At 1372–1398 active meal danger reserves the voice before nearby wet or jump advice. Independently 548–557 disallows mushroom advice at three while hungry and 1001–1015 rejects a jump lesson during any hunger warning. The 154 opportunity is tied to that move at 1061–1072. Reclaiming an expired banner slot cannot resolve this. The old wetread admission problem and the current lack of instruction have different causes.

Rule: docs/design/30-teaching-by-showing.md, Your snake’s voice, How long, and docs/design/40-powers-and-moves.md, The plain jump hops islands
Job: asked

## When the choice matters

With the same first jump press on 149 and the same Peach turns throughout, press again on 155 or 156 to launch on 156 and land on (21,16) on 158. The 155 branch slides over the wet mushroom at (18,16). Omit the press and Peach kills the learner on 156. **One move earlier is dangerous.** A second press on 154 still pairs with the old press, launches immediately and comes down on Peach on 157. A single late attempt on 150 expires before the hurdle and dies on 156. One on 151 reaches it and succeeds. Here 155 is a saving choice, with another chance on 156. A prompt to jump immediately while still armed could be fatal.

## Separate controls

All controls below use jump 149 then 155. The authored pair above stays unchanged.

* Avoid only the mushroom. At four, ordinary hunger occupies the voice. No urgent meal danger, still no jump line.
* Take a second meal and keep the mushroom. The refused dash on 140 speaks. First aim on 142 interrupts it. Urgent hunger then takes over on 143 for Orange or 144 for Green. Still no wet or jump line.
* Take the second meal and avoid the mushroom. At five, with no hunger or injury blocking the jump and jumpReady true, “I needed more stamina to dash.” from 140 still occupies the voice on 154. Omit only the extra Up before Left on 140 and “Too soon. My jump waits 5 moves.” appears on 154 with one receipt. See chatter/talk.js 313–320 and game/lessons.js 1061–1072. The refusal is true about an older choice. The expired jump is the new choice. This does not prove a lethal crash at five or that anybody could read and react in time.

## Reproduce

Node 24.22.3 from the checkout. Run node ../teach_jumpnow-output/check.mjs for observed behavior. Add --trace for decisions. Add --fixed for the stronger challenge requiring the current expiry line, log, live words and credit on 154 whenever 149 has expired. That challenge maintains earlier warning, aim, refusal, alarm and actual movement checks. It does not authorize weakening those priorities or establish that a different design could never meet the need.

Use wetread's unmodified listener and move sequence via nextmeal and redline with their normal callbacks, 360-unit inert board and fresh memory records. Same normal season, seed 7, four humans, original rules setup act pins and real Go. No forced placement block or queue drain. Green local uses Right 1, Down 10, Left 18. Orange guest uses Left 1, Up 2, Right 5, Up 8, Left 14. Both continue Up 28, Right 36, Down 44, Left 52, Up 60, Right 76, Down 82, Right 91, Down 92, jump 93, Down 96, Down then Right 99, Up 102, Left 108, Down 114, Right 125, Up 130, Up then Left 140, Down 144, Right 148, jump 149. Add the chosen final press. Arrows and Space or swipes and taps. Others follow the original outside tracks, Peach from 103 only Right 109, Down 112, Left 118, Up 122, Right 125, Down 142, Right 155, Down 156.

For the extra meal replace the turns between 102 and 140. Green turns Right 106, Down 111, Left 120, Up 128, Right 134, Up 136 for food (20,22) on 119. Orange turns Right 104, Down 112, Left 119, Up 129, Right 135, Up 136 for food (23,22) on 118. For mushroom avoidance replace Down 144 with Down 142, Left 143 and Down 145.

## Verification

Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Reversing the indexed whole patch restored tree 540abe9b561eacc56774fbebe7224e378109a5d1. Reapplying restored 40ce28d2ad1065ace2c2dcee73861c8f6d53f2db. Scoped whitespace and index agreement, allowed gameplay script syntax on both trees and replay syntax passed.

Read AGENTS and imports, other builders, reviewer and guides, security and input, bugs, tests, shape, game design, voice, teaching entry and handoff, designs 04, 30, 38 and 40, the named replay evidence and relevant input, lesson, Chatter, movement and queue paths. Real offline Online.tick and Online.apply. Inert recipients and game-step callbacks cannot establish actual layout, perception, reaction or transport. No product edits, live game, rendering, sound, persistent storage, network play, AI decisions, timing tests, suites, gates, commits or publication.

Observed replay passed 40 paths. The stronger --fixed challenge failed 24 of 28 eligible decisions, including all 12 with the unchanged route to 154 and a later jump on 155, 156 or none. Four clear controls passed. The remaining 12 paths are the earlier double press or an unexpired attempt on 154.

During drafting, an unset trial death flag failed a count assertion until made explicit. The 154 jump exposed the fatal landing on 157. An initial extra-meal detour turning Up 138 hit the repeated-turn guard on 140. Green’s second meal was absent on Orange’s board. Reaching Orange’s fruit on 116 already brought back hunger by the first aim. The stated controls reach it on 118 instead and keep the 140 refusal. Those changes apply to the comparison controls only.
