# A rival can be selected earlier, yet the exit can cover the warning

**Keep the prototype detached.** It selects the approaching rival before the critical turn in both witnesses. The most consequential case still has a visibility problem. At full portal opacity in reduced motion, the exit field and rim cover every sampled point on the coloured ring's centreline. The lesson's estimate would also disagree with a selection-only change. No patch proposed.

## Evidence

From source revision `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, with Node 24.22.3, run `node ../landing_design-output/check.mjs --current` to see the original failure. Before writing the candidate, the first assertion expected rival 1 and got null. Run `node ../landing_design-output/check.mjs` for the passing prototype. It also checks the original selections. Only isolated selector, colour-weight and outline functions with hand-authored data and arithmetic were used. No renderer, game, display, simulation, user study or suite ran.

| Public arrangement | Pinned selection | Prototype |
|---|---|---|
| (9,1) north via (9,0) to (9,23), landing (9,22), four moves left | First selects at two left | Selects at four left. Already qualifies one move earlier from (9,2). |
| (20,13) east via (23,13) to landing (0,13), five left | None throughout | Selects with five, four, three and two left. No fresh tint at one. |
| Direct approach, three steps with four left | Selects | Same |
| Three steps with three left, wrong direction, absent gate, receding approach or first step into neck | None | Same |

The original four-move witness lost two early decisions. The longer view loses three. The independent challenge adds a different outcome. On its exit landing, steering east with two moves left reaches (2,11). At one left, east hits the hole at (1,12), west reaches the wall and straight hits a neck. Steering is accepted even then. The safe turn in this example has passed. These outcomes come from the independent challenge. This probe checks selection only.

## What might be readable

The existing legend is enough for the inland case. Ink anchors the circle, sky or honey identifies the jump, and the approaching rival's colour replaces the inner stroke. Blue entry and orange exit already encode direction. A separate arrow, badge or new colour would compete with them. In the isolated tint function, ten 15 ms calls take the blend weight to 1, six more without a target leave 0.4. Reduced motion switches immediately. The earlier single-frame probe did not measure this persistent state. A fully tinted ring can also hide its base hue. Similar coats and a changing target may make identity ambiguous.

For the eastbound exit, the circular landing is centred half a cell inside the board. The portal field centre is 0.3 cell inside, with half-depth 0.5 and lengthwise radius 1. The main rim is six logical units wide on a 32-unit cell. Both draw after the circle. For the still pose, the probe uses the actual 56-point outline and samples each ring radius at one-degree intervals.

| Samples outside both field and rim | Inner edge | Centreline | Outer edge |
|---|---:|---:|---:|
| Exactly on exit | 0 of 360 | 0 of 360 | 59 of 360 |

One cell inland, all 360 centreline samples clear those layers. These are geometric samples at full opacity, possible at the start of the closing interval. The 1,100 ms gate in the timing fixture is already fading. Glow, trim, body overlap, rasterisation and motion can alter what shows. No claim of complete invisibility or measured human perception follows. Before relying on the tint here, check actual overlap and contrast on a small screen. The least intrusive alternative to examine is preserving just the inward arc of the existing stroke above an overlapping exit, with the same ink and easing. That could conceal a piece of the portal and alter the layering over bodies. It is untested.

## Candidate and limits

- Keep the original flat reach and approach for ordinary cases. For a distant head, reject impossibly long routes using wrapped distance only as a lower bound. Check legal directed steps for at most four crawls before touchdown. Compare the neck over the same geometry without charging its past step to the future clock. Shortest eligible approach wins, stable in snake order on ties. A simultaneous head arrival stays excluded. An actual pair of gates can join a corner route. Removing the second blocks it.
- Use that snake's personal wrap or the correct entry, direction and exit at each crossing's start. On move two at 90 ms per tick, 110 ms left works, 20 and exactly 90 fail unless held. The test also checks another snake's wrap gives no access. Live gate extensions by a wrapper or reserved flight are unknown. The prototype treats zero shut time as held and conservatively declines occupied cells. This can miss a tail about to leave or a bridge, and ignores future occupancy. No secret input, plan or growth forecast enters the selection.
- The prototype keeps approach separate from harm. Reaching the exit on move two of five warns at both lengths three and four. An uninterrupted unit crawl leaves a segment there only for length greater than five minus two. Length three clears it and four retains it. Growth, waiting, cuts and later decisions can change the outcome. Calling the tint a certain loss would mislead.
- This bounded search adds work to a per-frame decision and applies conservative obstacles only to new paths. Timing arithmetic and board constants in this isolated helper are pinned to this revision. Any integrated version should reuse the public clock and constants. Lesson reach still uses the flat predicate and intentionally has no approach filter. Resolve that shared reach contract and the exit overlap before choosing an integrated change. No API, globals, art, rivals, lessons or game-facing files changed.

Readings taken include the previous report and independent challenge, standing builder, privacy, bugs, tests and sweep instructions, active design 40, `render/jumps.js` 105–162, `render/portals.js` 18–104, `render/world.js` 66–73, `render/core.js` 76–115, `render/lead.js` 13–55, `render/looks.js` 71–80, `render/bodies.js` 25–26, tick and portal timing in `engine/core.js`, `engine/portals.js`, `engine/step.js`, and public state fields in `online.js`.
