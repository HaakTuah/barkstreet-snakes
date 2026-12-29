# Independent challenge of the saved-result patch

**The wrong number is reproducible by ordinary solo actions. The detached hunk fixes it. I would flatten the guard before adoption.** The hunk at game/cards.js 38–45 changes maximum local if nesting from two to three. No structural gate was run. Design 43 does not specify whether a cleared record should retain a badge. Keeping this round's historical fact is consistent with the surviving result, flag and score.

## Why the redraw is reachable

After beating 9 with 11, finish fourth with three rivals alive. The death card can be shown before the round ends. Hide the tab, then return. The visibility listener pauses even for a dead player, while blur alone does not. The visible card was retained. Open the trophy, confirm clearing, close the book and press P. The card resumes quietly. A second hide and wake does the same. Escape or P on the original death card would instead dismiss it. See game/input.js 147–152, 204–235, 508–542, game/round.js 161–173, 193–205 and game/book.js 12–41, 120–140. The pause avoids relying on a quick interaction during a card delay.

In the isolated check, both wakes and the later final result show a badge of 0 on main and 11 with the hunk. The final title names the rival or a draw among rivals. Fourth place remains fourth. The once-only reward produces one personal celebration and one best request across cards. The initial and final status each include the award, while each quiet return writes only “Awake.” A separate player win with a record still requests both winBest and best and two player celebrations (game/round.js 266–267, game/cards.js 39–45, 65, 94–100). These are request counts, without evidence of playback, timing or speech.

## What survives

- game/round.js 8, 22 and 291–302 assign the same result object to the player and board before setting the entry id and flag. A duplicate completion returns immediately. The death card, quiet copy and final card all reference that reward. Clearing rows leaves the object intact. Neither rank nor player name is the record.
- A successful reset removes the Best, stats and scores keys. Both wakes produced no writes. Subsequent HUD updates showed 11 despite the cached and persisted best reading 0. Only the scores key returned, with three rival rows and no player. Clearing after the final card is already up leaves the existing badge at 11 and header at 0 until another update. The change does not synchronize the HUD or change reset semantics (game/hud.js 150–157, records.js 119–122, 226–234, game/round.js 306–313).
- All-storage-unavailable fixtures also cleared their in-memory player data. A separate synthetic failed deletion of just Best left its old stored value readable. This is an existing storage failure case. The first report's claim of cleared storage applies to a successful clear.
- The missing-result guard handles an invented null or absent result, which the ordinary solo assignment order excludes. An empty object still yields an undefined number. A null result with a valid id can still offer a rank independently. No evidence indicates such malformed rewards come from player storage. Similarly the death and final text still use live eaten (game/round.js 231, 271–273). Artificially changing that field after death changes the final fact, unlike the patched badge. No normal reset path here changes that field.

## Smaller alternative

Inside the entry guard use `const bestResult = reward.newBest && reward.result`. Keep the existing sibling conditions, with `bestResult && !reward.celebrated` for effects and `bestResult` for the badge, whose number comes from `bestResult.eaten`. Keep naming outside both tests. Using `reward?.entryId` as the outer condition also removes the extra logical AND. Both forms passed the hand cases with no added nesting. The optional-chain form preserves independent ranking even with the manufactured missing result. A literal one-line substitution of the number would assume the assignment invariant and lose the defensive null check.

## Evidence

Reviewed the detached hunk, its probe and report after reading the named controller sources, records and current design guidance at 626653aed2edf3842c4e19ae5f5fdf1189582b7c. The separate check.mjs passed with Node 24.22.3. It uses selected handlers, fixed synthetic outcomes, event and element doubles, an in-memory store, no-op systems and effect counters. It checks baseline observations and candidate expectations separately. No game loop, real storage, rendering, browser, suite, gate or product change. It cannot verify actual browser focus, time available between deaths, speech or device presentation.
