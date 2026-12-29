# Independent challenge of #843 card presentation

Stance: adversarial.

**8/10 for the draft.** No behavior regression found in the isolated change. Keep this as partial cleanup. The draft still needs project-level evidence before integration. No approval or change to any hold follows from this review.

## Findings

**P1 for integration, proof gap.** At `game/cards.js:47–73` the helpers still decide whether an active name field survives a transition. The supplied disposable checks and this challenge cannot prove browser focus or change-event behavior when the parent label briefly becomes hidden. The input tests at `tools/input/07-cards-setup-and-lessons.js:28–57` cover accidental focus. The phone checks at `tools/ui/05-fullest-death-card-on-a-phone.js:44–95` cover layout and completed edits. Neither section exercises a pending edit across results. Before integration, retain durable checks for prompt priority and once-only effects. When permitted, check that an eligible edit through results keeps focus, value and naming target and saves once on change. Project tests and required unchanged-play proof remain outstanding.

Rule: core/tasks/cleaning.md, How cleaning is done, safe first.

Job: asked

**P2, inherited edge case.** A shared reward without a new best, initially ranked #2 and then #4 while editing, leaves the row hidden on the second card in both versions. The fake input retains its value and naming target. The focus exception at line 59 only protects an offer that still qualifies. This limits any unconditional claim that a draft remains visible. Design 42, “Small mercies at the keys”, expects continued typing. Incoming shared scores can change the list between cards (`game/friends.js:367–369`, `records.js:151–157,194–201`). Actual reachability, browser blur and save timing remain unverified. Track separately if confirmed. Preserve the existing behavior in this cleanup.

Job: unforeseen

## What held

- The seven displays matched with 63 logged calls per side. The first focused editor left first-card focus pending. After blur, a lobby with a missing entry focused the dialog, then the next lobby focused its secondary action. Throwing accessors guarded skipped reads of the focus override, missing entry's best flag, non-best celebration flag and eligible Hall rank's personal fallback.
- A lobby callback supplied a reward. Sound then replaced the card's reward and changed the original object's entry id. Both versions marked celebration before sound, kept the original reference, used the changed id, and celebrated once. A second title changed the hidden rank text from Hall #8 to personal first without renewing the offer. A name lookup that moved focus to the editor prevented both suppression and draft replacement on a third title.
- The reset still precedes the entry guard. The Hall test and personal fallback retain their bounds and read order. Rank text uses `textContent`. The single reveal follows either text write. The selector `#overlay .card`, classes `beat`, `ended`, `carved`, name label and input, badge, actions and links still match `index.html:106–147` and `style/small-boards.css:116–131`. No new input, markup, storage, external call, global or weakened test.
- A reader following presentation can now reach the control update before reading reward rules. There is one reveal instead of two. The helpers still share mutable page state and the long focus choice remains. The declaration spans 68 lines before and after. The supplied gate result still lists it. Count this as a separation of concerns only. An eventual cleaning change needs the applicable baseline update and cannot claim the entry removed here.

## Reproduction

Run in the clean pinned checkout with the two output directories beside it, using Bash, GNU patch and Node 24.22.3.

```bash
set -euo pipefail
test "$(git rev-parse HEAD)" = 626653aed2edf3842c4e19ae5f5fdf1189582b7c
git apply --check ../card_presentation-output/card.patch
patch --batch --quiet --output=- game/cards.js < ../card_presentation-output/card.patch | node ../presentation_review-output/check.mjs
git status --porcelain
```

Expected output is `7 matched displays, 63 logged calls per side` and a clean checkout. The check pins both file digests before extracting only the reviewed declaration. It compares selected calls and explicit state assertions. Synthetic callbacks stress ordering. They do not model real effects, lobby behavior, ranking, speech, persistence or layout. The first fixture attempt copied a cleared reward and was corrected to pass the shared reward explicitly on subsequent displays. The supplied script was read only. No suite, game, browser, simulation or gate ran.

Read public #843, AGENTS and imports, other-builder and reviewer instructions, tools, floor privacy and input rules, SECURITY, both review guides, cleaning, code shape, game and screen rules, designs 33, 42 and 43, relevant callers, record and input handling, markup, styles, test sections, baseline and the three draft files.
