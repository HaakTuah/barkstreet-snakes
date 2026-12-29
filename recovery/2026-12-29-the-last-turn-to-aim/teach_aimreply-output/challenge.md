# A guest’s last turn after a stun

Stance: adversarial.
Score 7/10. Hold.

## Blocking P1. An old turn hides the lesson on waking

At game/lessons.js lines 478–487, the new fallback counts Right as a turn already committed. At lines 955–963, followTurn saw the change to Up and removed only Up. The same move emptied the real queue at engine/crashes.js line 167. The remaining Right survives every stationary tick, then the first possible placement. With one turn left and the neck pointing right, canAim treats that turn as fixed. There is no turn in the actual queue.

From (10,0), swim through the mushroom at (11,0). At (13,0) queue Up then Right. A later stun ends at tick 8. The other head moves from (12,3) to (12,4), leaving room for the first showing. The local snake teaches aiming. The guest has no bubble, log line, live text, round flag or saved count. Left alone, the snake fires down from (13,1), hits the other head at (13,3) and takes seven segments to three. Right on waking fires from (14,0) and misses at (19,0).

For a reply, the other snake takes the mushroom at (10,10) and shoots from (10,2), hitting the learner at (10,0). Queue Up then Right on tick 12. The same failure now loses the reply on tick 17. The return at strength five takes six segments to three, or misses with Right. Both routes fail with a single Right beyond Up and with Right repeated. All 16 affected pairs lose the guest lesson, including those with one previous device credit.

Discard turns from the old board when the stun begins. Preserve steering pressed during the stun. Without the early Right, both seats teach. With Down then Right repeated during the stun the real queue holds Right on waking, so both correctly stay quiet and Down can only go second. The controls and the shot rules need no change.

Rule: docs/design/40-powers-and-moves.md, Mushrooms come back up, Aim by steering. See docs/design/30-teaching-by-showing.md, Your snake’s voice, How long.
Job: asked

## Landing and credit

The 32 landing pairs passed. Up pressed twice during the jump leaves one replaceable turn. Down at (13,1) sends a miss into the other head at (13,4). With a further Right queued, Down goes third and the shot from (13,0) still misses. Earlier placement five rows lower gets one count, remains in the log when temporarily hidden and shows again through launch. A reply advances only the reply count and covers ordinary aim this round. Two prior credits stay at two on waking.

## Reproduction and limits

On 626653aed2edf3842c4e19ae5f5fdf1189582b7c, warmbank tree 81dd4e2a335a90b286ab18291118caab270c08a7, aimturn tree bbc99011e57cf18437aebd67cdebb5c6797ea1ca. From the candidate checkout, Node 24.22.3 ran node ../teach_aimreply-output/check.mjs for 36 wake and 32 landing pairs. Default asserts the missing lessons. With --fixed the first failure is guest log count zero on tick 8. Reversing the fix restored that lesson on the parent, failing the reproduction as expected. Syntax, scoped whitespace, patch reapplication and tree verification passed.

I adjusted the scripted opponent’s route to turn away after the hit, and shortened the reply sender’s initial body by one to allow its crossing. An attempted continuous visibility assertion failed at tick 6 during the jump. A blocked placement may hide a reading. The check verifies first placement, log and credit throughout, and visible words through launch where previously shown.

The check uses the aimturn adaptation of pressjoin2, two human seats, real keyboard and touch listeners, same-step ordinary steering, engine moves and offline tick and apply. Chatter uses inert recipients, a synthetic 360 square, 182 by 40 text boxes and head centers at tick boundaries. The crash rule is already told in these round fixtures. No added blockers, delayed input, network play, actual storage, UI, audio output, AI play, measurements, suites, gates, game edits or publication. No conclusion on device fit or reading speed. All holds remain.

Read AGENTS and imports, other builders, reviewer and guides, security and input, bugs, tests, code shape, game design, voice and copy, the teaching entry and handoff, design 30 and relevant passages in 04, 38 and 40. Checked prior aiming, turn and jump material and relevant input, lessons, board copy, Chatter, movement and queue handling.
