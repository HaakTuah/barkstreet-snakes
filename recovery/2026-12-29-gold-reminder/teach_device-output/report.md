# Device memory for personal instruction

Detached step 3 proposal against 626653aed2edf3842c4e19ae5f5fdf1189582b7c. No change to the repository or live storage. All holds remain.

## Choice and use

The existing records entrance exposes JSON load and save through Records.kept, including a tab fallback. Records loads before the controller and lessons. A separate callable keeps lesson policy out of records, identity, scores and sharing. No direct browser storage access, dependency or extra script is required for this proposal.

Create one local device with `voiceDevice(Records.kept, voiceMemory(ownLines))` once the personal lines exist. Keep the current selection locally. Clear it and call `device.nextRound()` for each new board, including the one created by newGame. Preserve both across a pause. Never put them in the game or online state.

Use `device.offer(candidate)` and keep the winning receipt as the current selection. Require `device.ready(receipt, player(), selected)` immediately before placement. At first visible placement call `device.shown(receipt, player(), selected)` synchronously and clear the matching selection. Use the actual current player and selection both times. A false result means the receipt no longer applies. Drop a cancelled selection without calling shown. Keep the relevance check alive during display.

Only a changed count map from an accepted receipt triggers a save. The single planned key `snake-taught` holds just 1 or 2 per ordinary rule, with separate refusal reasons. Missing means zero. The allowlist deliberately fixes the saved vocabulary at 32 counters. Check it again if the line table or exceptions change. A failed write leaves progress intact for later rounds in this tab. Independent open tabs do not coordinate simultaneous writes.

As proposed in the memory candidate, ordinary hunger may recur within either taught round. Last-life warnings return each round. Updated gold totals, wrap expiry and being cut remain current information. Neither class gets a count. The later move coach has independent use criteria. The records reset still clears only scores, story and Best. A future guide reset must clear the teaching key, replace in-memory state and discard pending receipts together. Neither reset nor the coach is added here.

## Evidence and limits

Node 24.22.3 ran `node check.mjs` with the proposed memory module, synthetic receipts and inert storage. The initial import lacked the new module. The completed checks passed for empty data, an unshown selection, a replaced board, duplicate placement, reloads through three visible rounds, special lines, a repeat hunger interval, refusal reason, filtered counters and blocked storage through three rounds. A separate static comparison found exactly 32 distinct stored rule names matching the ordinary personal table after expanding variants and removing both exception sets.

Read AGENTS and its imports, other-builder guidance, the input floor topic, SECURITY rule 7, bugs, game design, tests, test writing and code shape. Applied the teaching queue entry, spec and design 30, limited records, controller, round, guide and script-order passages, lesson triggers, the second memory proposal with its report and checks, and the personal line table. No unrelated bugs identified. No integration, game, browser, project suites or gates run.
