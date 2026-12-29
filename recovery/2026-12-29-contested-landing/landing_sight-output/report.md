# A contestable gold landing stays gold for two extra moves

A grounded rival can reach the marked square in three straight steps with four moves left to touchdown. The ring requests no tint until the rival emerges from the portal, with two moves left. The same three-step approach on ordinary bark already requests the rival's colour. This is a gap in the reach estimate, with no evidence that the ring itself is misplaced.

## Reproduction

From the pinned source root at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, run `node ../landing_sight-output/check.mjs` with Node 24.22.3. Passed. The helper isolates `render/jumps.js` 112–162 and `game/banners.js` 87–90 with hand-authored snapshots, symbolic colours and recorded drawing calls. Movement below is arithmetic checked against the rules. No game, simulation, canvas, browser, suite or replay ran.

Use a 24×24 board, zero-based coordinates, north decreasing y. A held golden leap east from (3,22) over a hole at (4,22) has flown two cells. From (5,22) it has (6,22) next, three more airborne cells including that one, then a landing at (9,22). No further turn is assumed. The four-segment rival faces north at (9,1), neck (9,2), no wrap, stun, growth or power use. A previous wrapper has cleared the lane. The entry at (9,0) leads north to (9,23). Apart from the hurdle, keep these lanes clear.

| Moves left | Rival y | Flat distance, head / neck | Lesson reach | Ring request |
|---|---|---|---|---|
| 4 | 1 | 21 / 20 | No | Honey |
| 3 | 0 | 22 / 21 | No | Honey |
| 2 | 23 | 1 / 22 | Yes | Rival tint |
| 1 | 22 | 0 / 1 | No | No fresh tint |

The approach actually shortens from four steps at the neck to three at the head. It reaches the entry, exits and takes the marked square on moves 1, 2 and 3. On move 4 its body runs down the list y = 21, 22, 23, 0. The vacated tail was at y = 1. The flier meets a neck, a fatal body landing under `engine/step.js` 127–145, 209–223, 258–280, 335–337. Arriving on move 4 itself would instead be a simultaneous head contest.

- With the portal reversed or absent and no personal wrap, no three-step crawl exists. The ring requests exactly the same gold strokes in all three initial states. The **portal marks** differ.
- At a late 90 ms tick, crossing uses the second move's start, now + 90 ms. With no spanning wrapper or flight holding the gate, 110 ms left suffices and 20 ms does not. Both can occur after a 2,000 ms grace period has run for 21 or 22 ticks. Personal wrap alone with 120 ms left also suffices, 30 ms does not. The ordinary ring ignores these distinctions. See `engine/core.js` 52–62, 173–178, `engine/portals.js` 19–49 and `engine/step.js` 385–389.
- A southbound head at (9,19), neck (9,18), qualifies on flat ground with four moves left and misses with three. Receding from the same head position still qualifies for lesson distance but loses tint. These separate the timing and approach tests.

## What a player can use

The ring stays in the same place under the snakes. The blue entry and orange exit remain separate clues above them (`render/world.js` 66–73 and `render/portals.js` 18–38). A player can infer the route by looking away from the landing. The missing clue is the rival's colour at that landing. The shared lesson filter also misses the early approach. Actual lessons have additional timing and once-only conditions (`game/lessons.js` 149–151).

At four moves left, one perpendicular turn north could shift the landing to (5,18). At two left it can still shift to (7,20). Steering remains possible even after the tint begins (`engine/powers.js` 29–34, 173–193 and `engine/step.js` 53–76). Two earlier chances to respond have gone by. At 90 ms per move that is 180 ms. A single qualifying tick can supply only six 15 ms increments toward a 150 ms tint, then it fades. Reduced motion applies and drops it immediately. The fake strokes verify tint requests and a first 0.1 increment, not pixel visibility, player reactions or frequency.

## Smallest option worth checking

Keep the existing ink, gold, tint and easing. Consider one public reach estimate shared by tint and lessons, using the approaching snake's valid directed crossings within the short crawl budget. Use that same geometry for head versus neck and nearest rival. Check crossing time at the entry, allow personal wrap only for that snake, exclude reversal, and retain strict arrival before touchdown. A board-wide wrap distance alone would light the reversed and expired controls. A projected neck distance must not disqualify a valid approach by charging its already-taken step against the gate's remaining lifetime. Keep lessons independent of approach and give no promises about intent, moving obstacles, future turns or tail retention. No new overlay or input prediction is needed. This is a candidate for review only.

## Readings taken

Project instructions and imports, other-builders guidance, security and privacy, core tools, bugs, tests and sweep guidance. Active design 40 on jumping, golden flight, taking a landing, wrap and portals. Focused code above plus `engine/view.js`, `tuning.js`, `render/edges.js`, and the jump and portal cases in `tools/render/04-*` and `13-*`. Those nearby checks cover ring placement and portal movement separately. This focused probe establishes the missing combined case without claiming suite-wide coverage. No source or artwork edits.
