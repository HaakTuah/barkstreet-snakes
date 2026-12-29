# The last safe turn can pass without a tint

Challenged 2026-12-29. The reach gap in the landing report holds. A landing **on the exit** can get no fresh rival tint at all. The player still has the rival, the portal ends and the landing position to read. Nothing here establishes what someone noticed or how often the situation occurs.

## Independent witness

From the pinned source root at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, run `node ../landing_reader-output/check.cjs` with Node 24.22.3. Passed. Fixed board fragments, two scripted human seats, AI calls fail. Original rules advance at most six moves per trajectory. Only numeric reach and taker selection are extracted from the display source. No drawing, clock, live input, play or suite.

Coordinates start at zero. A three-segment flier holds a golden jump south from (0,7) over (0,8), a hole. Another hole is at (1,12). A four-segment rival starts east at (19,13). The open entry (23,13) leads east to (0,13), the projected landing. Neither snake has personal wrap.

| Moves until touchdown | Flier y | Rival x | Ground steps to ring | Selected rival |
|---|---|---|---|---|
| 5 | 8 | 20 | 4 | none |
| 4 | 9 | 21 | 3 | none |
| 3 | 10 | 22 | 2 | none |
| 2 | 11 | 23 | 1 | none |
| 1 | 12 | 0 | 0 | none |

Before crossing, the flat distance is 20–23. After crossing, the selector requires at least two moves left. Lesson reach also fails throughout. East at the first opportunity lands safely at (5,8). East at two left still lands safely at (2,11). On the last move, east falls in the hole, west hits the wall at minimum length and straight meets the rival's neck. The engine still accepts a turn on the landing move. Here the safe choice expired earlier.

At three left, keep the same lane and test the second move's crossing. A gate with 110 ms left works, 20 ms fails, exactly 90 ms fails, and reversing the 110 ms gate fails. The last three checks see an off-board next cell. The equality check is synthetic. These timings assume no holder. A wrapping body or a flight whose path actually spans the crossing can keep the gate open.

## What the original probe establishes

- Report lines 3–28 hold within its four-move window. Its two lost opportunities are a lower bound for that example. Extend the straight approach back one move to (4,22) and rival (9,2), neck (9,3). With the same long-lived gate the projected ring is already (9,22), four steps away with five left. Three opportunities can pass before the first selection at two left. This extension is arithmetic.
- Probe lines 31–34 use supplied geometry. Lines 37–64 reset tint memory on each call. They support fresh selection and stroke requests. A six-frame ramp assumes even 15 ms frames. It does not measure the visible colour across frames. The exit overlaps the landing in my case and is drawn after it, so even a corrected selection needs a visibility check before claiming a player can see it.
- Arrival and danger differ. Start the rival at (21,13) instead. Both lengths 3 and 4 produce the same selection only at three moves left, when already on the ring. Both leave the head one step away at two left, when the tint begins to recede. At touchdown length 3 frees the cell and the flier survives. Length 4 retains it and the flier dies. For uninterrupted unit crawls without growth, arriving on move d with n moves left at the outset leaves a body at touchdown only if length exceeds n − d. A tie d = n is a head contest. These are conditional outcomes, with no basis for estimating a risk rate or calling every approach a confirmed kill.

## Minimum candidate to examine

Keep the ring and the existing presentation. Share a short directed crawl estimate across lesson reach and rival selection. Preserve the ordinary direct route. For a crossing, count steps to the actual entry, one across and steps beyond. Check the correct heading and access when crossing begins, including that snake's own wrap. A first move back into the neck cannot count. Only a strictly earlier arrival qualifies. For tint, compare head and neck using the same route geometry without making the previous step consume future gate time. Rank candidates by that distance. Keep the lesson independent of approach.

One directed crossing covers both witnesses. A shortcut for one gate alone would still miss some corner routes through two edges. An alternative is to follow legal public edge transitions for the remaining crawl budget, at most four moves on this flight. Bound by time to land, keep other players' inputs out and avoid claims about future tail motion. No new overlay, forecast of intent or rule change is justified here.

Readings include the project instructions and imports, other-builder and reviewer guidance, security and user data, bugs, sweep and tests, active design 40 lines 98–189 and 316–342. Key evidence is in `engine/core.js` 52–62, `engine/portals.js` 19–49, `engine/powers.js` 29–34 and 173–193, `engine/step.js` 53–76, 129–145, 207–238, 258–281 and 385–390, `engine/view.js` 1–2, `render/jumps.js` 112–162, `render/world.js` 66–73, `render/portals.js` 18–32, `game/banners.js` 87–90 and `game/lessons.js` 149–151. Focused challenge of the landing report and its probe only.
