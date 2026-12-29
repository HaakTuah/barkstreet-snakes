# The apple is still there

Stance: adversarial.

8/10. One blocking finding on the standalone opening and pause proposal. All holds remain.

## P1 · The new warning tells you to eat with a full mouth

In game/lessons.js 44–46, 60 and 64–65, the switch to three segments upgrades both a waiting warning and one already showing. Line 221 ends “Eat now.” With the mushroom in your cheek you cannot. This wording was already present for players first warned at three. The change now gives that order to players warned at four who then shrink, including on return from a nap. On the parent both episodes in the route below retain ordinary advice.

The head crosses an apple twice on each of two separate hunger episodes. The first crossing of each leaves the meal intact. A player waking on that line has no reason to expect turning back to work. The second time even the aiming lesson waits behind hunger. A beginner could reasonably keep going and miss both meals.

Keep the urgency and the size. Give an action that works with the mouth full. Mentioning that you can eat once you spit would explain why to come back. With an empty mouth, including first display on the spit itself, avoid suggesting another wait. A general instruction to find food fast would avoid the impossible command but leave that first crossing unexplained. That distinction is a judgment. The earlier afterspit experiment shows why an extra move of delay matters. It concerns a separate proposal.

Rule: core/kinds/game/game-design.md, No rule untaught. See docs/design/40-powers-and-moves.md, Swallow, keep moving and Aim by steering.
Job: asked.

## Play

Seed 9, naturally lean, four human seats with help visible. Count the first movement as 1. On the local board use Play and Go. On a paired board choose one seat for the route. The other humans turn once every two moves beginning on 3, clockwise except the fourth seat which turns counterclockwise.

- Local or host Green turns Down 9, Left 15, Up 19, Right 23, Down 27.
- Guest Pear turns Left 1, Down 8, Left 14, Up 18, Right 24, Down 28 and presses Down again on 32 to dash.
- Continue Right 36, Down 40, Left 42, Down 53, Right 54, Up 57, Left 59 and Down 68.
- To cross early and come back, turn Right 72, Down 73, Right 74, Up 75 and Left 76. To arrive on the spit itself, keep going through 72 and turn Right 73, Up 74 and Right 75.

| What happens | First | Second |
| --- | --- | --- |
| Ordinary alarm at four | 37 | 64 |
| Mushroom, four to three | 44 at (14,16) | 65 at (2,15) |
| Apple intact under head, no food gained | 49 at (9,16) | 72 at (1,19) on the loop |
| Spit | 53 | 74 |
| Same fruit eaten | 57 | 76 on the loop, 74 on direct approach |
| Growth to four clears hunger | 58 | 77 on the loop, 75 on direct approach |

Advance banner callbacks manually after moves 11, 32, 38 and also 40 for the guest. Advance again at 58 and also 61 for Green. Advance the fresh warning at 64, 65, 72 or 74. On the local board interrupt after 63, 64 or 65, after that move's advance if any. Either nap and wake through Ready or ask to start over with Enter and keep going with P or the secondary button. A regular wake manually completes the beat and advances its saved banner. The paired routes continue without a pause, as the game requires.

- With the warning active before shrinking, both visual text and status change on 65. A nap then brings those words right back. When waiting instead, it keeps its age and gets the same words when opened while full. When first opened at 74 the mouth is free. The apple can already be eaten.
- A lean meal at three leaves the engine warning on the bite, then it clears on growth. The queue and early fades now follow that change, and the first episode cannot take the second's place. Each chosen seat requests both alarms. Its paired observer requests only the first.
- For the queue limit take the local loop with a tap or Space before move 58 and no advances from 38 until 63 or 64. The first warning leaves, with wet, banked stamina and Nothing waiting by 63. Advance to wet on 63 and the new warning queues on 64. Advance just after 64 instead and the new warning has already been dropped. Nap and wake on 64. At 72 advance past wet, banked and Nothing. In the first case the urgent line comes next, in the second the aiming lesson does. Both runs requested one alarm per episode. The three-lesson limit explains this difference. It is separate from the actionable wording defect.

## Reproduction

Node 24.22.3. Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c, tree 540abe9b561eacc56774fbebe7224e378109a5d1. Readyagain parent 4ddbe6a94e2ce3ae1ac9d7021d384ec523382766. Turnback candidate ca5e59bd07dec294f23df76925afaac042671c52. Start on the candidate. Both patch round trips, syntax and scoped whitespace passed.

```sh
git apply --reverse --index ../teach_turnback-output/whole.patch
git write-tree
git apply --index ../teach_readyagain-output/whole.patch
git write-tree
node ../teach_returnread-output/check.mjs --parent
node ../teach_turnback-output/check.mjs --before
node ../teach_napturn-output/check.mjs
git apply --reverse --index ../teach_readyagain-output/whole.patch
git write-tree
git apply --index ../teach_turnback-output/whole.patch
git write-tree
git diff --cached --check HEAD -- game/round.js game/lessons.js game/toasts.js
git diff --quiet -- game/round.js game/lessons.js game/toasts.js
node --check game/round.js
node --check game/lessons.js
node --check game/toasts.js
node --check ../teach_returnread-output/check.mjs
node ../teach_turnback-output/check.mjs
node ../teach_napturn-output/check.mjs --fixed
node ../teach_readyagain-output/check.mjs
node ../teach_napread-output/check.mjs --fixed
node ../teach_keepgoing-output/check.mjs
node ../teach_startread-output/check.mjs --fixed
node ../teach_startwords-output/check.mjs
node ../teach_returnread-output/check.mjs
node ../teach_returnread-output/check.mjs --fixed
```

128 parent routes, 128 candidate routes and four candidate queue cases reproduced. The earlier applicable checks passed unchanged. The last command fails intentionally on the candidate after checking both seats and both inputs. It looks for size and hunger wording and rejects immediate eating while full or an instruction to wait when free. This word check cannot prove clarity or catch every paraphrase. Read the actual words as well.

An initial return on 53 left the next fruit too far from the second mushroom. A later turn on 53 put the spat mushroom in reach on 65. Taking the earlier guest route unchanged meant the fourth seat intercepted the spit. A longer route ran into a crash and then an absent first-out helper, outside the living fixture. Adjusting the first circuit and dashing on 32 synchronized both paths without editing the game state.

## Readings taken and limits

Read the worker brief, AGENTS and imports, other builders, reviewer role and both guides, security and input, bugs, tests, code shape, game design and screen guidance, teaching entry and handoff 249–275, designs 09 and 30 and relevant rules of 04, 38 and 40. Checked the named patches, turnback, readyagain, napturn and afterspit evidence, controller, lessons, banners, input, hunger, food and step paths and the permitted card excerpts. No new markup or personal data boundary in this change.

Adapted turnback's inert recipients. Real listeners and Chatter, in-memory records, empty log and receipts. Online.tick and Online.apply ran offline with the guest's turns independently mirrored on the host. Manual callback placement demonstrates order and eligibility. No claim about elapsed time, screen layout, delivered speech or actual learner comprehension. No live game, real storage, UI, rendering, audio output, network play, AI decisions, suite, gate, commit, product edit outside the requested patch applications or publication.
