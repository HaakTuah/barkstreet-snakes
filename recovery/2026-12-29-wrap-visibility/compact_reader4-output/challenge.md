# Independent challenge of the middle-loop proposal

Challenged 2026-12-29. Base `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Scratch patch SHA-256 `183900fff029f1e638bd4c2b998eaa0e9132ae167feb86f4370ec8f39edaa33b`.

**Verdict.** The middle loop removes the prior opposed-shake collision and restores the hop start center to the fill. I found no counterexample to the stated strip budget, clip or motion bounds. The stroke still crosses the ring. There is a small loss of clearance to the length's box that the unchanged layout budget does not capture. Neither proves a visible failure. This is a candidate for future visual assessment only. All holds stand.

## What changed

- Through 175 px, the six-class restore beats the five-class hide. The direct child condition uses the existing local seat marker, including a guest. With no support for `:has`, the existing compact hide remains. Remote combined loops, wider strips and old clipping limits remain unresolved.
- The HUD still emits jump, flash, wrap. Only flash has order 1, so flex paints the static items in jump, loop, flash order. The children are noninteractive and hidden from assistive technology. The spoken text and the jump/flash references still use the original markup. The rival buttons keep their focus clearance.
- Counts have no boxes. Three unshrinking 11 px chips plus two 1.5 px gaps give 36 px. The strip spans 40 px including transparent padding and consumes 36 with the negative margin. At a 4 px parent gap its centers are 7.75, 20.25 and 32.75 px past the name. Jump moves 4.75 px left and flash 1.25 px right when wrap appears, then back at expiry. No visual reorder recurs at each second. The children can still be rebuilt each second.
- The prior stagger leaves 9.296 px between action boxes. Even opposite 3 px peaks leave 8. Transformed actions can paint over the stationary loop's outer ring, without the previous raised jump. The arc and arrow retain at least 0.325 px of ideal horizontal clearance from those boxes. Outward action strokes clear the strip by 0.700 and 0.575 px. These are ideal coordinates before rasterization. The cropped outer backgrounds are a separate effect.
- Sounds start feedback before the HUD update. An unchanged key preserves both animated children. A change of rounded seconds, counts or life state can replace them. The opposed bound needs no assumption that both survive. Reduced motion uses a 2 px inset flash instead of movement. The instantaneous layout change at wrap gain or expiry still happens.

## Additional caution, nonblocking

Compared with main, the flash stroke's rightmost point moves **0.433 px closer to the length**. Its rest clearance from the strip end falls from 4.008 to 3.575 px. With a synthetic 32 px length and a 4 px gap, suppose a length bump and rightward flash refusal start together and the key stays unchanged. At 110 ms the respective 280 and 260 ms ease-out effects leave +0.190 px from flash ink to the transformed length box on main and −0.243 px in the proposal. The later transformed length can paint over the chip. The box can contain blank space. This arithmetic does not establish a collision with a glyph or crown. The base crown still wins by source order.

Job: unforeseen

## What needs eyes

Decide whether the local player can still distinguish jump readiness, dash readiness and the wrap loop at a glance as the strip changes. The SVG viewport is 9 × 11 px. The drawing scales uniformly to 9 px with a 1.35 px stroke. Stamina changes by 1.1 px per tenth. The first hop center is 1.373 px inside the rounded backing, the outer stroke only 0.698 px. The 1 px ring can meet part of the stroke and the reduced-motion refusal shadow can reach the center. Forced colors can remove gradients and shadows in both versions. Current-color shapes alone distinguish the powers, without guaranteeing their readiness is legible. The critical comparison is the smaller moving symbols over these backgrounds at wrap gain and expiry, particularly alongside length feedback. Further arithmetic cannot establish that perception.

Read as text only the current proposal, its report and check, the prior independent challenge and named source sections in `style/base.css:313–393,436–446`, `style/phones.css:25,165–167`, `style/beside.css:114`, `style/access.css:59–85`, `game/core.js:241–247,454–460`, `game/hud.js:8–18,173–177,200–215,229–254`, `game/round.js:431` and `game/toasts.js:245–263`. Independent synthetic `check.mjs` passed under Node 24.22.3. No game, screen, renderer, other script or suite ran. No project changes.
