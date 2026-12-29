# Player review of the two length 3 lines

Stance: adversarial.
Score: 7/10. Hold this increment for one new player-facing bug. This is a local review of tree `435406eab36ffcc01528d795a6efa09d6babd736`, including the proposed wording separately. All holds remain.

## Blocking P1 — a skipped banner can spend the only food warning

At `game/lessons.js:70–78`, the ordinary warning is marked as used when offered. Let another banner be up when hunger starts at length 4. Lose a segment, with a meal just below the head on the top row. The turn toward the meal and the straight path need the space. The urgent line cannot fit. If the waiting banner reaches the front now, `game/toasts.js:214–220` rejects it at length 3. Eat and grow to 4 in lean snow. The same warning is still active, the urgent line is obsolete and unseen, and the banner flag still prevents a new offer. A player with sound off can go through that warning with neither lesson. The bar remains.

The old ordinary banner checked only whether the snake was alive. The new small-only rejection introduces this loss. The existing queue's three-lesson cap and stale cutoff are separate limits. Keep them. Distinguish a queued line from one actually shown. Release the reservation on a small-only skip while the same warning remains unspoken. Preserve the alarm once, avoid duplicating a still-queued or already-shown line, and let urgent placement count if it happens first.

Reproduction in `check.mjs` on Node 24.22.3 uses synthetic seat 1 with the real player selector, hunger formula, news selection, banner queue and two placement helpers. An inert callback stands in for delivery. At 360 board units, with a 140 × 30 box, head (5,0) moving right and turn down to (5,1), no candidate fits. Draining after growth gives queued then shown. Draining at 3 gives queued then skipped, failing the final assertion with zero shown against one expected. Both record one alarm. This checks control flow only.

Rule: docs/design/30-teaching-by-showing.md, “2. Your snake’s voice” and the proposed “A first pair of lines at length 3”.
Job: asked

## Other checks and limits

- The existing first crash to 3 still teaches through the banner and spends the crash reminder. Earlier round news and the wrap warning still take their turn first. A separate urgent line can displace the reminder. A shown urgent line retains priority during obstruction. Eating invalidates the old line through meal or growth state.
- The selector uses the local player seat, excluding watch-only seats. Autopilot suppresses personal lines. A new round drops the old bubble and clears log and status. The nap path hides it, and the running frame can restore it without repeating the first display. The quick resume path already bypassed normal banner replay.
- Personal lines reuse the name and plain text log writer, leave rival speech and replay callbacks alone, and use a separate polite status. Rival boxes yield to the current line and hint. No actual guest transport, input device, screen, resize, spoken output, storage, sound or game run was exercised. These are source conclusions, with synthetic checks only as detailed above.
- Read AGENTS and imports, other-builder guidance, both review guides, security and privacy rules, bug, game, test and shape guidance, teaching entry 4, queue specification and design 30. Compared the supplied patch, design delta and report with the scoped player, round, HUD, toast, chatter, style and hunger paths. No project tests or gates run. No other helper.
