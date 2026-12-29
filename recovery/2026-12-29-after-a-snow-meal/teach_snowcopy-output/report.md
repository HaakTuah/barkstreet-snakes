# Teaching entry 4, step 3 · Hunger through a meal

The guest now retires the ordinary hunger line on the learner’s own bite. If the warning never fit and still applies after growth, it gets another chance. The existing warning and any credit already earned survive the meal. Last-life priority and the bite-only guest pickup rule stay in place.

## Cause

An ordinary offer watched ateTick, which stays at its initial value on the guest. The warning can remain in range through a meal in snow. The guest’s old offer could then displace the bank lesson or first become visible on the bite. Simply ending that offer would still let another show before golden growth finished.

game/lessons.js now checks the same personal score as the at-three line. The existing guest WeakMap retains the previous score and length for this snake. A personal meal adds its observed score increase. Actual body growth and personal segment losses account for that increase, including a mushroom’s strength and losses hidden by simultaneous growth. There is no forecast of movement, meal size or elapsed time. Before there is a previous observation only the bite itself is known. Only the ordinary reminder uses the extra check. The alarm, warning identity, last-life path, first crash, death, copy, timers, controls, game state, storage and transmission have no changes.

## Evidence

Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c plus bitewide whole.patch gave 83cb5e5390cbd1c42d1825dadfb1ce32316043b6. Apply this fix.patch there to get 37e55f0e78c805ba691e69e868ebb836fe0f22f1. Reversal and indexed reapplication, scoped whitespace and byte comparison, JavaScript syntax and the working copy check passed. The changed functions fit the shape marks by inspection.

Before the fix, snowmeal reproduced 26 divergent pairs out of 36. The new check also failed on the guest’s 405th move with the golden apple. A second hunger credit came two moves early.

All six checks passed from the candidate root with Node 24.22.3 and the sibling fixtures.

- node ../teach_snowcopy-output/check.mjs covers 18 paired routes. Seed 7, two people, lean season. Turn right on 401, eat at (12,10) on 404, turn down on 405 or dash ahead then turn down. A previously blocked ordinary line first fits on 405 after a plain apple, 407 after gold, 408 after a second meal or 406 after the dash. Swallowing a mushroom after gold leaves four and brings the ordinary reminder back on 405. After plain food it leaves three and the full-mouth warning takes priority, even after a visible ordinary line. With room only on 405, gold earns no hunger credit and the urgent case gets one log entry. A hidden urgent line retains its live text. Each route checks one warning episode and alarm, status, history, round credit and memory-only device receipts, including the second credit and the cap.
- node ../teach_snowmeal-output/check.mjs --fixed covers 36 paired meals with zero differences, including the bank before a dash.
- node ../teach_growcopy-output/check.mjs --fixed covers 24 paired meals.
- node ../teach_edgebite-output/check.mjs covers 54 paired edge paths.
- node ../teach_feedcopy-output/check.mjs covers eight lean pairs.
- node ../teach_bitewide-output/check.mjs covers 16 last-move and six release cases.

## Readings taken

Design 30 gives the current pickup its turn and counts only visible speech. Designs 04 and 40 explain hunger, growth and shrinking. Read AGENTS and imports, other builders, both roles and review guides, security and input, bugs, game design, tests, shape, voice and copy, the teaching entry and handoff, relevant lesson, input, Chatter, meal, movement, hunger and guest paths, and the related meal and warning evidence.

The check reuses the snowmeal adapter, extending the lookup and separating the live text expectation from bubble visibility. The scripts exercise real keyboard and swipe listeners with synthetic events, scripted human boards, offline tick and apply, Chatter and inert recipients. They do not establish physical fit or comprehension. No live play, browser, rendering, emitted sound, real storage, network play, AI decisions, studies, timing tests, dependencies, suites, gates, commits or publication. All holds remain.
