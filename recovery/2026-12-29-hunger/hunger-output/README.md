# Hunger lessons after a meal

## Reproduce

Use Node 24.22.3 and a disposable checkout of 626653aed2edf3842c4e19ae5f5fdf1189582b7c.
Place this directory beside the checkout under the name hunger-output.
Run from the checkout root. The first command exits 1 with four failed cases and one passing control.

```sh
node ../hunger-output/independent.mjs
git apply --check ../hunger-output/hunger.patch
git apply ../hunger-output/hunger.patch
node ../hunger-output/independent.mjs
git diff --check
```

The candidate changes only game/lessons.js. The final script exited 0 with all five cases passing.
Forward and reverse patch checks and git diff --check passed. No baseline or suite changes are part of the proposal.

## What failed

Design 30, lines 39–40 and 50–53, calls for hunger warnings when hunger returns and for obsolete
lessons to be skipped or faded. On the base, game/lessons.js lines 77–79 checked hunger when creating
the lesson. Its later validity check asked only whether the player was alive. The HUD already reads
Engine.hungerWarning, and the nearby wrap and minimum-length lessons recheck their conditions.
The existing hunger rules case tests the engine. The input cases list the lesson texts. Neither of
those checks establishes continued validity when food is eaten during the wait or hold.

The candidate keeps the check between wrap and minimum-length news. Lessons.warnHunger handles
the warning, its reset and the banner predicate together, shortening Lessons.news. It rechecks life
and the current engine warning. Only text that specifically says “at 3” requires the snake still to
be at its minimum. A fresh warning can start before an older lesson reaches the front.
The existing queue and fade handlers decide when to evaluate this predicate. A waiting lesson
occupies its normal slot until then. A still-true warning with valid wording remains eligible.
No changes to engine state transitions, line selection, reading time, settlement or queue policy.

## Independent observations

Each route uses one local player, no personas, seed 1, normal season and original food.
Inputs use zero-based ticks in independent.mjs. Counts below are completed steps.
Times are rounded milliseconds from the scripted clock, which advances by Engine.tickMs before
each Engine.step. A timeout can fall between steps. Its game time then belongs to the previous step.

| Case | Base | Candidate |
| --- | --- | --- |
| Queued | Warning queued at step 29. Apple at (5,23) after 41 steps. At timer 8,688 / game 8,662 the warning was clear and length 4. Banner logged the old minimum warning as shown and wrote it to the announcer. | Logged skipped. The meal lesson took the same slot and the old warning never reached the announcer. A real general warning at step 79 reached the announcer at 13,928 and began its normal fade at 16,928 while still active. |
| Showing | Minimum warning entered the banner at 8,688. Apple at (17,14) after 78 steps at 9,369. Warning reached 1.320, length still 3. No early fade. | Fade began at step 78, with 240 ms fade and 500 ms breather. Meal lesson reached the announcer at 10,109. |
| Ordinary | General warning at step 37. At step 45 an apple cleared it while length remained 4. No early fade. | Fade began at step 45. |
| Unfed | Turning down one step later than the showing case missed the apple. Minimum warning held while alive and active and began fading at death on step 102. | Same. |
| Renewed | Apple at (5,23) on step 33. A new warning arose at step 70. By timer 8,688 length was 4. The old minimum warning still reached the announcer. | Old wording skipped even though the warning was active. The meal lesson took the slot. |

The cue requests and ending game.rng matched between versions for each fixed route.
In table order the ending states were 488800677, 744565465, 1320036238, 1376401135 and 2895837263.

## Limits

This is a local controller regression in a Node VM. It loads the game scripts in page order,
including the real engine, Lessons, banner timers and say. It uses deterministic line selection,
synthetic timers, a minimal DOM, an in-memory record stub and an audio request log.
It checks text writes and banner state including the leaving class. It establishes no live layout,
animation, playback, screen-reader speech, online behavior or prevalence. It runs no full round
controller, rendering loop, browser, simulations or other project suites.
