# Independent wording review for #851

Challenged 2026-12-29 against main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. The proposal is `comment_text-output/replacements.json.txt`, SHA-256 `72bb0afbafbc7bc9fd2aaaf767cb9a6a9792e1cda44e4ef59e97d0973e3f5801`. I checked the current issue and its note, the proposal and its coverage, and the assigned spans in their original comment blocks. I applied the project and core review guidance, security and privacy rules, and cleaning and sweep rules.

Source and count from the scratch root

```sh
awk '/^- [^ ]+[.]js. [0-9]/ && $NF ~ /[0-9]$/ {n += NF-2} END {print n}' comments_reader-output/challenge.md
```

Both counts: 18 attributed spans and 18 results. The spans contain 208 words in 14 files. The quoted design heading is a separate reference.

## Follow-up on 2026-12-29

All three wording risks are resolved. No blocking or other findings remain in the assigned scope.

1. `tools/rules/10-beetles.js` 15 and `tuning.js` 40 now identify an overall minimum rate. Two escapes in six chases meet that rate even if the first three end in capture. The approach example and measured results remain separate.
2. `tuning.js` 10 now attributes only the mild assessment of abundance to the owner. Round six A is identified separately as the change from three apples to two.
3. `tools/rules/15-round-six-b.js` 66–67 now explicitly requires a pre-jump assessment and rejection if escape would be too late. A timely return still permits the smaller island, consistent with `ai/leaps.js` 211–213 and the second example.

I confirmed the revised digest above. Restoring those four proposed lines in memory reproduced the earlier digest `c50a2f37fa0bef1fb4d66f940a4e74d3ba69dda41f2baa622801a0c21a4da960`. The revised coverage accounts for all four lines and all 18 spans. I repeated the structural and quotation checks below on the revised data.

## Results by original line

| Source | Result |
|---|---|
| `ai/leaps.js` 161 | Timing and interception retained. Apple valuation remains the implementation's explanation. |
| `ai/leaps.js` 212–213 | Dated 2r check retained with detached land, free room, body length and stamina deadline. |
| `engine/powers.js` 18 | Full five tiles after commitment. Early release and steering survive. |
| `engine/woodpecker.js` 169–170 | Dated 2s intent and rationale remain historical. |
| `engine/woodpecker.js` 171–172 | Later 3+ exception, date, #611 and advance warning retained. Edge contact is necessary. Jump reach and frenzy context still follow. |
| `render/food.js` 842–843 | Date and difficulty judging release retained. Countdown, next move and reduced motion remain. |
| `render/hunger.js` 6–7 | Previous instant change, visible progression, partial refill and motion context retained. |
| `tools/layout/00-screens.js` 14–16 | Phone priority preserved alongside the broader pinned minimum and layout tradeoff. |
| `tools/layout/15-the-perch-clear-of-words.js` 11–12 | Minor overlap remains confined to the 320 px example. Full size and the limited check remain. |
| `tools/render/04-scorch-rainbows-jumps-bridges.js` 213–214 | 20 October and distortion over a pit retained, including the outline and apparent rim loss. |
| `tools/rules/10-beetles.js` 15 | Finding 1 resolved. Approach example and measured results remain distinct. |
| `tools/rules/10-beetles.js` 112 | Both sizes of cluster retained with the spacing and replacement rules. |
| `tools/rules/15-round-six-b.js` 66–67 | Finding 3 resolved. Date, 2r, both islands, both jump states and outcomes retained. |
| `tools/rules/21-the-log-in-one-piece.js` 2 | Original dated 2s intent remains with heading and geometry. |
| `tools/rules/34-islands-that-stay.js` 2–3 | Edge and advance warning retained with date, #611, exact heading, function pointer and full survival conditions. |
| `tuning.js` 10 | Finding 2 resolved. Main's attributed assessment matches the four-word excerpt in the same beetle context. |
| `tuning.js` 40 | Finding 1 resolved. Tick values, approach exceptions, seed identifiers and percentages preserved. |
| `tools/rules/28-food-seasons.js` 2 | Dated proposal retained, distinct from three implemented alternatives and their visibility. |

## Cross-checks and limits

The two food assessments on main at `docs/archive/design-food.md` 64–65 and `docs/design/04-food-and-the-world.md` 179 support attribution of the assessment. The corresponding rehearsal passages paraphrase it. The seasonal idea matches main at `docs/archive/instructions/2026-10-29.md` 43 and `docs/handoff/queue-specs.md` 113–117 after normalizing case and spacing. The latter ties it to 2i and 29 October 2026. The corresponding rehearsal passages at 16 and 119–122 support variation by round as a suggestion.

The non-executable JSON has 18 records for 31 distinct source lines. The two woodpecker spans share a record and the mixed 2r block takes two. One-based inclusive ranges match. The four zero-based UTF-8 offsets are 2, 2, 28 and 28 in record order. In-memory substitution preserves every prefix before the first comment delimiter, indentation, line count and all surrounding code. No source quotation remains in its proposed span. No player-facing string or reference changes.

This is a local reading of assigned wording only. The earlier exclusions and other files were outside scope. No project or supplied code, tests, gameplay or measurements ran. No host or project edits, delivery, approval or change to holds. Recheck changed wording and offsets against the target revision before use.
