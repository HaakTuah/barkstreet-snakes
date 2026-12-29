# Opening YOU marker

**Keep the defect open.** The measured label can fit the board and still touch the arrow. The local changes considered either separate the hint from the arrow or materially change the arrow's shape. No product edit or patch on `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. All holds remain.

## Evidence

`node ../marker_guard-output/check.mjs` passed on Node 24.22.3 from the detached checkout. This is a witness recorder for the current defect. It evaluates the isolated marker with inert drawing calls and the HUD's initial side arithmetic. The head coordinates use Float32. No renderer frame, game, browser, live data, timing measurement, suite or gate ran. All text dimensions are invented. The calculations concern vertical bounds and cannot establish visible coverage or visual quality.

At 84 board units from either edge, moving toward that edge, the full-size marker at peak has its label center 2.4 units outside. The solo and guest glide coordinates in the earlier challenge also cross by over two units. The arrow and hint prefer the same side at 320 and 384 CSS pixels in both mirrored cases, including the adjacent Float32 values straddling the current cutoff at 83.2.

| Synthetic case at distance 84 | Center clearance | Top clearance including outline | Bottom clearance including outline |
| --- | ---: | ---: | ---: |
| YOU, peak, ascent 11 and descent 9 | −2.40 | −15.96 | −13.96 |
| YOU, reduced, same dimensions | 3.36 | −10.20 | −8.20 |
| Friend, peak, ascent 8 and descent 7 | 7.968 | −2.1312 | −1.1312 |

Each edge column describes the approach to that edge. The outlined YOU label needs 2.56 units beyond the provided text bounds. With these dimensions, the adjacent Float32 checks cross zero center clearance at 86.4 and zero outlined clearance at 99.96 above or 97.96 below. Stopping the bounce leaves the second row. At 112 the peak fits both edges and horizontal turns keep the remembered side.

## Why retain the cases

- A clamp on just the label would consume 15.96 units above or 13.96 below. Between the label outline and shaft outline there are only 6.52 or 4.52 units respectively. Either clamp overlaps those vertical bounds by 9.44. Even away from the edge, synthetic ascent and descent of 16 each exceed the existing shaft gap by 0.48.
- A 2.7-cell cutoff guards the center alone. Moving the marker to the other side sooner while leaving the hint unchanged splits their preferred sides during ordinary glides. At distance 96 the illustrated peak still clips, yet the HUD prefers the edge. Duplicating another fixed cutoff cannot account for varying font metrics. Retaining the current cutoff and fitting by shortening the shaft and damping the bounce changes the cue substantially.
- For a separate correction, keep one measurement with the correct font and middle baseline. Include both actual text bounds, half of each stroke, and sufficient space between shaft and text. Use the full bounce envelope for the side decision so phase alone cannot switch sides. Keep the remembered side and let the HUD use the drawn side as its initial preference, retaining bubble avoidance. That would need coordination across the marker, renderer boundary and HUD. Missing metrics and unusually tall glyphs still need a fallback. Keep dismissal, cleanup and unrelated cues separate.

## Readings taken

Read AGENTS and its six imports, other-builders, SECURITY, the bugs, code-shape, tests and test-writing guides and relevant tools guidance. Read the marker report and independent challenge, the design index and topic 30's first seconds, render/you, render/world, and relevant parts of render/core, game/hud, game/core and tuning. The design calls for an identifying marker and adjacent hint. The source already has a single text measurement and a retained arrow side. No requirement prescribes shrinking that arrow or relocating the label independently.
