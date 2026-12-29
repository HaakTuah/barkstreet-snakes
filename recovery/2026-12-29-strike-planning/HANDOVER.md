# Barkstreet Snakes · 29 December 2026 · Flag visibility and strike planning

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Rebuild only the land affected by a strike

Use the [narrow proposal](flags_plan2-output/fix.patch) if revisiting #843. The planner needs the realms that lose occupied cells first, then those sharing an edge with the cells that were actually lost. A still-unclaimed target or an old hole cannot pull in a neighbour. Keep the second group from spreading another step. Both groups stay in field order. The [revision](flags_plan2-output/report.md) uses the cleared hole mask for lost cells during this search and completes the predicted holes afterwards. That order matters. The change removes a repeated scan per cut realm, with extra work in some cases including no cuts. No measured speed claim.

## Why the larger proposal stops

Apply the two alternatives separately to main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Both touch render/flags.js only.

| Alternative | Tree | Local structure result |
| --- | --- | --- |
| [First](flags_plan-output/fix.patch) | `86be9cf96af70c41c011c20f120bca648ee9097f` | Failed on new shared declarations besideCut, setFlagPush and fieldBandsOn despite three obsolete listings |
| [Narrow](flags_plan2-output/fix.patch) | `40bac9b03c39a6502de59686ed677d8591d5b79a` | Passed, 2,188 functions and 328 imports, existing baseline retained |

The [first proposal](flags_plan-output/report.md) and [its challenge](flags_reader-output/challenge.md) include flag takeover and band drawing. A fixture removed a still-living occupant and failed on main. The corrected release fixture marks it dead. Keep the conditional empty-frame and stale-identity observations. The revised proposal leaves both areas untouched. No change to scripts, gate or baseline.

## Reproduction

Restore each .mjs.txt outside a source checkout as .mjs under its matching sibling directory. On each candidate based on main, keep HEAD at the base and run `git show HEAD:render/flags.js | node --permission --allow-fs-read=. ../flags_plan2-output/check.mjs` using Node 24.22.3. Use flags_plan-output instead on the first. The earlier checker passed 25 cases, the revised checker 31. Run the matching flags_reader-output or flags_reader2-output checker with Node, with the original patch under its saved path and a clean main copy named flags_reader or flags_reader2 alongside. The first reader passed four groups on each version. The [second reader](flags_reader2-output/challenge.md) passed 17 plans apiece, testing overlaps, seams, order, re-use and limits. With an intentionally invalid alias between live and spare masks, both destroyed the input and they disagreed about selection. Normal allocation separates those buffers. This result depends on that contract.

The [steering hint assembly](../2026-12-29-steering-hint/HANDOVER.md) at `f4fc77abcc3127b95fbda7ae61da8e4d7552a4fa` plus only the narrow patch yields `cbb7a5957a97dac491b381be3528ed3e153c1492`. The 31 flag cases passed there, along with 35 placements, the independent banner cases and 17 focused presses. These probes establish state and calls with inert inputs. They do not show what a player sees during a strike.
