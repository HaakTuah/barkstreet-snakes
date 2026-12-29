# A second wet landing still teaches the slide

Stance: adversarial.

**8/10. P1 on goldroom.** The new expiry correctly releases the shield’s place on the reported route. It also erases the sole pending explanation of a slide just as the player is about to make one. All holds remain.

## The lost reading

Game/lessons.js 172–176 captures the first landing forever. Line 330 sets spitWet when the lesson is offered. A later landing by the same player cannot refresh the condition or offer the lesson again. Game/toasts.js 234 skips it even when nothing else needs the place.

Seed 7, normal season, four people from Go. The keyboard witness uses the oldread detour’s steering through move 151, omitting the extra jump presses on 93 and 149 and dash requests on 99 and 140. Leave Peach on the wetread track through 156, then Left 163, Up 175, Right 189, Down 196. No manual advances on this path.

- The mushroom lands at (18,16) on 153. Cross on 155. Up 156, Left 157, Down 158, Right 159 swallows it dry at strength 4.
- Up 160, Left 166. The same player spits again. It lands at (11,10) on 170. Cross on 172. Down 173, Left 176, Up 180, Right 183 swallows it dry on 186 at strength 5.
- Down 192. The next one lands on 197 at (16,18), wet through 202. On 198, head (16,17), the player has an empty mouth and is one cell away. The first pending wet line is about 5168 ms old, within the six seconds allowed. Older hunger and aim lines have expired. On both Green and guest Orange, oldslot writes the wet line to the banner and announcer. Goldroom logs skipped and writes neither. The snake slides on 199, mouth still empty, mushroom still there. No shield competed for this place.

This is the same rule and a fresh cue. Keep the pending offer sensitive to later landings by this player while it waits. Preserve its original age, a single reading and the dry skip. Guest food carries slideUntil but lacks spitBy. The landing event identifies the spitter on both boards.

Rule: docs/design/30-teaching-by-showing.md, Your snake’s voice, How long, and docs/design/40-powers-and-moves.md, You slide over your own.
Job: unforeseen

## Controls and dissent

With the jump and dash requests restored, a manual advance to the wet lesson on 171 also loses the explanation before the second slide on 172. The longer touch path uses one manual advance on 198, since the aiming line came up on 192. These are eligibility checks only.

A separate route goes Up 152, Left 153, Down 154, Right 155, then Right again on 158. That dash lands on (18,16) on the very last protected move. A later start of this turn sequence left too little time between the right presses and only steered. On the successful route an advance to the wet lesson on 158 reads it and the line stays visible on 159. Withhold that advance until 159 and goldroom skips it. On the return route, starting on 159 would call a swallowed mushroom wet on oldslot. Goldroom also skips that one correctly. Engine/food.js 126 and 237 use the move counter before engine/step.js 387 increments it.

Steer Down 154 and Left 156 while Peach turns Left 152, Down 153 and Left 157 alongside the regular inputs. Peach actually swallows the wet mushroom on 157. A manual advance on 158 still teaches the owner, with no mushroom left. This is a weaker cue, but consistent with teaching what just happened. I would keep it. The late start on 159 is again refused.

On oldread’s detour to the first golden apple, oldslot drops shield guidance on Green 192 or Orange 193 with all three offers within six seconds. Goldroom admits it and announces it on touch 238 or keys 244. Both spending and keeping the shield work at the edge on Orange 270 or Green 272. My objection is confined to the later wet windows.

## Reproduction and limits

Run node ../teach_roomread-output/check.mjs from the checkout. Default reproduced 40 goldroom paths. --before passed 40 on oldslot. --fixed requires the lost readings back alongside the boundary and shield checks. It failed first on Green’s keyboard witness with zero readings instead of one. An early trial steering Green down to the edge ended on 167 and continuing Orange right ended on 160. Turning up on 160 gives the shared route above.

Node 24.22.3. Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c, tree 540abe9b561eacc56774fbebe7224e378109a5d1. Oldslot f1a264fb42e0fc2478cc4034416937444be31227. Goldroom c6f92baa350ef0056f3b1534a62a1480ff2f8777. Verified indexed reversals and reapplications, syntax and scoped whitespace. No product edits.

Read AGENTS and imports, other builders, reviewer and both guides, security and input, bugs, tests, code shape, game design, teaching entry and handoff, designs 04, 09, 30, 38 and 40, goldroom, oldread, wetread, nextmeal and redline with the engine, controls, lessons and queue. Reused their inert recipients, memory records, real keyboard and touch listeners, Chatter and offline Online.tick and Online.apply with separate host inputs. No connection, real storage, rendered display, audio output, live game, AI play, studies, timing test, suites, gates, dependency changes, commits or publication. No claim about human reading speed or screen fit.
