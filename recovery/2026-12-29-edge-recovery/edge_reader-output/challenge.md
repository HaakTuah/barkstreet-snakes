# Head-on recovery through an edge

Challenged 2026-12-29. Independent offline reading of the two proposed patches on 626653aed2edf3842c4e19ae5f5fdf1189582b7c.
Stance: adversarial.
Score: 9/10 for the narrow correction. No blocking finding in that scope. This is a local rehearsal only.

## What the change covers

Source for the file review was the combined local diff, counted with `git diff --name-only | wc -l`.
Both counts: 2 changed files, 2 reviewed.

- `engine/crashes.js:26–34` keeps the existing priority comparison, life and stun checks. The other head's own directed step from its current cell determines adjacency. An open reverse route alone cannot reserve the meeting cell. There is no new input, persistence, permission or network use. Reusing `ahead` avoids a second wrap formula.
- `tools/rules/23-portals.js:7–25` adds a focused helper using the existing two-person board, line and quiet step helpers. It checks the actual first collision, final head positions and costs with equal live wrap, longer live portal and expired portal. No assertion was removed or weakened.

## Independent evidence

Node 24.22.3 ran `check.cjs` from the game root on each tree. It loads tuning and engine scripts only. Two scripted heads meet at (8,23) from (8,0) and (8,22), with four stunned ticks and one recovery step. The base missed three expectations. The rehearsal met all ten. One additional observation has no pass condition. The proposed test patch was read, with its helper definitions, without running the suite. The patch application and whitespace checks passed.

| Setup | Base | Rehearsal |
| --- | --- | --- |
| Equal lengths, first seat wraps | Repeat crash | Crossing head returns |
| Longer head uses one-way portal | Repeat crash | Crossing head returns |
| Only reverse portal remains | Flat head returns | Same |
| Crossing wrap expires at wake, flat head can wrap | Flat head returns | Same |
| Shorter head across seam | Longer flat head returns | Same |
| Lower priority explicitly turns left | Turn honored, crossing head returns | Same |
| Priority head explicitly turns left | Flat head returns | Neither returns |
| Priority head still stunned | Flat head returns | Same |
| Priority head out | Flat head returns | Same |
| Priority head moved two columns, old bounce retained | Flat head returns | Same |
| Both side exits of lower priority blocked by holes | Repeat crash | Repeat crash |

The last recovery state controls use synthetic conditions. A higher priority head steering away while still beside the meeting cell retains priority under the existing flat-board interpretation of design 41. The other head cannot rely on its simultaneous steering. Once the rival is away, dead or still stunned, the lower priority head can return. The change also affects a flash checked via `flashWontGo` because that check shares the same reservation. No power was activated in this probe.

## Findings

**Nonblocking test gap** in `tools/rules/23-portals.js:22–24`. The helper can already express `recover('wrap', true, 10)`. Add this call to guard personal expiry independently of portal closure. The new tests currently exercise only a first-seat head returning through the crossing.
Job: asked

**Pre-existing limitation** in `engine/crashes.js:47–59`, outside this correction. With holes at (7,22) and (9,22), the lower priority head has no side exit. The original collision leaves both alive under the shared-room rule in `engine/step.js`. Recoil defaults to straight if every candidate is rejected. Both trees then crash again. Keep the claim to recovery with an open side. Treat forced returns separately.
Job: unforeseen

Readings included project instructions and imports, other-builder and reviewer guidance, both review guidelines, security and privacy rules, bug and test guidance, the sweep rule, design 41 and relevant movement rules in 40. The judgment rests on recovery priority, current reachability through the moving head's own crossing, and the existing explicit-steering exception. No study result was used.
