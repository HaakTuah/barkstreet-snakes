# Proposed source comment wording for #851

Base `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. These are local suggestions only. The source is the attributed line list in `comments_reader-output/challenge.md`, checked against the initial `quote_comments-output/coverage.md` and the corresponding comment blocks on pinned main. From the scratch root, count the location spans with `awk '/^- [^ ]+[.]js. [0-9]/ && $NF ~ /[0-9]$/ {n += NF-2} END {print n}' comments_reader-output/challenge.md`.

Both counts: 18 attributed spans and 18 disposition rows. The initial 16 and two supported additions cover 208 quoted words by whitespace in 14 tracked files. All 18 have proposed wording. None skipped. The earlier four unconfirmed cases and 19 other exclusions remain outside the assignment.

| File | Quoted lines | Proposed lines | Disposition and limits |
|---|---|---|---|
| `ai/leaps.js` | 161 | 160–161 | Keep the interception opportunity and its valuation in apples. |
| `ai/leaps.js` | 212–213 | 211–213 | Keep the dated 2r check for a way out. The free space, length and stamina conditions still govern it. |
| `engine/powers.js` | 18 | 18 | Preserve 2y’s full five tiles once committed. The earlier release and steering conditions stand. |
| `engine/woodpecker.js` | 169–170 | 169–172 | Retain the 2s intent to avoid isolated land and its date, preceding the exception. |
| `engine/woodpecker.js` | 171–172 | 169–172 | Keep the dated 3+ exception and #611. Advance warning matters. The edge, jump and frenzy conditions follow unchanged. |
| `render/food.js` | 842–843 | 842–843 | Retain the date and difficulty judging release. Leave the last three moves, next move and reduced motion intact. |
| `render/hunger.js` | 6–7 | 6–7 | Preserve the change from an instant swell to a visible meal moving down the body. Keep partial meals and reduced motion. |
| `tools/layout/00-screens.js` | 14–16 | 14–16 | Preserve the phone priority and the baseline wherever the header sits above the board. |
| `tools/layout/15-the-perch-clear-of-words.js` | 11–12 | 11–12 | Limit slight overlap to the narrow case where the full bird cannot clear the row. |
| `tools/render/04-scorch-rainbows-jumps-bridges.js` | 213–214 | 213–214 | Retain 20 October, the pit distortion, bulging outline and rim observation. |
| `tools/rules/10-beetles.js` | 15 | 15 | Use 2w’s minimum escape rate of one third across chases. Keep the straight approach example and measurements distinct. |
| `tools/rules/10-beetles.js` | 112 | 112 | Keep both clustering observations, the spacing rule and its replacement case. |
| `tools/rules/15-round-six-b.js` | 66–67 | 66 and 67 | Make the dated 2r escape check explicit before the jump. A timely return can make the smaller island viable. Keep both outcomes. |
| `tools/rules/21-the-log-in-one-piece.js` | 2 | 2 | Retain the original 2s rationale and date. Keep the example and heading. |
| `tools/rules/34-islands-that-stay.js` | 2–3 | 2–3 | Keep #611, the date, predictable losses, the edge restriction, heading reference and function pointer. |
| `tuning.js` | 10 | 10 | Attribute the mild assessment of food abundance to the owner. Record the change from three apples to two as the design response. |
| `tuning.js` | 40 | 40 | Use the same overall rate target for 2w. Keep approach exceptions, ticks and measured percentages by seed. |
| `tools/rules/28-food-seasons.js` | 2 | 2 | Additional attribution. Keep the idea as a proposal, dated from the 2i queue record. Preserve the three alternatives and visibility. |

## Context and checks

The short assessment at `tuning.js` 10 matches the owner-attributed wording in `docs/archive/design-food.md` 64–65 and `docs/design/04-food-and-the-world.md` 179. The attribution applies to the assessment alone. The sentence in `tools/rules/28-food-seasons.js` 2 matches `docs/archive/instructions/2026-10-29.md` 43 and `docs/handoff/queue-specs.md` 113–117 after case and whitespace normalization. The latter identifies the owner, 2i and 29 October 2026.

`replacements.json.txt` contains 18 nonoverlapping records for 31 lines. Two adjacent decisions share one block. The mixed block at lines 66–67 is split into two records. Line numbers are one-based and inclusive. Each of the four inline records gives a zero-based UTF-8 byte offset to the first slash, with only the comment suffix supplied. All other lines include their existing indentation. The only additional lines are the attribution lead-ins at `ai/leaps.js` 160 and 211.

I checked the source and proposals in memory for span coverage, comment markers, offsets, indentation, equal line counts, balanced context, retained numbers and references, and removal of the attributed wording. The quoted design heading remains. The readings included the project instructions and imports, builder guidance, security and privacy rules, cleaning and sweep guidance, comment guidance, #851 and its comment. The issue leaves host records alone. No project code or tests ran. No checkout or host changes, delivery or clearance of holds. This review covers wording alone and makes no claim about behavior or unassigned material.
