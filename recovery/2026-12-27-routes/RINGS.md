# A ring can matter without a draw call

The game filter in game/banners.js lines 87–90 uses inRingReach from render/jumps.js line 137. It calls the distance helper on line 136 only when at least two counts remain. The [direct witness](../2026-12-27-checks/witnesses.tsv) is a call in shared script scope. The inspected public display object has no matching direct member.

## Filter on main

Use a grounded actor G whose head is at (4,4). X, when present, and M are airborne. In C and D, X has a ring at (5,4) with count 2. The maximum distance is the remaining count less one, measured by adding absolute differences of the two coordinates. Equality qualifies. The [four observations](filter.tsv) checked exact actor references and order as well as the two missing bindings in separate scopes.

| Case | What M has | Returned actors | If reach is missing | If distance is missing |
| --- | --- | --- | --- | --- |
| A | Landing target only | None | No lookup | No lookup |
| B | Ring at (4,4), count 1 | None | Fails on M | No distance lookup |
| C | Ring at (3,2), count 3 | X | Fails on X | Fails on X |
| D | Ring at (3,3), count 3 | X then M | Fails on X | Fails on X |

In B the missing predicate fails before its own lower bound can help. In C a nonempty list would wrongly qualify M. In D the answer must include the actual M, even in second place. Six deliberately incorrect answer lists were rejected, including a strict cutoff, reversed order and a copied second actor. These are controlled missing-name and identity checks. They say nothing about a failed browser load.

## Separate controller selection at step 18

The [23 caller observations](roles.tsv) supplied the four lists above to the selected quiet path. They used the actual single-key claim and the quiet, power, board, ground and air decisions. The earlier news paths had already yielded. The baseline used a previous tail claim, free news, no events, 1,000 ms, no recent jump and the same actor references. G was tested at tick 5 and M at tick 4.

- The eight initial calls consulted availability eleven times, requested the list seven times and asked for three reminders. G qualified in C and D. M qualified only in D.
- Two records from D then checked the two orders. Repeating the same role with the same record suppressed its second request and list query. Each other role could still request its own reminder on that record. These four follow-ups made two queries and two requests.
- Eleven controls tried busy news, different phases, a bridge that won or yielded, earlier power and tail hints, dead players and no living grounded rival. They made one query and four requests.

Across the 23 rows there were 25 availability reads, ten list calls and nine requests. Six were ring reminders, three for each label. The other three were bridge, leap and tail. In the table, J is the supplied jump route, B the bridge decision, P a negative hurdle answer and FT a ready cooldown followed by an eligible tail. A dash means none or skipped. The filter and caller checks have separate [stream identities](results.tsv). No drawing, live movement, player transition, full controller entry or learning outcome is established.
