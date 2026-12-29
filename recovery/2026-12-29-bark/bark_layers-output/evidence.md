# #843 · buildBark candidate

Pinned main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, Node v24.22.3. Only the body of `buildBark` in `render/core.js` changes. Grain details and moss each get a named local drawing step. The outer sequence retains layer setup, canopy, grain, edge shadows, moss and return. Both helpers capture the same context and random stream. The two new local functions and two calls occur per layer build. The cached frame path, callers and shared names are unchanged.

The structure reader counted 139 lines, depth 3 and 23 branches before, 138 lines, depth 1 and 3 branches after. The 46-line grain function has 8 branches and the 54-line moss function has 12. This redistributes all 23 decisions. The outer span includes both helpers and remains above 60 lines. The unchanged shape check passed against the pin with 2,190 functions and 328 imports read. It noted 18 unresolved imports, existing test matches and older baseline coverage. No baseline edit. Syntax and whitespace checks passed. The task reading guide initially could not match the test paths, then succeeded with local Git child processes available.

The isolated recorder ran first on the original, then compared exact event sequences for both versions. It checks hoisting, zero arity, seed selection, layer identity, dimensions, context call order and arguments, state writes, gradient identity and stops, and each seeded random value. Swapping a state write and fill, consuming one extra random draw and replacing the returned object each triggered detection.

| Seed | Scale | Events each | Random values each |
| --- | ---: | ---: | ---: |
| 7, omitted argument | 1 | 58,573 | 29,398 |
| 92, explicit undefined | 0.67 | 49,509 | 25,248 |
| 1 | 2 | 65,595 | 32,569 |
| 2,147,483,645 | 1.25 | 50,999 | 25,923 |
| 0, synthetic boundary | 1 | 34,421 | 19,796 |

To reproduce with the inspected patch applied to a clean copy at the pin, run in Bash with the recorder beside the checkout root files.

```bash
node compare.mjs <(git show HEAD:render/core.js) render/core.js
```

Local evidence only. No real canvas or pixels, application startup, cache execution, performance measurement, gameplay, project suites or simulations. No formal clearance.
