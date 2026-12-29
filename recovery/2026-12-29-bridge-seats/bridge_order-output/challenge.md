# Independent bridge check

Challenged 2026-12-29 on main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`.

**The same approach lives in seat 0 and dies in seat 1.** This holds with both IDs equal to their array indices, no array reversal and a two-cell pit. The finding survives a quarter turn. The example establishes a rules defect on a constructed board. It does not establish how often, or whether, the game generates that board.

## One step from each board

Run `node ../bridge_order-output/check.mjs` from the pinned checkout with Node 24.22.3. The offline check uses the standard local loader and fixed seed, two humans, no autopilot, food, growth, stun, powers or other actors. Its last assertion fails with exit 1 on rider survival. The control assertions pass.

The bridge goes north in column 10. Its head starts at row 0 for the edge crash or row 1 for the ordinary move. All its other cells lie over a contiguous pit directly south. The length-four rider goes east from column 9 in the target row. The two seats exchange roles on fresh boards with geometry held fixed. Each row below compares seat 0 as rider with seat 0 as bridge.

| Bridge action | Target | Rider first | Bridge first |
| --- | --- | --- | --- |
| Length 3 moves | Tip (10,3) | Rim crash | Rim crash |
| Length 3 moves | Neck (10,2) | Crosses | Crosses |
| Length 4 hits edge, loses one | Neck (10,1) | Crosses | Crosses |
| Length 4 hits edge, loses one | Tip (10,3) | Rim crash | Body crash |
| Length 3 hits edge, dies | Neck (10,1) | Falls | Falls |
| Length 3 hits edge, dies | Tip (10,2) | Rim crash | Falls |

A crash leaves the rider alive in column 9 at length 3. Crossing reaches column 10 alive at length 4. Falling reaches column 10 and dies there with cause `hole`. On the fourth row the rider loses one either way, but the crash event blames the hole in one seat and the other snake in the other. A test of survival alone misses this difference.

## What the sources support

- The shared premise is simultaneous movement (`engine/step.js:1`). Design 40, lines 190–211, ties support to the body remaining over the pit. A head left there without support falls. It does not explicitly time a new ground entry against a fatal crash.
- The strongest evidence for declining entry is `engine/pits.js:1–24`, which describes support after movement and only on retained cells. The separate landing check in `engine/step.js:258–267` explicitly excludes a minimum-length crashing bridge. That check concerns a head coming down where it already is. Applying it to a new ground entry would be an interpretation.
- A minimum-length snake and a length-four approach are legal (`tuning.js:82,94,97–100`). A two-cell gap fits the jump reach of three (`tuning.js:43–46,59`). A jump north from (10,3) could put the head on bark at (10,0) with the last two segments over an existing gap. This is a geometry argument only. Fresh peck clearance need not apply to a later crossing. A lone pit at the initial tick is synthetic, as is the supplied bare-board setup. No allowed source establishes a generated history for either board. No input, overlap, movement or collision constraint found here invalidates the one-step test.

## Why order matters and what remains open

Moving tips start unmarked. The first rider therefore sees an open pit, and a recorded crash is never withdrawn. When the bridge crashes first it marks the tip again. The admission calculation subtracts zero at length three and accepts that restored tip. The neck starts marked either way. Death removes support before the fall check. At length four the lost tip fails admission but its restored mark can still count as a wall. See `engine/step.js:126–145,205–239,281–282,317–356` and `engine/pits.js:12–24,41–50`.

1. Does an incoming head need support through the move, or can it step onto a collapsing body and fall immediately? Requiring retained support affects the neck too. Allowing transient entry needs a clear distinction from an ordinary departing tip. An already stranded head remains a separate fall case.
2. If entry is refused, is a disappearing cell a body impact or an open rim? This affects attribution even when survival agrees. An order-independent outcome must cover both.
3. Any broader choice has to account for crash loss, shields and boxed deaths. The actual loss can differ from the admission estimate (`engine/crashes.js:159–170`), and room after stun can itself depend on bridges (`engine/crashes.js:118–123`). Those cases were not exercised.

Read the supplied report and check, project instructions and imports, other-builders, reviewer and both review guides, security and privacy rules, tools guidance on decisions, bugs, cleaning, tests and test writing. Used the design index and bridge passage, pits, relevant step, crash and tuning passages, rules setup and bridge cases, game-files and seeded. The design index's older fairness entry points to measurements, so the simultaneous premise above comes from the current engine. No fix, rule decision, project edit or suite run. Holds remain.
