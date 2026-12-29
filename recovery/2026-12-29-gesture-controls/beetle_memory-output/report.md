# Beetle tracking, issue #843

Evidence only at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. No patch or baseline change.

The first pass reserves prior positions for moving beetles. The second reuses a current position or initializes a new record. Both paths then update the same record and map exactly once. Flattening that split would put an assignment inside a condition, add another test per item on some paths, or duplicate the binding logic. None improved readability enough to justify a change. The baseline still lists 26 lines, depth 4 and 16 branches for `trackBugs`.

## Focused proof

Run from the checkout with Node v24.22.3 and the proof in the sibling output folder.

```sh
node --check ../beetle_memory-output/track-bugs.mjs
git show 626653aed2edf3842c4e19ae5f5fdf1189582b7c:render/sprites.js | node ../beetle_memory-output/track-bugs.mjs --controls
git status --short
```

The unchanged checkout matched the base for seven consecutive calls and 263 observed events per run. Independent assertions check swapped and coincident positions, duplicate references, scurry precedence, zero and missing prior coordinates, state and map identity, fresh record counts, staggered timing, pop selection and reverse cleanup. All eleven single edits to the in-memory base were detected, including an extra lookup and a random read. The checkout was clean.

Only the isolated function ran with synthetic data and stand-ins for both lookups. The proof counts inserted records and checks identity. It cannot detect every transient allocation or establish frame time. No rendering, game execution, project suites, baseline generation or delivery.

Read the builder instructions and imports, safety and privacy rules, other-builder guidance, tools, cleaning and code-shape guidance, issue #843, performance design 45, local tracking code and its baseline. No gameplay or design change considered.
