# Leave the saving turn clear on the small trial

Teaching entry 4, step 3. Local increment only. All holds remain.

Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c with the bite first patch produced c0c67dd0caf98ee85138617352e8abe1fc9fd6ed. Applying fix.patch to that index produced bc1ed657c3b8d2095fcfcd025ef836596b288954. Syntax, scoped whitespace, clean application and reverse checks passed. No commit.

## What failed

The guest's copied board omits the turn queue. The lesson protected adjacent food and the straight path but had no evidence for the next turn. On the small trial nextsquare --fixed failed on all three cells to the right of (10,8) in seat two. Clearturn failed on the apple above (15,12). The new check also failed on the guest's third queued turn. The local player saw the apple. These are temporary obstructions. The examples establish no lost life.

## Readings taken

Design 30 calls for a pressed turn to stay clear. The guest's ordinary directional send now has one passive observer. Lessons uses the usual turn helper on separate fields and a private queue keyed by snake. A matching copied direction retires the first turn. As in pending2, an unmatched press expires after a queue's worth of ground opportunities, excluding a landing or stun. This is a local guess. A later direction can be missed and an unaccepted one can temporarily reserve space.

The line exposes the current directions at placement. The snake's own queue takes priority. Chatter uses the same directions for the protected path and preferred side, even if the player changes their mind after the line starts. No added global. New methods stay inside the shape limits. The existing steering handler keeps its length, branches and nesting. No changes to input handling beyond the observation, movement, copying, text, receipts, timers, other lessons or controls.

## Evidence

Run check.mjs from the patched checkout with Node 24.22.3. It reads the existing clearturn recipient and copy helpers in place. The real keyboard and touch handlers steer the first player and take the guest's presses. The same moves separately drive the moving board. The copied snake stays unchanged on each press.

After shrinking to three and reaching (13,12), press Down, Right, Up. In the second case press Down for the third turn and replace it with Up. Placement is blocked through the first turn. After the second, the head reaches (14,13) and only Up remains. Both players can see (14,11), the entire turn and the straight path. The next step brings the starvation deadline. Both eat on the following move, stay alive with growth pending and lose the warning after a single log entry. Both controls passed both cases.

The unchanged nextsquare --fixed, clearturn, bite, live2 and food checks passed, including straight and adjacent food, an early pair, replacement at an edge, blocked and resumed warnings, and hunger after growth. These checks use synthetic recipients and logical cells. No real delivery, live play, browser, renderer, audio, real storage, AI decisions, studies, timing measurements, suites, gates, dependencies, delegation or publication.

Read AGENTS and imports, other builders, security and input, bugs, game design, testing and code shape, the teaching entry and handoff, designs 09 and 30, relevant earlier examples and directional increments, and the player, steering, lesson, placement, step, board fixture and ordinary copy paths.
