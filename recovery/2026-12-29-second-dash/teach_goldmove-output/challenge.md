# What the first golden dash can cost

**Blocking for replacing the leaf warning with this voice alone.** After picking up a leaf while holding jumps, a player can spend their first golden dash and die before the proposed second line is even offered. This is a gap in teaching. The observed moves match design 40, “The golden flash cuts deeper”.

On a 24-cell board, start at (19,9) facing right with no charges. Eat a golden beetle at (20,9), then a leaf at (21,9). The first offer names two free golden jumps. The next says “My gold — 2 jumps and 2 dashes.” Grant each offer immediate acceptance and a visible callback. Even with no competing speech, the player now faces this choice.

| Next human input on the staged board | Result of that step | Next offer |
| --- | --- | --- |
| Dash right, no wrap or portal | Third cell crosses the edge. Knocked out. | None |
| Dash right with a hole at (23,9) | Second cell hits the hole. Knocked out. | None |
| Turn up instead on the first board | Head at (21,8), both dashes held. | “My dash. Holes & edges can kill.” |

Both deaths emit a golden dash (no plain flag), a spill carrying two jumps and one dash, then death. The cause identifies the obstacle and fatal is boom. The turn is an observed alternative on this board alone. No route prediction follows.

**Cause.** In teach_gold-output/gold.js lines 17–20 and 46–65, a mixed pickup gets the inventory line. Only another update can offer the warning, and lines 33–35 discard it on death. With the report’s once-per-step call, that update can come after the dash. The existing leaf lesson names both hazards and the input (game/lessons.js lines 114–118 and 218–220). It can itself be delayed or skipped, so the comparison is about information available in the first offer. The guide remains useful after a loss.

**Recommendation.** Keep the danger visible alongside the first mixed count, before another step. Design 30’s golden dash picture could serve that purpose when available and eligible. Until that is proved, prioritize the existing risk line for a new holder of dashes, keep both counts visible through the pips, and offer refreshed totals when space permits. Preserve control cues and distinguish golden from plain dashes. A later warning alone cannot cover this choice. A wrapped edge or an open portal can change the outcome (engine/core.js lines 52–61).

Rule: core/kinds/game/game-design.md, No rule untaught
Job: asked

## Other observations

- Local eat events point to the actual snake. The golden beetle has gold true. A leaf and a collected spill have gold false. A dropped spill is a different event type.
- A golden dash starting with one charge took a beetle, a spill carrying one of each, and a leaf in that order. One offer reported the final three jumps and three dashes. From zero or three dashes and no jumps, a leaf reported two or three respectively, with both hazards named. “Mind” leaves the lethal consequence implicit.
- The engine arms the next ground move, spends a dash before collecting food, checks each cell and resolves death (engine/powers.js lines 36–41, 226–274 and 320–335, engine/step.js lines 210–218, 281, 346 and 374). The local player and post-step announcement are in game/core.js lines 241–246 and 453–459.

## Reproduction

At 626653aed2edf3842c4e19ae5f5fdf1189582b7c, run `node ../teach_goldmove-output/check.mjs` from a clean checkout with Node 24.22.3 and the sibling truth and gold proposals. Uses the rules setup and fixed human queues, with an inert speech recorder. The first check assumed the hole dash event would report all three cells. It reported two, ending at the obstacle. The corrected fixture passed all six boards. This reproduces the gap in the candidate. It does not establish what a player saw or read.

Reviewed the project instructions and imports, other-builder and reviewer guidance, security, bug, game design, testing and shape guidance, teaching entry and spec, designs 30 and 40, lesson and announcement paths, power and step logic, tuning, the rules setup and the supplied truth, gold and action examples. No game edits, UI, rounds, suites or gate. Holds unchanged.
