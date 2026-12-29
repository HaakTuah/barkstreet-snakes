# Personal lesson memory review

Stance: adversarial.
Score: 8/10 for the standalone candidate. Hold integration for the status decision and caller changes below.

## Findings

**Blocking for integration. Live status stops after two rounds.** In `memory.js` 3–5, 25–26, 36–38, the third round drops a fresh leaf total and the wrap expiry warning even if both can show. A player planning to cross an edge loses the warning to turn. Design 30 lines 38–42 distinguish changed information from rule lessons. Lines 179–184 cap rules and expressly retire ordinary hunger. I would preserve updated jump, dash, spill and wrap totals, wrap expiry and cuts whenever they recur. Exempt these six keys from counting and the cap, while retaining their event guard. Retain the two visible rounds for ordinary hunger and uncapped urgent warnings. The candidate explicitly chose the other reading. Its changed-event test enforces that choice. Decide this before using that test as acceptance evidence.

Rule: docs/design/30-teaching-by-showing.md, Lessons, Once a round.
Job: asked.

**Blocking for integration. The old caller can bypass correct memory.** In `game/lessons.js` 39, 67–80 an ordinary crash spends the shared crash flag. A later crash to three never reaches its specific line. If that ordinary line was refused, it also lost its retry. The supplied patch leaves this branch intact. Choose the key from the current crash first, offer it independently, and cover the at-three reminder only when crash-to-three becomes visible. Never use the old personal once flags or mark a wrap warning at request time. Let a null offer fall through to other events. At 33–65, shared news also returns before personal events. Offer urgent hits and pickups independently of that banner decision. For a hit or cut, resolve who is affected before setting subject, since the acting snake may be a rival (113–136). These are wiring requirements. The helper itself passes ordinary crash followed by crash to three, including when ordinary crash is exhausted.

Rule: docs/design/30-teaching-by-showing.md, Your snake's voice, How long and How often.
Job: asked.

**Nonblocking under the proposed callback contract. A stale repeat can reopen its successor.** In `memory.js` 22–38 only the latest token per key survives. In synthetic leaf and wrap cases both B then delayed A, and A then B then duplicate A, reopen B if the older callback reports true. Neither inflates the count. A false relevance check correctly rejects both. The old expiry check at `game/lessons.js` 75 only checks that wrapping remains active. An extension can make a warning false while that test still passes. Compare the actual wrap deadline and warning window at placement. For pickups use the latest event and live held totals, including changes from other pickup types and spending. Reject superseded requests before displaying the bubble. A callback after display alone cannot prevent stale words. No growing history of events is needed.

Job: unforeseen.

**Nonblocking with the warning guard.** The helper alone allows ordinary hunger after urgent starvation in the same warning. In `fix.patch` 44–63 the spoken flag prevents this when a meal leaves the warning active. Preserve that check alongside the current warning identity, including on ticks taken by news. Allow the reverse escalation and a fresh episode in the same round. Replace the eager banner flag with visible-placement accounting for the voice.

Job: unforeseen.

## Evidence

`node check.mjs` passed on Node 24.22.3 using the actual proposed personal line table and synthetic callbacks. The printed probes expose the exceptions above. Death, spectator, changed player, missed placement, stale round and guide reset cost nothing. A successful tail drop preempts a pending prompt. The first visible placement spends one round. Later events in the second round can still speak. Start a fresh epoch with a new game, not a countdown or resume.

Read the project instructions and imports, other-builder and reviewer guidance, privacy and rule 7, bug, game design, testing and shape guidance, teaching entry and spec, design 30, lessons, local player and announcements, round reset, guide entry, memory report and checks, line table and three-life patch. No live integration, storage, rendering or project suites. All holds remain.
