# Woodpecker card copy

For the future wording change on main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Hand replacements keep unrelated material in the long table row out of the proposal.

## Two replacements

1. In `docs/design/09-voice-and-copy.md` line 17, replace only the quoted peck message and its explanatory parentheses, between `and a peck ` and `, so the fact line`, with this fragment.

   `"The woodpecker’s strike caught your head" (in a fight, the strike can reach your head beside the marked tile)`

2. In `docs/design/41-crashes.md` line 107, replace only the text inside the double quotes on the pecked bullet.

   `The woodpecker’s strike caught your head`

Design 38 already distinguishes a direct cut from a fight. In a fight a grounded head at minimum length can go out beside the mark while its own tile stays intact. The shared explanation names the strike and the head without claiming a hole opened under it or that every hit ends the round. The verb differs from both title choices, “Pecked!” and “Drilled!” The rules, titles, cues and other loss messages stay as they are.

## Proposed news

> A clearer card when the woodpecker gets you.

The line is 44 characters including spaces and punctuation, within the 50-character limit. With the automatic `New: ` prefix it takes 49 of the intro’s 59 characters. This describes the wording change only. The future PR would place it first in the news list with its actual date.

## Static checks

Compared both fragments with the proposed return value in the original feedback patch. Verified each source span once at its named line against main, substituted in memory and checked the table delimiters and removal of the stale wording. Checked the news count against version.js lines 5–9, game/core.js line 71 and the length comparison in tools/ui/08-update-between-rounds.js. Read the shared and game review guidance, player text standard and design topics 09, 36, 38 and 41 for these lines. No source or release edits. No runtime, visual fit, speech or independent editorial review claimed.
