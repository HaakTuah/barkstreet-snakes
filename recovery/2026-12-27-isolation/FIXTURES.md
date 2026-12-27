# How to reconstruct the five card inputs

The **clearing check** used five files. The two later **name-edit comparisons** used selected source ranges with different inputs. Keep the cases separate.

## Five-file clearing check

1. Reconstruct the [earlier sequence](../2026-12-27/sequence/trees.tsv) through step 18. Keep its `game/core.js` and `game/cards.js` unchanged.
2. For `game/book.js`, take `book-whole` from the [follow-up register](../2026-12-27-followup/inputs.tsv). Then take `book-options` from the [award register](award-inputs.tsv). The one-hunk Hall read alone does not clear the nested flag.
3. For `tools/cards-test.js`, take `three-cards`, then `four-cards` with its five-line shift. Take the award register's `labels-check` on that result.
4. For `game/input.js`, take the [six input edits](card-input.tsv) in order. Begin with the editor helper from the second set, then the keyboard, touch, release, turn and direction choices from the first. Each row pins the input and result and gives the one-based hunk starts on that input and on reversal. Offsets change because earlier edits change the line numbers. Check every context and digest. Reverse in the opposite order.
5. Compare the five regular LF files with [the exact tested set](card-files.tsv). The input controller has **34,409 bytes** here. Neither the 33,517-byte version from step 18 nor the 33,722-byte editor-only version matches. This isolated set contains 100,252 bytes.

As a separate check, the first two published sets reproduced every input that precedes these award edits. Only steps 03 and 12 in the nineteen-patch sequence touch `game/input.js`. The six edits on that version matched one complete context per hunk in both directions. Steps 04 and 10 supply the cards module, step 09 the core change and step 10 the new test file. The public inputs immediately before the two award edits have 8,596 bytes for the book and 12,510 for the test.

The direct entry was `tools/cards-test.js`. It checked the label selector before creating another card page. The rank test reached the cancellation and confirmation assertions before the completion message. The waiting award shared the same object as the current one. Cancellation kept the badge flag. Confirmation cleared it. The next result displayed no badge. Rendering the Hall was stubbed. This check cannot establish real keyboard focus or persistence.

## Additional observations

[Recorded outputs](local-results.tsv) give the nonempty stream's length and SHA-256 for each completed isolated comparison. Each status was zero with empty diagnostics. In the wrong-parent row the wrapper required the exact expected assertion failure. A matching digest alone cannot identify the source selection. The four terminal rows are the same 12 supplied outcomes in four combinations.

- **Name edit.** On the grouped plain round, two cards retained one award and requested one celebration. Two live peers advanced the displayed rank from a supplied position of two to four. The second presentation used a supplied stored rank of four. Keeping the input active across the temporary hide preserved the draft, made no second focus request and allowed one supplied change to rename the same row. This check used the original step-18 change listener. The six-edit input file belongs to the separate clearing check.
- **Immediate focus loss.** Two other final-card cases supplied loss of focus when the row first hid. Both left the row hidden, kept the earlier offer title and draft and requested the secondary control once. When no change was delivered there was no rename. When one change was delivered there was one rename. None of these models establishes native blur or event order.
- **Replacement and Hall.** Using the grouped pair after step 08, three successful openings shared an ID. Six Hall visits passed no highlight, the prior row, no highlight twice, the current row and finally no highlight for the watcher. Only the first list was empty. The other player's row never became the local highlight. Distinct supplied row IDs tested routing. No assertion was made about real storage, duplicate handling or visible highlighting.
- **Page clock.** With a supplied increasing clock and with the proposed zero origin, both samples made three notifications and four log calls, including a replacement after unregistering the listener. The other bubble stayed in place and reset detached both. Deadlines differed. No frame consumed them. Expiry, speech generation and full suite behavior remain untested.

These observations used bounded inputs and the verified local 24.22.3 runtime. No browser, game session, real network or hosted job was used. The tables make the selected drafts and their measured outputs identifiable. They do not register tests, replace the original local receipts or authorize a replay.
