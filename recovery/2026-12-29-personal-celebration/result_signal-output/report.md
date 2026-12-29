# End-of-round signals

Source review at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. **A win and a food record are separate achievements.** A winning record can trigger two requests but the sound dispatcher can combine their effect. The code independently requests two visual celebrations. A runner-up can earn the record while someone else wins. I found no demonstrated new defect.

## What the player gets

The following assumes a local player, a truthy saved entry ID and a result card that reaches its first display. These are calls, not observations of playback or painted frames.

| Result | At the finish | At first card display |
| --- | --- | --- |
| You win and beat a positive best | `winBest`, `celebrate(null)`, local win flash | You win, winning result and score. Requests `best`, `celebrate()` and another local win flash. Sets the new-best badge. |
| You win without a new best | `win`, `celebrate(null)`, local win flash | Same win title and result format. No record request or badge. A top-three rank can still prompt for a name. |
| You finish second with a new best | Your death cues, then `celebrate(winner)` and a nonlocal win flash. No local win request. | The title names the winner. The body gives your place, survival and score. The `best` request, untargeted celebration, local flash and badge belong to you. |
| You share first and set a best | Draw, no winner celebration | Shared-first result. Same personal record path. |

- `game/core.js` lines 241–247 and 454–472 identify the local seat and assign places. With one survivor, a dying player is second and the round ends directly. There is no separate runner-up death card. With none, the players just eliminated share first. With more than one, the earlier death card can appear while play continues. `game/round.js` lines 240–245, 257–285 and 437–444 separate death, winner and local result. The comment at 267 describes confetti intent. A spectator without a player has no personal reward.
- `game/round.js` lines 6–8, 22, 291–303 guard repeat saves and keep one reward per board. A score above zero can update Best from zero without celebrating. A tie also fails the strict test. The win choice uses `newBest` alone. The card also needs `entryId`, so an absent ID would skip the entire card reward block. I did not establish that this happens. Topic 43, lines 72–78, 99 and 109–113, separates the personal best from ranking by place, survival, food and row age.

## A request can be silent

`game/round.js` lines 265–267 express the intent to combine a record win. That branch leaves `reward.celebrated` alone. `game/cards.js` lines 34–45 set it before asking for `best`. In `audio/sound.js` lines 35, 77, 248–251, 451–459, 468–469, 476, 480 and 487, a `winBest` that reaches the cover assignment suppresses separate `win` and `best` starts while coverage holds. Priority bypasses a voice cap, but the cover still applies. If the first request never reaches that assignment or coverage has expired, the later request has its own eligibility checks. A suspended context can defer or drop requests. Muting at both calls rejects both at entry. Unmuting between them could leave only the card cue eligible. A muted card still spends its celebration and still requests visual effects. No audible overlap, precise presentation or recovery after unmuting can be inferred from call counts.

## Reopening a card

`game/core.js` lines 290–301, 322–323 and 373–379 consume a due pending card before showing it. A board redraw alone does not repeat that call. An earlier elimination can attach the same reward to the death and final cards (`game/round.js` lines 222–235, 265–283). The first eligible display spends the record celebration. A later final card can repeat the badge and announcement and separately honor the eventual winner. Solo pause can save an already displayed death card. Resume copies it shallowly with `quiet` and keeps its reward (`game/round.js` lines 161–169, 193–204). Quiet skips the card announcement. The shared flag prevents another record request. This is not a pause path for a completed win or second place. A fresh board resets the reward and pending card.

## When the seal disappears

`game/cards.js` lines 45–65 and 83–99 rebuild the badge and rank. A visible name row can mean top three alone, a ranked new best, or a new best atop the personal list. A changed title normally suppresses a second offer unless editing. With that row present, `style/small-boards.css` lines 15, 115–123 hide the badge at board heights up to 390 px on an ended card for a dead player, and up to 340 px even for a winner. A rival note can temporarily hide it too (lines 80, 103–105). The badge's DOM hidden flag can still be false, so a nonquiet announcement includes the new best despite CSS suppression (`game/core.js` line 140, `index.html` lines 57–60, 107–121 and 188).

On a muted small board the rank and equal Score and Best values alone cannot distinguish a tie from a strict improvement. A runner-up sees another player's name in the headline. This makes attribution less explicit. The CSS describes a deliberate space trade-off. Evidence that the player consistently misattributes the reward, or a requirement for an explicit visible personal record in this state, would change the design judgment. Evidence of both cues actually starting for one covered win, or a repeat personal celebration with the same spent reward, would change the defect judgment.

## Scope

Read the project entry and imports, other-builders and tools guidance, reviewer role and shared and project review guides, security and privacy rules, bug guidance, topic 43 and the listed source sections. Used static line reads and branch and revision checks only. No helper, game, browser, renderer, sound engine, measurement or suite ran. Product files unchanged. All holds remain.
