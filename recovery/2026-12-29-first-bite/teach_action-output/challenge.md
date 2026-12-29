# Hunger at three, tested through the move

**Hold the proposed hunger change.** An apple in snow can prompt a fresh request for food on the same move. Both snow controls failed against the supplied hunger patch on `626653aed2edf3842c4e19ae5f5fdf1189582b7c` with Node 24.22.3.

Run `node ../teach_action-output/check.mjs` from the disposable checkout with the supplied hunger patch applied. On the pinned source the first urgent offer was absent. On the proposal the final assertion reports one valid new offer in each snow case, where both should be zero. All earlier assertions passed. The checks use the rules setup, two human queues, seed 1, real engine steps, player lookup, sound dispatch and lesson announcements. Inert callbacks record offers, banner conditions and sound requests. Visibility is acknowledged manually only where specified. No actual display, audio output, online session, reaction time or full round was tested.

## Does the player have a move?

At minimum length in clear weather the warning fraction equals 1 at 3,000 ms. One ordinary step later the urgent offer arrives at 3,119.25 ms with 8,880.75 ms left, exceeding its 3,900 ms requested hold. Acknowledging it, going straight twice, then turning up reached the apple and cleared the cue.

For the last possible move, start at (8,10) facing right with an apple at (9,9). Set the deadline exactly one engine step ahead. After moving right to (9,10) the offer is valid. Acknowledge it. Both branches start the next move at the same deadline of 12,017.025 ms.

| Choice | Head | Result | Sound requests in order |
| --- | --- | --- | --- |
| Turn up | (9,9) | Ate one, alive, hunger deadline renewed | hungerWarn, eat |
| Continue right | (10,10) | No meal, died of starvation | hungerWarn, death, stinger |

Both invalidate the voice. A late offer leaves only that choice. This is a rules opportunity, with no guarantee someone could read and react that fast.

## Blocking finding

**Food can trigger a replacement warning.** On a snowy board at 50,000 ms, let the first offer go unacknowledged. Turn up for the apple on tick 430. The prior offer expires correctly, but a new one is immediately eligible. The snake has eaten, has three segments with one growth pending and remains inside the warning range at about 0.750. It reaches four on the next step and both offers then expire. If the wrap warning had priority on the previous step, the same meal instead gets a first valid hunger offer and consecutive `eat` and `hungerWarn` requests.

`engine/step.js` resolves eating before starvation at lines 345–349, then increments the tick at 387. By the time `game/core.js` calls the lesson at 459, `ateTick` is 430 and the current tick is 431. The same-tick comparison in patched `game/lessons.js` at 49 misses it. The supplied hunger check uses equal ticks for this case. Check food at the completed move, before reoffering the line or introducing a fresh alarm. Keep the distinction between an actual meal and a pickup that does not feed the snake.

Job: asked

## Other controls

- Shrinking from four to three during an existing warning retires the ordinary banner and produces the voice. The first warning and the shrink each had one distinct sound request, `hungerWarn` then `hungry`. Only 1,383 ms remain before starvation is due in this case. The next turn up saves the snake. The low-length banner on the eating frame becomes ineligible at growth.
- **Existing stale ordinary banner, outside the voice change.** At four, eating in clear weather leaves the ordinary hunger banner's condition true after the engine warning clears. Patched `game/lessons.js` at 39 checks life and length alone. In the shrink case its condition can also return to true on growth. The check only proves eligibility, with no evidence a discarded banner actually returns.

  Job: unforeseen
- A first crash to three and an expiring wrap each took priority. The voice became eligible on the next step. Watching produced neither an offer nor a hunger alarm.
- Changing the local seat invalidated a pending offer and its late acknowledgement did not consume the second seat's chance. After a valid acknowledgement, changing back gave no new offer or alarm. Both flags are shared across the round. This was a synthetic seat change, with no conclusion about whether live play permits it. A fresh board reset both.
