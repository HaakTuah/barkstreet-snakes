# Bridge tips over pits

**Detached hypothesis only. No rule adopted.** Pinned base `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, 2026-12-29.

**Proposed choice.** For a new entry, treat a tip scheduled to move off a pit as absent throughout ground collision resolution. With no other occupant, a walking head hits the rim. A landing uses the existing open-hole landing rule. A shield may preserve the physical tip for a rider already there. This distinction between entry and continued support needs design review.

## Reproduced before editing

Both supplied one-step checks failed at the dying tip. The independent rotated board also showed a crash cause split on a surviving bridge. The added check exchanges seats on identical two-human boards. Unless indicated the bridge hits the edge moving right, while the four-cell rider approaches from below. The six differences below disappeared with the candidate.

| Target | Rider processed first | Bridge processed first | Candidate in both seats |
| --- | --- | --- | --- |
| Length 3 tip | Rim, lives | Falls at target | Rim, lives |
| Length 4 tip | Rim | Hits bridge | Rim |
| Length 4 shielded tip | Rim | Hits bridge | Rim, shield spent with zero loss for bridge |
| Tip coincident with rider's retained body | Bites self | Hits bridge | Bites self |
| Landing at length 3 tip | Dies at prior cell | Dies at target | Hole death at prior cell |
| Landing at length 4 tip | Hole death | Boxed death credited to bridge | Hole death at prior cell |

Rim here means the rider stays put, loses one segment and records a hole impact with wall attribution and no killer ID. For both synthetic landings the proposed death has wall attribution and no killer ID. In the overlap case the longer rider loses three either way. The landing boards supply a pending landing directly. They test collision consequences only. Whether such a landing would be chosen or reached in play is unknown.

Eleven controls matched before and after. Moving tips deny entry, growing and stunned tips support it, and a stunned rider falls when the tip leaves. A shield preserving the tip supports a rider already there. A dying neck and a dying growth-held tip admit a rider who then falls. A surviving neck supports passage. On bark a moving tip frees its space and a crashing tip blocks it. In the chain case the rider hits a rim, restoring its own tail on bark and stopping the other snake even when that takes another collision pass.

## Cause and limits

The occupancy pass omits moving tips. The crash loop stamps them back immediately and skips heads already marked as crashing. At minimum length the estimated loss is zero, so the newly stamped tip qualifies as a bridge. Above minimum length it can become a wall instead. Another body at that cell can also lose its attribution when overwritten. See `engine/step.js` lines 126–145 and 205–239, and `engine/pits.js` lines 12–24 on the base.

The patch keeps the bark write and omits the pit write. It also caps bridge eligibility at the scheduled departure even when some other occupant supplies a mark. Bodies brought down by midair bumps keep their existing treatment. No changes to crash costs, the shield decision, fall resolution, the ordering of passes or the landing code. The shared collision input still changes landing outcomes as shown above.

**Open alternatives.** Admit a rider onto a collapsing tip like a dying neck, then let it fall. Refuse entry but credit the body instead of the rim. Require surviving support for every entry, changing the dying neck as well. Or decide entry from actual post-crash retention, including shields, failed flashes and boxed deaths. That last choice would require resolving dependencies with room after stun, which itself consults bridges. Landing and walking could also be assigned distinct rules. Design 40 lines 190–211 describes a tail deadline and continued support but does not explicitly settle simultaneous crashes.

**Limits.** The overlap check exercises preservation of the rider's own body mark. A separate third body's mark enabling an otherwise ineligible tip cannot be isolated with two humans. The cap for that case follows from code inspection. No claim about all overlaps, air bumps, cuts, other disappearing segments, shield fallback when boxed, generated positions or general order independence. Scope and checks are insufficient for adoption.

## What let it through

The existing crossing and stranded-rider cases do not exchange seats at a simultaneous crash. A survival comparison alone also misses impact credit. The new check compares both participants by role, including head position, length, survival, death classification, cause, attribution and crash loss.

## Replay and readings

In a disposable checkout at the pin use Node 24.22.3. Run `node ../bridge_policy-output/check.mjs`, `node ../bridge_guard-output/check.mjs` and `node ../bridge_order-output/check.mjs` separately. All three exit 1 on the base. After `git apply ../bridge_policy-output/fix.patch` all three exit 0, including all 17 paired cases of the new check. The saved patch was applied, checked, then reversed locally. Original tests remain unchanged. The supplied cases script was read only because it includes a second step.

Read AGENTS and its imports, other-builders, security and privacy, applicable tools, bugs, cleaning, tests, test-writing and code-shape guidance, the design index and bridge passage, supplied reports, checks and test patch, pits, collision and tail sections of step, crashes, tuning, rules setup, crash helpers, quiet, bridges, game-files and seeded. Only focused one-step offline checks ran, using the normal loader and no autopilot. No suite, gate or wider play checks. All holds remain.
