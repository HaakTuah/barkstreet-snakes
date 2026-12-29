# Pit lighting · independent challenge

**Keep the refactor as a candidate.** I found no arithmetic or call-order regression in the reviewed patch. This is a local challenge of the two calculations only. All holds remain.

The useful cue for a player is the boundary between safe bark and the dark gap under a snake. A single 32-unit hole at the corner admits glow only inside [4.5, 27.5] on both axes after the veil lands. Two adjacent hole cells share an uninterrupted interior, even where only one is near enough to glow. The light therefore still stops short of the outside lip without inventing a strip of bark through a connected pit. The four spreads still go down before the deeper shadow. This supports the intended bridge cue in design 03 and pit outline in 38. Actual contrast, legibility at phone size, irregular edge pixels and speed remain unverified.

## What I tried

Pinned base 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Patch SHA-256 137b9ece3baf7ca9aa1e2f16dedeb9a34a9067e4854caf87389666bb93efc888. Line numbers below refer to the candidate.

- Node 24.22.3, `node check.mjs` from the output folder. The check verifies both source digests, incorporates only the two known hunks in memory and evaluates isolated calculations. Synthetic runs replace gathering and shadow movement. Plain setters and a recorder replace painting.
- 59,055 ordered rectangle comparisons passed. Every 3-by-3 assignment of bark, unmarked hole and marked hole was tried at each of three positions with reversed mark order. The interior uses the actual 4.5-unit inset. The corners use 1 and 15.5 to stress widths. Six extra cases include a whole board, 288 isolated marked cells, split rows, row wrap, a fractional precision probe and an empty reset. All except the nonrepresentable inset probe also passed independent per-cell containment and total area checks.
- Eleven synthetic calls passed, including a carried rectangle to the right of a newer one that must still emit first, a threshold just below half hang, skipped wrapped and nonbridging inputs, duplicate marks, opposite corners, zero supplied runs and reuse across empty calls. A tangent on either axis produced no fill. Moving one x endpoint inward by 2⁻¹⁸ produced exactly that width. The recorded color, opacity, four spreads, positive rectangles and final alpha matched.
- At lines 120–163, at most 24 old and 24 new entries coexist. Each run consumes at least one cell of its own row. The 96-entry pending array has room, and at most 576 rectangles can be completed for 576 cells. Compaction writes at or behind the current read. Tests poisoned unused entries and checked the buffer identity. The separate growable spine buffer is unchanged and outside the injected-run check.
- The four flag values were checked directly. Exactly 1 can continue into an open top of equal x and width. Setting 2 or 3 prevents a second carry in that row. Subtracting 2 leaves 0 or 1 for the next row. The final flush at line 249 is equivalent to the prior empty sentinel row. Half-unit coordinates on a 768-unit board are exact in Float32. The glow still reads the same rounded spine values and clips in the same order.
- No pending buffer is rebuilt per call. The object and array are allocated at script evaluation, with mask and rim read only on demand. Empty calls may retain stale numeric counts but return before using them. The next active call resets counts, and every marked key is cleared.

## Cost and remaining uncertainty

The patch adds 95 lines and removes 32. Lines 110–164 give the two lifetimes of a pending row separate names, remove a local closure and make the flush explicit. That justifies the extra reading. The four lines of additional indexing at 198–205 are optional for correctness and help distinguish the two strides. There is no basis here for claiming a speedup.

**Nonblocking integration risk, render/shadows.js:110.** The binding now holds an object. Direct indexing, typed-array methods or detached calls to its new methods would be incompatible. The scoped callers use the receiver, and the public API in world.js does not expose this buffer. I cannot rule out an unexamined script or fixture reaching into shared script scope. If a consumer needs that identity, preserve the array binding and use separate named functions. No wider rewrite is warranted from this evidence.
Job: unforeseen

Read the project instructions and imports, builder and reviewer guidance, both review guides, security and privacy rules, task guides for tools, bugs, cleaning, shape, tests, writing and strength, design index and relevant parts of 03, 04 and 38. Product evidence came from render/shadows.js, render/core.js, render/world.js, tuning.js and the rim declaration at render/holes.js:299. No renderer, project suites, gate, timing or external publication was used.
