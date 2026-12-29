# A plain jump reaches the disputed bridge

On main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, the rider **lives in seat 0 and dies in seat 1**. The same four moves reach both outcomes from bodies entirely on bark. The pit and a minimum-length snake are starting conditions. This establishes reachability on the hand-built board only. It says nothing about generation or frequency.

## Replay

From the pinned checkout run `node ../bridge_reach-output/check.mjs` with Node 24.22.3. The offline fixture ran once for each seat assignment in a fresh seeded context. Each snake keeps its seat ID and array index. Both are human controlled. All assertions up to the final survival comparison passed. That comparison failed with exit 1.

On the standard grid put a pit at (10,1) and (10,2). Place the northbound jumper at (10,3) through (10,5), head first, and the eastbound rider at (6,2) through (3,2), head first. The jumper presses jump once before move 1. Both continue straight with no further inputs or state edits.

| Move | Jumper | Rider |
| --- | --- | --- |
| 1 | Airborne at (10,2) | (7,2) |
| 2 | Airborne at (10,1) | (8,2) |
| 3 | Lands at (10,0), tail at (10,2) | (9,2) |
| 4 | Hits edge and dies at length three | Aims for (10,2) |

With the rider first, the rim stops it at (9,2) and it survives at length three. With the jumper first, the rider reaches (10,2) at length four and falls in.

**What the rider can tell before move 4.** The jump is over. The last segment hangs over the near pit cell directly ahead. The design gives the tip a darker, drooping shape as it leaves. The jumper faces the edge and can still turn. The rider can turn onto bark at (9,1) or (9,3) or continue straight. The same warning and options apply in either seat. Neither the tail nor the edge tells the rider that continuing straight can cost a segment in one seat and a life in the other. This is a reading of the design, without a screen check.

## Why it happens

The moving tail starts unmarked. When the rider goes first it hits the rim and the collision loop keeps that result. When the jumper goes first its crash restores the tail mark. The bridge calculation subtracts zero segments at minimum length, admitting the rider. The jumper then dies and the unsupported head falls. See `engine/step.js` lines 126–145, 205–239, 281–282 and 317–356 and `engine/pits.js` lines 12–24 and 41–50. Simultaneous movement requires seat equality. Which outcome should apply remains open.

## Readings taken

Read the two supplied bridge reports, AGENTS and its imports, other-builders, reviewer and both review guides, security and privacy guidance, decisions, bugs, tests and test writing. Checked the design index, design 40 on jumps, landing and bridges, design 03 on the visible cues, pits, relevant movement, jump, collision and tuning passages, rules setup and bridge cases, game-files and seeded. Used only the local rules fixture for the reproduction. No project changes or suite run. Holds remain.
