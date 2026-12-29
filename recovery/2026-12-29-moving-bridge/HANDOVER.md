# Barkstreet Snakes · 29 December 2026 · The last safe turn off a moving bridge

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Three player decisions

Apply each patch with `git apply --index` on its own named parent. Check `git write-tree`. Restore any named check.mjs.txt as check.mjs outside the game. Run from the resulting tree under Node 24.22.3. The three trials do not stack. They leave actual display, comprehension, guest delivery and approval open.

### How long can I stay on a snake?

[Moves](teach_crossing-output/check.mjs.txt) · [report](teach_crossing-output/report.md) · [increment](teach_crossing-output/fix.patch) on [the refill base](../2026-12-29-refill-before-wrap/teach_both2-output/whole.patch) `394811fa3ca73119d6bd0d93a780eb673b41fa56` → `afe961026fab8e9c6288e77f935819ad3553696d`.

The rider turns left on move seven to (10,11). Up on eight reaches bark. Straight bumps the hole just vacated at (9,11) and leaves the rider stunned on the last segment. Up on nine is too late. The tail goes, the rider falls. No simultaneous hit on nine. Keep the separate [seat question](../2026-12-29-bridge-seats/HANDOVER.md) open.

“My bridge goes with that tail.” At five cells the snake says nothing. At four it can say this under shared news with chatter off. A first placement as late as move seven counted. Blocking through seven and bouncing spent nothing. The old version missed move two. The new example and four other fixtures passed, but **the shape gate failed**. game/lessons.js bridge at 335 has twenty branch points against fifteen allowed. Split its responsibilities and rerun before using it. Do not alter the gate.

### Will the charge last?

[Moves](teach_expire-output/check.mjs.txt) · [report](teach_expire-output/report.md) · [increment](teach_expire-output/fix.patch) on [choices2](../2026-12-29-changing-power/teach_choices2-output/whole.patch) `7552debc4de525fe1b7aef1e6858bd26f49a9b9d` → `8a6898e4a2f95f62d251cdc2743244a906e6b6c4`.

The landing move is current tick plus remaining moves minus one. Equality still works. A pickup that expires earlier cannot buy the longer cut, and must not rule out a shorter safe dash. The edge example failed before. It, the [independent check](../2026-12-29-changing-power/teach_choiceread2-output/check.mjs.txt) with --fixed --expiry --expiry-fixed, four earlier fixtures and the shape gate passed. Still possible for the board to change after the press.

### Which lesson can wait?

[Moves](teach_crossplay-output/check.mjs.txt) · [report](teach_crossplay-output/report.md) · [increment](teach_crossplay-output/fix.patch) on the same choices2 parent or [whole](teach_crossplay-output/whole.patch) on main `626653aed2edf3842c4e19ae5f5fdf1189582b7c` → `e69f7f9cb8f7e37721d94799a002b0185c4ccf0b`.

The loss at three speaks before contested landing, a fresh cut interrupts the old lesson about fire and a displaced refill gets a new reading before the old duration. The focused check failed on the parent. Here that check, five neighbours, the independent seven cases with --fixed and twelve of fourteen earlier checks passed. Shape passed. Preserve these exceptions.

- This combination still fails the four expiry cases above. Integrate the fix separately.
- [Earlier mixed pickup](../2026-12-29-after-the-bite/teach_gains-output/check.mjs.txt) line 217 expects the dash warning at landing after wrap. It got the refill instead. Test with shared news and an unheard warning, especially when turning to the edge would be fatal. Do not assume a copy mismatch.
- Gainsread line 245 expects a key while a rival threatens the path. Aloft 212 and choices 371 expect banners now displaced by speech. The original checks stand. See the report for repeat cut news and the independent turn after the first charge.

### Patch bytes

Stored copies apply as saved. To reproduce the original bytes only, add one ASCII space on the following empty context rows. Values are original SHA-256.

- crossing fix 26,39 — `f62fb6867064a08b93a44ba2fee1f900462e173cb4dcd6bcd5c917da319829fb`
- expire fix 8,19 and remove the appended final line `# End of patch.` — `4b1dddbe52adc1a710dc68dc8d2042c1beda50047bc438e63d1b2fc4bb9f3013`
- crossplay fix 17,28,30,67,89,110,112,131,193,262,298,313,374,390 — `20bfb19fbeccfb389e600989e2e72333993627c3f48ae60377e3d0dd498c8e5f`
- crossplay whole 8,16,37,57,62,85,363,411,422,424,461,483,504,506,522,578,1145 — `36573c8e7400ee968b0fd9b41785d15c3cfcf40b097956c3ffb7689b0e68a939`
