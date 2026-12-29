# #851 comment attribution

Challenged 2026-12-29 at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Source is the 22 path rows of `quote_comments-output/coverage.md`. Count with `grep -c '^| [^|]*[.]js' quote_comments-output/coverage.md` from the scratch root. All were distinct tracked files.

Both counts: 22 assigned paths and 22 rows below. The recount agrees on 5,002 source lines, 1,608 comment lines, 543 groups and 41 double-quoted spans. All 16 explicit attributions stand. Two more have documentary support, bringing the total to 18 occurrences in 14 files, 208 words by whitespace. The 19 prior exclusions stand. Leave the other four untouched.

## Evidence for the six checks

- `tuning.js` 10 matches the first four words of a longer assessment attributed to the owner in `docs/archive/design-food.md` 64–65 and `docs/design/04-food-and-the-world.md` 179. The matching context is increased food availability from beetles. The reduction from three apples to two is the response described by the comment. The attribution supports the complaint alone.
- `tools/rules/28-food-seasons.js` 2 repeats a sentence from `docs/archive/instructions/2026-10-29.md` 43, attributed in `docs/handoff/queue-specs.md` 113–117 under 2i. Only initial case and wrapping differ. Keep the proposal to vary food supply by round and the date. The two draft design passages and draft queue entry 119–122 no longer quote these spans.
- `engine/view.js` 38–39 has no verified speaker. The ownership reference concerns the snake. A related rule in `docs/design/22-play-with-friends-online.md` 67–68 does not establish authorship.
- `engine/step.js` 276 matches an unquoted parenthetical example in `docs/archive/design-powers.md` 205 in both versions. The attribution at 203 concerns a separate passage.
- `render/bird-perch.js` 84 and `tools/layout/03-devices.js` 30 match headings in `docs/design/31-phones.md` 34 and `docs/design/32-the-owners-playtest.md` 53. See also the heading reference in `docs/archive/progress-done/item-3.md` 38. A playtest mention does not establish literal speech.

## Attributed comment lines by file

- `ai/leaps.js` 161, 212–213
- `engine/powers.js` 18
- `engine/view.js` nothing
- `engine/woodpecker.js` 169–170, 171–172
- `render/food.js` 842–843
- `render/hunger.js` 6–7
- `render/portals.js` nothing
- `tools/layout/00-screens.js` 14–16
- `tools/layout/15-the-perch-clear-of-words.js` 11–12
- `tools/render/04-scorch-rainbows-jumps-bridges.js` 213–214
- `tools/rules/10-beetles.js` 15, 112
- `tools/rules/15-round-six-b.js` 66–67
- `tools/rules/21-the-log-in-one-piece.js` 2
- `tools/rules/34-islands-that-stay.js` 2–3
- `tuning.js` 10, 40
- `ai/decide.js` nothing
- `engine/step.js` nothing
- `render/bird-perch.js` nothing
- `tools/layout/03-devices.js` nothing
- `tools/rules/19-mushroom-spit.js` nothing
- `tools/rules/20-golden-flight.js` nothing
- `tools/rules/28-food-seasons.js` 2

Only assigned comments and relevant attribution matches in the allowed records were checked. Technical literals, labels, section references, game ownership and indirect reports stay intact. No code review, tests or edits to project files. No claim about other paths or sources.
