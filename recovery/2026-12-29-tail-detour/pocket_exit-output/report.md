# Tail-drop lesson

A local replacement proposal for game/banners.js lines 91–120 at 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Use this patch alone on the clean excerpt. It includes the queue simplification. No change to the lesson text, timing, engine or other consumers is proposed. All holds remain.

## Cause and remedy

The first arrival at a cell can be too early to follow the tail. The flood marks that cell once, so it misses a later approach from a different direction. The supplied eleven-segment bend returned true on the base excerpt before the change.

Keep the flood threshold and straight cut test. Only when both would allow the hint, try a left turn and a right turn. After that go straight when possible, then prefer the starting turn, then the other. Reject a route that stops before taking one body length of distinct steps. A successful route alone supplies at least as many cells beyond the head as the flood needs. No waiting or reversal is possible.

For step d an initial body index j has left when d reaches length minus j. The tail can leave on the same step. A visited set excludes the new body, including the starting head. Frozen live bodies, food, holes, fire and board limits obstruct each attempt. Growth already due or an overlapping own body disables this extra test. The local release map has no later reader after the two probes. The probes add at most two initial checks plus six neighbour checks per remaining segment, a scan of the other bodies and food, and linear storage. No general path search or timing claim.

## Controls and limits

The 24-cell board uses zero-based coordinates. From (3,3), north twice, east, south twice, then east to (10,3) gives eleven distinct steps. At step six the head crosses (5,3), free since step five. Appending (9,2) moves release to step six and the same route extends to (11,3). Both routes also passed independent cell-by-cell arithmetic with one tail cell removed per step. With another segment (10,2), the crossing opens only on step seven. At most five distinct empty cells are available before crossing. The alternate crossing at (5,2) opens on step six but requires reaching (4,2) on step five, impossible by grid parity. The hint remains. With no legal first step in the short coil the hint remains too.

This is a sufficient test for room under the hint's static geometry. It predicts no future hazards or movement by others. It can miss detours. On the ten-cell flood control the first turn north leads to a choice at (3,1). The probe chooses west, while east would permit the escape. The hint still appears there. A failed probe proves nothing about entrapment. The patch is suitable for the confirmed case and similar bends, with this residual limitation.

## Readings taken and checks

Read AGENTS and imports, other-builder guidance, SECURITY, bug, cleaning, testing, test-writing and code-shape guides, the design index and tail-drop passage in design 40. Checked the assigned hint and lesson lines, tuning, and step and power passages on turns, tail release and cuts. Read the supplied pocket tip and path artifacts. The two lesson lines identify the conditional call and wording. No second route calculation appears there. No wider sibling search.

Run from the pinned checkout with the output alongside.

```sh
sed -n '91,120p;120q' game/banners.js | node ../pocket_exit-output/check.mjs
```

Node 24.22.3 matched the hunk and all 18 paired synthetic expectations. The only true-to-false changes were the confirmed bend, its reflection and the exact-release neighbour. The earlier ten-case check passed on its original pair. No project suite, game, renderer, gate or timing test ran. Full integration and actual lesson delivery remain unverified.
