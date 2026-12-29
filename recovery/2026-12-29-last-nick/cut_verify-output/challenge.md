# Independent challenge of the cut warning

Keep the simplification for later integration. No new warning defect emerged. All holds remain.

For ordinary game data, a hole or a current target is precisely the complement of a remaining nick. The candidate keeps the hole check first and evaluates both decisions against the same target set. Moving the empty-target return above the plan would lose the last nick before aim. The proposal leaves it below the plan. Its second return keeps the non-fight mark out of the red fight path. This assumes stable target and zone fields during a call.

The candidate report's progress statement needs a qualification. Only fights reach the check inside drawCut. The island path also asks for progress inside rimIsles (base render/cut.js lines 59–66). The supplied comparison stops at that helper. Equal calls alone cannot establish continuity.

## Fixed visual question

With reduced motion on, can a player still distinguish the three safe top-edge cells from a falling crumb when the last nick becomes a target, even though the board-facing side has no pale line? In particular, does the mark supply the solid rim as soon as the plan stops supplying it?

Use a synthetic seven-column board, numbered from zero across rows. The island is 1, 2, 3. The crumb is 16. The cut is 0, 4, 8, 9, 10. Start with holes 0, 4, 8, 10, 15, 17, 23. Keep the plan fixed to isolate its guards.

- Before aim, no target. One nick at 9 gets two strokes, the island gets a solid rim at 0.65 and only 16 goes to the wash. By inspection, edgePath excludes the top board boundary and internal seams, leaving the two ends and three lower sides toward the gap or mark.
- During aim, target 9. The plan emits none of those warnings. If the strike predicts 1, 2, 3 and progress is zero, it requests a rim at 0.7. At negative progress with that same prediction, or zero progress with an empty prediction, there is no rim request. Both versions behave this way.
- After impact, clear the target and add 9 and 16 to the holes. No plan or strike warning remains here. The three island cells remain outside the holes.

The first two paths depend on different predictions. A missing rim at the handoff would matter if the negative or empty case occurs while the island needs warning. These inputs establish the condition only. The source in scope cannot establish its reachability, how reduced motion sets progress, how the falling mark replaces the wash, or what a player sees. No bug established.

## Evidence

Node 24.22.3 passed eight independent expectations per version. In addition to the five states above, a missing bird did nothing and a fight stayed quiet below zero then requested its five cells, ring and four ticks at zero. Only the isolated drawCut and rimIsles decisions ran with inert helpers and paint recorders. No display, real state, suites or gates ran.

From the review clone with the candidate patch applied only in the working tree, run `git cat-file blob :render/cut.js | node ../cut_verify-output/check.mjs`.

Read AGENTS and imports, other-builders, both review guides, SECURITY, bugs, cleaning, tests, test-writing, code-shape, the relevant design index and current sections in 02 and 38, render/cut.js, shape defaults and drawCut entries, plus the proposed patch, report and recorder. The global drawCut entry is distinct from the 34-line function entry at depth 2 with 16 branches. No baseline change assessed by a gate.
