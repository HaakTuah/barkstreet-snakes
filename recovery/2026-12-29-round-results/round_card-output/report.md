# Round result text · #843

Local proposal against `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Only `game/round.js` in the game system changes, entirely inside `endRound`. The assigned overlap with pending card work is the reason to consider this path. The scheduled issue's historical list does not rank this file in its first ten.

The new local `playerSummary` handles absent results and wins first. It names the placement and formats the common time and score once for losses and draws. The cost is a short-lived pair of values and seven extra source lines. The return carries the cause even with no result because the offline guide still needs it. The call stays between the celebration and the online check. All card objects, action references, lobby calls, timing, controls, storage and other functions remain unchanged. No additional script name or dependency.

The recorded shape for `endRound` is 30 lines and 23 branches. A manual count using the reader's definition gives 37 lines and 15 branches for the outer function and 11 lines and 8 branches for the inner one. The total decision count stays the same. The benefit is separating placement wording from card routing and removing a repeated suffix. This is an estimate, with no shape run or baseline edit.

## Comparison

Before editing, the isolated original matched itself in 60 synthetic cases and the probe detected 16 deliberate faults. The final candidate matched all 60 with the same controls. Node 24.22.3 compiled only the extracted function for execution. The probe pins the input digest and checks bytes outside that function. No game scripts or actual handlers run.

Four modes (offline, host, guest, role change on lobby send) each cover 15 setups including wins, best, friends, rivals, draws, missing cause, watched play, missing result or reward, multiple survivors and changing values. The trace tracks ordered reads and calls, flavor picks, sound and celebration, formatting, guide, nested card keys and values, references, frame deadline, controls and exit. Controls perturb survivor scanning, picks, sound, placement, score, cause, lobby send, action identity, key order, guide, timing, controls, reward access, host name, watch label and reward identity.

A synthetic local win with no reward still throws TypeError before sound playback. A nonwinning player with no reward gets empty result text. No evidence here establishes a missing reward in actual play.

From the checkout with the candidate applied and these files in a sibling output directory, repeat with

```sh
set -o pipefail
git show 626653aed2edf3842c4e19ae5f5fdf1189582b7c:game/round.js | node ../round_card-output/probe.mjs game/round.js
node --check game/round.js
git diff --check
git apply --check --reverse ../round_card-output/round_card.patch
```

All passed. Forward application also passed `git apply --check --cached` against the unmodified index. The original comparison used the same probe before the edit.

## Reconciliation and limits

Keep just one implementation if another change touches the same summary. Recompare the isolated proposal against its own base before integrating. No pending branch was inspected. No broader checks, suites, simulation, browser, real records, audio, storage or network play were exercised. Delivery checks and baseline reconciliation remain separate. The probe uses built-in Node facilities and project-specific fakes only.

Read #843, AGENTS and its imports, other-builders, tool, cleaning, code-shape and security rules, shape and size settings and the JavaScript reader definition. Checked the loss, replay, online and screen guidance in `core/kinds/game` (the older task path is absent), design topics 12, 21, 22, 30 and 33, and the round and pending-card source locations. No gameplay or design decision changes.
