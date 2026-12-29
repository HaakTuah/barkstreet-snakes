# Returning edges at length three

Stance: adversarial.

**Blocking.** In game/lessons.js lines 126–135 and 164–182 a hungry snake at three loses every opportunity to hear the edge warning, even with the food line finished and the voice free. The entire hunger episode reserves the voice. If the ordinary reminder has yet to show, lines 66–73 can offer it instead. Before this increment the edge banner had a chance before hunger in the same news pass. Keep first refusal for a pending or currently visible urgent food warning. Let returning edges take the next free opportunity ahead of the ordinary reminder. The earlier issue with ordinary reminders alone is separate.

Rule: docs/design/40-powers-and-moves.md, The wrap. The player is warned two seconds before it ends.
Job: asked

## Evidence

Node 24.22.3 ran check.mjs from the patched tree 1cf3115fd984ac08fe735a9ae18660e258792edb. It asserts the observed failure as a reproducer. Human inputs only, rules setup and actual patched lesson declarations with inert speech, banner, effect and sound recorders. No layout, live playback, reaction evidence or full suites.

* A seeded bare board starts at (22,8) facing right, length three. Both apples and both mushrooms are away from the path. Use normal hunger with last meal at 1,000 ms, next starvation at 13,000 ms and wrap ending at 12,000 ms. In engine/core.js lines 199–203, the warning at three begins with **under** 9,000 ms remaining in these conditions. The ratio equals one at 4,000 and falls below one at 4,001. This is an onset threshold. Actual speech has a separate hold, at most 4,200 ms.
* The test offers food at 4,001 and calls its shown callback. It stages a free voice at 10,020 without simulating the intervening time. The ordinary reminder has already been spent. With 1,980 ms left, the first news pass and every following pass through expiry offer no line. Right reaches (23,8) at 10,190. Queue down and continue for 15 moves to (23,23) at about 12,004. There is no portal. Straight dies from hitting the edge. Queuing left instead reaches (22,23) alive. These are fixed moves on a staged board using opening tick lengths. They show the stakes of the turn, not how anyone would have reacted.
* With last meal at 9,500 ms and no current hunger, the same route gets one edge warning and no replay. With hunger and no earlier food placement, the urgent food line correctly goes first. With the earlier placement but the ordinary reminder unspent, the first call offers youAtThree instead of wrapEnding.
* A right move onto a golden mushroom at (23,8) offered upper bounds of 12, 14, 14 and 20 seconds from inactive, 1,600, 2,000 and 11,000 ms. The renewal invalidated the old warning both before and after its first placement. A delayed callback could not spend the renewed line. A queued up turn worked while the same pickup request retried. First-out round news survived on both pickup and warning moves.
* Separate rim approaches with 2,001, 2,000, 1, 0 and −1 ms left offered warnings only at 2,000 and 1. A crossing at 1 worked. Straight at zero cost a segment and an up turn saved it. The 3,450 ms requested hold still exceeds the live warning window. The deadline check prevents stale speech. It cannot establish reading time.

Read the project imports, other-builder and reviewer guidance, security and privacy rules, bug, game design, test and shape guidance, teaching entry and spec, designs 30 and 40 on wrap, prior rim check and findings, the incremental patch, lesson and speech passages, named setup and relevant rules, tuning and game calls. No game files edited beyond applying the assigned patches. All holds remain.
