# A dash control aimed down after the player queued Right

Stance: adversarial.
Score: 7/10 for this focused review.
P1, blocking reliable dash teaching in seat two. All holds remain.

## Finding

At game/lessons.js 232–246 and 734–746, the leaf control checks the copied heading when the copied queue is empty. The same screen already heard the player's remaining turn (835–857). The extra swipe guard does not always help. Before the first move arrives, the second swipe can match the old heading (game/input.js 352–356). The guest then shows a downward swipe that cannot dash. Chatter also puts the control in the log and live text. The pickup marks it seen and clears pending (game/lessons.js 267–273). This spends the pickup cue. It is separate from a saved teaching-round count.

The words describe a binding and promise no safe route. The touch binding itself is wrong in this situation. The keyboard label still names the right key, but the wrong lane gets the safety check. Retain the count and warning while waiting for a settled heading. Use the guest's existing pending-turn evidence for the dash check, including the fallback and rechecks while displayed. No change to the game copy is needed.

Rule: docs/design/40-powers-and-moves.md, Two powers, two presses. The dash gesture is a fresh swipe the way the snake is going.
Job: asked.

## Fixed human moves

At length three, start at (10,8) facing Right. Press Down then Right before the step. Tick 41 takes the leaf at (10,9). Right is still queued on the moving board. Down is clear. The other human moves away, leaving a long body along row 9. Local play gives the count and warning alone. Seat two adds E or right-click on keyboard and a downward Swipe ahead on touch.

- With (11,9) clear and the body from (12,9), E at tick 42 spends one charge and causes a failed dash and stun at (11,9), leaving three. Coasting reaches the same cell at length four with both charges and no crash. The displayed swipe queues Down behind Right. It produces no dash.
- With the body from (11,9), following either control dies at three. Coasting also dies. Replacing Right with Left lives at (9,9) with both charges. This shows the danger of the turn, without attributing the death to the label alone.
- Facing Down from the start with no turns, both controls show and dash to (10,12) on both boards. From the original start with only Down pressed, E works and the repeated swipe is correctly withheld by both screens. The swipe is the touch dash gesture. A tap jumps.

## Evidence and limits

Node 24.22.3. Pinned main 626653aed2edf3842c4e19ae5f5fdf1189582b7c with support whole.patch produced aaeb838f355f2d63c5bfca0ed6ee7e27cd9ebf49. Pending fix.patch produced e064c944814ee33655dc3745d00c4fc5b0a5fdf5. Syntax passed. check.mjs reproduced all sixteen branches. With --fixed it fails on the first queued E label. Run from the checkout. The expected fix keeps the accurate warning and count with the control pending.

Adapted the pending check. Real guest and local listeners, game movement and Chatter with chatter off, inert receivers and synthetic geometry, time and in-memory records. The same actions drive the moving board independently. Only ordinary Online.tick and Online.apply copies were used to observe each move. This checks the decision right after a copy, without testing delivery, placement on a device or human response time. No source edits, live play, connections, audio, rendering, AI choices, real storage, studies, timing measurements, suites, gates, commits or publication.

Read AGENTS and imports, other builders, reviewer and guidelines, project security and input, bugs, game design, testing and code shape, teaching entry and handoff, design 09 and 30 and relevant parts of 40. Checked the lesson, steering, Chatter, ordinary board copy, engine and setup paths against the supplied pending, friend, support, choices2, jumpjoin2, expire and crossplay3 material.
