# Hunger notice preflight

Informal scripted review only. The supplied patch changed only `game/lessons.js` on the requested base. No clearance.

## Blocking finding for a stale-warning fix

`game/lessons.js` lines 31–43. A warning from before a meal can still take a turn after hunger has cleared and returned. Its text fits the new state, but the player then gets two banners and two announcer writes for that one return of hunger. This also happens on the base.

The lesson design in “Teaching by showing”, under “Waiting”, says to let go of a waiting lesson that stops applying. `game/toasts.js` checks the waiting callback only at dequeue. The new callback sees current hunger and length, with no way to tell that the first warning ended. Bind the callback to its original warning period and invalidate it on recovery. Preserve the current alive, strict threshold and length checks. A meal alone is an unreliable signal in snow, and a mushroom need not relieve hunger.

Job: asked

### Reproduction

Use a lean round in clear weather, five segments, game time 6100 ms and an initial meal clock of 12000 ms. Put a five-word round banner ahead of the first warning. Fix the two hunger line picks to the short line then the long line.

| Elapsed ms | Observed |
| ---: | --- |
| 0 | The first warning queues. |
| 200 | An apple resets the clock to 8400 ms. The warning latch clears. |
| 400 | Apply the pending segment of growth. |
| 2600 | Exactly 6000 ms remain. Warning ratio equals 1, so no warning. |
| 2700 | Hunger returns. The second warning queues. |
| 3740 | The pre-meal warning shows and writes to the announcer. |
| 7480 | The new warning shows and writes to the announcer too. |

The expected sequence at 3740 ms is to skip the first and show the second immediately. Both runs played exactly two warning sounds, at the genuine threshold crossings.

## Other routes

- A normal meal while visible started the fade on the next visibility check. The banner was visible at 239 ms and hidden at 240 ms. There was no new announcer write. The original write remains in the live region. The same check ran above the board.
- A waiting warning skipped silently after recovery and the next valid item showed on time. The same skip held after interruption by a note and after restoring a saved queue. A still-hungry warning showed once.
- A three-segment warning in a lean round skipped at four segments when hunger returned. The fresh ordinary warning showed in its place. The visible version faded after growth. In a separate script where a mushroom returned the snake to three before dequeue, the original warning showed and the fresh entry expired.
- Death hid an active warning and suppressed a queued one. The card and new-round reset cleared timers and pending banners. By source inspection, the same reset runs in newGame and online updates retain the snake object. No real online run.
- An ordinary mushroom and a lean meal in snow each kept a valid warning active. No engine, timing constants, storage, network code, markup or check changes. The callback only reads existing game data. Earlier release of a banner may let another lesson through sooner.
- Outside the hunger patch, the existing crash-to-three lesson can still claim three after growth because it checks only survival.

## Evidence limits

Node 24.22.3 VM with game tuning, hunger function, food consumption, lesson routing and banner queue. Synthetic state, stub DOM and timers, controlled message choices, manual application of pending growth and a stub for stamina refill. No browser, speech playback, full round, simulation or formal review. The path-based reading helper could not match the configured test suite. The screen and review kinds resolved, and their guidance was read. The game design module lives under the game kind in this checkout.
