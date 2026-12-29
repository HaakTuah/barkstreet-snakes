# Space the actions around the loop

Local CSS alternative against `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. All holds stand. **Worth comparing under visual review, with no acceptance claim.** The two action boxes stay apart even at opposed peaks. The jump's leading point returns to the fill. The price is smaller ink and a change in position as wrap starts and ends.

## Why the 10 px idea falls short

The compact sibling selector in `style/base.css:387–394` deliberately drops the loop after any action. Both actions are always present on a living local player's tag (`game/hud.js:199–214`). Design 03 lines 314–318 keeps the icons. The shared shimmer of design 40 lines 316–326 cannot identify which snake owns wrap.

I first checked a 10 px SVG inside a 12 px chip with 1 px gaps, 2 px transparent start padding and a −4 px start margin. It costs 36 px and clears the leading clip by 0.50 px. The start point sits 1.038 px within the rounded backing, barely beyond the 1 px ring. But in the reader's staggered refusal example, the jump moves +2.263 px and the flash −2.441 px. Both transforms survive only if the HUD keeps the same children. A later flash above the jump covers the jump tip center by **2.077 px**. Raising the jump instead covers the flash's first chevron endpoint by **0.480 px**. These numbers are depths inside rounded chip backgrounds. Opacity and perceptibility depend on state and paint.

## Alternative in fix.patch

Keep the stationary loop between the moving actions. Only the local strip matching `.pow:has(> .wrap.mine)` through 175 px of tag content changes. Giving flash order 1 puts the visual sequence at jump, loop, flash. The two actionable symbols still read left to right in the same relative order. These are noninteractive, aria-hidden spans. DOM order, separate speech, titles, fill logic, golden and ready classes, pressed feedback and reduced motion are untouched. The restore selector's six classes beat the five in the existing hide. No changes to game code, assets, news, data or version.

- The three fixed 11 px chips plus two 1.5 px gaps use 36 px. Each SVG is 9 × 11 px, scaling the 12-unit drawing uniformly by 9/12. Chip height stays 13 px. Each action retains 1 px of inline padding. The 4 px borrowed from the nonbutton name gap becomes 2.25 px start and 1.75 px end padding inside the strip clip. Asymmetry protects the hop's closer cap.
- The two outer strokes clear the strip clip by 0.700 and 0.575 px at full outward motion. Backgrounds can still lose 0.75 and 1.25 px at those peaks. The action boxes start 14 px apart edge to edge. Even at opposing 3 px shifts, 8 px remains. Both moving chips can paint over the stationary loop's outer box by 1.5 px. The arc stroke starts about 1.825 px in, leaving **0.325 px** ideal clearance. The loop arrow stays farther inside horizontally. Existing transforms put the moving chips above the stationary loop. No new stacking rule.
- The jump's starting point is 1.373 px inside the rounded background, compared with 0.325 px in the previous 11 px draft and 2.027 px on main. Its stroke radius is 0.675 px. **Part of the stroke can still sit on the 1 px ring.** The reduced-motion 2 px inset refusal flash can reach the center. This improves the stationary center without fully recovering main's backing.

## Costs and limits

The stroke narrows from 1.65 to 1.35 px and the resting fill advances 1.1 px per tenth instead of 1.7. Narrow colored strokes, antialiasing, rounded edges and fractional positioning may impair readability. The loop can lose part of its inset ring during a shake. Forced colors can suppress gradients and shadows. The existing shapes and current-color strokes remain. No claim about perceived contrast follows.

Relative to the name's end at a 4 px gap, the resting jump center moves from 12.5 to 7.75 px. The flash center moves from 31.5 to 32.75 px. The actions separate and reunite at wrap transitions. This can disrupt tracking, especially near expiry. It also puts flash closest to the growing length. The identical 36 px budget preserves length clearances and name allocation, including the synthetic 106 px content box's existing 13.272 px deficit with a 30 px crowned length and 16 px root. The 1.45× length bump can still enter the strip. A 4 px phone gap remains intact for rival focus.

Remote combinations and browsers lacking :has retain the original compact hide. Wide strips keep existing shrink behavior. The current seat marker and its potential stale-role limitation still apply. Local wrap indicates current possession, with no guarantee about a future crossing.

## What let it through and readings taken

DOM presence misses CSS suppression. Box totals and a single shake miss staggered refusals. Historical coverage is unknown. This follow-up used the prior role, security, privacy, bug, sweep, testing and design readings, the independent third compact challenge and arithmetic fixture as text, the previous 10 px draft, and the original tag rules, paths, refusal and HUD sources. No script from a prior proposal ran.

From a clean source root, `node ../compact_ink2-output/check.mjs` passed on Node 24.22.3. It checks patch context and literal CSS inputs, then compares synthetic geometry on main, the 10 px gutter idea, the previous 11 px proposal and the middle-loop alternative. It uses the reader's rounded offsets and independent full-motion bounds. No game, renderer, browser, suite, sampling, baseline or live check. No checkout changes. If the size or movement cost is unacceptable, stop here pending permitted visual evidence.
