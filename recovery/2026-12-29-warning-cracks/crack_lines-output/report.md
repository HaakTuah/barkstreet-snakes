# Woodpecker warning cracks • #843

Candidate only, based on 626653aed2edf3842c4e19ae5f5fdf1189582b7c. The checkout and baseline are untouched. All holds remain.

A player has to spot the wood that will give way, even when the red glow blends into the bark. The cracks spread under the snakes inside the dark patch, before the rim and its nicks are painted. Batching the thin tips with the thicker centers or moving transparent strokes could change that cue.

The patch walks cracks in order and names the bend shared by both strokes. For a cell i the two crack numbers are 2i and 2i+1, giving indices 8i and 8i+4. Each uses the same center and the same four offsets as before. This assumes a nonnegative integer cell count and stable numeric buffers. It removes one loop and duplicates no bend formula. The tradeoff is a floor calculation per crack and a second center lookup per cell per pass. No new objects, closures, globals or interfaces are needed. No performance claim.

The listed 72 lines, depth 6 and 14 branches become 71 lines counted directly, depth 5 and 13 branches by inspection. The function remains long and nested. The official shape check has not run.

## Evidence

Node 24.22.3 matched 54 synthetic command streams and final state records. The isolated function used inert callbacks and a recording object. Cases crossed both motion settings with zero, one and three cells and nine progress values including negatives, signed zero, first positive, fade threshold and full strike. Inputs included transparent ink, zero sizes, mixed offsets and nonsequential dents. A deliberately wrong cell divisor of three failed the comparison. Patch applicability passed.

From the scratch clone, with the candidate beside this report, use Bash on the pinned source only.

```bash
git apply --check ../crack_lines-output/fix.patch
node ../crack_lines-output/check.mjs \
  <(sed -n '/^function drawPatch(/,/^}/p' render/holes.js) \
  <(patch --quiet -o - render/holes.js < ../crack_lines-output/fix.patch | sed -n '/^function drawPatch(/,/^}/p')
```

The recorder checks ordered calls and property writes. It cannot establish pixel identity, actual visibility, frame cost or integration. No renderer, game, browser, suites, simulation or gates ran. No bug identified. No further change proposed here.

## Readings taken

AGENTS and its manifest, floor, builder and shared imports, other-builders, SECURITY, core task guides on tools, bugs, cleaning, code shape, tests and test writing, the design index and design 38 on the mark, strike preparation and cues, drawPatch and its shape entry. The change targets display readability alone.
