# Step 3 · Independent check of the player's lessons

Keep these words as a proposal. No approved text, guide entry, controller, coach or game state changed. The other draft and its checks stand separately. All holds remain.

## Where the draft could lead to a bad move

| Earlier draft in lines.js | What happens | Proposed response |
| --- | --- | --- |
| 18 · blocking | The incoming hit names the player in `hit`. The shooter is someone else. That lesson also consumes the first mushroom lesson. | “Hit! I steer to spit it back.” Only offer the return while the mouthful can still be aimed. |
| 24–29 · blocking | A leaf supplies golden dashes. “No edges or holes” could invite a fatal dash. A spill can include both kinds of gold, even when already full. | “2 golden dashes. I keep to bark.” Show the held total. Keep the warning picture at a hole or unwrapped edge. The short line alone cannot spell out both hazards and the count. |
| 33 · blocking | A quick golden jump can trigger this. Holding enables steering. Even a held jump can run out of board. | “I can steer a held golden jump.” Offer a hold cue only while useful. |
| 14, 5–6 · blocking | A shield can spare tail on one survivable crash. It cannot save a snake crashing at 3 or make room when boxed in. | “My shield can save my tail once.” At 3 say the crash puts me out. Keep “At 3, I need food now.” |
| 32, 42, 46 · blocking | The wrap warning starts with at most two seconds left. The body over a hole can disappear early. A snake cannot ride its own body. | Give an upper bound. Distinguish a peck under my body from a nearby bridge. “My bridge ends at that tail.” Never promise passage. |
| 15–17, 20–21, 36, 41, 43–44, 47–51 · clarity | The player needs a concrete target or consequence. Several triggers only detect a nearby opportunity. | Name the digging beetle, head, landing ring, last look or gap. State the cost of dropping tail. Keep the ordinary jump free of steering instructions. |

## Trigger audit

Read the keys below against `game/lessons.js`. Lines in this table refer to that file. Keep the distinction between a fact about a move and evidence that the move works here.

| Lines | Personal keys | Condition and limits |
| --- | --- | --- |
| 68–80 | youCrash, youCrashToThree, youAtThree, youHungry, youStarvingSmall, wrapEnding | The first crash can have zero loss and can precede more specific crash lessons. A crash leaving 3 consumes the same transition's separate warning. Hunger is a warning, not proof a segment has fallen. Clear warnings on recovery, extension, expiry or death. |
| 110–113, 122–123 | youPeckedUnder, youDig, youSpatOn, youSpitWet, youMushroomSpit | A body can span a hole. Nearby digging lasts briefly. A hit is received, a wet mushroom is the speaker’s own, and a swallowed mushroom launches along the facing direction automatically. A full mouth can deflect a hit. Keep aiming advice tied to a mouthful. |
| 115–125 | youSquash, youGoldBeetle, youSpill, youLeaf, youGoldcap, youShield, youCharged, youStamina | Squashing denies food. Use held charges and the rounded wrap total at pickup. A golden apple gives the shield. Bank already positive can satisfy the meal check. The tired cue follows a plain power. Free golden jumps still spend a charge. |
| 127–137 | youDashFirst, fizzle, fizzleFlash, youDropTail, youCutFirst, youBumped, youGoldFly, youFlashFailed, youSnipped, youAlight | A golden dash can douse fire. Distinguish a refusal from an attempted dash that crashes. Separate my own cut, my cut of another and a rival cutting me. A midair bump drops me. A failed dash stuns longer. Fire can take tail. Avoid exact loss claims. |
| 141–155 | leapEarly, leapNothing, bridgeFirst, dropTail, ringRace, youRingRaced, leapNow, islandHop | Expired requests use the current hurdle check. A nearby bridge need not last. Only suggest cutting one's own tail with a safe path and enough body left. A threatened ring can move. Distinguish whose landing is at risk. A double press can jump open ground. Three cells describes the gap, with a landing beyond it. |
| 43–52 | youWatched, youWoodpecker | Both follow shared news for a living player. The last gaze predicts where cutting starts. The bird's ring concerns displaced food. Neither event proves the player is the target. |

Check the actual player on every event. In particular, the branch at 113 precedes the actor filter at 114. The cut branches at 130–136 need both the cutter and the cut snake. The nearby prompts at 146–155 need fresh evidence before a press is suggested. Do not spend an unseen line. The three coach handoffs and seven cue mappings remain unchanged. Keep the action cue separate from the words.

## Proof and limits

The proposed file keeps the same 39 personal keys, argument counts, three coach prompts, cue map and reading function. It revises 23 personal entries. An isolated Node 24.22.3 check rejected the earlier leaf wording, caught an overlong draft and passed 70 standalone examples after correction. The maximum was 32 characters. This includes all 15 nonempty held combinations, rounded wrap totals from 12 to 20, both refusal reasons per move and invented names. No game code ran. The checks cover copy properties, not event delivery. The earlier checker pins older leaf, spill and wrap wording and remains untouched.

Judgment still needed on how clearly “I keep to bark” conveys both hazards with the future picture, and on voice alongside rivals. No claims about visual fit, cue accuracy in play, language approval, timing or player response.

Readings taken from the builder instructions and imports, other-builders, both review guides, text guidance, security and privacy, test and code shape guidance, game design, the teaching queue and spec, design 30 and relevant parts of 03, 37 and 40–42, the first draft and checks, current lesson rows, tuning and named event references. In particular see `engine/step.js` 54–75 and 257–289, `engine/powers.js` 128–146, 187–203 and 247–273, `engine/crashes.js` 157–176 and `engine/pits.js` 12–45.
