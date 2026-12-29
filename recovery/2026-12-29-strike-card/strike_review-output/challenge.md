# Woodpecker death card review

Stance: adversarial.

**7/10 for the original pair.** The shared fact “The woodpecker’s strike caught your head” fits both fatal strikes. I found no implementation blocker for that wording. The proposed check guards the formatter only and fails the shape gate. The pair of patches alone is incomplete for delivery.

## Counterexamples checked

- At (9,9) the fight targets just the centre. Its zone also reaches (10,9) on intact bark, never (10,10). The clearance check applies when aiming. At impact a grounded head at (10,9) with length 3 dies even with a shield. Its tile stays. With no grounded head on the centre, that tile becomes a hole. With grounded heads on both, both can die and the centre stays. A longer snake crashes or spends a shield. A flying snake avoids the hit. See design 38 lines 103–116, engine/fight.js 28–33 and 55–71, engine/woodpecker.js 82–104 and tuning.js 82.
- For a normal cut a grounded head on a struck tile dies even at length 6. A body alone can bridge it. A head on a detached piece falls instead. A surviving head losing its bridge is checked after the strike, and an already dead head cannot be assigned that fall. Landing, hitting the rim and exploding on a dash also stay distinct. See engine/woodpecker.js 93–104, engine/step.js 218, 268–282, 315 and 343–356, engine/pits.js 41–50.
- The beak is drawn beside an occupied spot (design 38 lines 273–282). Naming the strike makes sense even there. Direct contact with the beak, the location of a new hole and minimum length are all unsafe claims across both forms of death. The transient peck event retains the fight zone, but the death verdict has no such distinction and the woodpecker clears its zone (engine/woodpecker.js 115–125). The proposed fact explains the affected part without giving a lesson on fight damage.

## Display and speech

The first loss card and the later result card both call the same formatter (game/round.js 231, 269–283). The latter can replace the pending first card or be the only card, including a draw (game/core.js 373–378, 454–472). It recomputes the same reason from a dead player with a cause and result. The normal guest path receives the same fields (online.js 261, 430 and game/friends.js 400–415). Spectators have no personal reason.

The second person, typographic apostrophe and absence of final punctuation suit both titles. The score list follows immediately. The page adds separators and a spoken pause, and the announcement supplies commas and the final stop (game/screen.js 383–399, game/cards.js 12, 65, 94–100). No new markup, data, storage or network boundary. The English narrator is separate from Copycat’s Chinese chatter (index.html 2, chatter/moments.js 348–369). No translation key for the old sentence surfaced. The Holes row already qualifies the direct peck and the Woodpecker row describes the fight ring (game/lessons.js 270, 281). The optional quip about the bird not missing repeats the subject, as before, without asserting a tile.

## Findings

**Blocking test defect.** The original addition at tools/ui/02-desktop-death-and-round-cards.js 93 introduces two top-level bindings, peck and fall. The lead reported that the installed shape check rejected both. I confirmed that neither appears among the existing bindings in checks/shape-baseline.json 3853–3860. Runtime name collisions and baseline growth are separate issues. Keep these locals inside a block and verify the unchanged gate on the revision. This review covers only the original input.
Rule: core/tasks/code-shape.md, Never worse.
Job: unchecked rule

**Nonblocking coverage limit.** The proposed addition after tools/ui/02-desktop-death-and-round-cards.js 90 compares strings from artificial verdicts. A card bypassing the formatter, or an engine ignoring adjacent heads, would still pass. Label it as a formatter assertion. The existing fight fixture holds the head still at the centre (tools/rules/30-outline-floor-fight.js 6–8, 104–113). A separate adjacent case could hold it at (10,9) and check the fatal verdict, intact head tile and missing centre. The normal cut and fall already have checks in tools/rules/03, 09 and 21. The online suite enumerates verdicts, including staged examples (tools/online-test.js 65–70, 336–353). No change to existing checks is needed.
Job: asked

**Blocking for delivery only.** Design 09 line 17 and design 41 line 107 specify the old sentence. Update the first line’s explanation of which heads can die too. The player-visible news entry in version.js and required screen review remain outstanding. The proposal already disclaims these.
Rule: core/roles/shared/how-to-work.md, No description left untrue. AGENTS.md, The news line. core/roles/shared/review-guidelines.md, A screen changed.
Job: unchecked rule

## Evidence and limits

The UI runner concatenates its parts into one function. No conflicting peck or fall binding surfaced. Its ev uses the live page and returns arrays by value (tools/ui-test.js 132, tools/parts.js 22–36, tools/browser.js 112–128, 206–217). A bare howYouDied resolves as a classic-script lexical binding (index.html 374). Missing killerId avoids any lookup. The formatter runs synchronously regardless of which card is showing. Earlier unrelated browser failures could prevent reaching it. The existing /^You / expectation in UI 02 line 59 belongs to the edge-seeking pilot, not all deaths. UI 05 replaces text for layout only. No active test pinned the old sentence.

Independent check.mjs used Node 24.22.3 and isolated main’s cause and announcement formatters with invented inputs and hidden badge and name controls. It substituted just the candidate text in memory. The proposed comparison failed before and passed after. Six outputs per version covered sparse and complete peck and fall objects, rim and explosion. Four announcement strings per version covered both titles, a draw and a rival win. An initial extraction omitted the closing brace of announcement and was corrected before these results.

Read main 626653aed2edf3842c4e19ae5f5fdf1189582b7c, AGENTS.md and imports, other-builders and Codex guidance, reviewer rules and both review guidelines, SECURITY.md, input and user-data rules and map, test-writing guidance, copy bar, design 09 and relevant sections of 30, 38, 41, game-design and screen guidance. Read the two diffs, report and proposed check only as text. No game, engine, browser, suite, proposal code or other helper ran. Actual card timing, layout, speech output, online delivery and the browser assertion remain unverified. No source edits or delivery action.
