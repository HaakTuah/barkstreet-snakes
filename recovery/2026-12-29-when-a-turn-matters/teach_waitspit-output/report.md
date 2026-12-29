# When the mushroom pops out

Standalone opening and pause proposal, teaching entry 4 step 3. All holds remain.

| Revision | Tree |
| --- | --- |
| main 626653aed2edf3842c4e19ae5f5fdf1189582b7c | 540abe9b561eacc56774fbebe7224e378109a5d1 |
| turnback whole.patch on main | ca5e59bd07dec294f23df76925afaac042671c52 |
| fix.patch on turnback, or whole.patch on main | 32633ec6b1891f59cbc816f2820ea2dd5628df78 |

## The decision

“Starving at 3. Eat as soon as the mushroom’s popped out.”

The mushroom pops out on its own before movement. An apple on that move can feed you. The wording names the mushroom and asks for no spit control. It promises neither enough time to spit nor an apple. “As soon as” includes that move and still applies if you missed it. The completed condition is deliberate. A player who has already spat can eat straight away.

Cause. The urgent warning considered size alone. At three, “Eat now” can order the impossible. The new line is for a full cheek only. A waiting warning follows the cheek on every move, keeping its place and age. First shown on the spit or later, it still says “Starving at 3, with nothing to spare. Eat now.” A line already showing gets its original reading turn across the spit. It neither restarts nor speaks again there. A nap restores what was showing, so someone waking after the spit can hear the completed condition again. Whether a learner understands that it is already met remains a judgment. A fresh presentation of a waiting line on that wake uses the free-mouth wording.

Siblings. The same selector covers hunger beginning while full, becoming full during a warning and changing size while it lasts. Only an ordinary line stays ordinary through another check at four. The first crash and death, first aiming lesson, ordinary hunger, opening and wake rules, picker, sounds and timers stand. No new state, personal field, storage, transfer, global, control or rule. Increment in game/lessons.js alone. The second string is in the same Hunger row. The two game files in the combined patch include the earlier opening and pause proposals only.

What let it through. Checking the warning’s size, status and alarm alone missed an intact apple under the head. The earlier two-episode play caught that. The new fork holds everything else fixed and turns once to get that apple back.

## Play

Use seed 9, naturally lean, with four humans, visible help, keyboard arrows or touch swipes. Count the first movement as 1. Local Green takes Play then Go. In a pair choose host Green or guest Pear for the route. Other seats rotate every second move from 3, clockwise except the fourth seat which rotates counterclockwise.

- Green turns Down 9, Left 15, Up 19, Right 23 and Down 27. Pear turns Left 1, Down 8, Left 14, Up 18, Right 24 and Down 28, then dashes with Down 32.
- Continue Right 36, Down 40, Left 42, Down 53, Right 54, Up 57, Left 59 and Down 68. The first hunger warning at 37 clears on growth at 58. It returns at 64. A mushroom at (2,15) on 65 shrinks the player from four to three.
- Direct. Right 73, Up 74 and Right 75. You spit and eat the apple at (1,19) on 74. Growth clears the warning on 75.
- New fork. Right 72, Down 73, Left 74. The apple at (1,19) stayed put as you crossed it on 72. You spat on 74. Turn Up 75 then Right 76 and you eat the same apple for score two. Down 75 then Right 76 instead leaves it intact and you at (1,21) with score one.

Advance banner callbacks after 11, 32, 38, also 40 for Pear, 58 and also 61 for Green. Advance the fresh warning at 64, 73 or 74. The active warning changes on swallowing. If waiting when swallowed it changes in place, still stamped at 64. If first opened on 74 its words are for the empty mouth on both successful and missed approaches. Each selected seat asks for hunger sound on 37 and 64. The observer asks on 37 alone. No new hold at spit.

In local play take the Up fork. Open at 73 or 75. Interrupt at 74 with a nap and wake through Ready or Enter and Keep going by P or the secondary button. The earlier opening returns with the mushroom wording and a fresh reading turn. The later one first shows “Eat now” with the old wait stamp. The apple can be eaten on 76 either way.

