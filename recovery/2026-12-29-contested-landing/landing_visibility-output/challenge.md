# Can the landing tint survive the exit?

**Yes through a closing field, barely around a fully opaque one.** For the fixed reduced-motion pose, the opaque layers leave just 3.17–3.19% of the coloured stroke outside them. The earlier centreline finding holds. A gate already closing in the example transmits some underlying colour across the whole ring in the absence of other cover. These results concern geometry and compositing. Neither tells us whether someone can identify a rival or redirect a jump.

## What is actually drawn

At 626653a, the landing uses the flight ring when present, otherwise its landing. The circle is centred on the cell. Ink goes down first at width .22 cell, then the shared sky, honey or blended rival stroke at width .12. The actual radius is .38 when still, .34 to .42 otherwise. A pending preview alone has no rival tint. The selector uses flat distance, so it misses the far-side approach before crossing. The proposed change would affect who is selected. Only the existing broader flat reach predicate feeds the occasional lessons, with no approach filter. Their triggers also depend on the queue and previous teaching. No lesson is a reliable substitute for this cue.

The seam is behind the ring. Spit guides, snakes including their outlines and faces, cheeks and projectiles follow, then the portals. Later effects do not restore the circle. Within the portal, glows precede the smooth field. Only the spiral is clipped by the ragged outline. The gold trim, broad rim and bright core then stroke at the same alpha as the field. Source-over can suppress earlier colour more than once in a single place. The flag cutout affects its own layer.

Sources include `render/jumps.js:105–162`, `render/world.js:65–91`, `render/core.js:76–80,97–110`, `render/portals.js:18–109`, `render/flags.js:616–657`, `game/banners.js:86–90` and `game/lessons.js:150–151`.

## Geometry independent of screen size

In cells from the oval centre, let x point inward and y along the edge. The circle is at (.2, 0), since its centre is .5 inward and the oval's .3. The portal transform aligns its short axis with x on every wall. Rotating or reflecting a complete circle cannot change total angular coverage. The board scales both axes uniformly. Away from corners and without shake even the largest colour radius .48 stays on board. The pulsing ink edge can reach .53 and clip slightly. One cell inland even the ink starts at .97 inward, past the solid lip's maximum .92125. Faint glow and unrelated obstructions are separate.

The field contains q = hypot(2x, y) ≤ 1. At radius r and angle a from inward, x = .2 + r cos(a), y = r sin(a). The 56-chord rim path encloses q ≤ .945 cos(π/56) and stays within q ≤ 1.055. Its round six-unit stroke extends 3/32 cell to either side. For |y| ≤ .48 the field joins this stroke without a gap. The maximum distance along x from the field edge to the outer bounding ellipse is under .032. Thus at least the region from the field to the inner bounding ellipse shifted inward by 3/32 is covered. Solving that shifted ellipse against the circle bounds gaps for **every** phase. At radii .34, .38 and .42 at most 0°, 35.47° and 66.51° of the centreline respectively can clear field plus broad rim.

The independent `check.mjs` uses Node 24 arithmetic only. It bounds whole angular intervals and annular sectors using their maximum displacement from a midpoint and signed distances to the field and rounded strokes. Unresolved sectors count toward the upper bound alone. Values below include trim and bright core. They exclude translucent glow, antialiasing, bodies and other overlays.

| Joint pose | Radius | Centreline clear | Outer colour edge clear | Colour area clear |
|---|---:|---:|---:|---:|
| Still, oval phase .3 | .38 | 0° | 58.62° | 3.17–3.19% |
| Moving phase π/2 | .42 | 46.88° | 79.79° | 11.65–11.68% |
| Moving phase 5π/6 | .34 | 0° | 0° | below .001% |

The moving examples use the same phase input for both expressions. They show possibilities, without asserting which phases occur at a decision. The still pose uses two different constants as in the drawing code. The integer count of 59 at one-degree spacing is consistent with the continuous result. A boundary count alone overstates how much solid colour remains.

## The actionable interval

A held portal has alpha f = 1. A closing one uses remaining life on the interpolated clock divided by 2,000, clamped to [0,1]. At 1,100 remaining on the state clock with a preceding interval of 90, f ranges from .55 to .595. If unchanged three steps later, it ranges from .415 to .46. The isolated selector cases set gate time afresh, so they do not establish a continuous fade or prove that an unobstructed held gate coexists with that approach. The held example with a body across the entry actually rejects the route. Separate the opaque bound from the closing example.

Across the **edge-facing half** of the colour stroke at any pulse, q ≤ .625. Even the nearest possible broad rim starts beyond .756 there in normalized distance. Trim, core and faint glows are farther away. With only this portal over the mark, the surviving coefficient of underlying colour lies between (1 − f)(1 − .3f)³ and 1 − f, allowing for all three spiral arms. In the opening interval of the closing example that is about 22.45–45%. Field plus broad rim elsewhere can reduce it to (1 − f)² or less. These coefficients are neither contrast nor recognition rates.

The tint weight rises in rounded tenths according to drawing updates, instantly with reduced motion. Its first rounded step may still be zero. A rival change can inherit the previous weight. Colour can linger after eligibility ends, and full blending removes the base hue. In the stated witness the important comparison is **before or at two moves remaining**, while a route change could help. A more exposed arc only after the rival reaches the cell is weak reassurance. The selector does not establish a safe route or guarantee harm. The reported safe turn was outside this static check.

Clock and size references include `render/events.js:9–11`, `render/world.js:18–22,42–44`, `render/setup.js:21–31`, `game/core.js:279,320,336–337`, `tuning.js:80` and `style/base.css:527–541`.

## Smallest visual option worth judging

Keep the existing ink and hue. On an exact exit overlap, preserve the **edge-facing semicircle** inside the field while the landing is clear. A fixed .38 radius with flat ends keeps the full ink between .01 and .50 cell inward, q ≤ .633. This leaves the bright rim continuous, retains the central spiral detail and avoids putting a second glowing lip on the inward side. Use the same treatment for the base and tinted arc so its presence never promises safety. Keep one arc, with no doubled pulse or new badge.

Give the body, face and cream outline priority wherever they overlap. An ordinary .54-radius head centred there contains even the entire .49-radius still ink ring (`render/lead.js:339–340`). Simply painting over everything would turn a warning into a mark on a face. A masked arc also has limits. At the board edge its ink has little clearance and a covered landing could swallow it exactly when the rival arrives. The existing portal can still obscure the eyes independently. Human judgment would have to decide whether the thin arc reads as a landing early enough, stays distinct from a spiral, and preserves movement direction. No change is justified by area alone.

This is a static challenge of the supplied report and detached helper. No helper from that report ran. No game, display, suite or source edits were used.
