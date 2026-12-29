# Optional replacement of a retired hunger warning

Use this variant **instead of** the first waiting patch, after the revised hunger patch on the requested main. No clearance. Both patches and checks were local. The original evidence and limits in `../waiting-output/review.md` remain applicable.

- The queue owns admission, retirement and expiry. A private scope shares the strict age comparison with dequeue. Returning the existing two functions to top-level `var` bindings preserves their availability on the page's global object. They are assigned during script loading. No code uses them before assignment. In the synthetic script context the own property names match the original and both helpers are inaccessible from outside the scope.
- Only a fresh warning requests replacement. Its saved options carry the same retirement identity check used by validity. The request flag stays outside those options so wake replay has the original behavior. At exactly three lessons, only a permanently retired warning unpaired with a following rule may make room. No `still` predicate is sampled on admission. The new entry goes last, with its own timestamp. The debug fate is recorded at reclamation.
- Installed structural check against pinned main passed, 2191 functions and 328 imports read. It noted 18 unresolved imports and older baseline coverage for raw inputs and test skips. No marks, controls, tests or baselines changed. It needed Git subprocess access. Both scripts passed syntax checks and the diff passed whitespace checks. Other suites, games and browser checks were outside scope.
- Both synthetic probes passed. In the wind case the new warning shows at 3740 ms. In the independent lean opener, Charged keeps 6980 ms, hunger changes from dropped to shown at 12220 ms, aged 5648 ms. Existing queue timings held in the guards. The admitted warning still occupies screen time. Later arrivals can wait longer, and a late warning can still expire. Accept that tradeoff or retain hunger alone. No estimate of frequency.

## Reproduction

After both stop checks, from the unchanged private clone with Node 24.22.3. The stream only redirects the patch path and adds a few queue controls.

```bash
set -o pipefail
{ sed 's|../waiting-output/waiting.patch|../waiting2-output/waiting.patch|g' ../waiting-output/waiting.mjs; cat ../waiting2-output/controls.js; } | node --input-type=module -
node ../queue_reader-output/warning.mjs ../hunger2-output/hunger.patch
node ../queue_reader-output/warning.mjs ../hunger2-output/hunger.patch ../waiting2-output/waiting.patch
```

For the structural check apply hunger and this variant separately, in that order. Run the installed shape script from the private clone with SHAPE_BASE set to the pinned main. Reverse separately with `git apply --reverse ../waiting2-output/waiting.patch`, then `git apply --reverse ../hunger2-output/hunger.patch`. Reversal verified, no private clone changes remain.
