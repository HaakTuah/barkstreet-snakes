# Teaching entry 4, step 3 — hunger and the apple

The full mouth warning and the clear apple work together in the fresh opening. Both are needed. All holds remain.

## Scope

The pinned main 626653aed2edf3842c4e19ae5f5fdf1189582b7c plus bite gave c0c67dd0caf98ee85138617352e8abe1fc9fd6ed. Smallturn then gave bc1ed657c3b8d2095fcfcd025ef836596b288954. The increment in fix.patch is only afterspit plus showmeal on that second tree. It gives 4d825166e747ad0c019fe8cb9a3097bd4296a935. Only game/lessons.js and chatter/talk.js change. No new globals. The changed functions fit the shape marks by inspection. Forward and reverse application, tree, scoped whitespace and syntax checks passed.

## Cause and evidence

The original wording implied Green could eat immediately with a mushroom in its cheek. Placement could also hide the apple before Green chose a turn. The new check failed first on the old wording, then with afterspit alone on the covered apple on move 91. Both fixes passed together. Earlier checks that expect the original wording or overlap stay untouched.

Run node ../teach_mealjoin-output/check.mjs from the combined checkout on Node 24.22.3. It reuses the afterspit fixture. A temporary syntax error while splitting the new check was fixed and the final file rechecked on all three trees. Each of 12 scenarios passed with both keyboard and touch listeners. Seed 7, normal season, four human seats. No setup, food or lesson history edits.

* The ordinary hunger banner shows at four. On 87 a mushroom leaves Green at three. Green says “At 3, I must eat once I’ve spat.” On 91, at (11,16), the whole apple at (15,16) is clear on all four routes.
* Right 93 leaves the apple within one turn when Green spits on 96. The apple is clear before and after queuing Up. Up 97 eats it. Continuing straight loses on 102.
* Right 92 reaches the apple on 95 with a full mouth. It stays. Straight loses on 102. Down 97, Left 99 and Up 100 get the apple on 101 and growth on 102.
* A synthetic obstruction can leave only a side that covers a farther apple. Even on first placement the full line appears on 91 and the ordinary “At 3, I need food now.” appears on 97 in that situation. With no obstruction the delayed turn still clips the apple on 92. Adjacent food remains mandatory. On 96 leaving just the side over that apple hides the warning until space returns.
* No credit while blocked. First space on 95 gives the full line, on 96 the ordinary one. A seen line blocked from 92 resumes on 96 without a new live announcement or log. A meal before first placement leaves neither. One hunger alarm per opening. The warning retires on eating or death. Taking the mushroom on 95 is too late to spit before hunger kills Green on 102.

Unchanged nextsquare --fixed, clearturn, smallturn and bite checks also passed. Their ordinary board copies stayed in memory. The mushroom aiming lesson still queues. No separate rival work.

## Readings taken

Design 30 protects the subject of the warning. I read distant apples as optional because delaying either urgent line could cost the only useful move. Read AGENTS and imports, other builders, security and input, bugs, game design, test and shape guidance, the teaching entry and handoff, designs 09 and 30, hunger in 04 and the mushroom in 40. Checked the related opening evidence, lesson and Chatter paths, eating, spit and starvation order.

The checks use inert recipients and a synthetic 140 by 30 box on a 360 board. They establish logical placement and delivery only. No evidence of device crowding, reading time or comprehension. No real play, browser, rendering, audio output, real storage, AI decisions, network play, studies, suites, gates, commits or publication.
