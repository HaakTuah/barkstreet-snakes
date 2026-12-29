# Barkstreet Snakes · 29 December 2026 · Who rides above the pit

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Two crossings need opposite drawing orders

**Keep the whole-snake order change on hold.** Two snakes can overlap at two cells that require opposite orders. The movement is reproducible with two human players starting entirely on bark. The drawing evidence consists of arithmetic and inert call sequences. No pixels or people were observed.

### Seven moves

Place a 2 by 2 pit at x and y 10–11. B faces right from (9, 10) back through (1, 10). R faces down from (10, 3), through (10, 2) and (11, 2), then (12, 2) through (12, 19). Press and release B's jump before move 1 and continue straight. The [two-contact rules replay](rider_path2-output/report.md) reached the same pose in both seat orders. Four food items appeared. Neither snake ate or grew.

| On move 7 | Which should look higher | Why |
| --- | --- | --- |
| Pit (10, 10) | R | R's head rides B's segment 6. |
| Bark (12, 10) | B | B's segment 4 is arched over R's segment 18. |

Segment counts start at zero. B passed over R at the bark square on move 3 and landed on move 4. That contact persisted while the second one formed. Drawing all of B last can cover the rider. Drawing all of R last can cover the jump arch. The [inert reconstruction](rider_high-output/report.md) shows why refreshing a sort or giving every rider blanket priority cannot preserve both cues. No correction is offered.

### One crossing and the first frame

The [nine-move check](rider_path-output/report.md) uses a 3 by 3 pit and a short rider. The rider crosses at (11, 10) on move 7 and (10, 10) on move 8, then returns to bark. B's leap event has reach 3 and length 9 at tick 1. Its leap priority lasts until tick 14 even though it lands at tick 4.

The [independent arithmetic](rider_order-output/challenge.md) and [pass recorder](rider_layers-output/challenge.md) show that the renderer can order by an older priority before prediction marks a rider. The first placement can put the rider under its support. While both have elevated priority, their relative order can continue to depend on seat order. The shadow routed to the deep pit is distinct from a shadow cast on the support's back. The probes do not establish a readable shadow on that back.

The [frame check](world_layers-output/report.md) keeps the overall call sequence intact. In its strike discussion the cue after sky tint is lightning. The woodpecker patch is earlier, before falling pieces and the snakes. One frame-level call draws all living snakes. Its location alone cannot establish the order inside it.

### Reproduction

Use Node 24.22.3 and pinned main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Restore .mjs.txt files as check.mjs in sibling folders. Use `node ../NAME-output/check.mjs` from the clean source root for each name. The two movement checks use their matching source directory names for local helper imports. The recorder extracts use line positions specific to this revision.

| Probe | What passed |
| --- | --- |
| [world_layers](world_layers-output/check.mjs.txt) | Frame call order, ordinary, active and reduced cases. |
| [rider_layers](rider_layers-output/check.mjs.txt) | Four seat and support combinations plus shadow inclusion. |
| [rider_order](rider_order-output/check.mjs.txt) | Independently derived priorities and head positions. |
| [rider_high](rider_high-output/check.mjs.txt) | Both first-call outcomes, controls and incompatible order at two cells. |
| [rider_path](rider_path-output/check.mjs.txt) | Nine legal moves per seat order from the constructed board. Name the source copy rider_path. |
| [rider_path2](rider_path2-output/check.mjs.txt) | Seven legal moves per seat order to both contacts. Name the source copy rider_path2. |

On the [twenty-file cleanup](../2026-12-29-land-outline/HANDOVER.md), the frame file is unchanged and passed its recorder. The drawSnakes and drawPasses extract has moved from render/marks.js lines 662–716 to 670–724 with the same bytes. The relevant shadow threshold and lead file also match. Other results here are on the pinned base. Do not confuse this visual ordering problem with [seat-dependent survival](../2026-12-29-bridge-seats/HANDOVER.md).
