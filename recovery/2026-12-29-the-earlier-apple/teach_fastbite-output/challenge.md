# You can turn onto the apple before you see the spit

Stance: adversarial.

10/10 for this narrow review. No new blocker. All holds remain.

## The decision

“Starving at 3. Eat as soon as the mushroom’s popped out.” explains why the apple stayed under your head. You can steer towards it while the mushroom is still there. The game spits automatically before moving, and the next turn can put you straight onto food. No second button or extra move is implied. A player who waits to see the spit before steering could still miss the fastest bite. I would keep the words. They give a condition for eating and leave the route to the player. They do not teach how to count down the spit. I cannot tell whether a first-time player would infer the earliest turn.

## Fresh fork

Normal season seed 552, four human seats. Use the opening of napturn as Green, or as Pear take Left 1, Up 7, Right 10, Down 19. The other people turn every four moves starting at 5, with Green taking Up 1 and Right 2 when Pear is playing. Green’s own route is Up 1, Right 2, then forward Right and Down on 20. Count the first movement as 1. Both players take the mushroom on 22, turn Left 24 and Down 25. Hunger sounds once on 25.

* Turn Right 30. Before seeing the spit, turn Up 31. The mushroom flies right, the snake goes up and eats the apple at (23,11) on that move. The next turn is Left 32.
* Turn Right 29 instead. You cross that apple with a full mouth, score zero, fruit intact. Down 30 and Left 31 spit and put you at (22,12). Up 32 and Right 33 return to the same apple for score one. Up 34 takes you away from the edge.

Both bites clear hunger on the eating move itself. This season differs from the earlier lean case. The local and copied boards agree on the fruit, score, full cheek, warning state and events.

## Interruptions

Advance the banners manually on 24 through the first warning about your size. Either open hunger on 25 or leave it waiting. On the local board after 29 take a nap, wake through Ready, then use Enter and Keep going. Repeat that pair after 31 on the early route.

* A warning already showing returns on each wake, even after the spit. “As soon as the mushroom’s popped out” can already be satisfied. This is the one place where a player who looked away may have to check the cheek again.
* A waiting warning keeps the stamp from 25. It has changed to “Starving at 3, with nothing to spare. Eat now.” when first opened after 31. Neither line survives a meal in this fork. The alarm does not repeat.
* With help absent, touch Go writes “Go. Tap jumps. Swipe ahead dashes.” once. The separate cue by the head says “Swipe to steer”. An immediate local nap and Ready restore the controls alone after “Awake.” The first swipe turns, the forward swipe on 20 dashes. The keyboard Go says “Go.” with arrows and WASD beside the head. A wake need not call Go again.

## Proof

Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c, tree 540abe9b561eacc56774fbebe7224e378109a5d1. Applying waitspit whole.patch gives 32633ec6b1891f59cbc816f2820ea2dd5628df78. Reversal and reapplication matched. Syntax and scoped whitespace passed. On Node 24.22.3 run node ../teach_fastbite-output/check.mjs from the candidate. All 24 routes passed, two inputs, three positions (local, host, guest), two openings and two paths. Main fails on the two status writes at Go. An exploratory straight continuation past the edge ran into the living harness’s absent finishSnake. Both routes above turn clear.

I reproduced both unchanged scratch failures. Turnback check.mjs 233 and napturn check.mjs --fixed 245 demand the old immediate instruction while the cheek is visibly full, one active and one queued. They conflict with the new mouth distinction. Keep their prior results as evidence. The fruit test shows why returning to the old instruction would be wrong.

Read the brief, AGENTS and imports, other builders, reviewer and both guides, security and input, bugs, tests, shape, game design, teaching entry and handoff, designs 09 and 30 and relevant rules in 04, 38 and 40. Checked waitspit, returnread, turnback, napturn, startwords, twomouth and redline evidence. Relevant game paths include lessons.js 44–75 and 223–224, round.js 135–235, cards.js 8–10 and 102–108, input.js, toasts.js, engine/food.js 126 and 174–182 and engine/step.js 28–42.

Adapted waitspit’s inert receivers, four human seats, actual key and touch listeners, Chatter and memory-only receipts. Guest presses independently mirrored on host, ordinary offline Online.tick and Online.apply. Manual banner advancement proves order and words only. No claim on timing, layout, transport, playback, real devices or comprehension. No game edits, browser, live game, real storage, audio output, AI play, studies, gates, suites, publication or commits.
