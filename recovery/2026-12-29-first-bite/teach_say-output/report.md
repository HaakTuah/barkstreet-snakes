# Local lesson bubble

Detached source proposal from 626653aed2edf3842c4e19ae5f5fdf1189582b7c. The patch changes chatter/talk.js, the SnakeChatter export in chatter/moments.js and the bubble rules in style/panels.css. The caller supplies first-person words of at most 32 characters, reading time in ms and memory policy.

Use `Chatter.teach(s, text, {key, ms, urgent, still, shown, avoid})` for the local living snake. True accepts a line or confirms its key remains active. A different line waits for the caller to offer it again unless urgent. The offer stays hidden while no side fits. Only a visible placement starts the reading hold, adds a log row under the snake's name, updates a polite status outside the hidden log and calls shown() once. Keep still() about the continuing situation so recording a sighting does not immediately remove the line. Clearing bubbles or changing player discards the offer. The chatter switch clears only rivals. The lesson bypasses conversation, sound and forwarding.

## Readings taken

The phone work already covers the perch. The log is a plain list and can be hidden, so the lesson owns a separate live region. Its box takes priority over a rival bubble. A rival that still overlaps after normal placement temporarily hides. A change of side fades in place. The first choice prefers a side that also fits one tick ahead. The layout protects the moving and logical head, three cells straight ahead and along queued turns, other live head tiles, the on-board notice even when faded, and any supplied avoid cells. Pass `avoid` as an array of board cells with x and y. The hunger line can use an empty array. No key coach or prediction overlay is included.

Read AGENTS and its imports, other-builders, security and input rules, tests, test-writing, code-shape and game-design including screen guidance. Consulted the teaching queue and spec, design 30 and relevant phone and perch passages of 31 and 32, the voice prototype's chatter hunk, the changed sources, bubble accessibility styles, log markup and chatter call sites in core and round.

## Evidence and limits

The isolated Node 24.22.3 recorder failed on the base for the missing method and passed with the patch. It checks blocked retry, one-time delivery, hidden chatter, own-player identity, turn and tile clearance, rivals, urgent replacement, faded notice, cancellation, death and cleanup. Run `node ../teach_say-output/check.mjs` from the patched clone. Whitespace and reverse patch application checks passed.

No browser, actual rendering, assistive technology, clock measurement, game, suites or gates were run. DOM records cannot prove perceptual readability or speech. Only named obstructions and supplied cells can be protected. No independent geometry is available here for other drawn warnings. Four sides may all be blocked. After first display, a later obstruction hides the line while its hold continues. The patch needs the caller for triggering and consumption.
