# Golden mushroom voice, second revision

Use this replacement patch on the nine-file teaching tree 435406eab36ffcc01528d795a6efa09d6babd736 from main 626653aed2edf3842c4e19ae5f5fdf1189582b7c. It applies directly there. The original output and the independent failure reproduction are unchanged.

## Why the first revision missed the warning

The first revision reserved the voice as long as hunger at three lasted. In the fixed board reproduction the food line could finish well before the edge warning became due. The voice then stayed silent or chose the ordinary crash reminder.

Chatter now offers an optional callback that checks whether that exact request is still current, relevant and within its existing reading hold. Pending food takes first refusal. A visible or temporarily hidden food line keeps its turn. Once it finishes, the live edge warning takes the next free opportunity before the ordinary reminder, even if hunger persists. No duplicate timer or new storage is involved. A future inventory caller should use Lessons.wrapReserved() after voice preparation. Ordinary hunger and other inventory keep their banners.

“I wrap edge to edge, up to 12s.” uses the ceiling of post-step time at the meal. This is an upper bound, valid through a late fit and recalculated on renewal. “My edges are coming back.” has no countdown or prediction about a route. The two-second warning can be shorter than its 3450 ms reading hold, and a food emergency or a blocked layout can consume the entire window. The pickup requires room for its 4200 ms hold ahead of that window.

## Evidence

Node 24.22.3 reproduced the independent missed warning on the first revision. The new check also failed there at the end of the food hold. From the revised checkout, `node ../teach_rim2-output/check.mjs` and the unchanged first revision check passed. Syntax, whitespace and application against the requested index passed.

* With a 12000 ms deadline, food speech placed at 4001 and a free voice at 10020, the warning got its turn with either state of the ordinary reminder. With no earlier placement the urgent meal still went first. Real Chatter arbitration with a fixed synthetic clock covered blocked, visible and suspended holds through their last millisecond, an unseen edge, inventory deferral and expiry.
* Fixed human moves reached (23,23) at about 12004 ms with no portal. Straight died at the edge. Queuing left reached (22,23) alive. The fed control and both hungry routes offered one edge warning each.
* Other controls covered 12, 14, 14 and 20 second pickup bounds, renewal, stale callbacks, refused and repeated fits, first out, moving rims, local ownership, autopilot, pause and reset. Of 2001, 2000, 1, 0 and −1 ms remaining, only 2000 and 1 warned.

Reviewed the named challenge and reproducer, previous teaching references, lesson and speech code, and the named rule setup and seeded helpers. Tests used inert delivery and display elements, manual placement, synthetic clock values and fixed human moves. No AI play, live rendering, sound playback, full round, project suite, gate, measurement or publication. No reaction or readability claim. All holds remain.
