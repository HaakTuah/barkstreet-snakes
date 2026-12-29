# Challenge of the 11 px compact loop

Challenged 2026-12-29. Base `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Scratch patch SHA-256 `2eb76bdbe902242b3a02a422c49001cc04e90f7bee1b2e865aad1ba8e9f75627`. All holds stand.

**Verdict.** The revised strip restores the local loop and corrects the previous leading clip. It preserves name, length and rival focus space. Two new geometric effects remain. The jump can cover flash ink when two refusals are staggered, and its own start sits on the inset ring even when stationary. The first blocks a claim that action strokes stay clear. Neither establishes what a person could read in a painted frame.

## Introduced overlap during two refusals

The jump is a flex item. Its positive z-index takes effect even without positioning. Isolating the strip keeps that stacking order internal. A moving flash forms its own stacking context at the default level. The jump paints above it. This protects the jump during a single leftward flash but reverses main's order for two transformed siblings.

A source-permitted sequence is a jump refused for lack of a landing on the first turn after stun, an automatic turn onto clear ground, then a resting flash requested on the next tick. The stamina needed for a jump can be available before a flash. Use no gold, no pickup, a surviving player and an unchanged positive rounded wrap second. See `engine/step.js:105–121,161–172`, `engine/crashes.js:60–67`, `engine/powers.js:68–69,226–230,318–322`, `tuning.js:52–54,135–139` and `game/input.js:108–115`. This is a conditional example, not a replay.

Each refusal animates one child for 260 ms. Sounds precede the HUD update. With the same key the children survive and rest updates only change class, title or fill. Crossing a rounded second, changing a count, forced refresh or death can replace them. Simultaneous starts move together. No evidence of simultaneous opposite peaks is needed. See `game/core.js:454–458`, `game/round.js:431`, `game/toasts.js:261–262` and `game/hud.js:200–214,237–245`.

Use synthetic starts 100 ms apart. At 33⅓ ms into the second refusal, the specified ease-out gives +2.263 px jump and −2.441 px flash. Subtract the 2 px gap and both versions overlap boxes by 2.704 px. The flash's first chevron begins at (2, 2.5) in SVG units. With zero inline padding, its center at that endpoint lies **0.370 px inside the rounded opaque ready jump background**. On main 3 px of padding already keeps that point clear, and the later flash paints on top. This is an introduced loss of ink for those inputs. Effect size and perceptibility remain unresolved.

Job: unforeseen

## Stationary contrast and reduced motion

The 11 × 13 px chip normalizes its 6 px corner radii to 5.5 px. The first hop point is at (1.375, 10.625). Its center sits 0.325 px inside the lower-left rounded boundary, within the 1 px ready or gold ring. This depth is 2.027 px on main and 1.038 px in the 10 px SVG draft. The nominal ready stroke against fill versus ring gives 9.69 versus 2.61 in solid-color contrast. For a golden hop the numbers are 4.40 versus 2.31. These are local color pairs, not whole-icon measurements or a compliance verdict. The stroke is in front of the ring. A rounded background does not itself clip the SVG.

The new stamina track advances in 1.1 px steps instead of 1.7. Reduced motion uses a 2 px inset refusal shadow in place of shaking. The narrower track puts more of the symbol over that shadow. Forced colors can suppress shadows and gradients in either version. See `style/base.css:353–376`, `style/access.css:65–85`, `game/hud.js:250–253`. These are legibility risks, with no separate blocker established by arithmetic.

Job: unforeseen

## Checks that hold

- The existing sibling hide has specificity (0,5,0). The direct local-chip override has (0,6,0) and wins. Active local seats always carry jump and flash, plus wrap while alive with positive remaining duration. Online assignment builds tags afresh. No new JS or cache dependence. The accepted caveat about a hypothetical same-tag ownership change still applies.
- Compact hidden counts leave one fixed 11 px SVG per unshrinking chip. No internal chip gap contributes. The strip's 37 px of contents plus 3 px start padding less 4 px negative margin cost 36 px. The first moved cap clears the strip by 0.55 px, matching main and improving on −1.5 px previously. At a 4 px outer gap the resting jump starts 3 px after the nonbutton name. The focused rival button keeps all 4 px.
- A single 3 px shift across a 2 px gap gives 1 px box overlap, versus 2 px previously. The supplied check's ideal single-shake bounds do not guarantee painted separation. Its 4 px opposed bound alone does not show actual timing. The independent example above uses the source easing and rounded background.
- The late crown, tight widths, 1.45× length bump and wide-strip shrink remain inherited. The extra loop can now be near a growing length. Remote combined loops and browsers without `:has` retain the old compact hide. No general fit or legacy fix follows. The earlier 10 px draft with extra transparent leading gutter could resolve its own leading clip, but its closer chip spacing would still need an overlap check.

Reviewed the new patch, report and arithmetic as text against the previous readings and the source above. Independent `check.mjs` passed under Node 24.22.3. No other script, game, visual check, renderer or suite ran. No project changes or approval.
