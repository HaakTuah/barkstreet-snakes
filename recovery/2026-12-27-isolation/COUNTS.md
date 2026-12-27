# What counts as a test in Barkstreet

At `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, the installed shape configuration assigns **all 339 source files** to 12 systems. The 132 local scripts named in the page use **zero recognized imports**. Tooling accounts for all 328, including 86 in the current test set. The reader reports 18 unresolved import occurrences. A zero on a browser script says nothing about which other scripts it needs.

## Two readings of the same files

Six launchers assemble shared JavaScript parts from `tools/chatter`, `input`, `layout`, `render`, `rules` and `ui` under `tools/`. The current selectors recognize those launchers. Adding just the 92 immediate JS children to the test set in memory changes which rules apply.

| Measure | Main | Test parts also classified as tests |
| --- | ---: | ---: |
| Source files read | 339 | 339 |
| Test paths | 20 | 112 |
| Functions counted outside tests | 2,188 | 1,888 |
| Import occurrences, including tests | 328 | 328 |
| Sum used in the denominator | 2,516 | 2,216 |
| Entries in the unchanged baseline | 3,079 | 3,079 |
| Listed entries per 100 functions and imports | 122.4 | 138.9 |
| Current global-name findings | 2,869 | 2,407 |
| Current function findings | 201 | 193 |
| Tests reaching a clock | 4 | 5 |
| Tests reaching a process | 3 | 4 |

The dated 26 December wording in #843 used 2,498 as the denominator. The numerator counts several kinds of entries, including globals. A function and its global name can each have an entry. **The ratio is a density.** No fraction of functions in breach follows from it. The 300 newly excluded functions and 19 still-counted imports belong to the 92 parts. Reclassification alone repairs no code.

Of 462 disappearing global entries, 461 are inside the parts. The last one is for `step` in `engine/step.js:25`. The game step is in a page script loaded at `index.html:305`. The frame-distance helper in `tools/render/01-flash.js:43` lives inside the async function assembled by `tools/parts.js:34` and invoked via `tools/render-test.js:158`. The shared-name reader puts those declarations together. They execute in different scopes. The earlier reference to `E.step` in the test has a different purpose.

The measurement also loses eight marked functions and exposes two previously unlisted calls.

- `tools/chatter/01-playing-every-voice.js:22` supplies `Date.now()` for a performance clock. Preserve the simulated timing and seeded checks when considering a supplied clock.
- `tools/rules/99-fork-moves.js:5` starts a separate process and checks its JSON result. The following in-process case omits the forced option and discards the output. It cannot replace that assertion without additional work.

**Keep the runnable selectors and current baseline.** Shared parts can need earlier declarations or an enclosing async function. Invoking one alone can fail before a regression assertion. A new selector can also change selection and mutation coverage. Treat the two real calls as separate test-design questions. Preserve the primary checks while considering a supplemental check on the assembled suites.

## How to compare

In an isolated clean checkout with the installed release-11 readers and an approved local runtime, use the manifest default `checks/shape.json`. Read `standing(config)` with the installed shape files reader. Verify the core copy is excluded, the two project manifests are included, all 339 code files resolve to a system and no grammar is missing. Evaluate `survey(texts, config, tests)` from `core/scripts/shape-survey.mjs`. Compare again with a new Set containing the same tests plus those six directories’ direct JS children. Keep the texts identical and retain the existing listed count for each ratio. Compare keys by kind. Never write the baseline for this measurement.

These figures come from the installed selection and import reader with the installed parser in process, counting its functions and applying the same marked-function and test-reach logic separately. The comparison covered these quantities only. It omitted raw-input rules, skipped-test detection, comment marks and rules-clock enforcement. No application code, test suite, formal verdict or baseline update was part of this reading.

## Matching the aggregate file

[The aggregate](survey.json) keeps counts for both populations. The `systems` section uses main membership. In each sample, `selectedKeys` is the SHA-256 of the unique finding identifiers from the limited survey and the separate marked-function and test-reach passes together. Use JavaScript’s default string order on the complete identifiers, join with LF, append one final LF and encode as UTF-8. No JSON quoting, object values or counts enter this digest. Group the same identifiers by the part before the first colon for `selectedFindings`. These are measured findings. The unchanged listed map supplies the numerator separately.
