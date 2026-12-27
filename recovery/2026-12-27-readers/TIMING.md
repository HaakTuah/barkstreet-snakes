# Which clock decides?

Keep page time, frame timestamps and game time in separate columns. Three detached checks supplied their own inputs. [Twenty-three observations](timing.tsv) account for 18 decision reads and two presentation stamps. [The output lengths and digests](timing-totals.tsv) include the final LF. [All 16 source selections](timing-sources.tsv) match exactly once on the original main paths. Four source selections move between the compared variants and main. The two core sections shift by 17 and 19 lines.

| Question | Supplied observation | What it establishes |
| --- | --- | --- |
| Is an anchored record still active? | Page 11999, then 12000 twice, then 12001 | True through equality, then false even before removal |
| Does the live record reach the next lookup? | Width 320 and page 12599, 12600, 12601 | Lookup reached twice, then removed before lookup |
| What happens at zero width? | Each of the same three timestamps | No page read or removal, including after expiry |
| Can a final card wait for a bubble? | Hidden overlay at page 12000 | Still pending when queried at equality |
| Can it appear while the record is active? | Visible overlay at due frame 10590 | Delivered, stamped and cleared once |

## The two cards

The [registered third-place case](../2026-12-27-handover/RECORDS.md) concerns the interim death card. In the offline running branch, its hold is 350 ms, reduced to 175 ms under reduced motion. That branch does not ask whether last words are still active. The earlier supplied order of actions does not establish how much time a player has after seeing the screen.

The final card uses a 600 ms delay after the supplied end frame 9990. A call at 10589 skipped the query. In the hidden case the active record deferred delivery even when its page timestamp was exactly 12000. The next call sampled 12001, cleared the pending slot, requested presentation, stamped 12002 and then removed the anchor. In the visible case, the active record did not prevent delivery on the first due call. Both cases queried again after consumption without showing, stamping or clearing again.

## Reading the rows

A dash means an input or observation does not apply. In the anchor case the game clock jumps by 5000 with page time fixed. The answer stays true. At page 12001 both records remain despite the false answer. The selective clear then removes the ordinary record and the full clear removes the anchor. In the live case a marker stops at the first position lookup, before geometry. For the final cases, follow the event order left to right. A stored earlier timestamp is distinct from a new sample.

These checks use supplied records and calls. They do not cover creation, real scheduling, layout, speech, full playback or actual presentation. In the live controller, a later layout sample could remove an anchor after the query deferred the card. That does not repeat the delivery check in the same frame. The supplied comparisons do not measure that interval.
