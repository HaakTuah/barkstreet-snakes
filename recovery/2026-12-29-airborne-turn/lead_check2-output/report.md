# A narrow hold for the flying bridge

The local candidate changes the drawing hint in `render/lead.js#bridgeFor`. It rejects a flier only when that snake is the **sole occupant** of the target cell and its **current head is over a pit**. The early east turn in the supplied three-hole case then gets zero forward displacement. The one-hole case still advances. No rule or shared name changes. This supersedes the comment-only suggestion for this function if pursued. It makes a deliberate change to prediction and is separate from a cleanup that must preserve the drawing.

## Why this condition

The step chooses the next landing and can clear `flight` before occupancy and collision checks. A remaining plain hop keeps flying. A golden turn can clear `over`, and a held golden flight can continue even with an empty `over`. See `engine/step.js` 53–76 and 126–145 and `engine/powers.js` 187–201. Deciding from the remaining hop count alone misses both cases.

In the ordinary unchanged position, `bridgeAt` reads the supporting snake’s current body head, even on the landing step. A head over a pit disqualifies it whether flight clears or continues. Counting only cells with one occupant excludes a second possible support. The hint uses only current positions, flight presence, terrain and existing coverage counts. It never needs the other snake’s future input.

A blanket flight veto would lose this landing. Start the jumper at (10,5) facing north, take a full three-cell jump over bark (10,4), pit (10,3), bark (10,2), then land on bark (10,1). On the landing move a length-four jumper keeps segment 1 at (10,3). Its current head is over bark, the flight clears and the ground mark is present. The rider at (9,3) turning east can use that segment under the given rule. This is derived from the stated movement and bridge conditions. The supplied replay covers the first two rows below only.

## Isolated results

From the checkout pinned to `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, run `node ../lead_check2-output/check.mjs` with Node 24.22.3. Before and after refer to the pinned prediction and the patch substituted in memory. The numbers are fractions of a cell from `drawnOff` at an assumed quarter-cell lead after `meetings`, with the rider queued east. Each row passed with the rider first and last.

| Supporting position | Before | Candidate |
| --- | ---: | ---: |
| Landed, one hole | 0.25 | 0.25 |
| One more airborne move, three holes | 0.25 | 0 |
| Landing now, current head over pit | 0.25 | 0 |
| Landing now, current head over bark | 0.25 | 0.25 |
| Other support underneath, either lookup order | 0.25 | 0.25 |
| Moving tip or open pit | 0 | 0 |
| Continuing above bark, plain or held golden | 0.25 | 0.25 |

The last row is an intentional limit. The hint can still advance incorrectly there. It also leaves uncertain overlaps unchanged, including a second body that might clear. The extra positions are synthetic controls, with no claim of replay or terrain generation. No screen, final pose, crash sequence or hidden input was observed.

The other call in `hopsTo` already requires `lastsFor`, which rejects an airborne supporter and one with its head over a pit. No sole flier could satisfy it. A sole flier and an overlap with longer-lived ground support preserved their respective false and true answers. The first overlap fixture placed the underlying head over a pit and correctly returned false. The corrected fixture puts that head on bark, where it constitutes its own hurdle.

The patch passed `git apply --check` and remains unapplied. No full renderer, game, engine, browser, suite or gate ran. All holds remain. Read the supplied challenge and its check as text, the named movement, landing, tuning, preview and bridge passages and immediate callers, using the same pinned task, design, security, test and shape guidance as the first pass.
