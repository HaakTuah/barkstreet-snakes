# Keep an apple in sight when there is room

Teaching entry 4, step 3. The small change helps on the move when Green first chooses whether to turn. All holds remain.

The supplied bite and smallturn patches on main 626653aed2edf3842c4e19ae5f5fdf1189582b7c produced the expected trees c0c67dd0caf98ee85138617352e8abe1fc9fd6ed and bc1ed657c3b8d2095fcfcd025ef836596b288954. Applying fix.patch to the latter gives 2a48d68a06ad6730fcdd3aaaaa84b22ef4d3a1fc. Only game/lessons.js and chatter/talk.js change. The scoped whitespace, syntax, application and reverse checks passed.

## Cause and decision

The warning protected adjacent food, the head, forward steps, pressed turns and other obstacles. A safe side could still cover an apple a player might turn toward. The original opening check recorded that overlap as an observation on move 91. Its checkBox(u,true) assertion there describes the earlier behavior and will fail on this change. The old check is untouched.

Design 30 asks the line to keep off its subject and stay put while it can. For this urgent hunger line only, the lesson supplies current ordinary and golden apples on each placement. Chatter tries its usual positions with those cells also reserved. Only apples close enough to touch a candidate or its usual clearance can affect it. If no side fits it retries with every original protection intact, including adjacent food. The warning still waits if all sides are unsafe. This avoids a distance threshold or a recommendation about which meal to take. It can move the warning earlier. No change to the words, other lessons, controls, clocks, receipts or rules.

## Evidence

Run node ../teach_showmeal-output/check.mjs from the candidate checkout under Node 24.22.3. The check reuses the opening fixture from the untouched openmeal check. It failed on the starting tree at move 91. After the change all four fresh routes passed on both keyboard and touch. Seed 7, normal season, four human seats, Green local. No time, food, setup or prior lesson state edited. A synthetic 140 by 30 rectangle on a 360 board measures logical overlap only.

* On 87 a mushroom leaves Green at three. The urgent warning appears once. At (11,16) on 91, facing down, the original box covered the entire apple at (15,16). Now the box is above Green and the whole tile is clear.
* Right on 92 reaches the apple on 95 while Green's mouth is full. Going straight loses on 102. Down 97, Left 99, Up 100 returns for the meal on 101 and growth on 102. The apple can be covered again when Left is queued on the return. The next Up temporarily blocks speech, which returns without a repeated log.
* Delaying Right until 93 leaves Green at (11,17) on 92. A head at (3,16) blocks the left side and the forward path blocks below. Both remaining sides clip the apple. The warning stays up. At (15,17) on 96 the apple is clear before and after pressing Up. Up 97 eats it, straight loses on 102. Each route has one hunger alarm, one log and no extra mushroom lesson.
* Synthetic hint rectangles on the straight control left only the right side on 91, then no side. The warning stayed visible over the farther apple, hid when blocked and resumed clear. On 96 leaving only the side over the adjacent apple made it hide. Hard reservations still win.

## Scope

Read AGENTS, imports, other builders, security and privacy, input, bugs, testing, shape and game design, the teaching entry and handoff, designs 09, 30 and the relevant hunger and apple passages of 04. Checked the prior opening, adjacent food and directional evidence, the lesson and placement logic, engine eating and rules setup. No external helpers. The focused check uses inert recipients, real control listeners, fixed cell centers and synthetic dimensions. No claims about pixels in play, reading time, route safety or player comprehension. No game session, rendering, browser, audio output, AI decisions, storage, network play, studies, suites, gates, commits or publication.
