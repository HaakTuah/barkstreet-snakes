# Pit light and shadow visibility

Candidate for #843 at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Only `render/shadows.js` changes. No product defect found or design change proposed.

## Why this helps

The reader had to decode a five-number record, two state flags, an extra empty row and the offset of a translucent layer in one nested loop. The row scan now names each rim. `pitPend.add` explains which spans join from above. `finishRow` keeps those spans in order, emits the ones that ended, and runs once more to flush the last row. The intersection in `pitLight` names the offsets of a shadow and its receiving area separately.

- A strike warning can sit on bark beside an existing pit. Light must stay inside that pit's inked lip. Only nearby holes receive light, but the full hole mask sets each edge. Cutting the rim at the boundary of the nearby cells would draw false seams across a ditch.
- A body crossing that ditch offers a temporary bridge. At half hang, the four bands of light make its deeper shadow distinguishable against the pit floor. The rim, drop, shadow order, scale, and the exclusion of wrapped spans from the glow stay as written. The next span starts with clear marks.

The existing `pitPend` binding now holds a small object with methods and the same fixed-size Float32 storage, created at script load. No new global name, per-frame closure, buffer or canvas. `PIT_RIM` is read inside the hoisted function as before. Membership, row bounds, arithmetic order, storage precision, merging and output order are preserved. The trade-off is 607 more source bytes and method calls in the scan. No timing claim. Only the named files were checked for uses of the internal buffer.

## Evidence

`node ../pit_light-output/check.mjs` with Node 24.22.3 passed nine hand-built rectangle cases and four synthetic light traces on both pinned and edited code. The isolated declarations use a synthetic rim, supplied footprints and plain call recorders. Cases include a partial ditch, both bends and narrowing, compaction, separated board edges, the last row, empty input, half hang, repeated cells, edge contact with zero area, restoration and clearing. An initial T-case expectation assumed the narrow stem retained the top row's width. Accounting for its two side rims corrected the expectation on the pinned code before editing. An extra corner trace then passed on both versions.

`node --check render/shadows.js`, whitespace and forward/reverse patch checks passed. No renderer, game, browser, visual comparison, simulation, suite or project gate ran. This is local evidence for a readability proposal only. All holds remain.

## Readings taken

`AGENTS.md`, its manifest and core imports, `core/tools/other-builders.md`, `SECURITY.md`, and core task guidance on tools, bugs, cleaning, code shape, tests and test writing. Product scope was the pit and shadow sections of `render/shadows.js`, related coordinate, order and grid information in `render/core.js`, `render/world.js` and `tuning.js`, and the current sections indexed by `DESIGN.md` on visible bridges and jumps, smooth bodies over pits, pits and marks, and temporary bridges. No additional work proposed.
