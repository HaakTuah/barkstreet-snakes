# Preserve the earned score when the result returns

**Use this flat candidate in place of the earlier nested one.** The earlier change exceeded the reported size and depth limits. This detached patch changes four lines of game/cards.js on main 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Nothing was applied to the source.

## Reproduction and cause

After a prior 17, a solo player earns 18 and dies with two rivals still alive. Once the death card appears, hide the tab, return, press H with focus outside a field, confirm Clear everything, close the book with Escape and wake with P. The hidden event pauses and retains the card, so the rivals cannot finish while the book is open. Blur alone does not pause here. P directly on the visible death card dismisses it. See game/input.js 147–153, 178–235 and 508–542, game/round.js 161–174 and 193–205, game/book.js 12–41 and 133–140.

On main the quiet wake badge reads 0 while the result still says 18. Independently, clearing during continued play after death allows a rival win or draw to put both 18 and 0 in the final status. The result and award survive the clear, but the badge read the mutable controller best that was reset. The status copies the badge. The HUD can show 18 again on a later update because it follows the live score. Saved Best still reads 0. See game/core.js 301, 323, 373–380 and 454–473, game/cards.js 34–58 and 94–100, game/hud.js 150–157.

## Correction and limits

The two related local values identify the reward and its earned result. The entry guard still applies to both effects and badge. The existing celebration flag gates the effects alone. Both hidden assignments keep their original order. The rank, name, focus and announcement conditions stay untouched. Clearing still removes the player's saved score, best and stats. Rival rows still enter at round end. I interpret an earned badge as a fact about the completed round. Design 43 defines personal scores and ranking but leaves wording after a clear open.

Current finishSnake sets the result before the award and requires a positive prior best beaten strictly. A fresh board has a null result and no entry or award. A true award with a null or absent result is a deliberately inconsistent synthetic case. The candidate safely omits the badge and award effects in that case. It assumes the normal result shape when a result exists. See game/round.js 22 and 291–313.

The source comparison gives 68 lines, unchanged control blocks two deep and 41 branches for both versions of showCard. Each has 15 ifs, seven ternaries, eleven logical ANDs and eight logical ORs. One AND moves from the entry guard into earned-result selection. Optional chaining adds no branch under core/scripts/javascript-functions.mjs 85–108. Neither version uses a logical assignment. These counts come from direct inspection and a local token tally. No structural gate ran here.

## Checks and readings

From the pinned source root, Node 24.22.3 running `node ../best_replay2-output/check.mjs` failed on main. Adding `--candidate` applied the detached hunk only in memory and passed the same assertions. Git accepted the patch in a whitespace-strict applicability check. The earlier report and patch are preserved separately.

The event check exercises wake, cancel, early death, winner and draw outcomes, shared first, first score, tie, lower score, ordinary ranking, active editing, one record celebration across cards, spectator, missing reward and missing entry. Changing synthetic storage alone left the cached value unchanged. Artificially forcing the cache to 91 made the original badge show 91. This is a diagnostic only. A clear during the final card delay is another synthetic ordering with unmeasured time available.

The regression crosses a boundary missed by an isolated redraw example. It uses the actual visibility, key and reset callbacks with supplied post-step outcomes, inert elements, Map storage, effect counters and fixed clocks. No claim about browser timing, focus retention, speech, layout or existing suite coverage. No browser, renderer, audio, loop, real records, suite or gate ran.

This follow-up uses the earlier named readings of project rules and imports, builder, security and input rules, tests, test-writing, bugs, cleaning, design 33 and 43, result and records controller code, records and scores formatting, index and the seal challenge and probe. Rechecked the card block, synthetic check and the cited shape definition. All holds remain.
