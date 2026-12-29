# Head-on recovery across an open edge

Confirmed on main at 626653aed2edf3842c4e19ae5f5fdf1189582b7c with Node 24.22.3. A single mistake can cost two tails and two stuns. A head reduced to minimum length on the first hit can die on the next move without another command.

## Rule and reproduction

Design 41 gives one survivor priority over the original empty meeting cell, by length then earlier seat. Without steering, the other turns away if possible. Design 40 allows a personal wrap or an open portal in its entry direction. I read a neighbour as a cell a head can reach in one ordinary step when it wakes. This preserves the existing priority comparison at recovery and releases the cell when the crossing closes. All examples have a side exit.

On row 10, place a length-8 head at column 23 facing right with a live wrap, then another length-8 head at column 1 facing left. Both meet at column 0, bounce to their starting cells at length 5 and sit out four moves. Give no new input. On waking they both crash again and fall to 3. With the patch the first head enters column 0 and the second turns aside, both still at 5. The same setup at 10 versus 8 with an open rightward portal leaves 4 and 3 on main, 7 and 5 with the patch. Closing that portal before recovery lets the second head take column 0 in both versions.

A separate board creates its own portal. Start on row 10 at columns 5 heading left (7), 19 heading right (8), and 23 heading up (3). Only the third wraps. Turn it right then down and leave it moving. The tail clears the exit before the fifth move. The other heads meet there, lose three each and wake together, with the entry still open. Main makes both hit the exit again, reducing 4 and 5 to 3 each. With the patch the longer second seat goes through and the first turns. A vertical wrap at 7 versus 6 also reproduces a death at minimum on main. Both live with the change.

## Cause and patch

In engine/step.js the bounce records the intended destination, while both heads stay put. Recovery consults shutTo before movement. In engine/crashes.js that guard compares flat distance, so a priority head across an edge appears too far away. The proposed change keeps the out, missing, stun and priority checks and tests one-step reach from that head using engine/core.js ahead. Movement already resolves the current wrap and matching portal entry there. The check uses no future input. Portal expiry is handled by engine/portals.js after each move.

Siblings reviewed in the same path include the dash refusal, which uses this guard and now also works across an edge, and recoil's separate flat-distance penalty for other nearby heads. The latter affects ranking of alternative cells. This patch leaves it alone. No change to deliberate steering, blocked exits, priority after tied losses, multi-head resolution or movement itself. A scripted same-direction queue entry can still cause a second crash. That control tests the engine's steering branch and makes no claim about how a device maps keys.

## What let it through

Existing head-on coverage in tools/rules/02-beetles-and-leaps.js includes straight and corner meetings, unequal lengths, boxed heads and power requests on a flat board. Portal tests in tools/rules/23-portals.js exercise crossing and expiry separately. The proposed test adds just the combined recovery cases to that file. The driver separately checks a real opening, the other axis, explicit input, a dash request, ordinary priority, reverse-only access with the wrong seat wrapping, and an out or still-stunned rival. It checks missing and inactive opponent guards without accessing portal data.

## Verification and restore

From the clean pinned disposable clone, with the output folder beside it, run git apply ../edge_recovery-output/test.patch and node ../edge_recovery-output/check.cjs. Before any fix the two open cases in the new test failed and expiry passed. The real portal, vertical wrap and dash checks also failed on main. A preliminary fixture still had the owner's tail on the exit, so I allowed another approach step and asserted the exit was empty before counting the result. Apply git apply ../edge_recovery-output/fix.patch and repeat that Node command. All focused checks passed and git diff --check was clean. Reverse both with git apply -R ../edge_recovery-output/fix.patch ../edge_recovery-output/test.patch. I replayed the saved patches in this order and verified clean git status after reversal.

The local driver reads the first-party engine in game-files order, shared directions and empty persona table, and just the board, line, quiet and assertion helpers plus the new test block. All seats are scripted, and any decision call aborts. No suites, full games, measurements or delivery steps were run. The separate patches are a proposal only. Normal release checks and a player news line remain for any later delivery.

Readings included AGENTS.md and its imports, other-builders, security and privacy rules, tools, bugs, tests and test-writing, the game design module under core/kinds/game, relevant parts of design 40 and 41, and the movement, portal, crash and test paths above.
