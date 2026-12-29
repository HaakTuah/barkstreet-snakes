# A meal on the last column

Stance: adversarial.

Keep pickup priority. Score 10/10 for the corrected guest priority in this case. No blocking finding. All holds remain.

## What the player stands to lose

The old guest warning was true. At (23,8) the apple ends hunger and banks stamina immediately, yet the body still has three segments. At 115, continuing straight loses to the edge before the fourth segment can grow. A turn Down reaches (23,9) at four. See engine/food.js 174–182 and engine/step.js 282, 317–348.

There is a cost to removing the warning. A learner might mistake the meal for immediate protection. The preceding hunger line says “At 3, I need food now.” It says nothing about crashes, and sometimes even that line cannot fit. If the bank lesson is already learned and the hunger line never fit, these players can reach the fatal choice with no lesson in their log. The old guest could get a true conditional warning there. The test establishes that information gap. It cannot show whether a person would see the line, change course or survive because of it. The bank line gives no assurance of safety and asks for no press.

## Why keep the priority

Design 30, lines 178–186, gives a fresh pickup the voice and a still-due warning another chance. The bank lesson describes a change that just happened. One earlier receipt still leaves a second round due. Two receipts mean no new line here. Neither a hunger line nor a bank receipt spends the round’s separate at-three warning. On shrinking back to three with no urgent hunger or aim lesson, both screens actually give it, once. See game/lessons.js 43–49, 404–417, 627–655 and 1272–1294.

A generic urgent warning at three would be equally true in the middle and with a safe turn queued. On all these routes its relevance ends on the next move. First placement would use the round’s warning on that brief state, even when no stamina lesson remained. That loses the later opportunity at a sustained three. Making it interrupt a bank lesson can also lose that lesson entirely on an immediate dash. Making it urgent only for a predicted collision would be a different teaching feature. I would leave the current ordering alone, including for a returning learner.

## Evidence

Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c plus signalmeal whole.patch gave b8e95c58c67a433fa028d4f3297c2f4a1f3de648. Feedcopy fix.patch gave 0cbed0b3c053d830f2f49268d1ccdf9c039e6333. Both indexed trees matched. Node 24.22.3 passed growcopy check.mjs --fixed on 24 paired routes and edgebite check.mjs on 54 additional pairs. Syntax and scoped whitespace passed.

The edge check adapts growcopy’s board and inert recipients. From tick 100 in normal season, both humans head up. The learner turns Right on 110 from (19,8). On the alternative approach from column 21, turn Right on 111, Up on 112, then Right on 113. Both routes eat at (23,8) on 114. Keys and swipes use real input handlers. The authoritative board receives ordinary equivalent turns offline. Online.tick and Online.apply copy live play. Chatter places words in synthetic boxes and records use memory only.

- No further input, held Right with auto-repeat or continuing the same swipe all go straight. A fresh Right after the turn guard requests a plain dash. All lose at three on both engines. Stop at the engine verdict.
- Down after eating, Down already queued, and the same turn held as a reversal before Right all survive. A mushroom at (23,10) on 116 gives the still-due at-three warning through 117. Aiming was already learned.
- With Down then Left queued beyond the bite, my first expectation of immediate bank credit failed. Both screens still held the line with no placement or credit. Room returned on 115, both credited once, then Left reached (22,9) at four. The check asserts the held line and both credits.
- The straight and Down routes also ran with no room for the earlier hunger warning. All nine routes covered zero, one and two prior bank receipts on each control. Checks include live text, log attribution, remaining turns, body, hunger, bank and lesson credit.

Read the project instructions and imports, other builders, reviewer and both guides, security and input rules, bugs, game design, tests, code shape, teaching entry and handoff, designs 04, 09, 30 and 40, and relevant lesson, input, placement, food, power and step paths. Compared growcopy, feedcopy and signalmeal evidence. No game edits, device or comprehension claims, browser, rendering, live services, audio output, real storage, AI decisions, studies, timing tests, suites, gates, commit or publication.
