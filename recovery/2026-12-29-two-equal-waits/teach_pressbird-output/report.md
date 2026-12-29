# Jumping the hole the bird just opened

Teaching entry 4, step 3. All holds remain. The equal-expiry case of two presses while stunned remains open for the separate correction.

## Integration

Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c plus bitewide gave 83cb5e5390cbd1c42d1825dadfb1ce32316043b6. The underbody and underbody2 increments produced 662d0b587b21716bd577977e353b8caab3113b04 and d5b16c78cb822ca4955c67ececad0f1e9dc36223. The twicejump increment applied cleanly on the latter. Use fix.patch there or whole.patch on main. Reversing and reapplying each with the normal index reproduced e38c36edc7f7d2fcf866ffbdef8c31e35542914d. Scoped whitespace, working copy agreement and JavaScript syntax passed.

The increment changes game/input.js and game/lessons.js. The guest copy shows a waiting jump's expiry but omits the second-press flag. Previously the listener forgot its evidence when the arm first appeared. On the starting tree, a guest who pressed twice got “I need two presses on bare bark.” instead of “Only my head can fall in.” That spent the wrong lesson. The integrated observer keeps the evidence against the matching expiry and discounts withdrawn presses. Only a still pending press blocks readiness. The crossing gets first choice before either explanation. No further code change was needed. A guest still lacks confirmation of delivery, and a second press with an unchanged expiry can be missed.

## Evidence

Run node ../teach_pressbird-output/check.mjs in the candidate checkout under Node 24.22.3 beside the pinned stillunder fixture. The first harness run needed structuredClone exposed to the inert recipient. The check then reproduced the incorrect guest lesson before integration. The final check passed 48 routes and eight controls on keyboard and touch with local and offline guest boards.

Two humans start partway through the bird’s aim. The snake moves right from (19,8), turns down, right and up to (23,9). A press on move 2, alone or after one on move 1, expires as stamina recovers. The engine strikes on move 6 or 7. Both boards report the body under the mark with all six segments intact. No game events were injected.

* In the pocket the strike opens (22,8) under the body and (23,8) ahead. One fresh press after the prompt jumps the new hole and lands on (23,7). Skipping it produces the first crash and keeps its banner. A press alone never earns successful jump credit.
* A strike one move earlier explains survival first. The jump takes over on the turn even after a double. A blocked explanation spends nothing. An earlier visible one keeps its one receipt.
* On open bark the strike instead takes (21,8) and (22,8). A genuine single still teaches the two presses. A double leaves the survival explanation free to appear. Checks cover the visible words, live announcement, log, head and approach cells, subject during the explanation, blocked placement and repeated layout.

Unchanged stillunder --fixed, underbody2, twicejump, powerheard and bitewide checks passed. These include departure after placement, a blocked crossing, hunger, meals, crash, pressure on the jump key before placement, withdrawal, recovery and landing.

## Readings taken

Design 30 distinguishes an offered line from a placed one. Design 38 explains surviving a body strike. Design 40 gives an available escape priority when a press expires. Read AGENTS and imports, other builders, builder and reviewer guidance, both guides, security and input, bugs, game design, tests, shape, the queue and handoff entries, design 09 and relevant 30, 38 and 40 passages. Checked the named integration patches, related reports, inert fixtures, input and lesson flow, board setup, movement, stamina and strike paths. The added functions fit the shape marks by inspection. No new global, rules, timer, control or first crash changes in this increment.

Synthetic geometry and in-memory records only. No live game, browser, renderer, audio output, real storage, network play, AI decisions, timing tests, studies, dependencies, suites, gates, delegation, commits or publication. Delivery, device fit and human reading remain untested.
