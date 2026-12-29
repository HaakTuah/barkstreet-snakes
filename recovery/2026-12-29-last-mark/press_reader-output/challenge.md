# Stunned steering mark review

The proposed cleanup preserves the existing edge behaviour. No blocker found in the two declarations. A visible placement fix would be a separate change. All holds remain.

## Can a stunned mark cross the edge?

Yes in the drawing equations, conditional on an outward crash vector reaching the drawing step. Take a surviving top-row crash facing up with the neck below, no wrap, correction or other displacement. A right turn is clear of the neck. With motion enabled, a nonzero crash start and unit upward impact, render/looks.js lines 466–506 give the drawn head height in cells as 0.5 − 0.34 sin(πh) for normalized lunge phase h. It crosses 0.25 twice, about 68.37 and 191.63 ms into the 260 ms lunge. Four stun ticks at even the 90 ms minimum can accommodate this. Those are equation values. Neither the vector assignment nor actual frame delivery is established here. A correction in render/lead.js refix could shift the result. Reduced motion suppresses this lunge. Wobble changes angle.

At 0.25, both chevron types cross the parallel edge by 0.035 in outer ink alone. At peak lunge, y = 0.16, the tip clamp still does nothing sideways. Chevron ink and accent extend 0.125 and 0.085 beyond the board. Even the jump bending toward that edge reaches beyond by 0.075 and 0.035 at its quadratic midpoint. A lunge need only take the head below 0.285 for chevron ink to cross. The exact quarter crossing need never be sampled. No display clipping, hardware behaviour or actual frame has been observed.

## Proposal

In render/marks.js lines 250–299 the viewer, life, inclusive stun, animation count and accepted direction guards stay intact. The restart estimate retains the tick gap and fallback. Only simultaneous arming probes hops, before starsOff, keeping potential step, landing and pip writes ordered. A successful probe selects jump. A lone jump needs no probe. The plain turn takes the first chevron with zero offset. Both power paths, signed star avoidance, clamp, round strokes and inventory selection after ink agree. Stars depend on the fixed cell for their side and the drawn point for their position (render/bodies.js lines 267–292). The mark follows floaters and precedes flash and woodpecker (render/world.js lines 76–95). Later drawing may cover it.

Node 24.22.3 check.mjs compared ten fixed traces with inert helpers, including both probe results, boundary tick and guard exits. The pinned declarations and patch were compared in memory. Arithmetic passed for both crossings and the peak. The drawPress baseline lists 22 lines, depth 1 and 19 branches. No shape result or release approval follows.

Readings included AGENTS and its imports, other-builders, both review guides, SECURITY, bugs, cleaning, tests, test-writing and code-shape, current design passages in 03, 40, 41 and 42, the specified render excerpts, tuning constants, drawPress baseline entries and the proposal report, patch and helper.
