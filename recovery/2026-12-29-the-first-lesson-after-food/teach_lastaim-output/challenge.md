# Last turn before a mushroom shot

Stance: adversarial.
Score 7/10. Hold.

## Blocking P1. The guest spends the first lesson after steering has closed

In game/lessons.js lines 469–479, canAim consults the snake’s queue. On the guest board that queue is empty even when two turns remain. The guest already has both in guestTurns, maintained by heardTurn and followTurn at lines 921–954. Chatter uses them for placement at chatter/talk.js lines 415 and 482. The eligibility decision misses them. As a result, first placement at lines 500–515 shows, logs, announces and counts the lesson after the player has lost the last chance to change the shot. A reply also consumes this round’s ordinary aiming reminder at game/lessons.js line 523.

On a clear approach near the top edge the learner takes a mushroom at (7,2). In the reply case the other player eats it at (8,10) and hits the learner at (6,2). The learner turns up then right. The first available place for the bubble is on the left at (13,1) with one move left, at tick 8 or 17 respectively. The other head is at (12,4) and advances to (13,4). Its route is fixed across all steering choices.

* With Up then Right queued, Down appends behind them. With or without Down the shot launches up from (13,0) and misses. The target keeps seven segments, or eight for the return. The local player gets no credit. The guest gets a first lesson and a saved count in all 16 such cases.
* With only Up queued, Down replaces it. Without correction the shot still misses. With correction the launch moves to (13,2), hits the other head at (13,4) and leaves three segments. Both players can learn here. With no queue, Down also changes a miss into a hit.
* Move the same action five rows down and the line can start immediately. It stays readable through launch, even if the player then commits both turns. Both players receive a single log entry and a single count.

Use the remaining guest turns when the ordinary queue is empty, checking again on first placement. Preserve the last-turn replacement in game/input.js lines 42–58 and the reading allowance for a line already shown in game/lessons.js lines 515–519. The engine launches before consuming turns at engine/step.js lines 42 and 80–86. No steering or gameplay change is needed.

Rule: docs/design/40-powers-and-moves.md, Mushrooms come back up, Aim by steering. See also docs/design/30-teaching-by-showing.md, Your snake’s voice, How long.
Job: asked

## Verification

Applied the supplied whole.patch on 626653ae and verified tree 6e267d964f0ce34a078041285f14d8472e00f895. Node 24.22.3 from that checkout ran node ../teach_lastaim-output/check.mjs. It passed 64 paired replays, asserting the 16 extra guest credits. With --fixed the strict run failed at the first locked guest placement on tick 8. The strict run expects zero extra credits and keeps the correction, early reading and actual hit checks.

Each pair uses two human players, real keyboard or touch listeners, offline tick and apply, an independently steered target, engine shot events, real Chatter with chatter off and inert recipients. Input is also tested between announcement and the first layout with room. Each pending guest queue is compared with the engine. The synthetic 360 square uses head centers and a 182 by 40 box with ordinary reservations, no added blockers. Physical fit, reading speed and network behavior are outside this check.

Read AGENTS and imports, other builders, reviewer and both review guides, security and input rules, bugs, tests, game design, voice and copy, teaching entry 4 and its handoff, design 30 and relevant passages in designs 04, 38 and 40. Checked the earlier aiming challenge, clearturn2 fixture and blizzard report and relevant input, lesson, speech, engine and board-copy paths. No game edits, suites, gate, real storage, browser, live connection or publication. All holds remain.
