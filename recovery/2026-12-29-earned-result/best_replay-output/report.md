# A cleared Best changes a completed round's badge

**Confirmed in the solo controller on main at 626653aed2edf3842c4e19ae5f5fdf1189582b7c.** A result of 18 beating 17 can reappear as “New best: 0!” after a reset. The final status can contain both “score 18” and “New best: 0!” The detached patch keeps the earned 18 on this result. Storage stays cleared.

## How the card returns

1. In a solo round, lose one rival, then finish third with 18 and two rivals alive. The post-step callback saves the player immediately, sets the earned flag and queues the death card. When due, the card consumes the pending slot, offers rank three and celebrates the record. See game/core.js 301, 373–380 and 454–473, game/round.js 222–237 and 291–302, game/cards.js 34–58 and 83–100.
2. While that card is showing, hide the tab and come back. The hidden event calls napNow even for a dead player. Pause remembers the visible card. Returning leaves the round paused, so the remaining rivals cannot finish while the book is open. Ordinary blur alone does nothing here. P or Escape directly on the death card dismisses it instead. See game/input.js 147–153 and 508–542 and game/round.js 161–174.
3. With focus outside a text field, H opens the Hall of Fame. The book offers Clear everything because the player has a saved result. Confirming removes the rows, stats and saved Best, zeros the controller's best and header and hides the name row. Escape closes the book. P now resumes into the retained card. See game/input.js 178–235, game/book.js 12–58 and 133–140, records.js 119–122 and 226–234, game/round.js 193–205.
4. The quiet redraw changes the badge to 0 on main. The wake status stays “Awake.” A separate route needs no nap. Clear after the death card while rivals still play, then let the round end. A rival win and a final draw both rebuild the card with the same personal third place, score 18 and badge 0. This time the ordinary status includes the bad value. The post-step HUD computes 18 again from the live score. The saved Best remains 0. The three rivals acquire rows at round end as usual. No player row or stats return. See game/core.js 323, game/round.js 257–313, game/hud.js 150–157 and game/cards.js 65 and 94–100.

These are reachable controller transitions given the specified deaths and event ordering. The check supplies the outcomes and due signals. It does not establish browser timing, actual focus, speech delivery, visibility at any board size or the frequency of the sequence. It also exercises a clear during the final card delay, whose timing may be impractical.

## Cause and candidate

The result and the newBest flag belong to the board. The badge alone reads mutable controller best. Reset can change that number without replacing the board. The candidate uses reward.result.eaten for an earned result and keeps the one-time award effects inside the existing celebration guard. Reset still clears saved data. The unchanged award predicate requires a strictly higher score and a positive prior best. I interpret the badge as a fact about this completed round, consistent with the surviving score and award flag. Design 43 defines personal food and ranking but does not specify post-clear wording.

The only hunk is in game/cards.js. The affected block still has two if statements and one logical AND, with an extra nesting level and three more lines. No structural gate ran. A fabricated true flag with an entry id but a null or missing result now yields neither badge nor award effect. In the current controller the result is assigned before the flag can be true. No historical data migration is involved. Rank, naming and focus conditions remain independent. A win's separate winner effect is unchanged.

## What let it through

The missing check is consistency between recording a result and showing it again after clearing.
The earlier isolated probe supplied a quiet card directly, leaving the actual return route untested.
This check drives the visibility, H, reset, Escape and P handlers and consumes real pending cards. Existing suite coverage was not assessed.

## Evidence and limits

From the pinned source root with Node 24.22.3, run `node ../best_replay-output/check.mjs` for the failing baseline and repeat with `--candidate` for the in-memory hunk. The baseline failed as described and the candidate passed. Git accepted the detached patch in a whitespace-strict applicability check. The source remained untouched.

Controls cover cancel, ordinary redraw, first score, tie, lower score, third-place ranking, an active edit, personal win, shared first, a rivals-only draw, spectating, a missing result and one award across cards. Altering synthetic storage alone left the cached number unchanged. Artificially changing the cached best to 91 made the original badge say 91, while the candidate still said 18. This last perturbation is a diagnostic, with no claim of cross-tab synchronization.

Read the project rules and imports, other-builder, tool, bug, cleaning, test and test-writing guidance, security and input rules, current design 33 on cards and 43 on results, ranking, names and personal records, and the named seal challenge and probe. Checked targeted sections of core, round, input, book, cards, HUD, screen and toasts in the game controller, plus records.js, scores-screen.js and index.html. The isolated check uses selected source functions, a synthetic Map, fixed clocks, inert events and effect counters. No real storage, renderer, audio, browser, loop, suite or gate was used. All holds remain.
