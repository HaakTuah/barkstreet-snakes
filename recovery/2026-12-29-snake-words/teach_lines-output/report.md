# Entry 4 · Step 3 · The player's snake

`lines.js` proposes words for a living player's own snake. Tone remains open to judgment. The existing banners, guide text, cues and approved wording stay in their original files. The declarations can sit inside the lesson block. Nothing installs them, runs a round or writes state.

## Reading the table

`ownLines` uses the current lesson names. Read a string directly, index `fizzle` or `fizzleFlash` by `resting` or `landing`, or supply the same argument as the current lesson. Examples show the one decision each line supports.

| Lookup | Spoken words | What matters now |
| --- | --- | --- |
| `ownLines.youCrashToThree` | Ow! At 3, a crash can end me. | Avoid another crash at minimum length. |
| `ownLines.youAtThree` | At 3, a crash can finish me. | Grow before risking a bump. |
| `ownLines.youStarvingSmall` | At 3, I need food now. | Find food immediately. |
| `ownLines.youGoldBeetle(2)` | I’ve got 2 free golden jumps. | A jump can spare stamina. |
| `ownLines.youSpill({ leaps: 1, dashes: 3 })` | I’ve got 1 jump and 3 dashes. | Choose from the powers now held. |
| `ownLines.fizzle.landing` | I have nowhere to land. | Look for a landing before trying again. |

Use the post-pickup totals, including when already full. A spill has at least one charge. Use the current rounded wrap total for `youGoldcap` and the existing two-second warning for `wrapEnding`. Never replay a stale countdown. Retire it when wrap expires or extends. The two named hits take their existing argument but omit it from speech so a long or ambiguous name cannot crowd out the lesson.

## Where the lines belong

- The 57 named entries in the current lesson rows split into 39 personal keys, two coach handoffs and 16 shared keys. The two woodpecker follow-ups stay personal because they require a living player. Keep their preceding news separate.
- Shared rules stay with the narrator. These are `seasonRule`, `birdBeetle`, `digBurrow`, `digAndBurrow`, `burrowTaken`, `burrowHeal`, `portalFollow`, `spillFirst`, `neckCut`, `outline`, `fight`, `cutLoose` and `isleStays`. Shared round news includes `lastApples`, `lostColony` and `lostCapital`. Spawns, weather, acts, arrivals, departures and eliminations also stay outside this table.
- A rival's own remarks, a rival-only cut or pickup, spectator copy and death cards never speak as the player. A rival threatening **my** ring does qualify. A plain jump cannot turn midair, so `youRingRaced` warns without ordering a turn. `ringRace` concerns someone else's landing. Repeat-cut news `youSnip` and border news `field.home` and `field.colony` are outside the lesson rows. The first cut and being cut have distinct personal lessons.
- `coachLines` reserves `steerHint` from the opening hint, `powersFirst` for the jump part of the old combined introduction, and `flashKey` for the dash. This routing is a proposal for step 4. Never run the jump prompt just because Go appeared or the dash prompt at a fixed elapsed time. Keep `leapEarly` and `leapNothing` as immediate feedback.

## Speech and cue conditions for integration

One lesson at a time, even with chatter off. Attribute it to the player in the log and announce it to the screen reader. A fresh hurt or pickup takes precedence. Count a line only once shown. A blocked or outdated opportunity stays eligible at the next valid moment. Ordinary rules speak in their first two encountered rounds per device. The three last-life keys above recur every round. Ordinary `youHungry` stops after round two, leaving the bar and rumble. A crash to three already explains the danger, so avoid a second warning for that same transition.

`ownLineMs(text)` returns 1,200 ms plus 450 ms per spoken word, clamped to 2,400–4,200 ms. Count the number after the nonbreaking space as a word. Exclude the separate cue. Check continued relevance before showing any warning, especially for brief events like aiming spit, a nearby dig, a bridge or an imminent landing.

`ownCues` gives actions only. Present a key cap or fingertip only until the move has been used. A jump uses Space or a tap, a dash uses E or a fresh swipe along the current heading. Show the hold for a golden flight and two presses or taps for an immediate jump. A turn requires an actual valid turn from the later query. Never hard-code a direction, prompt a dash into danger or suggest holding a jump after the opportunity has passed. Pickup counts alone ask for no press. Use the same visible state for the cue, its target and the words.

The future coach offers steering, jump, then dash when clear ahead and no rival head is within five cells. Only offer a jump over a hurdle that will persist. Allow at least 12 seconds between repeats, at most four prompts per round, retiring a move after three uses. The query, placement, input handling, speech delivery and frequency tracking remain outside this data.

## Checks and readings

Run `node check.mjs` beside the data. The optional `--source` mode also compares the named keys against `game/lessons.js` as text from the repository root. Node 24.22.3 passed 70 cases, longest 32 characters, and matched all 57 row keys. Cases include both rejection reasons for both moves, 15 nonempty spill totals, singular and plural charges, 12–20 seconds of wrap, the two-second warning, omitted names and three coach prompts. The checker verifies copy and arithmetic only. Visual fit, in-play delivery, tone and rival voice correspondence remain unverified.

Readings taken from the builder instructions and imports, other-builders guidance, security and privacy rules, testing and code shape guidance, game design, the entry 4 queue and spec, design 30 and relevant rules in 40–42, the prototype's voice lines, current lesson rows and the controller's lesson and wording references. Current stamina, dash, squashing and flight rules govern the wording. No game files changed.
