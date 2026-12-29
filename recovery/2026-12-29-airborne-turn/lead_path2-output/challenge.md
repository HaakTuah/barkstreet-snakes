# The guard preserves a real crossing on the landing step

The proposed guard fixes the supplied three-hole case and preserves the one-hole crossing. It also distinguishes two ordinary landings. I found no regression in these cases. One reachable false advance remains when the flight continues over bark.

## What happened on move three

Every row passed in both seat orders on pinned main and the exact candidate. Advance means the rider's raw eastward offset follows the positive lead fraction. Hold means zero offset. Both use zero displacement at centre.

| Pit rows at x = 10 | Jumper | Base | Candidate | Actual rider movement on both |
| --- | --- | --- | --- | --- |
| 3 | Already landed | Advance | Advance | Crosses |
| 3, 2, 1 | Still flying over a pit | Advance | Hold | Hits hole |
| 3, 2 | Lands from over a pit | Advance | Hold | Hits body |
| 3 | Lands from over bark, bent tail | Advance | Advance | Crosses |
| 3, 1 | Continues from over bark, bent tail | Advance | Advance | Hits hole |

Both humans start northbound. The rider starts at (9,5) and the jumper at (10,4), each with four cells extending south including the head, except for the two bent-tail cases. For those the jumper's body from head to tip is (10,4), (10,5), (11,5), (11,4), (11,3), (11,2), (10,2), (9,2). The first move frees the tip and retains (10,2) as a hurdle on bark. No starting body occupies a pit.

Press jump once before move one. The rider goes straight twice, then queues east at (9,3). The jumper is at (10,2) on that turn and moves to (10,1). All five boards retain its segment at (10,3). A crossing takes the rider there. A crash leaves the rider at (9,3), stunned and one segment shorter. Both snakes survive. The boards show legal scripted positions, without any claim about generated terrain or frequency.

## Why the two landings differ

In engine/step.js the landing clears flight before ground occupancy is marked. The body still has its old head when engine/pits.js checks bridgeAt. If that head is over a pit, the retained segment is a wall. If the old head is over bark on the landing move, that segment supports the rider. A blanket rejection of flight would mistakenly suppress this crossing. The candidate preserves it.

**Residual case.** Add just the pit at (10,1) to the bent-tail landing board. The jumper now has one airborne step left, with a planned landing at (10,0). The engine omits (10,3) from ground occupancy as a lifted path cell. The rider hits the hole. Both previews advance because the jumper's current head is above bark. This is an existing limit of the hint. The early turn and one ordinary jump suffice. No golden power or late change is needed.

**Other caller.** In render/lead.js, hopsTo requires both bridgeFor and lastsFor for its fallback landing. The additional rejection needs a single occupant. That occupant is airborne with its head over a pit, either of which excludes it in lastsFor. No other live occupant can supply the missing support at that cell. Multiple occupants bypass the new guard. Consequently the fallback result is unchanged under ordinary distinct snake IDs. This conclusion is from the code.

## Verification

The isolated arithmetic uses the actual queued turn, predict, meetings and drawnOff for a head at centre, at one quarter cell and at the half-cell cap. An early queued turn needs no mid-preview correction. If no frame sees the turn in the positive lead interval, an advance need never appear. A later change can ease. No frame, final pose, duration or input delivery was observed.

Use Node 24.22.3 in a fresh checkout of 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Run `node ../lead_path2-output/check.mjs base`, apply only `git apply ../lead_check2-output/fix.patch`, then run `node ../lead_path2-output/check.mjs candidate`. Both passed, and the patch passed the forward and reverse applicability checks. The checker uses unique source declarations instead of line positions. The patch is applied only in this second scratch clone. No renderer or suite ran. All holds remain.

Read the supplied patch, report and check, lead prediction and landing helpers, hop and movement passages, bridge eligibility and the earlier task's pinned rules, privacy, review, design and setup guidance.
