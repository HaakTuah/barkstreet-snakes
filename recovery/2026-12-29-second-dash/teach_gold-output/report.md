# Golden pickups in the player’s voice

Standalone controller candidate on 626653aed2edf3842c4e19ae5f5fdf1189582b7c. No game files changed. All holds remain.

## Readings taken

- Design 30 distinguishes changing totals from a rule learnt in two rounds. Keep totals on each grab, even at capacity, without charging lesson memory. Capping them would hide renewed supplies. The preliminary memory proposal caps them. Its independent challenge recommends retaining them. This candidate follows the latter reading.
- With dashes alone the immediate line is “My 2 dashes. Mind holes & edges.” It names both hazards in 32 characters, including when the pickup is a spill. It relies on the golden pickup and held pips for the distinction from a plain dash. An explicit “golden” would cost room for a hazard. “I keep to bark” left both hazards implicit. “Mind” is caution, with no claim a wrapped edge is fatal or that steering will save the player. The inline caution travels with every such count.
- With both kinds, “My gold — 2 jumps and 1 dash.” gives both held totals immediately, regardless of pickup source. Follow with “My dash. Holes & edges can kill.” while dashes remain. Offer this separate rule once per eligible round for two visible rounds. An alternative would repeat the warning every time. Splitting the counts to warn first could hide the other power. The trade-off is real. A first dash may happen before the second line, especially if busy. Resolve that risk with the real danger cue at integration. No safe-route prediction or new press instruction here. Jump-only totals use the free golden jump wording. Free refers to stamina.
- The leaf, beetle and spill actions can coincide. A dash spends before food along the path is eaten. The one useful count is the final inventory. The earlier announcement returns in lessons.js can skip an event, and an old count can be wrong after a use. The candidate observes all qualifying local eat records each step before choosing whether to speak. Shared spill news, food spawns, golden apples and mushrooms are distinct.

## Connection

Use gold.js beside teach_truth-output/lines.js for ownLines and ownLineMs. Construct goldVoice with game and player getters, Chatter, avoid(me) returning the current cells, allowWarning() reading eligibility for goldRisk, and warningShown() recording one visible rule. No storage here. Use the proposed Chatter.teach contract, which the base game lacks. Its active-key check must test still() first.

Call update(higher) after every step before any early return or layout. Keep higher true while a higher-priority personal line owns the slot. Shared news alone need not block the voice. The result reports acceptance only. Retry unread offers each step. A hidden or rejected request spends nothing. A renewed pickup retires the preceding token even with identical totals. Spending refreshes an unread request and invalidates any obsolete display. A shown report alone never starts another count on spending. Call reset() when discarding pending speech, including a guide reset. A new game object starts a fresh round.

Preserve pickup flashes, underlying controls, key and touch cues, the Field guide and other move events independently of any speech decision. The candidate supplies no substitutes for those. Do not run the old pickup banner and the new count together. Both mixed warning eligibility and live avoidance cells require the eventual caller. A fit, voice in play, speech accessibility and delivery before a dangerous move remain unverified.

## Proof

Node 24.22.3 ran check.mjs with synthetic records and an inert Chatter recorder. The supplied leaf wording first failed explicit hazard coverage. The initial candidate failed immediate dash-only caution, stale callback rejection before the next step was observed, and retaining the mixed warning after using the last jump. The final run passed, including all 16 total pairs, role changes, reset, full and combined grabs, refused and blocked lines, live avoidance, independent visible callbacks, use, renewal, grammar, length and reading holds. No actual renderer, game, storage, sound, browser, timing, project suite or gate ran.

Consulted AGENTS and imports, other-builder and tool instructions, privacy and SECURITY, bug, game design, test and code shape guidance, the teaching entry and queue spec, design 30 and pickup passages in design 40. Checked lessons, player and announcement flow, engine core, step and powers, tuning and talk. Used the supplied truth, memory and recall notes, revised delivery report, three-life and urgent patches as references.
