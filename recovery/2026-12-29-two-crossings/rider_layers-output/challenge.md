# Can both players tell who is riding?

Challenged 2026-12-29 at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. **The drawing order cannot guarantee that the rider’s head sits above the bridge.** Design 40 lines 205–207 also asks for its shadow on the back below. The deep-pit shadow route goes below both snakes. These are gaps in how the passes express the cue. Pixel overlap, reachable animation states, legibility and frequency remain unverified.

## Before committing

Design 03 lines 320–351 and `render/jumps.js` 173–220 give depth and shape cues. The span narrows, its shade follows the bands and a hanging end droops and darkens. Sheen dots help count segments where visible. Sag depends on proximity to bark and lift. It does not calculate how many moves the rider has left.

`render/lead.js` 19–34, 58–109, 201–209 estimates motion. An ordinary departing tip drops out of the predicted occupancy. Growth or stun can keep it. The predictor can hold an approaching head at a rim or a predicted meeting, but does not resolve a simultaneous crash loss or death. A queue or local press can affect a guess. The same departing tip is omitted before either seat's move, so that check cannot distinguish the crash outcomes in the supplied bridge-order report. The rider flag tests the **current** head over a shared pit, after several early returns. It gives no advance confirmation of entry.

`render/world.js` 65–71 puts landing rings below bodies, before this call's prediction. `render/jumps.js` 112–148 uses an existing viewer preview for an unlaunched jump, or the flight’s ring for everyone after launch. The latter may help another player decide. Neither is a crawl-safety indicator.

## When the head overlaps

`render/marks.js` 662–716 sorts living snakes by a single flag **before** prediction. It then scans the newly flagged suffix only if some flag was set on entry. Ground outlines and all halos precede ground bodies, burns and washes. Air shadows and trails then precede raised outlines, bodies, burns and washes. Within a group each snake gets its own entire body call, including its face and stun stars (`render/bodies.js` 120–147, 229–285). A later segment can cover an earlier face or stars at the same point. A later face can cover a bridge segment, including its count dot. A head comes last among its own circles only. A later wash can tint either face where shapes coincide.

`node ../rider_layers-output/check.mjs` from the pinned checkout passed with Node 24.22.3. It isolates pass orchestration, stubs prediction to set R's ride flag, leaves preparation inert and records calls twice at one fixed tick. B is the bridge. Each pair is in first-to-last body order, identical for either viewer with the same flags.

| Array order | B already raised | Newly flagged R | Repeat |
| --- | --- | --- | --- |
| R B | No | R B, both ground | B ground then R raised |
| B R | No | B R, both ground | B ground then R raised |
| R B | Yes | R B, both raised | R B, both raised |
| B R | Yes | R B, both raised | B R, both raised |

A raised bridge can win the tie even on repeat. The flag covers the **whole** snake and can come from a jump or an earlier ride elsewhere. Swapping roles across array positions changes ties. Switching viewers alone changes the halo, human outline and personal cues (`render/bodies.js` 34–62, 115–117, 273), with no direct sort priority. Different local predictions or animation histories need not have equal flags.

`render/shadows.js` 55–87, 224–259 and `render/lead.js` 417 put a head at hang ≥ 0.5 and its joining band in the early shadow pass, even with lift. The recorder checked the numeric predicate at the threshold with and without lift and a rim control. A ride flag alone supplies no lift (`render/jumps.js` 22–67). Only eligible lifted pieces away from deep pit can cast the later air shadow across ground bodies. Incidental overlap from another piece remains possible.

## After a crash

Dead snakes leave the live list. Any corpse is below the living snakes. A survivor's stun stars belong to its own body call. The player marker follows the bodies and particles. Floaters can cover that marker, then the living stunned viewer's queued press can cover the crash text. Flash and woodpecker follow (`render/world.js` 65–91, `render/marks.js` 250–268). These calls establish neither that a label appears nor what attribution it communicates. Outcome cues cannot settle the earlier choice.

Keep the frame and product unchanged. Moving the sort alone would leave both raised ties and deep shadows unresolved. Keep the drawing concern separate from the seat-dependent rules outcome. No new wrapper or layer split would clarify that distinction.

Read the named project instructions and imports, other-builders, reviewer and both guides, security and privacy, decision guidance, bugs, cleaning, relevant testing and test writing, design index and bridge passages, the six render files at the passages above, and the supplied frame and bridge-order reports. No board, game, actual drawing, browser, suite or gate. All holds remain.