## Reproduction

Node 24.22.3, from the proposed checkout. Keep the existing checks untouched. Run failures separately.

```sh
git apply --reverse --index ../teach_waitspit-output/fix.patch
git write-tree
node ../teach_waitspit-output/check.mjs --before
node ../teach_returnread-output/check.mjs
node ../teach_returnread-output/check.mjs --fixed
node ../teach_waitspit-output/check.mjs
git apply --index ../teach_waitspit-output/fix.patch
git write-tree
git apply --reverse --index ../teach_waitspit-output/whole.patch
git write-tree
git apply --index ../teach_waitspit-output/whole.patch
git write-tree
git diff --cached --check HEAD -- game/lessons.js game/round.js
git diff --quiet -- game/lessons.js game/round.js
node --check game/lessons.js
node --check game/round.js
node --check ../teach_waitspit-output/check.mjs
node ../teach_waitspit-output/check.mjs
node ../teach_returnread-output/check.mjs --fixed
node ../teach_turnback-output/check.mjs
node ../teach_napturn-output/check.mjs --fixed
node ../teach_readyagain-output/check.mjs
node ../teach_napread-output/check.mjs --fixed
node ../teach_keepgoing-output/check.mjs
node ../teach_startread-output/check.mjs --fixed
node ../teach_startwords-output/check.mjs
```

The parent reproduced returnread, failed its strict mode for ordering immediate eating and failed my new fork at the same order. The candidate passed returnread strict across 128 routes and four full queues. Readyagain, napread strict, keepgoing, startread strict and startwords passed both before and after.

### Previous expectations

Both original checks below passed on turnback. On this candidate both fail. Neither was edited.

- Turnback at 233 expects the free-mouth urgent line on shrinking from four to three with a mushroom. It assumes one urgent string at three irrespective of mouth state. Its first failure is on the newly full cheek. The same assumption occurs in its waiting list.
- Napturn strict at 245 expects the empty-mouth string third or second in the waiting list on seed 552, move 25. At that point the mouth has been full since move 22. The spit and apple occur together on 31.

My check passed 44 apple paths, all 36 turnback routes and the 16 napturn returns and four paired controls on each tree, in --before mode on the parent and default mode on the candidate. Both patch round trips, scoped whitespace, working files against the index and syntax passed.

I used the same turns and checks for queue order, age, alarm, hold, banner history, status, control use, stamina and fresh hunger, with explicit words for each mouth state. An initial run of the napturn cases used the seeded picker from turnback. It gave “Getting peckish…” instead of the original test’s first choice. I restored napturn’s first-choice fixture for those cases only. An earlier route with Right 72 and Up 74 reached a death and then the living fixture’s missing finishSnake. The new fork uses Down 73 and Left 74, with no edited play state.

## Readings taken and limits

Read the teaching brief, AGENTS and imports, other builders, builder guides, security, input, bugs, tests, code shape, game design and screen guidance, teaching entry, handoff 249–275, designs 09 and 30, relevant hunger, food, act and mushroom rules of 04, 38 and 40. Consulted the named opening and pause evidence plus afterspit and twomouth. The latter show why another move of delay can matter. No meal patch applied. Checked the controller, banner, lesson, player, tick, food, card excerpts and guest paths.

Adapted the returnread recipients. Real keyboard and touch listeners, actual game and Chatter with inert display and sound recipients, empty Chatter log and memory-only teaching receipts. Guest turns are mirrored independently on the host. Offline Online.tick and Online.apply use ordinary gameplay. Manual transitions establish text, order, eligibility and scheduled hold values. They establish no delivery, timing, layout, actual phone fit or comprehension. The new wording is 56 characters. The inherited first Go status still has its countdown cue and two instruction sentences.

No live game, browser, renderer, UI, audio output, real storage, AI decisions, network play, studies, suites, gates, commits or publication.
