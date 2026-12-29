# Aiming when a turn can save the player

Stance: adversarial.
Score 6/10. Hold the joined proposal. Two regressions against the actual preceding lesson and one remaining case of a locked direction.

## Findings

**Blocking. The only instruction that reaches the corner is a lethal dash prompt.** In game/lessons.js lines 426–428, a free banner can prompt a first dash while the voice is still trying to teach aiming or urgent hunger. The previous mushroom banner returned ahead of that prompt. The new protection for a pending refill or bank does not cover this case.

In corner, start at (22,0) with six segments, moving right at 5,930 simulated ms. The first mushroom at (23,0) leaves three. The second head moves left to (20,1) with its body across the way down. Queue Down. Neither the aim nor, on the hungry board, the urgent warning fits. The banner says “Your dash is ready: E, Shift, or the key you’re going.” Dashing or crawling dies at three. Jumping lands alive at (23,2). The preceding tree actually shows “Bleh! Steer to aim it: it flies straight ahead.” Its key prompt stays unspent through the next step and the successful landing.

The same outcomes hold when the bite is at (22,0), one step before the corner. The prompt first becomes eligible at (23,0). Protect the decision through a pending warning or shot. Checking only the pickup event would still give a lethal prompt a step later.
Job: asked

**Blocking. A past shot prevents current danger and refusal feedback.** In game/lessons.js lines 140–153 a placed aim remains urgent even once the mushroom is gone. In chatter/talk.js lines 309–314 that blocks nonurgent speech. In afterShot a six-segment player shrinks to three. A dash on launch reaches (18,12), exhausting both powers. A second dash is refused, leaving the head at (19,12). By then the shot has vanished into the hole at (20,12). A jump is refused and the player dies. Up saves them at (19,11).

If the danger at three was already taught, the parent gives the stamina lesson and then the refusal. If still unseen the parent gives the crash warning. The integration gives only the aiming explanation in both cases, even with room for the newer line. With aiming already learned the other explanations work again. Keep the reading hold where possible, but allow the critical new event to interrupt once the shot is committed.
Job: asked

**Blocking. One queued turn on waking can already be final.** In game/lessons.js lines 113–118 counting queued turns misses a straight direction queued during a stun. In wake the player moved right, tried Up at the edge, and crashed at (11,0). The stored facing is Up but the neck remains at (10,0). Queue Right while stunned at tick 7. At tick 8 the first available side opens with one entry and one move left. The explanation logs and counts. Left reverses into the neck and is rejected, while Down appends after Right. The shot leaves (12,0) before the correction. The opponent keeps seven. Down a tick earlier replaces Right during stun and sends the shot from (11,1) to (11,5), reducing seven to three. Check actual replaceability under game/input.js lines 25–53 when the final entry falls on the last available step. Preserve normal one-turn reversals.
Job: asked

## A saving reply that works

In rescue the second player is hit on a refused dash and falls to three. A full mouth passes the apple at (17,9). When hungry, the urgent warning wins over reply and refusal. Down on move 16 positions the reply. Left on move 18, the starvation deadline, lets the strength-five shot fly down first and collects food at (21,11). The opponent falls from eight to three. Up on move 16 starves. Putting food straight ahead instead stops the shot and still saves the player. Gold restores the jump, ordinary food leaves it unavailable. A previously blocked hunger receipt cannot count or speak after the meal. With shared news still up the refill reaches the voice. Without hunger the tiredness line gives way to the reply.

## Evidence

Ran from the staged checkout under Node 24.22.3. Both commands passed. The default asserts observed defects. The optional --fixed mode expects the three conflicts to be resolved and is intended for the next revision.

    node ../teach_shottrial-output/check.mjs
    git cat-file blob a42426df4c846b70c6fe1bff4bc7e5190269673e:game/lessons.js | node ../teach_shottrial-output/check.mjs --prior

The parent run covers both corner timings, hunger levels and all three actions, plus afterShot. It uses the same other files. The joined run adds wake and rescue. The first-fit cases use real reservations, simulated head centers and a 182 by 40 box on a 360 square. Only the blocked rescue variants reserve the entire board. The selector, queue, shared banner and input functions are real. A ring predicate is inert. No claim about rendered geometry, reaction time or actual comprehension.

Verified the clean staged starting tree and each requested intermediate tree through 09b8686d. Adapted the supplied shot fixture. Read the rations2, rests2, spit2 and shotjoin reports and checks, rests2 control and the relevant lesson, input, banner, voice and engine passages with the earlier AGENTS, imports, privacy, security, reviewer, game, bug, test, shape, copy and design readings. No game edits, suites, gates, browser, rendering, audio, live storage, network play, AI decisions or timing study. All holds remain.
