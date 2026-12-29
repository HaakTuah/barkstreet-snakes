# The hold is valid for a known straight crawl, with two limits

The candidate fixes a false advance onto a sole flier's body when the flier lands from over a pit. I found no newly suppressed true crossing on the checked boards. Two limits prevent a promise to hold only crashes or preserve every takeoff. This is a scratch assessment of the proposed hunk, with all holds retained.

## Inputs and movement

**Blocking for an unconditional takeoff guarantee.** The candidate applies to every live rider. A nonviewer with a visible request still gets the jump. A request that first reaches the engine after prediction is different. A straight approach to (10,9) changes from advance to hold with the candidate, yet the rider takes off into (10,9). The visible inputs were identical to a real crash at prediction. This also happens for the viewer. A later turn gives a third outcome. These are modeled late inputs, with no inference that a particular message is missing online.

Design 40, Online, and 42, Controls that keep up, describe waiting presses and updates. They give no guarantee of freshness at each preview. The local steering fallback in `render/lead.js:53–71` supplies a direction only. There is no equivalent fallback for an unseen power. A missing current plan can also be filled in at step time (`engine/step.js:88–96`). No automatic players or network activity were exercised. A viewer-only test would narrow scope but cannot prove freshness. State the guarantee in terms of requests already visible to the predictor.

Job: asked

**Nonblocking for this narrow crossing fix.** With the rider's stun ending on move three and no pending input, the candidate holds a moving snake. The engine automatically turns south to (9,10) on this board (`engine/step.js:105–124`). Main already guessed the wrong direction. This is a newly stationary prediction even with complete input, outside the case of a rider actually crawling onto the target. Exclude the wake tick to avoid changing that guess if required. The fixture sets the timer directly and makes no claim about the preceding crash.

Job: unforeseen

**Nonblocking missed case.** A third human crawling far away leaves a false advance even when the sole flier's head is over a pit. A dash cannot lay a new span on that hole in the inspected move. The first hole stops the path, settling can only shorten it and only cells before the last are inserted into the body (`engine/powers.js:248–267,294–313,325–330`). A cut only removes support. A landing or bump leaves the old head over its pit for the check (`engine/pits.js:12–23`). The unrelated third snake exception looks unnecessary on this branch. Over bark, another live snake can restore support by a bump, so that restriction has a separate reason.

Job: asked

## Integration and evidence

`render/marks.js:661–674` fills live with the actual living objects, may sort them, then runs sync, predictions and meetings before preparation. The object identity comparisons work. Within meetings, each surviving eligible head has already faced all earlier eligible heads, then compares against every later one before the guard. For a shared target the earliest eligible head clears every other eligible head in its inner loop, even after clearing its own move. A lone newly held head has no untested partner. Existing lift and flight exceptions remain. `render/looks.js:480–486` applies corrections and may still point the face toward the target. A raw movement bit alone cannot establish a final position or pose.

Run `node ../lead_verify-output/check.mjs` in the clean pinned checkout at `626653aed2edf3842c4e19ae5f5fdf1189582b7c` with Node 24.22.3. The checker validates hunk context and substitutes it in memory only. The first context check omitted a trailing comment and was corrected before the boards ran. All eight scripted three-step boards passed with both viewer choices and forward and reversed live order. The rider crawls east from (7,9) twice, except on the scripted wake where it waits at (9,9). A northbound jumper from (10,10) hops holes at (10,9) and (10,8). The crossing control omits the second hole.

| Move three | Main move bit | Proposed move bit | Engine rider |
| --- | --- | --- | --- |
| Crawl | 1 | 0 | Crashes at (9,9) |
| Known jump | 1 | 1 | Airborne at (10,9), both guesses predict lift |
| Jump after prediction | 1 | 0 | Airborne at (10,9) |
| Turn after prediction | 1 | 0 | Ground at (9,8) |
| Settled bridge | 1 | 1 | Crosses to (10,9) |
| Opposing third rider | 0 | 0 | Crashes at (9,9), both predictions hold both riders |
| Distant third | 1 | 1 | Crashes at (9,9) |
| Stun ends | 1 | 0 | Ground at (9,10) |

The opposing rider is grounded, so that test checks the existing meeting outcome. The order argument above covers the guard independently. The rules setup uses the normal game loader and seeded helper with humans only. No actual rendering, sessions, suites, gates or repository changes.

Read AGENTS and its imports, other-builders, review, security and privacy, relevant tools, bug, cleaning, testing and code shape guidance, design 03, 40 and 42 passages, the takeoff proposal with hunk and checks, the bump challenge, the permitted lead, marks and looks passages, engine step, powers, pits, crashes, landings, tuning and the three rules helpers.
