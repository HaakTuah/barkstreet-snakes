# Aiming a mushroom

Local step 3 proposal. Apply fix.patch to staged tree 57f88fca74ba1bb1626a01e0d1fbc3244daf26ab. The resulting tree is ffe438b3aaa0b960d39bbd7831cdf33e933c272f. Only game/lessons.js changes. All holds remain.

## Reading and decisions

On the supplied starting tree a mouthful that shrank the player to three put a crash warning in the voice and the aiming hint in a banner. A queued hint could arrive after launch. The new lesson uses the three proposed lines in the Mushroom row. No name goes into the reply. The speaker gets priority over ordinary warnings while a shot can be aimed. Urgent hunger at three takes priority over the shot. Shared news still has its own turn. The existing placement logic retries a blocked offer, and its reserved cells include the dotted line and the player's wet mushroom.

Only an actual hit on this player triggers the reply. A shown reply also covers the general aiming lesson in that round, as before. The three voice lines have independent per-device counts, advanced at most once per round each on first placement, capped at two. A lost opportunity spends nothing. Wet words require the player's own fresh mushroom still on that square. The receiver reads the player, board, life and autopilot state again at placement.

I treated the line as actionable only until the last turn. Even a shown line ends once a new turn cannot alter the shot. A late placement can therefore be much shorter than the normal reading hold. The line remains in the log. No test establishes that a person could read or act in that interval. A shot offered during a flight or a stun lasting through launch is skipped.

## Fixed human actions

Run check.mjs from the patched checkout with Node 24.22.3. It uses the rules board, normal file loader, fixed input through swipeTo, synthetic time, the real lesson and voice selectors, reservation and placement logic with inert receivers. Two human heads start at (7,12) and (6,9) heading right. A mushroom at (8,12) shortens the first from six to three. After that step the next tick is 1 and launch is scheduled for tick 9.

* Turn up at tick 8, before the ninth step. The head moves to (15,11). At the start of tick 9 the shot hits the second head at (15,9), taking it from seven to three. Its own shot leaves at tick 18 with strength five. The second human turned up before step 15.
* Make the same turn at tick 9 instead. The head turns up after firing right from (16,12). The shot crosses x 18 and 20 and lands wet at (21,12). The second player stays at seven. In both runs the first player turns left before step 11 to clear the second body.
* On a synthetic 360 square with a 182 by 40 box and the left 130 reserved, the first seven steps block placement. The moving head opens the first fit at tick 8. The same shot with the board fully reserved earns no count. A separate run fits immediately.

The new check first failed on the starting tree with youAtThree instead of youMushroomSpit. It and the supplied ordinary hunger check passed on the increment. Checks include repeated placement, two rounds and a quiet third, normal and urgent priorities, a simultaneous synthetic weather announcement, a golden mushroom, lost seat, death, autopilot, changed board, a replaced mouthful and a stun through launch. The diff is whitespace clean and passed an index application check. The earlier hunger banner fixture belongs to the first stage and was not run on its replacement.

Read AGENTS and its imports, other-builder guidance, SECURITY, floor privacy and input, bug, game, screen, shape, testing and test writing guidance. Used entry 4 and its queue specification, designs 30, 40 and voice guidance, supplied staged patches and checks, ordinary hunger report and proposed lines, relevant player, input, chatter, lesson, banner, engine and setup passages. The earlier bite report under report.md was unavailable. No unrelated fix. No browser, renderer, real game, AI decisions, sound, live storage, network play, measurement, study, suite or gate.
