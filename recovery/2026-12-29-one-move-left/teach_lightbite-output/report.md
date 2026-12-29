# Teaching entry 4, step 3 — a clear turn on the spit move

Keep both small fixes. They solve different parts of the same last move. All holds remain.

## Readings taken

Green must choose the turn while the mushroom is still in its cheek. Design 04 puts food before death from hunger. Design 40 and engine/step.js put the spit before movement. Design 30 gives new trouble priority and protects a pressed turn. I read that protection as applying to rival speech while the learner’s lesson is visible. It leaves the usual rival layout alone when the lesson cannot fit. It does not guarantee a clear view of every apple away from the path.

The direct route from the mushroom at (11,12) to the apple at (15,16) is eight ordinary moves. Green swallows on 93 and arrives on 101 still unable to eat. The first edible move is 102, when hunger is due. Nine single steps cannot cover that displacement, since each changes the square’s parity. One forward dash on 96 adds a step. Turning Right on 98 puts Green one square below the apple after 101. Up on 102 takes it in the first possible move. That is why a warning delayed until the mouth clears is too late.

## New example

Run node ../teach_lightbite-output/check.mjs from the combined checkout with Node 24.22.3. It reuses the afterspit fixture with two inert recipient adaptations for rival speech. The game uses four human tracks, a normal opening with seed 7, keyboard and touch listeners, real Chatter, and synthetic 140 by 30 and 80 by 20 boxes on a 360 board.

Keep the mealjudge saving route. Let Orange continue up on 97 to reach (18,15) on 101. After Green presses Up, replay a short line on Orange’s track. Try the first full-mouth placement on 93 and on 101. The starting tree and rival placement alone miss Green’s explanation. With only the wording fix, Orange’s box at (180,223) crosses the apple and the next square. With both changes all four cases pass. Both lessons reach the log once, the live words survive the press, and the pressed path is clear. Green spits and eats on 102 with one growth pending. Orange’s line is visible after the bite. Every opening requests one hunger alarm.

## Scope and evidence

Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c plus bite, smallturn and mealjoin produced c0c67dd0, bc1ed657 and 4d825166e747ad0c019fe8cb9a3097bd4296a935 in order. Apply fix.patch only to that last tree. It combines changebite and rivalspace2 unchanged, producing 77a0d814a9e7b90ca426405387accc446ce36de5. Forward and reverse application, scoped whitespace, clean working files against the index, and syntax passed.

Only game/lessons.js and chatter/talk.js change. The ordinary warning had consumed the only speech flag. The full-mouth lesson now gets separate credit when visible, within the same alarm. The placement list used to discard the learner’s path before placing rivals. It now retains those cells and checks the rival’s actual rounded position as well. No added globals. Changed functions fit the requested marks by inspection. No changes to words, controls, timers, rules, crash and death handling or guest growth.

Unchanged mealjudge, busyturn --fixed, rivalspace, changebite and rivalspace2 failed before and passed after. All 16 mealjudge and all 24 mealjoin cases passed together. Mealjoin, nextsquare --fixed and bite passed on both trees. The guest checks use in-memory Online.tick and Online.apply.

The separate rivalspace --meal diagnostic fails on both trees. At tick 114 the guest gives the crash-at-three advice on the bite while the local live status clears. Guest growth remains outside this increment.

Read AGENTS and imports, other-builder and reviewer guidance, both review guides, security and input, bugs, game design, tests and shape, the teaching entry and handoff, designs 09 and 30, hunger in 04 and the mushroom in 40. Checked related trial evidence, fixtures, lesson and Chatter paths, control handling and engine order. No live game, browser, rendering, device conclusions, audio output, AI decisions, real storage, network play, studies, timings, suites, gates, dependencies, commits or publication.
