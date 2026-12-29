# Independent review of the fading snake exit

Stance: adversarial.

Keep the change for integration. No blocking code finding or new behaviour found. The local proof leaves project-level verification open.

## Why the exit is in the right place

In render/bodies.js, lines 149–227 still place the player marks, rival coats, tie and copying rim before the face. At 230–255 a fading head keeps closed eyes and the stamina setup before player or rival face dispatch. It skips new gaze, lean, costume transitions and growling. Star still draws its head before the face frame, with its own face angle. Moving the exit above this would lose the face. Putting it inside the frame would leak the transform into later paint.

At 256–257 restore finishes first. In the original tail a dead snake had two zero counts, skipped the viewer ring and shield, and could never be dizzy because of line 236. Neither version reads power counts or viewer identity on that path, and both return undefined. Live property reads still go from leaps to dashes. The pip angle follows the heading even on a tilted Star. Side assignment, wrap flag, viewer check and shield before stun stars remain intact. No data or trust boundary moves.

This is a small structural gain. A reader can now tell where the last shared operation ends and add another live overlay without reconstructing four scattered guards and an earlier stun predicate. The power comment retains the colour, shape, side and spacing reasons. The gain is local. The enclosing function still combines body patterns and face work.

## Evidence and limits

Node 24.22.3 ran check.mjs against clean main at 626653aed2edf3842c4e19ae5f5fdf1189582b7c and again with only fix.patch applied. All 40 synthetic cases per version matched an independent expected event sequence and gaze calculation. The isolated head statements use inert recorders, five role cases, live and dead, and four pairs of power counts. Dead inputs refuse snake property reads within that block and have no game. Cases include the stun boundary, a costume transition at zero, both signs of lean and reduced motion. Patch applicability and whitespace checks passed.

The recorder covers call arguments and ordering, leaving actual eye artwork, accessory internals, pip layout and pixels untested. No renderer, browser, project suite or gate ran. The patch leaves the drawBody baseline entry at 165 lines, depth 4 and 64 branches. The source removes four death tests and adds one. Confirm the lower branch count and reconcile that entry before treating the cleanup as complete.

Read AGENTS and its imports, other-builders, reviewer and both review guides, SECURITY, bugs, cleaning, code-shape, tests and test-writing, the current face, gaze, costume, Copycat, Star, power, hunger and stamina sections in design 03, drawBody and its target baseline entry.
