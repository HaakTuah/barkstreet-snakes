# A clear turn on the small trial

Optional placement change for teaching entry 4, step 3. All holds remain.

## Readings taken

Design 30 asks rival bubbles to make way for the learner’s bubble. The trial already satisfies a reading limited to its rectangle. I recommend keeping rivals off the learner’s path during a visible lesson too. On the supplied trial, the warning could avoid the apple even before the press and still leave a rival covering the whole meal as the player turned.

The release of the path before placing rivals was the cause. In chatter/talk.js, reserve now returns both the end of the path and the existing cutoff for optional apples. The lesson still tries all constraints first, then retries without farther apples if necessary. On a successful placement the moving head, head cell, three straight cells and pressed route stay in the shared placement list. The final check on a rival’s actual rounded box uses those same cells in case an old line is still moving or no side fits. A blocked or absent lesson adds no path. A clear rival stays visible or returns on the same line.

The change leaves other heads, food outside the path and the faded notice as constraints for the learner alone. It makes no promise about off-path apples under rival speech. The existing handling of banner, hint and lesson rectangles remains. Three functions changed within the requested shape bounds by inspection. No new globals, speaker selection, membership, words, log, timing, input, direction tracking, game, copy or lesson logic changes.

## Trial and evidence

On main 626653aed2edf3842c4e19ae5f5fdf1189582b7c, bite first, smallturn and mealjoin produced c0c67dd0caf98ee85138617352e8abe1fc9fd6ed, bc1ed657c3b8d2095fcfcd025ef836596b288954 and 4d825166e747ad0c019fe8cb9a3097bd4296a935 in order. Applying fix.patch only to the last tree gave 445a2c7e04925be10e4ce02eb6e0703d63936dd8. The saved increment matches the scoped index diff. Syntax, whitespace and reverse application checks passed.

Run check.mjs with Node 24.22.3 from the candidate root, retaining the adjacent rivalspace fixture. Two human tracks use the same ordinary keyboard or swipe listeners and in-memory tick and apply. At tick 111 the learner at (13,9) heads up. Before pressing Left the warning leaves the apple at (10,9) clear. Replay a short line on the other human’s track after the press. In column 5 on the starting tree that speaker covered the apple. On the result the route stays clear. At (11,9) the same rival line must be visible again while the warning still shows and the apple is adjacent. With columns 6 and 3 it must be visible even on the press. The learner eats on tick 114 when due to starve and has one growth pending. The test establishes an obstruction before the change, without showing any lost move or life.

The new example passed on both seats with both controls. Before the change, unchanged busyturn --fixed failed at cells two and three and rivalspace at cell one. Both passed afterwards. Unchanged nextsquare --fixed, mealjoin, smallturn, clearturn and bite also passed, including the optional farther apple fallback, adjacent meal, blocked placement and previously visible speech.

## Separate observation

The earlier rivalspace --meal diagnostic still fails on both trees. In that quiet example with no rival words the learner presses Right at (10,8) and eats at (12,8) on tick 114. The guest status gives the crash warning at three on the meal step while the local status clears. This remains separate from placement. No changes to the guest receipt or the new full-mouth cases.

The same project and builder readings, privacy, security and input, bugs, game design, tests, code shape, teaching queue and handoff, designs 09, 13 and 30 apply as in rivalspace. Checked the trial’s Chatter and lesson paths with the supplied smallturn, mealjoin, opening and rival examples. The checks use human moves, synthetic boxes and inert recipients. No evidence about real device fit, reading, speech decisions or delivery. No live game, rendering, browser, audio output, AI decisions, real storage, network play, studies, timing measurements, suites, gates, dependencies, commits or publication.
