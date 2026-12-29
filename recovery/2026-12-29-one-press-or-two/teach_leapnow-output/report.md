# Jumping over a landing

Teaching entry 4, step 3 only. All holds remain. The changes are in game/lessons.js, fliersAhead in game/banners.js and the Leap now lesson in design 40.

Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c with choices2 whole applied gave 7552debc4de525fe1b7aef1e6858bd26f49a9b9d. The expiry fix then gave 8a6898e4a2f95f62d251cdc2743244a906e6b6c4. Apply fix.patch to that tree. Forward, reverse and forward index applications verified the result 43d089de6342ad1fd4ae9f95fe4c3a99e45da28d and the exact base.

## Readings taken

The old banner checked only whether a flier’s ring was somewhere ahead. A landing on the fourth cell could be precisely where our jump came down. The new example uses a fixed crossing on one of the three moves we would be in the air, with free log all the way to our landing. A single press would still be waiting for a hurdle. It makes no promise about winning, knocking out the flier or what another snake will do.

“Two presses let me jump at once.” On touch, “Two taps let me jump at once.” The player gets the key or fingertip until a successful jump. Only pickup labels mark a pickup control as offered. The existing four-tick slot and free-banner rule stand. A blocked line has one move to appear. A visible one ends if the example stops working, including on a queued turn, a first press or a new obstruction. Shared news between request and placement also prevents the line being spent. After placement the ordinary two-round limit applies.

## Evidence

Before editing, check.mjs at the no-banner assertion failed with “Press twice to jump now, anywhere.” Both inputs put the instructions on the banner with empty voice and log. After editing, the check passed on Node 24.22.3.

- With the player at (8,9) and the flier at (11,12), its ring at (11,9) was three moves away for both. One press left the player stunned at (10,9). Two put both heads at (11,9) on different levels, then the player landed at (12,9). Two presses with two or one moves left reached (13,9) or (14,9).
- The log and live announcement worked with chatter off. An earlier successful jump left words alone. Blocked placement, limited control space, shared news before and after requesting the line, a turn, an armed power, autopilot at placement and the two-round count were checked. One cell either side of the crossing, a golden flier, a short edge, body, close competing head, holes, stun and low stamina withheld the cue. A hole beyond the original landing withdrew it on the next move.
- The unchanged choices2 and expiry checks passed. Syntax and whitespace checks passed.

These are fixed human inputs through the existing listeners, actual Chatter, in-memory receivers, synthetic geometry and a synthetic clock. A crossing is brief and might be missed. Its words stay in the log. Readability, frequency in play, device fit and guest delivery remain unverified. The clearance checks use the visible board. New moves and hazards can change it. No new engine query or rule, global, dependency or storage key. No live game, browser, rendering, sound, real storage, AI decisions, network play, studies, timing measurements, suites, gates, delegation, commits or publication.

Read the project instructions and imports, other builders, security including privacy and input, bugs, game design, tests, test writing, code shape and player copy guidance. Checked teaching entry 4, handoff, design 30 and relevant moves in 40, both supplied reports and fixed fixtures, lesson and banner handling, Chatter, inputs, jump and collision rules and tuning. No unrelated fix proposed.
