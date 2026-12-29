# Second review of the woodpecker card

Stance: adversarial.

**9/10 on the proposed revision.** I found no new blocker by inspection. The block fixes the earlier name leak in source. The additional board demonstrates an adjacent fatal hit with no hole under the head. The wording check would reject the old location claim. This is a review of the revised UI and rules diffs and report with the original wording diff against main 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Earlier delivery requirements remain open.

## What the new case establishes

- The original helper's only input change is a second argument defaulting to 9. The two original calls still use lengths 6 then 3 at (9,9), the same food setup, one step and unchanged assertions. The added call follows them. The helper and beside live in the same rules block, and headX is a parameter. The UI block confines peck and fall to that assertion. The shared runner concatenates the UI files, and the shape reader counts destructuring at depth zero (tools/parts.js 22–36, core/scripts/shape-readers.mjs 161–189).
- On a 24×24 board the first snake faces right with its three segments at x = 8, 7, 6 on row 9. The other faces right at x = 2, 1, 0 on row 20. Neither overlaps the centre. The entire rectangle is kept, so there are zero holes before impact. Both snakes have zero growth. The board has no food to start the step. The helper feed moves starvation to 132000 ms, beyond the pinned 120000 ms frenzy. Both are stunned through tick zero, so neither moves, sheds tail or eats. quiet filters food to the starting set and advances exactly once. See tools/rules/00-setup.js 34–59, 01-crashes.js 14–16, 02-beetles-and-leaps.js 20, 09-woodpecker.js 5–12, 30-outline-floor-fight.js 6–10 and 102–113, tuning.js 6, 82 and 112, engine/step.js 29–51 and 334–356.
- The assigned zone includes key 224 for the first head. The only target is 225. At minimum length the grounded hit sets the expected fatal value and cause and clears alive. The struck set contains 224, so filtering leaves 225 for removal. Only 225 becomes a hole. A later fall cannot overwrite the death. Restricting hits to the centre, taking the head tile, losing the centre or changing the verdict to a fall would fail the check. See engine/core.js 51 and 181, engine/fight.js 55–70, engine/woodpecker.js 82–104 and engine/pits.js 41–48.
- The extra synchronous board uses seededWhile, which installs a fresh generator and restores the old function in finally. The engine context shares Math, createGame draws its seed during that call, and later draws use the board’s own state. Even another use of seed 301 gets a separate closure. I see no draw from the suite’s existing stream in the addition (tools/rules/00-setup.js 8–32, tools/seeded.js 8–12, engine/core.js 109 and engine/luck.js 13–19).

## Limits

**Nonblocking.** The rules board forces impact. With 576 cells, two snakes of three and zero growth, the floor is max(24, 2 × 6) = 24. There is still room to cut. Aiming would also reject a head in the plus. A real head could enter during the warning. The test makes no claim about generating that aim or drawing the bird (engine/outline.js 45–51, engine/fight.js 28–33, engine/woodpecker.js 141–150). Its result should hold on both versions.
Job: asked

**Nonblocking.** The UI addition after tools/ui/02-desktop-death-and-round-cards.js 90 compares two independent formatter outputs. The peck literal differs on main and matches the edit. The hole falls through unchanged because killerId is absent and WHY_OUT has no hole suffix (game/core.js 190–209). The comparison rejects any other text, including another accurate paraphrase. It cannot catch a caller bypassing the formatter or a future incorrect branch that only fires for a populated snake. Both current callers still use the shared result (game/round.js 231 and 269–283). The report appropriately limits the claim to formatting.
Job: asked

This round used source and diff inspection only. I did not execute the proposals, game, browser, suites or gates. Actual runtime results, installed checks, layout, speech and downstream interactions remain unverified here. No changes to product source, baseline or earlier review.
