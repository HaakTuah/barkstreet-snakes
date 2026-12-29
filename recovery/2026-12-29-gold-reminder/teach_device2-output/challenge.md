# Personal lesson counter challenge

Stance: adversarial.

Detached counter only, 9/10. No blocking counter defect reproduced. The two shown rounds belong to the device. Switching players cancels a pending line and does not buy two new rounds.

## Integration conditions

- Keep one controller across boards and one active selection. Clear the selection on any change of player or board. Call nextRound once on board replacement, never on waking. A stale receipt fails on a different player, but a player who leaves and returns before placement can match again. Drop cancelled receipts permanently.
- A visible interruption retires every earlier offer. Reoffer a still-relevant displaced lesson against current state. Call shown only on actual placement with the current player and winning receipt. The counter cannot detect a line committed while hidden. A visible line cut short counts as shown under this reading of design 30.
- Keep stable event identities per hunger episode, wrap warning or individual pickup and cut. Reject expired or superseded events in still. The memory remembers only the latest occurrence for each repeating line. An older status freshly offered after a newer one needs that freshness check.
- Check starvation at three even within an existing hunger episode. The boolean in the base game's lessons.js lines 77–79 would skip escalation. The detached counter accepts it even after ordinary hunger has expired. This is a caller requirement, not a finding against the counter. No separate hunger change reviewed.
- An actual first use and a spoken lesson are separate facts. Record use at the action even if speech loses selection. The counter cannot decide whether a control cue is still needed. Keep the coach out of its saved counts. Guide reset later needs to replace live state and pending selection together with saved counts, independently of the existing records reset.

## Nonblocking maintenance gap

The 32 ordinary rule names in device.js lines 5–12 are maintained separately from the line variants and exceptions. A future omitted rule would appear learned within a visit and return on the next visit. Derive permitted counters from one definition or retain the complete table comparison as a repeatable check when integrating.

Job: unforeseen

## Evidence

Node 24.22.3 ran check.mjs against the proposed device and memory with an inert adapter and a small synthetic line table. Three visits including the final fresh board, six writes under one key. Only shield, ordinary hunger and the landing refusal reached two. A different refusal stayed available. Displacement, lost relevance, player change, autopilot and board replacement all rejected unshown receipts. Repeating statuses, escalated hunger, renewed starvation, crash at three and independent first use remained available. No browser, game, live records, suites or gates exercised. All holds remain.

Read AGENTS and imports, other builders, reviewer and review guidance, floor privacy and input, SECURITY, bug, game design, test and shape guidance, teaching entry 4 and design 30. Compared the detached device, report and original check with memory and line definitions, and the relevant records, lesson, board and guide passages.
