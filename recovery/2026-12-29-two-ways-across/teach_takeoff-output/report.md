# When a jump waits too long

Teaching entry 4, step 3 only. All holds remain. Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c plus crossplay3 whole gave 0c48eb41a41944ed94827305e7e8c93455f22b1e. Apply fix.patch on that tree. Forward, reverse and forward index applications verified that base and result 47e9f3ac7fb0001d78544e15d991fc26fff413a9. The patch changes game/lessons.js and the waiting rule in design 40.

## Readings taken

A press from five clear cells away still works when the next cell is a hole. After six clear moves the press is gone. With a hurdle in sight the snake says “Too soon. My jump waits 5 moves.” This explains the wait without asking for a jump into an uncertain landing. On clear ground the player can try two fresh presses. “I need two presses on bare bark.” On touch, “I need two taps on bare bark.” Space or the tap shows with that line until a successful jump. A fresh press, a queued turn or a warning withdraws stale advice. A blocked line gets the current move to fit and remains unspent otherwise.

The cue for two presses requires room for the whole jump. In the first draft a rival four moves from the landing passed the existing three-cell margin. The crossing check caught it. Both the player and that rival could reach the same cell together. The shared cell check now takes a margin of four for this jump while the dash keeps its own.

Integration with the separate island and leap-now patches needs their existing shared changes just once. Keep the island moveSpace room parameter, the goldHeld guard on pickup offers and descriptive labels, and the island hold. Keep the separate triggers. The takeoff call can follow the island call after reminders. Neither sibling patch is in the checked base.

## Fixed human moves

Before editing, the first no-banner assertion failed with the old “Too early” banner. Node 24.22.3 passed check.mjs after editing. Syntax and scoped whitespace checks passed.

- From (4,9) a press cleared a hole at x=9 or 10. With a hole at 11 it expired at 10. Pressing one move later from 5 worked, as did pressing afresh from 10. With the hole at 14 the player could read the line, move twice, press and land at 15.
- On open log a second press on the last waiting move launched a jump. After expiry, one more press waited. Two fresh presses landed at (14,9). A rival at (14,13) withheld the cue. At (14,14) the cue appeared and the player landed with the rival one cell away.
- Keyboard and touch covered blocked and compact placement, log and live words with chatter off, shared news, the dash reminder, low stamina, short log, hunger before and during the line, autopilot, stale and repeated input, a successful prior jump and two rounds of receipts.

Read the project instructions and imports, other builders, reviewer and security rules including input, bugs, game design, test and code shape guidance, teaching entry and handoff, design 09, 30 and the jump in 40. Checked lesson, banner, input and Chatter paths, engine powers and move order, tuning, the supplied sibling changes and the leap-now inert harness.

These are fixed small boards with the real input handlers, engine and Chatter, inert recipients, synthetic boxes and clock, and in-memory records. A moving obstacle may change and a brief opening can be missed. Device fit, reaction time, frequency and guest delivery remain unverified. No live game, browser, rendering, audio, AI decisions, real storage, network play, studies, measurements, suites, gates, delegation, commits or publication.
