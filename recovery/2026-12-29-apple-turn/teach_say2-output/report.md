# Local lesson voice, revised proposal

This standalone patch starts at 626653aed2edf3842c4e19ae5f5fdf1189582b7c. It replaces the first proposal. That output remains unchanged. It touches chatter/talk.js, the chatter/moments.js export, the layout phase in game/core.js, the pause call in game/round.js and the bubble style in style/panels.css. It needs a separate caller to choose the moment, words and memory.

## Delivery

Call `Chatter.teach(s, text, {key, ms, urgent, still, shown, avoid})` with the local living snake, at most 32 characters and the reading hold. True accepts the request or confirms that its key is active. The controller verifies identity on layout. Keep still() about the ongoing condition so shown() recording the sighting does not invalidate it. The options object stays live. Each active placement attempt reads avoid once for current cells. No input or words go to rival speech, online forwarding or sound.

The first clear placement adds a named log row and updates a separate polite status outside the possibly hidden chatter log. The visual copy is hidden from accessibility tools. Switching chatter off clears rivals while this line remains. A side change fades instead of gliding over the head. Four candidate sides protect the moving head, its logical cell, three straight and queued cells, other living head tiles, supplied cells, the active steering hint and on-board notice. The lesson takes priority and rivals yield or hide when they cannot clear it.

## Readings taken

- A pause immediately hides and freezes the line. The waking beat keeps it hidden. The first running layout checks identity and validity again, including a quick return. An actual clear or reset discards it.
- An obstruction saves the unread part just like a pause. No blocked interval counts. A hidden request can retry only while valid and yields to a fresh distinct offer after a failed fit. An urgent one may replace a visible line too. A resumed line never spends its callback again.
- The controller positions the steering hint and settles the notice before placing bubbles. While a lesson is active, the layout drains pending notice mutations before trusting its cached rectangle. No routine notice measurement is added. The steering hint now precedes the current rival layout, so its choice may see prior-frame rival positions. That tradeoff needs visual checking. The lesson reserves the current hint box.
- Paused and obstructed time is checked at the pause or layout call. This cannot establish browser visibility between frames or real assistive speech. Unreported hazards are outside this local geometry.

## Evidence

Run `node ../teach_say2-output/check.mjs` from the patched checkout with Node 24.22.3. The isolated recorder failed on the first proposal at the pause assertion. With this patch it passed the original delivery checks and both wake paths, invalidation, a 900 ms obstruction during a 3900 ms hold, no duplicate callback or announcement, blocked replacement, changing avoidance cells, steering hint clearance and the reported 480 px same-frame notice switch. It uses synthetic timestamps, inert DOM objects, the controller's pause call and layout statements, and the actual toastFade function. Whitespace and reverse patch application checks passed. No game, renderer, browser, real clock measurement, live data, screen reader, audio, suites or gates ran.

Consulted the original brief's project and builder rules, security, shape, tests and game design, teaching queue and design 30, phone and perch passages, the old bubble hunk and the named chatter, controller, round, style and markup sections. The revision also used the two local challenges, the ownership recorder, wake paths, the notice placement functions and the visually hidden style. The wake and announcement checks use fixed inputs rather than a real round.
