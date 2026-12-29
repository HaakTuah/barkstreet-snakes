# Initial steering cue

Stance: adversarial.
Score 8/10 for the scoped change. One blocking regression against design 30, “The first seconds”.

**Rival speech can cover the first steering instruction for a frame.** In game/core.js 339–341 the hint reads transforms before chatter has placed a newly created bubble. The transform is missing, so game/hud.js 341–370 omits that rival. In chatter/talk.js 387–405 only a lesson reserves the hint and the reservation is removed before rival placement at 467–522. With the overlay hidden, bubbles sit above the hint (style/panels.css 321–345, 357). Reduced motion removes the normal entry animation (style/access.css 65–74), so a new rival can appear fully over part of the instruction. The previous order moved the instruction to the clear side immediately.

Run `node ../teach_steer-output/check.mjs` from the scratch checkout with the three patches applied. Node 24.22.3 passed the reproduction. A 360 px board with the banner above it, horizontal heads at (8,5) and (14,5), a 104×20 touch hint and a 94×25 rival bubble gives the rival (171,40). The new hint at (147,35) overlaps it by 80×15 px. The old order and the next frame both place the hint at x=4, clear. This is an isolated synthetic geometry check with inert records. It establishes a one-frame defect, with no claim of sustained obstruction, frequency, actual font sizes or a particular opening seed. The ordinary entrance fade may mask it.

The frames can coincide. An unsteered live player gets the hint at countdown and Go (game/round.js 126, 150–153), up to 3500 ms (game/core.js 334, tuning.js 243). The tick invokes chatter at game/core.js 449. The first idle remark's gap is already satisfied because reset sets the previous speaking time to negative infinity (chatter/talk.js 188–194, chatter/moments.js 375–379). Selection and available lines still matter. At four segments no local voice is required or eligible here (tuning.js 82, 94, game/lessons.js 5–8, 81–90, 134–143). A first crash hides YOU, so a crash plus hint is unnecessary to show this regression.

Keep the previous order on frames without a pending or active local lesson. A lesson still needs the settled hint and banner before placement. In that path exclude hidden transforms from the hint's obstacles and ensure visible rivals respect its reserved space through final placement. Hidden bubbles retain transforms (chatter/talk.js 328–335, 426–442), but this reproduction requires no hidden elements. The supplied check mocks placeSteerHint and cannot detect this interaction. Exercise the real HUD with new speech and a clear alternative.
Rule: docs/design/30-teaching-by-showing.md, The first seconds, The steering hint
Job: unforeseen
