# Barkstreet Snakes · 29 December 2026 · Can a rival contest the landing?

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

## The last safe turn

A player in golden flight can still steer when every available option has become fatal. In the [independent example](landing_reader-output/challenge.md), a three-segment snake flies south toward (0,13). A rival comes east through an open entry at (23,13). At two moves left the flier can turn east and land safely at (2,11). At one move left east ends in a hole, west hits the wall and straight meets the rival's neck. No fresh rival tint was selected with five, four, three, two or one move left. The player may still read the rival and both portal ends directly.

The [other approach](landing_sight-output/report.md) ends one cell inland. A rival three moves away can reach that square while the jump has four moves left. The ring initially requests honey. Tint is first selected with two moves left. The same flat approach qualifies with four left. These are two distinct arrangements. No estimate of frequency or of what a player saw follows.

**Preserve the contest.** A warning can identify a possible rival without forecasting the outcome. In a third control the same selection occurred with a rival of length three or four. The shorter tail cleared and the flier lived. The longer tail stayed and the flier died.

## What the ring can communicate

The [detached selector](landing_design-output/report.md) found both approaches earlier by considering directed steps before touchdown. It checked the approaching snake's own access, an immediate turn into the neck, receding heads, ties, corners and the start time of the crossing step. With a 90 ms step and the crossing on move two, an unheld entry with 110 ms left permits it. Exactly 90 and 20 do not. Plans, future occupancy, new extensions to a portal and growth remain uncertain. Extra search in a drawing path has no cost clearance. The lesson has its own flat estimate and no approach filter.

The [independent geometry review](landing_visibility-output/challenge.md) prefers the existing edge-facing half of a landing circle inside the portal, keeping faces and bodies above it. The first proposal considered its inward arc. Keep both as visual questions. Preserve the bright rim, direction, spiral and the distinction between personal wrap and an open portal. An added mark on a face could hide the very movement the player is trying to follow. See the [earlier turn question](../2026-12-29-crossing-sight/HANDOVER.md).

- In a fully opaque still pose, the coloured stroke at the exit has about 3.17–3.19% of its area outside the opaque layers. Its centreline can be fully covered. A cell inland is different.
- A closing example starts with 1,100 ms remaining. It is already fading. With no other cover, about 22.45–45% of the underlying colour weight can survive across the edge-facing half during the specified interval. This is an arithmetic bound on a colour contribution, not a contrast or recognition measure.
- The full-opacity case and the closing example are separate assumptions. No observation establishes that a held, clear portal and this particular approach coincide. Existing tint can linger. A pending preview alone has no rival tint.

Keep this as evidence, without a game patch. A later authorised hands-on check should ask who can arrive and which route the player can still take **before** the last safe turn. Check normal and reduced motion, the exit itself and one square inward, and whether the face or a rival covers the mark. No new overlay, promise of safety or change to the competition.

## Reproduce

Start with a separate clean `626653aed2edf3842c4e19ae5f5fdf1189582b7c` checkout, tree `540abe9b561eacc56774fbebe7224e378109a5d1`, LF and local Node 24.22.3. Copy all four folders beside the checkout and inspect the probes before removing the final .txt from each .mjs.txt and .cjs.txt. The first two commands below passed. The third is supposed to stop on the first missing rival, reporting null where seat 1 was expected.

```sh
node --permission --allow-fs-read=. ../landing_sight-output/check.mjs
node --permission --allow-fs-read=. ../landing_reader-output/check.cjs
node --permission --allow-fs-read=. ../landing_design-output/check.mjs --current
```

Then run the detached comparison and the independent arithmetic

```sh
node --permission --allow-fs-read=. ../landing_design-output/check.mjs
node --permission ../landing_visibility-output/check.mjs
```

The former passed. For the still ring it counts 0, 0 and 59 exposed angles of 360 at the inner, middle and outer radii against field and broad rim. The latter bounds the exposed area separately. The scripts use isolated source fragments, fake drawing calls, geometry and at most six scripted steps per engine trajectory. No browser, drawing surface, human play, balance study, live game or suite.

Use the [player guide and earlier catalogue](../2026-12-29-player-guide/HANDOVER.md) for the other decisions and complete recovery paths through the head-on correction.

## Recovery

See the [previous handover](../2026-12-29-player-guide/HANDOVER.md) and the [guide](../2026-12-29-recovery-guide/HANDOVER.md).

Parent `eeff4dd166fbb9b08d73a72c6998a797397c0b2a`, tree `a80713257f05b7bc6b4e632c3fbe8db07ed57a25`. Verify its [manifest](../2026-12-29-player-guide/SHA256SUMS) against SHA-256 `d283051e37205996ed642a1b494fc9bedddd49afb0b4ed52c0cea8f3b3c3fef3`. Check all 3,315 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
