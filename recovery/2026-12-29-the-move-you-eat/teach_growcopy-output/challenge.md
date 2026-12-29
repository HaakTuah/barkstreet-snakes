# Who gets the apple lesson

Stance: adversarial.

Score for this case 8/10. One blocker. All holds stand.

## P1 · The guest spends a round’s warning on the bite and can miss the bank lesson

In game/lessons.js 43–47, 388–404, 618–640 and 1268–1276, the guest treats an apple bite as an opportunity to explain crashes. The guest’s bubble, log and live status say “At 3, a crash knocks me out.” The first successful placement marks atThree for this round only. When the player still has a bank lesson to learn, that displaces “I save extra stamina from food.” Locally the bank lesson wins and gets one device credit. A returning learner who has seen it twice gets silence locally. Both screens correctly stop asking for food.

A successful ordinary next move adds the fourth segment. A guest who keeps the extra stamina then sees the bank lesson one move late. Press ahead to dash instead and that first chance is lost. Both spend all 300 extra stamina and hear “My jump and dash share stamina.” Only the local device has logged and credited the bank lesson. The guest could still earn it on a future meal. On another route a mushroom reduces both back to three after they grow. With aiming already learned, only the local player gets the crash warning then. The guest’s log retains the warning from two moves earlier. No device credit is charged for that warning.

Rule: docs/design/30-teaching-by-showing.md 178–184, How long and How often. What you just got takes over.
Job: asked

## The warning can be true and useful

An apple buys time against hunger. It leaves growth pending. engine/food.js 174–182 and engine/step.js 282, 317–348 resolve the next crash at the existing length before a successful move can grow the snake. Eat on the right edge, then keep going and both engines report a fatal edge collision at minimum length. Turn Down instead and both reach four. The guest’s warning names a real danger there, which the local learner misses. This is a conditional rule, never a prediction that the player will crash. At the central apple, simply continuing is safe.

I would apply the existing pickup priority on both screens. The edge case is a reason to consider the priority itself separately. Expecting empty status for every guest on every meal would wrongly reject a first bank lesson and overlooks this real risk. No first-crash or death teaching was exercised or changed.

## What lessons can use

Both players’ copies agree on the body, score, meal reserve, next hunger deadline and bank. At the bite the local and authoritative snakes have grow 1 and ateTick 113, while the guest still has its initial 0 and −1. engine/core.js 68 and 189–202 already distinguish what a guest knows. After ordinary tick and apply, the guest’s own eat event names that apple and square. game/lessons.js 133–151, 191–210 already reads it as move.meal and records the player’s banked meal. That personal event is enough to honor the pickup on the bite. A different player’s meal and a mushroom must leave their own rules intact. One event alone cannot establish how much growth remains on later moves. No reason here to alter copying, derive meals from the clock or predict future movement.

## Reproduction

Node 24.22.3 from the candidate root. Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c plus clearturn2 whole.patch produced e81e548f1e74a1d210707ebca395fc45863a20e7. Syntax and the default check.mjs passed all 24 paired cases. The same check with --fixed requires the current local priority for both. It failed as expected on the central bite at 114, with guest atThree true and zero bank credit instead of one.

Use the small normal-season board at tick 100 and the initial hunger deadline. Two humans head up. Turn Right at (10,8) on 112 to eat at (12,8) on 114, exactly when hunger would otherwise take the snake. The other human also eats. The control ends at 113 with only the other human eating and the learner still asking for food. A first control that missed the deadline entirely ended in starvation, so the earlier control isolates the other meal. Continue straight for growth. On the separate shrink route eat the mushroom at (14,8) on 116 and check the line again on 117. On the dash route start at (8,18), turn Right on 110 and press Right again on 114, outside the repeat-turn guard. Dash to (14,8) on 115. For the edge move the learner’s column to 21 and the apple to 23. Stop straight at the engine verdict. Check the alternative turn through growth.

Each route runs with keys and swipes, with the bank rule new and already taught twice. Only the shrink route assumes the aim lesson already learned. The check adapts rivalspace’s inert recipients, uses the actual input listeners, independent human boards, ordinary offline tick and apply, Chatter and the records module’s in-memory fallback. It checks visible placement in synthetic boxes, attribution, live words, history and credit. No claim about real device fit, perception, network behavior or frequency.

Read the instructions and imports, other builders, reviewer and both guides, security and input rules, bugs, game design, tests and code shape, the teaching entry and handoff, designs 04, 09 and 30. Compared the rivalspace case with earlier meal and hunger checks and the relevant input, lesson, placement, meal, growth, crash and guest paths. No game edits, runtime services, rendering, audio, real storage, AI decisions, studies, suites, gates or commits.
