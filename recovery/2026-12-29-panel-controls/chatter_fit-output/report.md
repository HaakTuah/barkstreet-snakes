# Chatter fitting under #843

Base `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. The candidate changes only
`fitChatter` in `game/screen.js`. No commit, baseline update or delivery.

## Value and scope

A phone control change can be read in `updateFold` without following the
desktop scroll and clamp loops in `fitLines`. The outer function still clears
stale classes before measuring and publishes the result before fading.
`logPadding` shares the inset calculation without caching a live style across
changes to the panel. The two reads stay separate. The trade-off is 12 extra
lines and local functions per fit. No new global, function property, file to
load, observer, selector or storage operation. No player-visible change intended.

The file exceeds the size mark. Board placement and chatter are candidates for
separate reading by layout and controls maintainers. A file split would involve
script order, cache entries and shared fit state, outside this proposal.

## Evidence

Node 24.22.3 ran the probe first on the original, then on the patch. All 20
fits passed on each. Ordered calls, measured properties, style reads, class and
attribute writes, row clamps, state and the fade notification matched. Cases
cover auto and manual folds, repeated transitions, hidden controls, fallback
line height, fractional boundaries, zero height, an empty log, five-line cap,
older lines removed first, scrolling and clipping with or without enough room.
The probe rejects a change anywhere else in the file. A reverse application,
clean diff, forward application and byte comparison reproduced the candidate.
`git diff --check` passed.

To reproduce from a clean disposable checkout at the base with the artifacts
in the adjacent directory, run the probe before and after applying the patch.
Reverse the patch to restore that checkout.

```sh
git show HEAD:game/screen.js | node ../chatter_fit-output/check.mjs
git apply --check ../chatter_fit-output/fit.patch
git apply ../chatter_fit-output/fit.patch
git show HEAD:game/screen.js | node ../chatter_fit-output/check.mjs
git apply --reverse ../chatter_fit-output/fit.patch
git diff --exit-code -- game/screen.js
```

## Limits and durable coverage

The probe selects only the named function. Rectangles and styles are synthetic.
It stubs folding eligibility, scrolling eligibility and fading. It cannot prove
actual CSS layout, font loading, observer scheduling, storage persistence,
keyboard or touch events, or the appearance of a clipped line. No browser,
game, suite, simulation, timing, gate or baseline tool ran. No bug identified.

Keep the existing layout coverage in `tools/layout/01-probes.js`,
`02-helpers.js`, `10-chatter-and-header.js` and `13-the-phones-bottom.js`.
For a durable addition, check role and tab stop removal when a previously
foldable panel is hidden or changes orientation, alongside the existing
expanded-state checks. The temporary trace comparison depends on source
boundaries and is unsuitable as a permanent test of layout.

Read the project entry and imports, builder guidance, security and data rules,
cleaning, code shape and test writing, public #843, design topics 13, 31 and 33,
the panel markup, styles, input selector, observer callers and layout probes.
The phone control uses `.chatter[aria-expanded]` with visible panel children.
The empty area below the panel has a separate input purpose.
