# First dash at the wrap deadline

Stance: adversarial.

**Hold for two player-facing gaps.** The merged increment fixes the earlier delayed controls and hunger priority cases. The order in which two urgent lines first appear still matters.

## A single tick can spend the first dash caution

Blocking. In game/lessons.js lines 106–108, 273–281 and 290–292, placing the first dash warning immediately marks it taught. When wrap reaches its warning interval on the next move, edgeVoice clears the live caution and gives just the edge line. The combined warning is reserved for an unseen caution.

Start at (18,9) facing right with a beetle at (19,9), a leaf at (20,9) and a hole at (23,9). Set the wrap deadline to the warning interval plus two initial tick lengths and 1 ms. At (20,9) there are 2,017.67 ms left. Place the first dash warning. At (21,9) there are 1,881 ms left. After 136.67 ms of its 4,200 ms hold, the warning yields to “My edges are coming back.” A dash dies in the hole while still wrapped. Turn up instead, then stage the deadline. The next line is the mixed count. Block the first placement and the same sequence gives the combined danger line, then the full caution at expiry.

The reverse handoff also cuts the first line short. With wrap already ending, show the edge warning for one move and take the leaf. The new warning mentions lethal holes and edges but loses the fact that wrap is ending. Leaving the edge warning unplaced preserves both facts. Keep both dangers in the combined line when the other warning is still being read. An interrupted first dash warning could retain its ordinary place after expiry. This is evidence about the time offered, with no claim about reaction speed.

Rule: docs/design/30-teaching-by-showing.md, Your snake's voice, How long. See docs/design/40-powers-and-moves.md, The wrap.
Job: asked

## A fatal swipe repeats its control next round

Blocking. In game/lessons.js lines 21–25 and 83–89, a fatal first swipe returns before the local dash event records that the player has used the control. game/input.js lines 64–68 send the swipe directly to the engine. Lines 108–113 remember a dedicated flash key immediately.

Start at (19,9) heading right, take a golden beetle and leaf in either order, then dash into the hole at (23,9). Offer another leaf on a fresh board in the same lesson and input context. Both swipe cases repeat “swipe ahead”. Neither keyboard case repeats its key. A surviving swipe retires its cue correctly. Record actual local move use before death suppresses the announcements. Keep the suppression itself.

Rule: docs/design/30-teaching-by-showing.md, Your snake's voice, The cue.
Job: asked

## Holes across the seam

Nonblocking placement gap. From (23,9) wrapping right, a hole in column 0, 1 or 2 really kills on dash cell one, two or three respectively. Chatter reserves column 0 through the rim list. It misses columns 1 and 2. The straight control from column 20 reserves a hole at 22. game/lessons.js lines 44–50 and 216–220 use ordinary grid distance and chatter/talk.js lines 352–365 reserve straight coordinates past the board. Check wrapped distance when protecting the path. These assertions establish missing reservations only. A bubble near the head may never reach that far across the board.

Job: unforeseen

## Other results

- At length three, after 120 ms visible, an obstruction and 20,000 ms of synthetic pause, the original food line resumes with 3,780 ms remaining. There is one log receipt. At the last millisecond it still holds. At zero it leaves. The next request delivers the ordinary reminder or the returning edges when due. The earlier urgent check at line 93 expects two refused attempts during this hold. The integration omits the attempts. The display sequence works.
- An unused jump and dash cue each survive the other pickup. A surviving jump, swipe or keyboard dash removes only its own cue. Death cancels both. Late receipts after death, replacement or expiry do not spend the superseded warning. The delayed leaf and jump-only spill sequence retains the dash cue while speech handles the two dangers.
- Node 24.22.3 ran check.mjs on tree e4289fe71f886ac4a1f9ab1f456b794506465cbf. Run from that checkout with `node ../teach_dualread-output/check.mjs`. This is a reproducer. It asserts the observed gaps too. A second beetle is placed on its pickup tick so it cannot dig away. The surviving-turn comparison stages the expiry time directly. The two humans use fixed moves. The test calls the project rules setup, local player and control functions, Lessons and Chatter voice arbitration, hold, reservation and receipt methods with inert recipients and a supplied clock.
- Read project instructions and imports, builder and reviewer guidance, privacy and security, bug, game design, test and shape guidance, teaching entry and queue spec, designs 30 and 40, named meal, dash, rim and urgent evidence, and relevant lesson, speech, control, round, banner and rules passages. No real play, layout, sound, storage, suites or gates. No helper sessions. Holds remain.
