# Barkstreet Snakes · 29 December 2026 · The first draw of a tick

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

## #843 · Which cue did the first draw request?

A tick can get just one draw. A check that adds the first draw and the redraw together can pass when a cue starts a draw late. The [third proposal](round_checks3-output/controller.patch) checks the first draw, clears the recorded calls, then requires a quiet redraw. In an isolated copy the [independent reader](round_test_review3-output/challenge.md) delayed all first samples. Ten expected calls disappeared and ten unexpected ones appeared on the redraw. The second proposal had missed this fault.

| Alternative against main | Staged tree | Isolated checks | Deliberately broken copies |
| --- | --- | ---: | --- |
| [First](round_checks-output/report.md) | `84d3f5a8617ae8cde6e9dd1c29a336b41dceeebd` | 24 | [Ten caught](round_test_review-output/challenge.md). Seven escaped, including a second look or drum on one board and danger from other bodies or AI heads. |
| [Second](round_checks2-output/report.md) | `cb2a85a0fb41365f417630fc1fe05d93df39eb34` | 33 | [All 17 caught](round_test_review2-output/challenge.md). The extra delayed sample still escaped. |
| [Third](round_checks3-output/report.md) | `29229e81fa7e16c91ab6afced5ed268271a5708c` | 55 | Caught those 17 and the delayed sample. 22 pairs of draws and 11 danger checks. |

All three ran against unmodified game/round.js. No fault appeared there in the supplied cases. This is a proposal for tests only. Synthetic times and inert interfaces establish calls and values. They cannot tell whether someone hears the warning or can act on it. The initialization of the reviewed controller runs with stand-ins. No actual game, drawing, audio, browser, clock, full suite or hosted run.

## Reproduce

Start from clean main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, tree `540abe9b561eacc56774fbebe7224e378109a5d1`, LF and local Node 24.22.3. Copy the output folders beside the disposable checkout, inspect the probes first and strip just the final .txt from each check.mjs.txt. The reader checks take the unchanged checkout as input. Each reads its sibling proposal. Use one version at a time in separate clean checkouts. For the preferred version, run from the checkout root

```sh
node ../round_test_review3-output/check.mjs
git apply --index --check --whitespace=error ../round_checks3-output/controller.patch
git apply --index ../round_checks3-output/controller.patch
git diff --cached --check
git write-tree
node --check tools/chatter/07-round-sound.js
node -e "const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),ROOT='.',check=require('./tools/ok.js');vm.runInThisContext(fs.readFileSync('tools/chatter/07-round-sound.js','utf8'))"
```

The 109-line file hashes to `f1e4af62811c35b68d55ca0e32f7d91c4c6480a8dbdada0f510ebdec1f05cd01`. The 55 lines of output including the final LF hash to `cbc8baa3c2424389cab9ebf8d681e309d0096dd15649efc884d7c4efe2120718`. All three versions passed the installed structure check separately against the unchanged baseline. It reported 2,191 functions, 329 imports and 18 unresolved imports as before. Keep the existing findings. The chatter test entry uses tools/parts.js for discovery. No selector, loader or gate change. Review the test inventory in docs/developing.md around line 125, full discovery and cost only at an authorised later integration.

## Other controller proposals

The same 55 assertions and output digest held for these local rehearsals. Apply the third test to each indicated starting tree. See the [cue investigation](../2026-12-29-round-cues/HANDOVER.md) for the earlier failed wrapper, revised extraction and deferred score work. Preserve all its cautions. The [round assembly](../2026-12-29-round-results/HANDOVER.md) retains its own outstanding structure findings.

| Starting tree | Result with test |
| --- | --- |
| Nested helper `1507617e03df2fac26303100e19f9764bda99b61` | `9743abaf5abccfbf421402dbc062208ab0b10dab` |
| Danger `58a33778dd26b77caabf4e199bc9a7e16e94a96a` | `d98275ff69f6cb6d78d17aad3deabd0b4807cd29` |
| Nested helper, then test, then danger | `8675a46a04a6c666473ef30055c6dabad8a6667b` |
| Round assembly `4fc059f55ae2f694a4082ab322baf60df8a4a221` | `db852542af28290b6e5a0321ab4a979423b4606a` |

## Recovery

See the [preceding panel work](../2026-12-29-panel-controls/HANDOVER.md) and [guide](../2026-12-29-recovery-guide/HANDOVER.md).

Parent `2f13aadedeb74b5d51378063e4022e8477264d67`, tree `030800b870e85ea1291cf0ba648656b44ce55d3f`. Verify its [manifest](../2026-12-29-panel-controls/SHA256SUMS) against SHA-256 `d20483965221ff4c4776482fc097fb3f926062dd5f528235cb13fbe6c5aa747f`. Check all 3,262 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
