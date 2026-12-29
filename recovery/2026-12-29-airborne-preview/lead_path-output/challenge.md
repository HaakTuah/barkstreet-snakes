# One jump and one queued turn reach the discrepancy

Both human seat orders gave the same result on `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. This is a legal scripted position for the rules. It does not establish that the terrain generator produces it in a played round. The two northbound snakes start on bark at (10,4) and (9,5), each four cells long with its body extending south. One ordinary jump press before move one is sufficient. The landing is on the board in either case. After two moves the heads are at (10,2) and (9,3). Queue east for the second snake then. Its neck is at (9,4), so the engine accepts the turn. No further state changes were supplied.

| Holes in column 10 | Jumper before move three | Rider after move three |
| --- | --- | --- |
| Row 3 | Landed on row 2 | Enters (10,3) safely |
| Rows 3, 2 and 1 | Still flying, one more airborne step before landing on row 0 | Crashes against the hole, remains at (9,3), loses one segment and survives stunned |

On both boards the jumper moves to (10,1) and retains (10,3) as body index 2. In the long jump the path includes (10,3). `engine/step.js` lines 135–145 omit that lifted segment from ground occupancy. `engine/pits.js` lines 12–23 require the ground mark and separately disallow flight and a supporting head over a pit. With no ground body there, the rider hits the hole under `engine/step.js` lines 211–218. The rider never enters it. The crash is at move three, after the compared position.

## How much the preview proves

`render/lead.js` lines 19–34 include the lifted segment. `wayOf` takes the actual queued east turn. `predict` and `bridgeFor` at lines 84–110 give (10,3) with movement enabled in both cases. The other predicted head goes to (10,1), so `meetings` leaves that flag enabled. At a hypothetical quarter cell past centre, the ordinary `drawnOff` calculation gives (+0.25, 0) in both cases. This is a fractional displacement from the current centre, never evidence of a completed move. The proposed comment accurately describes the approximation and leaves it unchanged.

The controls design calls for a head about to crash to hold at centre. An east turn already queued before the head reaches centre can remain the same through the positive lead interval. No late change, unknown direction or seat order is needed. There is then no same-tick change of guess to cancel that advance under `refix`. A turn arriving only after the last drawing opportunity before the move could leave no visible eastward advance. A later change of guess can also be eased. Neither fact rules out the early turn. The half-tick cap limits the raw distance to half a cell. No frame, actual input delivery or final pose was observed, so a visible defect or its severity is unconfirmed.

## Checks and readings

From the pinned checkout, `node ../lead_path-output/check.mjs` on Node 24.22.3 passed all four three-step cases. The check uses the usual game loader, seeded bare boards, human queues only and isolated arithmetic from the named lead lines. No renderer or full suite ran. No project edits. All holds stand.

Read AGENTS and its imports, other-builders, reviewer and both review guidelines, privacy and security rules, tools and bugs guidance, design passages on bridges, jumps and controls (03, 40, 42), the supplied report, check and comment patch, tuning, the bridge, movement and jump code in lead, pits, powers and step, and the rules setup, game loader and seeded helper.
