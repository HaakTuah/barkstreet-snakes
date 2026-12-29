Challenged 2026-12-29

**Blocking.** In the proposal, game/input.js lines 114–125 and 412 let an ignored press replace the real hold. Start with left held on the board. Have the leap stand-in refuse Space while left is still down, as engine/powers.js lines 9–13 do for a snake already in the air. Pause, wake and lift left during the quiet beat. No release reaches the stand-in. Lift Space instead and one release arrives, even with left still held. A left-first chord release also fails after the refused press. The supplied fixture always accepts the second press. Only an accepted request should replace the source. The controller can see the flight guard before dispatch. The current leap return value cannot distinguish acceptance from refusal.
Job: asked

**Existing behavior limits the claim.** Lines 109, 122 and 423 still let an older Space lift end a newer left hold while running or paused. Wake ignores that lift. Both versions let a non-board mouse up or a previous board's touchcancel end another hold during play. Neither handles mouse pointercancel alone. Lines 332–344 can withdraw newer Space arming on an older touch's swipe. A withdrawn touch still routes release on lift during wake in the proposal. Design 40 permits a second waiting press but does not specify which of two accepted controls owns release. Decide that separately before broadening the fix.
Job: unforeseen

**What held.** The isolated matching lifts, wake blur and hidden tab, paused left up and simple chord releases worked. Wake Space and repeat requested no additional jump. WeakMap is built in, separates board identities and initializes before listeners. The host and guest branches precede recording and new release paths exclude online play by inspection. No new script, dependency or wire change appeared.

Engine source only, lines 19–24 and 194–202 of engine/powers.js. Release clears jumpHeld, clears flight.held only while cells remain to hop and refreshes an existing ring. It preserves arming and charges. Launch spends a golden charge. The fixture checks controller dispatch and sentinel fields only.

Node 24.22.3, base 626653a, 30 cases per version. Pipe the proposed game/input.js on standard input to check.mjs from the unchanged checkout, then pipe its output to node --input-type=module. Hash checks pin both texts. Assertions characterize observed behavior, including the failures above. Phase changes, request refusal and inputs use stand-ins. No engine execution, game sessions, browser or network play. No clearance.
