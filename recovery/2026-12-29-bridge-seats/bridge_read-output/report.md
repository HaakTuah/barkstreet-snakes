# A crossing with one move to spare

**Turn off a marked piece before the blow, even if your tail will still be on it.** On a normal cut the head must clear the doomed cells or be airborne. The rest of the snake can hang across the new pit intact. Once the pit is open, a rival’s back can actually carry you. Look for the end of that snake and your next step onto bark.

## A one-cell example

Face north at (10,11). The pit ahead is (10,10). The square beyond it is clear bark. A live rival runs east along row 10. Assume ordinary movement, its head on bark, no other hazards and no change of length.

| Rival in the row, tail to head | What the move buys you |
| --- | --- |
| 9, **10**, 11, 12 | Enter now. The tail moves from 9 onto 10. You have support for this step. |
| **10**, 11, 12, 13 | If already aboard, get off north now. If approaching for the first time, turn away. The advancing tail leaves 10 open. |
| Same second row, tail held for one move | A newcomer can step onto the same tip if the other entry conditions hold. A held tail buys a move. |

The second row describes two alternative rider positions. A head stranded above the hole after support leaves falls, even if stunned. A new attempt that fails the bridge test does not by itself establish a fall. The movement settings describe an ordinary impact with a hole as a crash, potentially survivable (tuning.js 97–101).

## What to read on the board

- The glowing outline marks danger. A dark piece with sliding streaks will go with the cut. A solid pale rim marks land that stays. The earlier dashed wash shows a planned cut. A fight’s plus has its own crash rule (design 38, lines 76–85, 110–114, 148–174 and 202–212).
- After the blow, the torn rim and dark floor sit beneath the snakes. A continuous shaded span and displaced shadow signal depth. The darker, drooping tip and the glints along the back give the player something to count. One more segment behind the target is the useful distinction in the ordinary example. A fading or held corpse offers no support (design 03, lines 320–351, render/world.js 26–70, render/bodies.js 122–143 and 288–349, render/shadows.js 48–87 and 109–137, render/corpses.js 40–56).
- A silhouette alone cannot certify entry. The target must be a stamped hole, clear of the rider’s retained body and another living head. The supporting segment must be behind another living, grounded snake’s head, that head off holes, and survive the tail move or crash trim. Exploding flashes are excluded. The same body on bark is an obstacle (engine/pits.js 1–24).
- The jump estimate counts remaining segments, growth and remaining stun, requiring strictly more than the moves to arrival. Once a head is already over a hole, the fall check instead asks whether any other live snake still occupies that cell. It exempts an airborne rider. It does not repeat all entry exclusions (engine/pits.js 25–50). These questions occur at different stages. Their difference alone establishes no defect.

**Open question for later play** — Can someone looking at the last glint over the rim tell whether to cross or turn, particularly when a tail pauses? The inspected shading tracks position and depth. This reading cannot establish how people perceive the cue, or whether a particular unusual overlap can arise in play. No reproducible bug established.

## Readings and limits

Pinned main 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Read the named sections above, DESIGN.md index entries 03 and 38, engine/core.js occupancy and pit fields, render/core.js static layer references and tuning.js movement limits. Also read AGENTS.md and its imports, other-builders, reviewer, both review guidelines, SECURITY.md, bugs, cleaning, tests and relevant test-writing guidance. No helpers or external comparisons. Node 24.22.3 ran check.mjs successfully. It checks isolated arithmetic and predicates on invented values, with the shared preconditions given in the file. No game, drawing, timing or suite run. No project changes. All holds remain.
