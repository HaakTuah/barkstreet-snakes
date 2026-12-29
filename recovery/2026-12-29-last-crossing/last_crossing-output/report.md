# Last directed portal crossing

At 626653aed2edf3842c4e19ae5f5fdf1189582b7c the engine admits the last crossing and a rival can miss both the route and the head-on hazard. The private proposal changes only the known closing time branch of `ai/portals.js`. No gameplay, balance or rollout conclusion follows.

## Proof

From the clean detached clone, Node 24.22.3 ran `node ../last_crossing-output/check.cjs`. The fixture calls original first-party helpers against a synthetic view, with a unit weight for a head-on. A two-tick-old sighting has two ticks of stun, so the rival can put the moving head at the entry without predicting a turn. The same view supplies current portal state. A non-wrapping head moving down from (6,23) can emerge at (6,0), also reachable by the watcher from (7,0). The exit is clear. With 1 ms remaining in a 110 ms tick, `ahead` and the renderer's `portalWay` agree on the crossing. Reverse travel fails. After that one scripted crossing and the clock increment, `portals` emits `through` then `portalShut`. The next crossing fails. This checks direction and hazard data, without drawing a frame, running a round or selecting a move.

| Reading | Main, failed first | Detached proposal, passed |
|---|---:|---:|
| Entry now | false | true |
| Power exit cell | −1 | 6 |
| Exit strike | 0 | 1 |
| Moves to exit | 23 | 1 |
| Another crossing one move later | false | false |
| With 111 ms left, move two possible | false | true |

Exactly 110 ms allows only move one. So does a flight extension of exactly 109.99975 ms at time 40001. Dividing that stored timestamp difference by tick length gives 1.0000000000000242. A bare ceiling would wrongly count two moves.

## Cause and proposal

`engine/core.js:56–62` and `engine/step.js:126,385–389` resolve direction before advancing the clock. `engine/portals.js:34–47` handles followers, wrappers, extensions and removal afterward. `engine/view.js:136–140` exposes the current portals and clock. `ai/portals.js:18` counts complete intervals, although the current move starts immediately. For a positive remaining time, count that move and round up the remaining intervals from the next tick timestamp, matching the engine's addition order. Keep zero for elapsed deadlines. Future ticks still use the current tick length as an estimate.

`fix.patch` passed `git diff --check` and reverse application in the private clone. The clean clone then passed `git apply --check ../last_crossing-output/fix.patch`. Apply there only to repeat the same isolated check. No changes remain in the clone. No suite, simulation, browser, publication or gate changes. All holds remain.

## Siblings and what let it through

The body-spanning case at `ai/portals.js:21` estimates an unknown deadline. It still floors the grace period. Personal wrap in `ai/search.js:18` conservatively floors by 130 ms, while the engine checks a positive duration and `ai/powers.js:83` accepts positive wrap. Those separate estimates remain outside this proposal. Existing `tools/rules/23-portals.js:121–139` contrasts a generous window with absence. Its 1 ms engine cases cover special crossings. The isolated test joins expiry to an immediate strike at a rotated exit.

Both counts: 9 source matches and 9 entries for consumers outside the defining file, counted by `git grep -nE 'portalLeft\[|portalOut\(|portalCell\(|reachPortals\(|readPortals\(' HEAD -- 'ai/*.js' | grep -vc '^HEAD:ai/portals.js'`.

- powers.js:84 reads a power's path.
- risk.js:30 marks immediate strikes.
- risk.js:45 extends straight threats.
- risk.js:115 updates exit reach.
- room.js:115 checks room access.
- room.js:180 checks territory access.
- search.js:26 considers the directed crossing at the requested move.
- sight.js:23 reads current portals.
- sight.js:59 projects a seen head.

## Readings taken

The standing fairness and visibility rules support counting a move already available to everyone. Read AGENTS and its imports, the other-builders brief, security and privacy rules, applicable tool, bug, test, test-writing, sweep and game-design rules, design 40 lines 316–342, and the source cited above plus the board buffers, tuning, legality and renderer direction helpers. No separate helper sessions or additional proposals.
