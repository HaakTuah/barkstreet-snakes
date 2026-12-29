# Aim plan review

Stance: adversarial.

Keep the current implementation. Score 7/10 for the candidate in isolation. No product change or approval. All holds remain.

**Blocking, candidate render/bird.js lines 60–125.** The lead reports that the enclosing anonymous function exceeds the shape mark, 66 lines against 60. I verified the length from the patch independently. I did not run that check. The added wrapper also makes the reader follow four local helpers and shared mutable A to reconstruct one decision. Sharing the distance and scale arithmetic and explaining why H0 survives are useful. Neither requires changing the binding of aimPlan or adding 36 lines overall. The original keeps the keys, recheck and initial plan together in 30 lines, with a real cost in dense lines and repeated scale arithmetic. For this choice the smaller version wins. No evidence here supports a new exception or a larger mark.

Rule: core/tasks/code-shape.md, Never worse.

Job: unchecked rule

**Nonblocking, candidate render/bird.js line 60.** A function declaration is callable at script entry. The replacement exposes a var binding and installs its function only after the wrapper runs. Both use the same single shared name. The wrapper reads only the earlier const plan immediately and creates helpers once, leaving the existing beside closure on misses. I see no early caller in scope. index.html lines 354–357 and 368 load perch, plan, drum and then world in that order. The call at baseline render/bird.js line 116 is inside posture. The name remains available to other classic scripts once initialized. The extra load-order constraint has no demonstrated benefit over the existing binding.

Job: unforeseen

## Equivalence and limits

- The candidate retains strict comparisons on strikeAt, spot, prev, pecks, layout, ms, aim and lively. A nonempty last wins over gaze, including gaze zero, then the arrival fallback applies. A different patch mapping to the same spot alone still cannot force a miss. A direction change alone is no new key. The caller still relies on a changed layout revision when the perches change. Layout invalidation upstream was outside this check.
- On a miss both query previous then target perch. Only opposite left and right sides use the previous pose directly. Otherwise the previous pose becomes a hop only beyond distance 1. Both pass the chosen origin's flip into drumChoice. Both preserve the plan and times array used by homePlan, chipsAfter and the world accessors. No new data boundary or changes to tests.
- On a hit the elapsed aim must include the whole hop and time left must strictly exceed departure plus takeoff. The tick is consumed even when the new pose is rejected. A different reference triggers the second strict cutoff. Default Infinity prevents reselection. The candidate keeps subtraction, division, clamping, multiplication and addition grouped in the same order. The two paths still use original H0 for budgeting and leave completed H unchanged.
- **Caution on the design claim.** In “A woodpecker you can believe”, the stated 260 ms minimum cannot be established from this function alone. For invented offsets ending at 500, aim 1530, hop 380 and flight 240, the scaled hop is 380 × (450 / 620). A later accepted raw flight of 540 uses 540 × (450 / 920). Subtract both scaled values and 500 + 120 + 200 from 1530 and about 170.06 ms remain before crouching. Both versions agree. This arithmetic assumes synthetic choices and says nothing about whether such poses can occur together on a real layout. No observed timing, gameplay defect or recommendation to change the rule.

## Evidence

Base 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Reviewed the single hunk of fix.patch, identified by the digest in check.mjs. Git counted 64 additions and 28 deletions. Node 24.22.3 executed only the isolated plan declarations and aim functions against inert call recorders, fake points and invented offsets. All 22 paired calls matched on fields, identity of each reused plan and times array, pose references, and helper calls. Cases include a new tick during the hop, equality at both takeoff bounds, a rejected choice on the same tick, side reversal, the unit distance boundary, changes to each cache key, and reduced offsets. No renderer, runtime, suites, gates or empirical measurements. No inference of visual or integration parity.

Read AGENTS.md, its manifest and imports, other-builders, reviewer, both review guides, SECURITY.md, bugs, cleaning, code-shape, tests and test-writing. Checked the named plan and posture code, the shared scope and API in render/core.js and render/world.js, pose and spot returns in render/bird-perch.js, script order, tuning, and the relevant woodpecker design sections.
