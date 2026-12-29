# Steering during a stun

Candidate only, based on 626653aed2edf3842c4e19ae5f5fdf1189582b7c. No repository edits or baseline changes. All holds remain.

## Edge result

The clamp protects the tip. For cardinal directions it also protects the full mark at cell centres. At a quarter cell from a parallel edge, a turn or flash can lose part of its **outer ink**. A jump still fits. These statements concern requested board coordinates, before any screen transform.

- In cells, the clamped tip has 0.12 clearance. Round caps and joins add at most 0.085 for ink and 0.045 for the accent. Forward ink has at least 0.035 clearance. Backwards reach is 0.20 for one chevron, 0.39 for two and 0.50 for a hop. With forward travel at least 0.95 before clamping, the rear cannot breach the opposite edge for the stated inputs on a 24-cell board.
- Both chevron paths reach 0.20 sideways. Even the ink clears a parallel edge by 0.215 at a cell centre. Point right at a drawn head position (5.5, 0.25). The nearest endpoint lies at y = 0.05 for each chevron. Its round cap reaches y = −0.035 in ink and y = 0.005 in the accent. The path fits. Full ink requires 0.285 sideways clearance.
- The jump's control point is 0.30 sideways. The quadratic's displacement is 0.60 t (1 − t), peaking at 0.15. Each arrow wing has length 0.15 and projects backwards along the direction of travel, as checked by rotating the final tangent (0.25, 0.30) through ±2.5 radians in local coordinates. Thus 0.25 − 0.15 − 0.085 = 0.015 clearance remains even on the side of the bend.

The design keeps the stunned body in place but describes a lunge, bounce and wobble. The mark uses the drawn head coordinates, while star placement consults the body cell. These passages do not establish that a drawn head actually reaches the counterexample during a valid press. No observed clipping or gameplay bug is claimed. A placement change would alter behaviour and is excluded.

## Cleaning proposal

The patch removes the second spelling of a chevron and separates accent selection from the two strokes. Existing four-argument pressMark calls default to a power. A plain turn uses only the first chevron, whose extra offset at index zero is zero. The flash still traces both in order and the jump path stays untouched. The nested accent function adds no global. It reads the selected inventory only after the ink stroke. The extra power flag is the trade-off for keeping the four-argument meaning.

The viewer, life, inclusive stun tick, animation and queue guards remain. The restart estimate still uses the tick gap or START_TICK. Only two armed powers trigger hops, with its potential step and landing writes, before starsOff and any pip writes. A jump alone still shows without probing. The same signed star condition, additive offsets, clamp, round style, path order, ink then accent and world position after floaters and before flash remain. No new state.

## Evidence and limits

Node 24.22.3 ran check.mjs successfully for the geometry and five fixed request records. This checks equations only. git apply --check accepted fix.patch. The renderer, suites and shape checks were excluded. The existing function entry lists 22 lines, depth 1 and 19 branches. No claim of measured baseline reduction.

Readings taken include AGENTS, its manifest and imported floor, builder and shared guidance, other-builders, SECURITY, bugs, cleaning, tests, test-writing and code-shape. Design passages used were the current steering and stun guidance in 42 and 41, simultaneous powers and stunned requests in 40, and power accents in 03. Code references are render/marks.js 149–301, render/bodies.js 267–292, render/world.js 76–95, render/lead.js 46–61 and 117–168, tuning constants and the drawPress baseline entries.
