# Steering hint placement

Base 626653aed2edf3842c4e19ae5f5fdf1189582b7c. The patch changes only the body of `placeSteerHint` in `game/hud.js`.

A local `addRow` clamps each row once and appends the sides that fit in their original order. Its two calls show the preference order directly. The vertical offset keeps the original multiplication order, and both rows subtract half the height last. This removes the temporary pair of signs and keeps the candidate objects needed by the existing search. The saved index still selects a position even when its meaning changes as the number of fitting sides changes. The guard tests that candidate first. All blocked still selects index zero, while no horizontal fit keeps the raw preferred y.

## Evidence

Node 24.22.3 passed the same 35 fixed cases before and after the edit. From the clone root run `node ../hint_stability-output/check.mjs`. The check extracts only that function, provides inert objects, and checks explicit expected values for the index, coordinates, transform, return, calls and bubble reads. It covers missing or dead players, zero board size, both vertical flips and equality, horizontal boundaries, rounding, inverted bounds, reordered choices, retained and invalidated indices, each bubble gap, subpixel overlap and both fallbacks.

No game, renderer, browser, suite or gate ran. The shape baseline is untouched. The local evidence covers the placement calculation and call order only. No bug or further scope proposed.

## Readings taken

Read AGENTS, its manifest, security, builder and shared imports, the other-builders brief, SECURITY, and relevant guidance in core tasks for tools, bugs, cleaning, tests, test writing and code shape. Checked the steering hint in design topic 30 through the design index. Looked up the placement entry in checks/shape-baseline.json and relevant names in game/hud.js, game/core.js, game/input.js, game/screen.js, game/toasts.js and tuning.js. The design and the banner's use of the rounded box support preserving both the visible position and the underlying coordinates.
