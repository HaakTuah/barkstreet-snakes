# Ordinary food and the next move

Stance: adversarial.
Score 7/10. Hold the final increment for the three findings below. Both earlier leaf cases and the stale refusal after a crash are corrected.

## 1. A dash through a meal hides exhaustion

Blocking. In game/lessons.js 182–186 and 201–202, every pickup suppresses the shared stamina lesson. An ordinary apple that leaves both powers unavailable has no competing explanation. The preceding tree gave the shared stamina banner.

At length three, dash right from (8,11) to (10,11). The other snake moves down across (11,11). With an ordinary apple at x9, x10 or both, the stomach has pending growth and the body is still three long. Both powers need more stamina. No banner or bubble explains that. Press jump on the next move and it fizzles for stamina, then the impact ends the round. Turn up instead and live. With gold at x9, alone or alongside a regular apple at x10, both powers are ready. The refill reaches the player and the same jump lands at (12,11) with protection intact.

Use the actual post-meal affordability when no more urgent lesson applies. Keep the golden and special pickup priority.
Rule: docs/design/40-powers-and-moves.md, The plain jump hops islands, The lessons.
Job: asked.

## 2. The key prompt gets the only available place

Blocking. In game/lessons.js 197–200 and 349–351 the routine dash prompt can take the free banner on the very first banking lesson. The guard covers the golden refill only.

A snake of three enters (23,0) as the clock crosses six seconds. A regular apple banks 300. The player has never dashed. With a downward turn queued and an opposing body across the exit, Chatter cannot place the charged lesson. The old tree used the banner to explain banking. The new tree gives only “Your dash is ready: E, Shift, or the key you’re going.” The key description is accurate. Following it kills the snake at three. Crawling also kills it. Jumping down lands safely at (23,2).

Defer the routine key prompt when the first bank explanation needs the space. Leave the prompt eligible. In a control with a clear exit and the apple one move earlier, the key comes on the following move after turning down. A dash then arrives safely at (23,3). No prediction of move safety is needed for the pickup priority change.
Rule: docs/design/30-teaching-by-showing.md, Your snake's voice, How long.
Job: asked.

## 3. The second apple cancels the same bank lesson

Blocking. In game/lessons.js 178 and 206–213, every local pickup ends the previous reading. Eat plain apples at x9 then x10. The first teaches banking, the second raises the bank from 300 to 600. The voice vanishes after one move. There is no replacement or contrary information. Repeat on a second board and both rounds are counted. A third board stays silent. The numeric first-placement count is correct, but the player can lose both reading intervals for no competing message.

Let the still-true bank line finish through a second plain banking meal. Spending the bank and genuine new warnings should still retire it.
Rule: docs/design/30-teaching-by-showing.md, Your snake's voice, How long.
Job: unforeseen.

## Controls and scope

With the leaf at x21 or x22, the player now gets the edge warning before the next press and no overlapping refusal. A straight dash blows up and turning up first survives. A visible or unseen refusal retires on actual impact, including with no placement on the impact move. A jump refused after the stun gets its own explanation. Under shared news a blocked hunger line gives way to the blocked golden refill. Its old callback has no effect and the refill counts only on placement. The real record adapter retained one count under denied writes. No layout, reaction or human understanding claim.

Node 24.22.3. From this staged checkout, default mode reproduces these observations. The earlier control reads only the prior staged lesson file. The optional --fixed mode expects the three differences above and was not run on a repair.

```sh
node ../teach_resttrial-output/check.mjs
git cat-file blob 8428689faf7be7219d68360d195ca3d4e85b827f:game/lessons.js | node ../teach_resttrial-output/check.mjs --prior
```

Both commands passed on staged tree d89819f1348cce667584b108a3e17bb4e5dcaad7. The check adapts the earlier challenge setup with the real banner predicates, player, record load and save, lesson, Chatter and seeded engine logic. It stages positions, round progress, previous minimum-length teaching and a free banner. Those are initial conditions, not a replay from spawn. All turns, presses, pickups, events and outcomes after setup are genuine. Synthetic clock and boxes, inert receivers, fixed human queues only.

The earlier AGENTS and imported instructions, privacy and security rules, review, bug, game, testing and shape guides and teaching and powers sections still apply. For this follow-up I read the supplied rations, refusal, food challenge and stamina reports, relevant tests and the last patch, and checked the named lesson, player, banner, record, Chatter, food, power, engine step and tuning paths. No helper, game edits, live play, real storage, audio, renderer, studies, suites or gates. All holds remain.
