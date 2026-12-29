# A landed jumper can cover its rider for the whole crossing

At revision `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, a new rider can be painted underneath on the first draw with both snakes already visible. **A fresh sort alone fails when the supporting snake recently jumped.** The order can remain wrong even with a fresh prediction every draw.

## Reproduction by arithmetic

Two humans, no earlier ride or jump flags, ordinary stamina available, no special effects or obstacles beside the pit. Count moves from an established position after the opening. Use the pit in `tools/rules/17-bridges.js` lines 1–14, x and y 10 through 12. Vary length and start farther back to let both approach on bark.

- B starts heading right from (9,10) through (1,10), length nine. Jump once on move 1, over three pit cells, land at (13,10) on move 4 and keep going right.
- R starts heading down from (11,3) through (11,1), length three. Continue straight through move 7. Turn left on move 8, then up on move 9 to exit. No food, growth, stun or further powers.
- At moves 5 and 6, R is at (11,8) then (11,9). A draw on each sees the same two live snake objects. At 6, the prediction allows entry since B occupies (11,10) behind its head and away from its tail. R's head is still on bark, so it gets no ride flag. At 7, B spans x 8 through 16 on row 10 and R enters (11,10). At 8, B spans 9 through 17, still supporting R at (10,10).

This is a legal approach by design 40, “The plain jump hops islands” and “A snake across a pit is a bridge.” It takes the starting board as given. Engine execution and generated round frequency are outside this check.

## Inert call order

Run `node check.mjs` in this report's folder using Node 24.22.3. The independent model passed all order, boundary and distance assertions. Letters are body calls in order, last on top. The number counts snakes in the lower group. Prelaid means starting from the two visible positions on moves 5 and 6 with no jump history. It isolates the prediction lag.

| Support | Input | Move 7 first draw | Move 7 second draw |
| --- | --- | --- | --- |
| Prelaid | RB | RB, 2 | BR, 1 |
| Prelaid | BR | BR, 2 | BR, 1 |
| Landed jump | RB | RB, 0 | RB, 0 |
| Landed jump | BR | RB, 0 | BR, 0 |

`render/looks.js` lines 8–55 stores animation state by snake identity. Initially ml is zero and the two expiry fields are unset. `render/marks.js` lines 661–715 sorts by the old flags and only then predicts, prepares and finds the upper suffix. `render/lead.js` lines 19–34 and 84–110 count distinct snakes at the current head and set R's ride expiry to move 11, refreshed to 12 at move 8. Repeated draws within the same tick reuse coverage but run prediction again. There is no equivalent flag from predicting *toward* the bridge. For a prelaid bridge nobody started high, so the first draw skips both sorting and the suffix scan. Even the favorable BR input puts R's outline below B's body on this draw.

The stronger counterexample is `render/events.js` lines 130–133. B's jump sets leap expiry to move 1 + 9 + 3 + 1 = 14. Landing at 4 does not remove this key. Actual lift may settle sooner or persist over a body (`render/jumps.js` lines 35–67). The key alone suffices. At 7 the first sort puts B last in either input order. Then both test high and the suffix includes both. Each subsequent draw starts again in input order and both tie. RB therefore keeps putting B over R, including at 8. BR recovers on the next draw. This survives reduced motion and does not require a stale predicted jump.

## When it can show

For the ordinary move, `render/world.js` lines 13–26 and 68–70, `render/looks.js` lines 420–482 and `render/lead.js` lines 238–273 give progress alpha plus lead. Prior prediction is correct, so no offset on entry before progress 1. With a half-tick lead (`tuning.js` lines 130–138), alpha 0, 1/8 and 1/2 give head-to-support centreline distances 0.5, 0.375 and zero cells. The unswollen head radius is 0.54 cell (`render/lead.js` lines 337–349). At alpha 1/2 the centres coincide. B's horizontal band and segments are painted after R's head and face in RB order (`render/bodies.js` lines 120–135 and 245–254). Even a late draw on move 6 can overlap at the edges while R remains logically on bark. The explicit design cue applies once riding.

The brief lag lasts one draw for a prelaid bridge, potentially only partial overlap. Lead can vary and a draw before overlap may prime the flag harmlessly. A second draw may come before the centre or the first may arrive late. The jump case with RB survives either objection. No frame rate, perceptibility, screenshot or exact pixels were measured.

## Shadow and scope

Design 40 lines 205–207 calls for the rider on top with a shadow on the back. Design 03 lines 320–352 describes the span's pit shadow. These are separate cues. The ordinary rider has no jump, predicted lift or residual rise. Its ride flag does not raise lift (`render/jumps.js` lines 22–68 and 180–198). The ground and pit shadows precede bodies. The later air pass skips unlifted snakes and excludes deep pit pieces (`render/shadows.js` lines 57–87 and 220–259, `render/lead.js` line 417). The rider casts no such later shadow through those paths, even in favorable order. The body's underside shading is its own. Sorting cannot supply a contact shadow.

A correction needs current ride information and a way to place a rider above the supporting span even when both rank high. Preserve unrelated order where possible. A general sort refresh also changes cases where ml is newly set or cleared, and ride expiry can outlast contact. Stun, flight, jump and long flash paths can bypass the ride write. Avoid assuming every flagged snake is a current rider or mapping one rank to every overlapping segment. Check equal ranks, both seat orders, the approach, first and repeat draws, expiry and a predicted jump withdrawn. A possible concern about `meetings` changing a three-way tie is refuted by `render/lead.js` lines 201–210. The inner loop continues checking all matching destinations after clearing the first pair. Changing the order of animation initialization or preparation still needs separate review.

Read AGENTS and imports, other-builders, reviewer and both guides, security and floor topic 9, bugs, cleaning, tests and test writing, current design sections and the cited rendering and setup passages, plus setup and core ordering notes and the supplied bridge reach report. The helper models only these synthetic positions and call order. No renderer, game, suite or gate run, and no project change. All holds remain.
