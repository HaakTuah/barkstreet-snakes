# Optional controls for a personal pickup line

Incremental on c0c67dd0caf98ee85138617352e8abe1fc9fd6ed. Only chatter/talk.js and style/panels.css change. No pickup is wired by this patch.

## Caller contract

Keep the existing Chatter.teach(snake, text, options) contract. The words alone must remain true, intelligible, first person and at most 32 characters. Add touch set to touchFirst and a live cue getter. Return 'jump' or 'dash' only on an appropriate line while that control is unused and safe to suggest. Return null otherwise. Omit both options for hazard-only lines or if safety, input or use is unknown. Callers retain responsibility for safe routing, move availability, use tracking, timing, still, avoid and shown. A static move string cannot withdraw after use.

The personal line gets one chance at the cue when offered. Recheck it at layout. On withdrawal, leave the words, remove the control from the bubble and live status, and retain the original historical log. If the larger bubble fits nowhere, allow a safe plain line. If neither version fits, wait without announcing or counting either. The same reservations and lookup apply to both sizes.

## Readings taken

The visible labels and plain equivalents use Space or click, E or right-click, Tap and Swipe ahead. The small fingertip, ring and turning arrow are an unverified visual choice. Mouse clicks refer to the board. A fresh swipe compares against the last queued turn or current direction. A repeated turn can be suppressed. A stationary tap may arm a jump, and movement can retract it. Buttons and the scoreboard do not take jump taps. These are control labels, never guarantees that a move will work now. Leave the cue off if the route cannot be verified.

Read AGENTS.md and imports, core/tools/other-builders.md, SECURITY.md, core/floor/topics/input.md, core/tasks/bugs.md and game-design.md with its screen module. Read applicable sections of core/kinds/screens.md, core/tasks/tools.md, tests.md, code-shape.md and checks/sizes.json. Read teaching entry 4, its queue spec and design 30's personal voice section. Checked game/input.js, game/core.js, game/lessons.js, chatter/moments.js, chatter/talk.js and style/panels.css for contract and placement.

## Proof and limits

From the patched checkout run Node 24.22.3 on check.mjs. Synthetic inert elements, fixed dimensions, a fixed clock and a head coordinate stub exercise the actual Chatter API. The starting patch failed the first missing control assertion. The candidate passed all four variants, explicit and missing input, invalid cue, queued heading, blocked and withdrawn cues, log and status, adjacent size and clearance boundaries. The diff has clean whitespace and applies against the staged base.

No unrelated bug or further proposal. No live play, browser, rendered layout, assistive technology, timing, suites or gate checks. The actual look, fit at device sizes and screen reader delivery remain unverified. All holds remain.
