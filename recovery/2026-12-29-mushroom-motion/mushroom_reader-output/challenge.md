# Independent challenge for #843

I found no blocking defect in the proposed change to `render/food.js` against `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. I read `mushrooms.patch` (SHA-256 `b3d9bb70fbdfafadf36160bd801bb84b504cd55a1d922ffecc592f5f3a0419dc`), `report.md` and `replay.mjs` as data. This is a local assessment only. All delivery and integration holds remain.

## Could the opacity change alter rounding?

Yes if the products were regrouped. At base lines 268, 277 and 290 the proposed scalar captures the same Number expression. Each wisp still multiplies the sine by 0.85 first. Wetness still saturates before the opacity multiplication. Neither reads the value back from a context that might round it.

Run `node --permission opacity.mjs` beside this note with Node 24.22.3. All 360 modeled traces matched exactly. The inputs include adjacent representable numbers around one for pop and wetness and around 30 for ticks left. The deliberately regrouped wisp product differed in 30 traces. These are arithmetic comparisons with stand-in sine values, including fractional tick stress inputs. They say nothing about which pixels change or which inputs arise in play.

## What the diff preserves

- At base lines 259–270, the guard reads an immutable local boolean. The two motion calls remain ordered before the parity read. A throwing first call still prevents the second and both precede the shadow. Reduced motion skips both and keeps the parity-dependent wilt. The standard numeric minimum yields a primitive, so reusing the fade omits no external reads. The timing fields, sprite request, blitter arguments, pop guards, context writes and final reset keep their order.
- At lines 335–377, glints draw during the update while the other kinds draw later by kind and bucket. Keeping this unchanged avoids changing that order or conflating the empty palette slot with a sprite rule. A top-level helper would add a binding in a shared classic script. A nested declaration would introduce a per-call function in the frame path. A larger reorganization can be considered separately. This change adds only scalar locals and gives the shared fade a single definition.
- No change touches external inputs, markup, storage, requests, dependencies, privileges or checks. The supplied artifacts appear suitable for public reading. The replay assumes a trusted candidate body. Its pinned digest covers the base only.

## Limits

I used the public issue, project instructions and imports, other-builder and review guidance, security rules and threat models, cleaning and shape guidance, size and shape marks, design 45 and the affected source. The branch reduction from 16 to 15 is plausible by inspection. The global entry and pool debt remain. The worker's replay results are reported evidence only. I ran no worker file, game, drawing, suite, official shape check or benchmark. Project proof of unchanged behavior and the required baseline update are outstanding before integration.
