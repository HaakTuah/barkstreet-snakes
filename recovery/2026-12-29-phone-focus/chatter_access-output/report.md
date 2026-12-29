# Chatter on short phones

**A blank fold button is possible on main at 626653aed2edf3842c4e19ae5f5fdf1189582b7c.** The DOM mismatch is reproducible. Actual Tab navigation, focus painting and assistive output remain unobserved. Treat this separately from cleaning.

## What the page allows

- The phone layout applies at widths up to 440 px, independently of the pointer. The ledge changes from hidden to laid out at zero height (`style/panels.css:398`, `style/phones.css:136–160,176–178`). The board can consume the remaining height. The flex parent takes the remainder and may have zero height or less than a row (`style/base.css:93–116`, `style/panels.css:464–472`). The design identifies 320×460 and 375×548 as examples without a row (`docs/design/31-phones.md:47–70`, `33-one-screen.md:17–31`). Those are design examples, not measured here.
- `index.html:174–186` places a separately labelled section immediately after the switch row. With chatter enabled and the ledge laid out, `game/screen.js:148,176–190` assigns the section a button role, tabindex 0 and an expanded state. It then assigns fit none for zero height or a log that still overflows, without revoking them (191–216). `style/panels.css:485–503` hides only the children. The parent remains a rendered flex box with no panel or caret. This also applies with an empty list because CSS gives it placeholder text.
- In normal keyboard navigation the parent is a candidate after the switch. Zero area alone does not hide a rendered element. At small positive heights the blank parent can even show a pointer cursor (`style/phones.css:187`). The global focus outline (`style/base.css:154`) can still frame the box. Calling the focus ring invisible in every browser would overstate the evidence. Main is inert while the book or picker is open (`game/book.js:20–40`, `game/cards.js:215–224`).
- Enabled with no room differs from switched off. Off sets the log's hidden property (`game/input.js:490–496`), suppresses folding and removes the attributes. Outside the phone layout the fold attributes also go away. The switch stays separate. The design distinguishes toggling chatter from toggling the panel (`docs/design/13-lines-and-announcements.md:32–33`).
- Tapping bare space cannot fold. The click handler excludes the section itself and touch handling recognizes only its panel children (`game/screen.js:155`, `game/input.js:285–294,378–380`). In contrast, Enter or Space on the section can flip and persist the preference even at fit none (`game/screen.js:149–156`). Another source finding applies even with a visible panel. Preventing default does not stop bubbling, and the document's button exceptions match native buttons only. Space can also request a jump or wake, and Enter can reach round commands. Repeated keydowns reach the section before document repeat guards (`game/input.js:178–198,212–232`, `docs/design/42-controls.md:17–20`). These are static paths, not observed inputs. The proposal leaves event routing alone.

## Isolated proposal and evidence

`fix.patch` affects only `fitChatter`. Keep aria-expanded during measurement because it sets 26 px of right padding for the caret (`style/phones.css:187–194`). Publish the button and tab stop only for a fitted phone panel. Clear all three attributes otherwise. If that phone panel had focus when it disappeared, request blur only on that section. Removing tabindex alone cannot be relied on to clear existing focus. No substitute target is chosen. The box remains measurable, so a resize can restore the control (`game/screen.js:218–220,239–253`). No layout, selector, storage or preference writes were added.

From the pinned clone root, with Node 24 and the three files together in the adjacent output directory, run

```sh
node ../chatter_access-output/check.mjs
git apply --check ../chatter_access-output/fix.patch
node ../chatter_access-output/check.mjs --proposal
```

Only the extracted function runs, using fake rectangles, attributes and a simulated active element. The proposal runs in memory. The first focused check before the proposal failed 9 of 30 cases on main. After adding a fresh 1 px case and populated rows, main passed 42 and failed 24 of 66, all the enabled phone none cases. The proposal passed 66, failed 0, skipped 0. The patch applicability check passed. The model gives one strip row 24.6 px total, exercising 23 and 24 px below the fit threshold and 25 px above it. It covers 0 and 1 px, reopening, automatic and both saved choices, a wider layout, switching off and back on, the measurement attribute, and a blur request versus leaving unrelated focus alone. It checks calls to a fake object, never actual focus.

## Limits and readings

A browser would still need to establish Tab order, outline visibility, the switch's accessible name, what follows loss of focus, and whether a provisional none in the first pass of `fitColumn` can unnecessarily release focus before the second pass. Visible-panel key routing should be considered independently. No game, UI, existing tests, engine, checks or delivery ran. The clone is unchanged.

Read the project instructions and imports, other-builder guidance, security and user-data rules, applicable tool guidance, bug and test rules, core screen points 8, 9 and 13, game design and screen guidance, and the design and source sections cited above. Used local source searches, Node 24.22.3 and an unapplied unified diff. No conclusions about coverage of existing tests.
