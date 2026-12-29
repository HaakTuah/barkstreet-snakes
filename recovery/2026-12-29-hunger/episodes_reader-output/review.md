# Local adversarial review of the two hunger candidates

Informal only. All holds stand. No change to a checkout or checks.

The three exact hunks of each patch matched `game/lessons.js` in memory at their printed lines. `hunger.patch` targets main 626653aed2edf3842c4e19ae5f5fdf1189582b7c. `hunger-after-05.patch` composes with the requested step 16 tree be6fbc95ab053e0eecc34080ae73540c7a83a5b3, including its proposed placement. I found no stale hunger predicate bug for delivered updates. This does not establish applicability at a different step or head.

## One residual finding, shared queue, nonblocking for stale suppression

`game/toasts.js` counts three waiting lessons before testing validity (main 163, 212 and step 16 225, 276). An obsolete warning can use a slot and prevent a fresh one. See `episodes.mjs` lines 142–158. A long round banner is already up. Queue hunger at length 3, then the first minimum-length lesson and the edges warning. A lean meal gives 8400 ms, growth to 4 clears hunger, and it returns below 7500 ms. The new sound plays but toast drops the new lesson. All three old predicates fail when the queue drains. The new warning remains marked as given. Both runs produced

    small=queued three=queued edges=queued hungry=dropped small=skipped three=skipped edges=skipped

This disproves guaranteed display on each return in a busy queue. It follows the existing cap and is separate from a stale lesson being shown. If the goal includes reclaiming slots, verify dropping invalid waiting lessons before counting against the cap, preserving order and follows timing. The scripted post-tick values are credible under `engine/food.js`, `engine/step.js` and tuning. This is controller evidence, with no claim of a complete played trajectory.

Job: unforeseen

## Scope and limits

- A wrap warning wins the exact threshold update. The prior predicate stays false after hunger returns before dequeue. Only the fresh warning speaks. Death, losing the seat, switching seats, growing past 3 in snow and replacing the round invalidate the prior predicate. Off-board placement still runs validity before its early return (`game/toasts.js` 31–32).
- Step 16 `game/round.js` 8, 18–30, 45 registers a fresh board in the WeakMap and clears banners. Guest seat assignment precedes newGame (`game/friends.js` 391–392). Normal guest updates keep the same snake object (main `online.js` 327–362, step 16 424–452). In-place seat changes are defensive synthetic cases.
- A delayed update can allow the last locally valid message to show until recovery arrives. While hidden, ordinary painting skips toastFade (main `game/core.js` 335–341, step 16 351–358). The next visible fade rejects it. This is a snapshot and paint scheduling limitation. No evidence that a valid delivered tick was skipped. No claim about missing or reordered packets, pixels, speech cancellation, or actual time to a browser frame.
- After both stop checks, from the review clone run `node ../episodes_reader-output/episodes.mjs` on Node 24.22.3. The script pins both patch digests. Inspected controller extracts include player, newGame with its registry, hostTick, afterTick, announcements, queue and placement, plus the engine hunger formula. The board factory, decoded updates, visual effects, timers, DOM measurements, unrelated lessons and sound are modeled. No transport, browser, archived tools or full game ran.
- Read project imports, reviewer and floor guidance, threat models, screen and online guidance and teaching design sections on lessons and banners. The selected reading command succeeded with Node Git subprocess access after sandbox failures. No new data input, markup or storage path in these patches.
