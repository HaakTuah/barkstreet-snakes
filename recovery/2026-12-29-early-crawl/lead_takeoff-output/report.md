# Hold a crawl at a missing bridge after checking head meetings

Use this replacement patch alone on main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. It adds a local function to `meetings` in `render/lead.js`. No global name, rule or tuning changes.

## Reproduction and results

From a clean scratch checkout using Node 24.22.3, run the following.

```
node ../lead_takeoff-output/check.mjs base
git apply ../lead_takeoff-output/fix.patch
node ../lead_takeoff-output/check.mjs candidate
```

In each fixed replay the rider crawls north from (9,5) twice and queues east. A northbound jumper from (10,4) has its neck at (10,3). Main advances the rider on all boards. Advance here means the raw eastward offsets after meetings were 0, 0.25 and 0.5 cells at those fractions of lead. Hold means all zero. The third move of each human board runs independently of these arithmetic checks.

| Third human | Rider input | Patch | Move three |
| --- | --- | --- | --- |
| Near, jumps | East | Advance | Crosses on restored support |
| Near, crawls | East | Advance | Crashes in hole |
| Farther, crawls | East | Advance | Crashes in hole |
| Flying north | East and jump | Advance | Takes off |
| Flying north | East | Hold | Crashes |
| Flying south | East and jump | Advance | Takes off |
| Flying south | East | Hold | Crashes |
| Flying north or south, two cases | East, jump and flash | Advance | Takes off, flash waits |
| Flying north | East and flash | Advance | Crashes |

The other ten replays use just two humans in both seat orders. The patch holds at a flight continuing over a pit, a landing from a pit and a plain flight continuing above bark. Those moves crash into a hole, body and hole respectively. It keeps the two successful crossings per order over a settled body and a landing from bark.

## Cause and scope

A retained body is enough for the preview to suggest a bridge. In the engine, a flier with a step left can stay airborne. On landing its old head over a hole still disqualifies it from supporting a rider. A bump over bark can restore ground support before collision checks. These distinctions follow from `engine/step.js`, `engine/pits.js` and `airBumps` in `engine/crashes.js`.

The patch checks a single covering flier only after each moving head has met all its potential partners. A first attempt to hold earlier in `bridgeFor` released a different head on a shared target in isolated arithmetic. That test simulates two already predicted destinations and makes no claim of a reachable board. Waiting for pair checks keeps both heads held.

Only unpowered crawls change. `hopsTo` can miss a landing under another lifted snake at (13,3) since the preview counts the lifted cell while the engine leaves it off the ground. The engine gives a legal jump priority over flash. An attempted takeoff therefore keeps its old advance, even though lift is still absent from that guess. Eventual landing is untested. The sibling use of `bridgeFor` in `hopsTo` and the check in `lastsFor` stay intact.

Over bark, only a plain flight with another airborne cell and no other living snake beside the pair qualifies. Even a distant third can leave a wrong advance. Over a pit, another grounded snake also preserves the guess. This allows for mid-move changes in support from a dash in `engine/powers.js` without trying to predict them. That possibility is a conservative reading, unproved by the replays. Overlaps, existing flight of the rider, power requests and golden or unknown flights over bark keep their previous guesses. Late inputs remain uncertain.

## What let it through

A bridge predicate alone misses the distinction between a crawl and a hidden takeoff. The checker tests the raw offset after meetings and then the actual first step on adjacent boards. It does not establish prior suite coverage or observe a rendered pose. As in the supplied checks, the fixture assumes the live list holds snake objects.

## Verification and readings

Candidate assertions failed first on clean main for the northbound third with a crawling rider. Both intended modes passed 20 fixed three-step replays and 18 isolated arithmetic controls each. The latter cover overlap, dead and live third snakes, flight types, queued controls and head meetings. A synthetic direction from the rules context was replaced with a plain coordinate pair for clone equality. Forward and reverse patch checks and whitespace checks passed. Scratch work only. No renderer, sessions, suites, gates or publication. All holds remain.

Read AGENTS and its imported manifest, security, builder and shared rules, other-builders, SECURITY, tool and privacy guidance, bug, cleaning, test and shape guidance, current design 03, 40 and 42 passages, the supplied second proposal and bump challenge with checks, relevant lead, step, powers, pits, crashes, landings and tuning passages, and the three replay helpers. The rules setup supplies the seeded human boards and normal game loader. A separate split of prediction from body shaping could let preview readers skip the drawing code.
