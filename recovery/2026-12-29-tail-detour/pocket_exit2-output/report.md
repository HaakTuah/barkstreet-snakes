# Human tail-drop lesson, bounded detours

Standalone local proposal against 626653aed2edf3842c4e19ae5f5fdf1189582b7c, restricted to game/banners.js lines 91–120. The previous proposal stays held. No project files or baselines changed.

## Finding

The base excerpt returned true for the supplied eleven-segment bend before the change. The flood reaches a crossing too soon and discards later approaches. At (4,3) the earliest crawl is one step old. Moving north twice, east, south twice reaches it after five steps. East then crosses (5,3) on step six. Continuing east reaches (10,3) in eleven distinct steps. This is a body length of space on the static board. Future safety is unknown.

## Readings taken

- The cut check runs first because it is necessary even when the flood finds a pocket. Its eligibility and the original flood threshold remain. A Map holds the breadth-first queue in insertion order and counts the head once. Self cells open on step length minus index, including equality. Other live bodies stay occupied. The original flood still uses its existing optimistic model.
- Only an otherwise eligible hint gets the additional check. It requires a human steering manually, an empty known queue, no stun or armed jump or flash at this tick, zero known growth, distinct body cells and known food. A queued turn, even a compatible one, conservatively skips the new check. The caller already excludes flight. The two walks avoid all present food, other bodies, holes and fire. They never wait or revisit a cell. No queued turn or power is changed.
- Start left or right, continue straight where possible, then prefer turning the starting way. Only a full body length of distinct legal steps can cancel an otherwise eligible hint. The extra work is one food scan and at most two walks with three neighbour checks per step and linear storage. No speed claim. The board model leaves future movement of obstacles and food unknown.
- Read the project instructions and imports, other-builder guidance, security, bug, cleaning, test, test-writing and shape guides at the same pinned revision. Checked the design 40 tail-drop section, the named hint and lesson lines, tuning, the step and power rules, the supplied pocket tip and path materials. Neither lesson line contains a second calculation of room. No wider sibling search.
- Only tailToDrop is declared at file scope. The proposal has 60 physical lines including all nested functions. Counting nested functions separately by hand gives 14 outer branch points, at most 11 in any helper and at most four levels of nesting. The earlier reported baseline has 30 lines, depth 2 and 26 branch points. If a reader enforces the earlier line count even after the branches fall within the ordinary mark, the proposal needs review. No shape gate ran.

## Evidence and remaining defect

From the pinned checkout with the output directory alongside, pass only the excerpt.

```sh
sed -n '91,120p;120q' game/banners.js | node ../pocket_exit2-output/check.mjs
```

Node 24.22.3 matched the full hunk and 29 paired expectations, with synthetic inputs unchanged. The hint fell away on the bend, its reflection, the exact-release neighbour and the bend with food off the route. Adding one segment lets the tail clear precisely on step six. Adding two delays the crossing until step seven and keeps the hint. A blocked first step, a sealed route, growth, food in the way, unknown data and committed controls also kept it. The supplied ten-case check on the original and its queue simplification passed as well.

The check keeps a known failure. On the nine-cell-wide fork, the left-first walk turns west at (3,1). The east turn instead permits a full eleven-step route. Both versions still give the hint there. Independent cell-by-cell arithmetic confirmed this route and both release examples. The check records the miss explicitly so matching expectations does not imply all escape routes are found. No game, project suite, renderer, gate or timing test ran. Actual delivery and integration remain unverified. All holds remain.
