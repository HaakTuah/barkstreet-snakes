# Card presentation proposal for #843

The isolated comparison matched 42 card displays and 4,082 events on Node 24.22.3. The proposed change touches only `showCard` in `game/cards.js`. Keep it separate from any change to ranking, keyboard handling or controller state. Recheck the proof if any of these interfaces change.

## Why this separation

The main path now shows the controls, renders the lobby, presents the reward, reveals the overlay, announces the card and sets focus in sequence. Two local functions share the existing reward by reference. `showReward` resets the badge and name row, celebrates once and coordinates editing. `showRank` chooses the prompt, with the Hall taking priority over the personal list. Both eligible paths now share one write that reveals the row. No new global, callback registration, helper property, record format or state container is introduced.

The title check intentionally runs after filling the rank text. On a second title the row can be hidden but its text still changes. An active editor keeps its draft and receives no focus call. The same title can return after a pause. A missing entry hides both rows without clearing the older naming target. The patch preserves repeated active-element, name, player and rank-field reads, including their short circuits.

The outer declaration still spans 68 lines because its private functions are inside it. By inspection the branch counts are 19 for the outer path, 15 for the reward and 7 for the rank, previously 41 together. The remaining long focus choice stays intact. These estimates do not establish a shape result. No checks or baselines were changed.

## Reproduction

Start in a clean disposable checkout with the evidence directory beside it. Use Bash and Node 24. The first isolated assertions ran before changing the source. The final fixture also checks the unchanged source with the extra rank case and action identity assertions.

```bash
set -euo pipefail
base=626653aed2edf3842c4e19ae5f5fdf1189582b7c
test "$(git rev-parse HEAD)" = "$base"
out=../card_presentation-output
git show "$base:game/cards.js" | node "$out/check.mjs" --base
git apply --check "$out/card.patch"
git apply "$out/card.patch"
git diff --check
git show "$base:game/cards.js" | node "$out/check.mjs"
git apply --reverse --check "$out/card.patch"
```

Both runs should report 42 matched cards and 4082 events. The second must say `patch comparison`. From an already patched checkout run only the comparison with the same variables. The proof checks the pinned file, extracts exactly one reviewed declaration by its column-zero delimiters, checks the candidate digest and requires the surrounding source to be unchanged. Only that declaration executes in a Node VM. The checks compare complete ordered event arrays and per-step snapshots in memory. The event count is for one side.

## Coverage and limits

- Two runs of 21 steps use distinct keyboard and touch prompt markers. They include the first and repeated start, quiet countdown, forced card focus, lobby, spectator, missing entry, top three, fourth without a best, tenth with a best, personal best and neither rank. Cases include solo, host and guest card shapes, a shared reward after death and pause, same and different titles, naming mid-edit, and saved and absent names.
- Proxies record field reads and writes on the card, reward, rank, player and fake elements. Accessors track state and focus reads. The trace includes selector calls, class operations, text and value updates, visibility, scroll, control updates, sound, effects and announcements. Assertions cover identity, ordering and the dialog, primary, secondary or untouched focus with scroll prevention.
- The selector remains `#overlay .card`. Relevant hooks include `.beat`, `.ended`, `.carved`, `#overlay-badge`, `#name-row`, `#name-rank`, `#name-input`, `#card-links`, `#start`, `#watch`, `#friends` and `#how`. The declaration, literal effect calls and focus options remain intact. The proof never executes `yourRank` or `announcement`. Online status is a fixture input and the returned ranks are synthetic.
- Fakes cannot establish actual layout, browser blur on hiding an input, Tab order, note dismissal, speech, sound, storage, keyboard events, lobby rendering, network behavior or rank calculations. No game, browser, simulation, project suite or gate ran. No behavior fault was established.

## Durable test route

Before integration, carry the behavioral assertions into a small Node test in the style of `tools/news-starts-test.js`, using a fake page and the existing project test entry for input. Use the repository's parser or load the card script with inert listeners. Keep the expectations about shared rewards, active drafts, prompt priority, quiet cards and focus. Leave the fixed digests and comparative tracing in this disposable proof. The existing input tests in `tools/input/02-mouse.js` and `07-cards-setup-and-lessons.js` cover accidental focus. The UI tests in `tools/ui/02-desktop-death-and-round-cards.js` and `05-fullest-death-card-on-a-phone.js` cover real card transitions and compact layouts. Preserve those checks and verify a real focused draft through the results transition when browser checks are authorized.

## Readings

Read public #843, AGENTS and its imports, the other-builder instructions, the security floor and input rules, project security, cleaning, code shape, test writing, and the relevant tools, test and game screen rules. Checked designs 33, 42 and 43 against the card markup, styles, controller callers, input handlers, scope and UI selectors. Used the existing Node VM, strict assertions and built-in hashing for the local proof. No outside package search or installation was used under the restricted brief.
