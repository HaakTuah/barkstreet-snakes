# The last nick and the island rim

With one live nick, an unchanged board and act, and a nonempty standing piece, the final aim still requests the solid rim. Neither a negative progress value nor an empty island prediction is possible at that handoff. Both were synthetic controls in the first review. A player could still have trouble seeing a requested line. The source alone cannot settle that question.

## Fixed board

Use act 2 on the 24 by 24 grid, numbering cells from zero, left to right. Begin at rest with only 6, 10, 31, 32, 56, 58 and 81 already holes. The piece contains 7, 8, 9 and the crumb 57. Its outline around 7–9 was 6, 10, 31, 32, 33. Only 33 is still bark. Assume the plan still fits, the heads are far away on the main log and the peck is allowed.

- Before aim, the mark is empty. The nick at 33 has two strokes. The plan asks for a 0.65 solid rim on 7–9 and a dashed wash on 57. From 7 a jump over 31 reaches 55 on the main log. The solid path has two ends and three bottom sides. The top and shared sides are omitted.
- At aim, removing 33 isolates 57 because 56, 58 and 81 are holes. The connected components have sizes 564, 3 and 1. Only 57 falls. The target therefore contains both 33 and 57, with 57 in the fall. The original recorder's lone target with a falling crumb was incomplete. The plan stops drawing the nick, rim and wash. The mark requests the same five sides at 0.7 initially. The island touches the mark at 9 above 33.
- At impact, 33 and 57 become holes, the finished plan is deleted and the target empties. The island remains. No further rim is requested here. The earlier recorder kept a spent plan only to probe its guard.

With reduced motion, can a player still pick out 7–9 as safe and 57 as falling at the instant 33 is marked, especially where the bottom of 9 meets the mark? The board-facing top side is deliberately open in both paths.

## Why the request survives

1. In engine/outline.js lines 203–222, nextPeck filters holes. With one remaining cut cell it must either select that cell or return no pick. A successful pick adds all cells that cutLoose says will fall. engine/woodpecker.js lines 129–148 assign this fresh array as the target, with no fight zone.
2. In engine/woodpecker.js lines 187–270, pieceStanding intersects the piece with newIsles for the remaining cut. At the last nick the strike recomputes newIsles with the same cut plus entire falling components removed. Removing those components leaves the winner of the largest-component comparison unchanged, including its tie order. The other surviving components retain their boundaries, edge contact, existing clear jumps to the log and adjacency to the nick. Thus every standing cell remains in the strike prediction. This argument also covers a peck directly selecting all remaining cut cells. It does not assume that every multi-cell target was selected that way.
3. In render/holes.js lines 42–47, only a missing bird or empty target gives negative progress. With 17 aim ticks and ordinary fractional alpha, the first aim clamps to zero. In render/cut.js lines 35 and 59–67 the new target refreshes the prediction and the guard accepts zero. This also rules out the negative-progress fight control for a live fight target. A genuinely empty island result is possible for other cuts, including a planned piece that must fall in the frenzy.
4. At strike, engine/woodpecker.js lines 82–86, 104 and 121–127 retire the target and completed plan. That is the expected end of the warning.

This is a hand calculation for a supplied plan, not proof of a full round generating this layout. It assumes normal state updates, fresh predictions and no act change or plan abandonment between the two decisions. The current design in 38 distinguishes standing from falling by rim versus shading, and 02 keeps information under reduced motion. No reduced-motion switch in the inspected decisions removes this line. In render/world.js lines 50–54 the patch and falls come after drawCut. Actual overlap, contrast and perception remain unverified. No game, renderer, suite or gate ran. All holds remain.
