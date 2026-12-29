# A rider and a landed jumper can need opposite orders

**Hold the whole-snake correction.** At `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, both order failures reproduce. One arithmetic pose needs B under R at a pit and over the same R on bark. Changing their relative order trades one wrong cue for the other. No patch or game edit.

## What the recorder found

Use Node 24.22.3 from the pinned checkout with `node ../rider_high-output/check.mjs`. The recorder isolates coverage, ordinary movement prediction, meetings and pass control. The directions are fixed, animation records are synthetic and all preparation and graphics calls are inert. B is the supporting snake and R the rider. Read letters as body calls from first to last. The number counts the ground group.

| B's history | Seats | Tick 7 first | Tick 7 repeat |
| --- | --- | --- | --- |
| Prelaid | RB | 2 RB | 1 BR |
| Prelaid | BR | 2 BR | 1 BR |
| Landed | RB | 0 RB | 0 RB |
| Landed | BR | 0 RB | 0 BR |

On ticks 5 and 6 neither approach registers a rider. On tick 7 R enters (11,10) on B's horizontal span. R's ride expiry becomes 11. The two prelaid cases both miss the raised pass initially. In RB, B's body also follows R's face. After a jump on tick 1 over three cells and a landing on tick 4, nine-segment B retains its priority to tick 14 exclusive. Both landed cases draw B last on entry. RB repeats the inversion.

The controls passed in both seat orders. Empty and expired priorities keep both snakes on the ground. A single jumper goes last. Two leapers tie, as do a lingering ride on bark and a leaper. Withdrawing R's predicted jump leaves BR in the ground group on the first call and seat order on the repeat.

## Why a fresh priority alone is unsafe

On a synthetic 24-cell board put a square pit at x and y 10 through 11. Begin with B going right from (9,10) through (1,10). R heads down from (10,3), with neck (10,2), then (11,2) and (12,2) down through (12,19). All start on bark. Hold length and direction.

B hops the two holes and the occupied bark cell (12,10) and lands on (13,10). R's body remains at (12,10) throughout. At tick 7 R's head occupies B's non-tail span at (10,10). Two centres coincide at each crossing at unit progress, possible with half a tick of lead and alpha 0.5 for ordinary movement. Indices start at zero.

| Cell | Pieces | Required last body |
| --- | --- | --- |
| (10,10) over the pit | R head, B segment 6 | R, for the rider |
| (12,10) on bark | R segment 18, B segment 4 | B, for the jump arch |

The arch factor at the bark centre is 1. Continuous coverage there keeps the landed arch's target at 0.45. RB loses the rider. BR loses the arch. This is an ambiguity within the supplied movement and pose model. Generated board availability, engine reachability, pixels and player perception remain unverified.

A fresh binary sort fixes the prelaid cases but still ties both raised snakes. It also changes withdrawn jump ordering. Ranking every unexpired ride above jumps would promote former riders away from the pit. Using only current contact avoids that mistake, but coverage counts distinct snakes without recording which one lies above. Even promoting just R relative to B at the head contact reverses the other crossing. Each body call paints all bands, segments and the face. No single order satisfies the two cues. A different drawing unit would exceed this task.

## Cause and scope

`render/marks.js` 662–716 tests priority before prediction and reuses the old decision to scan the newly flagged suffix. `render/lead.js` 17–34 and 84–110 supply the current coverage and ride write. Stun, some flights, a predicted leap and long flashes can bypass that write. `render/events.js` 130–133 extends leap priority beyond landing. `render/jumps.js` 41–78 preserves the arch. The conflict follows from design 03 (visible bridges and jumps) and 40 (plain jump and bridge cue), with `render/bodies.js` 120–147 and 229–285 painting a complete snake. The pit shadow routing in `render/shadows.js` 55–87 and 224–259 is separate. These order changes could not supply the rider's contact shadow.

A single favorable seat order or a repeated frame alone would miss a failure. The recorder checks both and the distinct crossings. No claim about existing suite coverage. No game, actual renderer, browser, suites or gates ran. All holds remain.

Also read AGENTS and its imports, other-builders, SECURITY, bug and cleaning guidance, relevant tests and code shape guidance, the named shape entries, core scope and ordering, looks and tuning passages, and the two supplied rider challenges and checks. No other helper or outside material was needed.
