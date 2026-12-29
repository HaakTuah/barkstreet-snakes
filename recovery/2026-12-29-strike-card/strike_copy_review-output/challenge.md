# Woodpecker copy check

Stance: adversarial.

**10/10 for the proposed text in scope.** No copy blocker found against main 626653aed2edf3842c4e19ae5f5fdf1189582b7c and the original wording diff.

- Design 09 line 17 has one matching pair of boundaries. Keep the space before the opening quote and the comma after the closing parenthesis. The replacement includes its own quotes and parenthesis, and leaves the table intact. Design 41 line 107 instead keeps both existing quotes and all outer punctuation. The two resulting message strings match the proposed game/core.js line 203, including the curly apostrophe and no terminal stop before the score list.
- Design 38 lines 103–116, 166–174 and 273–282 support “strike” and “caught”. A grounded head can be caught beside the marked tile. The wording avoids claiming beak contact, a hole under the head or certain death at every length. It distinguishes a peck from a fall with a detached piece. Neither personal death title repeats the verb (game/core.js 90, game/round.js 226–231). A round-ending loss has the result title instead and uses the same fact (game/round.js 263–273).
- The proposed news sentence is 44 characters. The automatic prefix brings it to 49, below the 59-character intro. The raw line clears the 50-character limit (version.js 5–9, update.js 92–101, game/core.js 71, tools/ui/08-update-between-rounds.js 32–34). It describes clearer feedback without suggesting different rules. Use the actual change date and first news position as proposed.

This is a static reading of candidate copy. The descriptions and news are hand-edit instructions only. The pinned software still contains the earlier line. No edits to the checkout, runtime checks, layout checks or spoken-output checks. This review does not stand in for a fresh reading of the whole screen.
