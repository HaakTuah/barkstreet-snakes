# What happens to an unfinished name?

The [earlier card cases](../2026-12-27-isolation/FIXTURES.md) separated focus loss from delivery of a change event. A new comparison asks what happens if another card uses the same title. The input begins with an unfinished draft and storage contains different text.

The [two-hunk proposal](changes/editor.patch) skips the initial hide only for an active input bound to the same nonempty score ID. The second hunk hides an ineligible row when neither rank qualifies. The focus preference stays on the card. Neither hunk adds a focus call, value assignment or rename.

## Eight independent presentations

| Supplied event | Text under test | Observed |
| --- | --- | --- |
| Same title, same eligible entry, focus lost on hide, no change delivered | Previous | The row reopened. Saved text replaced the draft. Focus went to the card. |
| Same refresh | Both hunks | No hide, write, rename or focus request. The input retained its draft and focus. |
| Active entry lost eligibility | First hunk alone | The old rank stayed visible. This is the negative control. |
| Active entry lost eligibility | Both hunks | Row hidden. One synchronous change renamed the old ID. The card took focus. |
| Missing ID | Both hunks | Row hidden. The old ID received the synchronous change. The visible secondary control took focus. |
| A different entry became eligible | Both hunks | The synchronous change reached the prior ID before the visible binding advanced. |
| Same entry, inactive field, different title | Both hunks | Row closed and the explicit guest preference selected the card. |
| Personal best alone qualified | Both hunks | The active draft and focus survived. |

The [output identity](results.tsv) covers all eight presentations. Exit 0 and empty diagnostics indicate agreement with the specified cases, including the stale-rank control. This is a behavioral option. Keep it separate from the [reward grouping](../2026-12-27-isolation/AWARD.md) and from mechanical cleanup.

## What remains open

In the step-18 inputs, `game/cards.js` line 86 binds the current entry only while the row is visible. The existing change listener at `game/input.js` lines 507–510 reads the binding and current field contents when called. Enter requests blur and then moves focus. The selected listener has no scheduler.

A delayed notification after rebinding could see a different ID. Sending the old draft there would also require the old text to be present at delivery. The comparisons give no evidence that a browser produces this ordering. The next useful observation is a real transition, recording the two IDs, active control and ordering using synthetic text, once the browser and review holds permit it. No storage, real input, browser or live focus evidence is claimed.
