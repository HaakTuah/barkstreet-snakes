# Urgent speech across a blocked move

The incremental patch changes only chatter/talk.js on the speech revision, tree cb50388e0682c7885de228603baaec7334fb517c. Both lesson proposals stayed outside the checkout. Earlier outputs remain unchanged.

## What failed

The first placement spends the warning's receipt. The old delivery code allowed an ordinary offer to discard that warning as soon as its bubble lost space. The caller then had no reason to offer it again. I reproduced two failures in sequence. Without a toast or attached log parent, initialization still constructed a banner observer. After guarding that construction, the ordinary offer at x=9 wrongly succeeded.

## Readings taken

A previously placed urgent line keeps priority while it remains current and has unread time. Its retained side already records the first placement. The existing hide and resume logic then preserves the remaining hold and reports the line once. No new timer, geometry read or API is needed. A fresh urgent offer with a distinct key still takes over. Blocked ordinary and never-placed lines can yield.

A synthetic warning that stays valid forever and never fits again after appearing will suppress ordinary advice until invalidated. It still held after 33 seconds of supplied blocked time. Clearing validity immediately admitted the next offer. I kept that priority while the imminent threat lasts. There is no second timeout. Future pickup or expiring-power lines need a validity check tied to the specific event or power lifetime. If an offer can outlive useful advice, expire it at its source. Distinct urgent events should have distinct keys or invalidate the earlier event.

## Checks

Use Node 24.22.3 in the speech checkout after applying this layer. A combined checkout can run the first check directly without the pipe or --stdin.

    patch -s -o - game/lessons.js ../teach_three-output/fix.patch | node ../teach_urgent-output/check.mjs --stdin
    patch -s -o - game/lessons.js ../teach_three2-output/fix.patch | node ../teach_urgent-output/check.mjs --stdin
    node ../teach_say2-output/check.mjs

Both staged controller versions passed. On the supplied 360 px board with a 124 by 36 px bubble, the warning appeared at (7,21), hid beside the apple at (8,20) as the head reached (8,21), and returned at (9,21). The same element remained through 3779 more visible milliseconds and expired at 3780, completing a 3900 ms hold. One receipt, one log row and one live update. The next ordinary reminder appeared after expiry.

Also passed invalidation on feeding, death, warning change, loss of the local seat or autopilot, a pause while blocked, urgent replacement, a blocked first placement, and an overlapping rival hidden until the lesson cleared. The existing speech recorder passed its pause and wake paths, ordinary replacement, hint, dynamic reservations and same-frame banner change. Syntax, whitespace and forward and reverse patch checks passed.

The new recorder stages positions and supplies fixed times, head coordinates and inert elements. It exercises real lesson selection, hunger calculation, local seat selection and speech code. No full engine step, screen, audio, storage, browser, real speech, suite or gate ran. Actual device fit and assistive speech remain unverified. All holds remain.

Consulted AGENTS and its imports, builder guidance, security and privacy rules, bug, game design, testing and code shape guidance, the teaching queue and design 30. Used the named speech and controller patches, speech report and recorder, saving-turn challenge and recorder, food recorder, and the specified controller, hunger, chatter, notice, pause, markup and style sections. No other workers were started.
