# Teaching entry 4, step 3 — a mushroom after the hunger warning

The same hunger alarm can now explain why Green needs to wait to eat. All holds remain.

## Cause and scope

The first visible “At 3, I need food now.” consumed the warning. A mushroom correctly removed “now” but the same flag then suppressed “At 3, I must eat once I’ve spat.” The warning now remembers separately whether the player has seen the full-mouth explanation. Only its first visible placement earns that credit. An unseen offer expires on release. A visible line can finish after release as before, without restarting either message. A meal or death still ends the advice.

The increment changes only game/lessons.js. No new globals, copy, receipt storage, controls, engine, Chatter or alarm changes. The ordinary banner still respects the original spoken flag. The initial crash lesson and death path stay intact. I found no separate use of the hunger flag to update outside Lessons among the named controller and Chatter paths.

The pinned main 626653ae plus bite, smallturn and mealjoin gave c0c67dd0, bc1ed657 and 4d825166e747ad0c019fe8cb9a3097bd4296a935 in order. Apply fix.patch to that last tree. Result 46965d614ec107d9caff3b7d987cf9e21fe226d8. Forward and reverse application, scoped whitespace, script syntax and working copy checks passed. The changed functions fit the marks by inspection.

## Evidence

Node 24.22.3, from the combined checkout. Existing scripts unchanged.

* teach_mealjudge failed in eight of 16 openings before the fix. All 16 passed after it, including eating on the spit move and dying without the meal.
* teach_mealjoin passed all 24 openings. The bite check passed all six cases, including the ordinary hunger banner and growth.
* Run node ../teach_changebite-output/check.mjs for the six additional openings. The new check failed before the fix with empty live text on the last full move. All six now pass.

The new check reuses the afterspit listeners and inert recipients. From a fresh seed 7 normal opening, Green dashes on 1 and 86, crashes on 71, sees the plain warning, swallows on 92 and spits on 101 without eating. Green lives through release, then starves on 102. With keyboard and touch, blocking through 100 leaves only the plain warning in the log. Opening on 100 allows one explanation. Opening on 92, then blocking until 100, resumes it once without rewriting live status or logging again. Each route requests one hunger alarm. Synthetic blocking checks delivery only. No claim about actual devices or comprehension.

## Readings taken

Design 30 makes new advice depend on what just happened and when a line can show. Design 40 and the engine put spitting before movement and eating. I kept the established reading of “once I’ve spat” for a line already visible at release. Read AGENTS and imports, other builders, security and input, bugs, game design, tests and code shape, the teaching entry and handoff, designs 09, 30 and the mushroom section of 40. Checked the mealjudge challenge, mealjoin report and related fixtures, hunger lessons, Chatter delivery and the engine order.

No real game, browser, rendering, audio output, real storage, network play, AI decisions, studies, suites, gates, commits or publication.
