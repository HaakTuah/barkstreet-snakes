# Bridge retention can depend on entry

**Keep adoption blocked. No fix patch.** At `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, enforcing entry exactly when the bridge ultimately keeps the cell can have no consistent answer. Even away from the tip, consulting the current shield state introduced a death in both seat orders.

## What failed first

On main, `bridge_guard` gave the same rider a bounce or a fatal fall at a dying tip. On the first experiment `bridge_overlap` lost independent growing and stunned support in CBA, killing the short rider. On main `pit_authority` gave a bounce in CBA and death in BCA on the eight-segment failed flash. The second experiment killed both, opened a blocked bark path and let a head already cut away veto entry.

I tested a temporary variant of the second experiment. Keep its scheduled-tip deadline, check heads only among the filtered ground occupants and use `lossOf(o)` in place of `T.CRASH_LOSS` in the segment test. Crash passes revisit riders still moving, so an initially unknown failed flash becomes visible. The guard and overlap checks passed. Under `pit_authority` eight segments lost five and the rider bounced, while nine kept the crossing. This held for CBA, BCA and ABC. The bark follower stopped in CBA and BCA. The cut head no longer blocked the rider in CBA or ABC. Attribution of the eight-segment impact went to C.

## A tip with no consistent answer

In the loop case A goes east toward B’s moving tip over the pit at (10,8). B goes south toward A’s moving tip on bark at (10,12). B has a shield and room. Both start with no growth.

- If A crosses, its tip leaves. B moves, so its tip leaves too. A has no retained support.
- If A is refused, its tip blocks B on bark under the existing crash propagation rule. B crashes and spends its shield, keeping the tip. A has retained support.

Thus entry cannot be equivalent to final retention here. On main and the variant A bounces and B spends the shield in either seat. Turning B east instead frees its tip and A still bounces. This is a local proof about this board and the simultaneous entry premise. Allowing a transient crossing followed by a fall or treating the scheduled tip as already closed each breaks the cycle, with different consequences.

## A shield can be saved after admission

B faces north at (10,0). Its seven cells run south to (10,2), east to (11,2), north to (11,0), then east to (12,0). A heads west from (12,1) toward the pit at (11,1), B’s segment 4 counting from zero. Both orders gave these results.

| Exit at (9,0) | B’s loss | A on main | A on variant |
| --- | --- | --- | --- |
| Clear, no shield | 3 | Bounces | Bounces |
| Clear, shield | 0 | Bounces | Crosses |
| Pit, shield | 3 | Bounces | Falls and dies |

With the pit, B needs its own segment 5 to clear at (11,0). Keeping seven leaves that exit blocked. B keeps its shield for later and pays three, removing segment 4. The variant already let A through. See `engine/step.js` lines 229–238, 284–307 and 317–356 and `engine/crashes.js` lines 115–171. The shield decision happens after collision propagation. A fixed loss and a read of the tentative shield state each misclassify one neighbour.

In the blocked-exit pair, replace the left pit with segment 10 of A and close A’s side exits with pits. A of length 16 would clear B’s left exit on its sixth move, just at B’s wake, if admitted. The variant admits A, B spends its shield and both live. On main A’s crash keeps that exit blocked during the room decision, B pays three and A dies boxed. Adding one segment delays clearance. Both now charge three and A dies, boxed on main and over the pit on the variant. An early shield forecast depends on whether the rider moves.

## Reading and replay

Design 40 on bridges and failed flashes and design 41 on crash propagation support using actual losses and preserving bark collisions. They leave simultaneous admission priority unsettled. A scheduled tip deadline plus a defined decision on late loss of support is a plausible direction. Reopening earlier decisions would also require specifying which collision and shield commitments stand. Fatal neck support, landing credit and competing blockers remain open.

From a disposable pinned checkout run `node ../bridge_retained-output/check.mjs` under Node 24.22.3. For the rejected variant apply the second experiment alone, then make the two substitutions above in `bridgeAt`. The script exits 1 on main for the open shield and 1 on that variant for the forced fallback. It compares both seat orders and prints the blocked-exit outcomes without prescribing them. Expectations use a scheduled-tip deadline and retention on the non-tip as a hypothesis only. Two or three humans, fixed offline boards, one step. No generation or frequency claim.

Read AGENTS and imports, other-builders, security and privacy, decisions, bugs, cleaning, tests, test writing, strength and shape guidance, the step baseline entry, current design references, the named collision, occupancy, power, crash and bridge code, tuning and rules fixture passages, game-files and seeded, and the supplied guard, order, overlap, policy, landing, reach and pit findings. Focused scripts used the normal rules loader. No suite or gate ran. Reversed the experiments and verified both engine files match the pin. All holds remain.
