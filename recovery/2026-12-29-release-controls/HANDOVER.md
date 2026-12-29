# Barkstreet Snakes · 29 December 2026 · Releasing a held jump

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

## Keep the findings separate

On main, [the first controller check](power_release-output/README.md) lost releases in the quiet beat when resuming a solo round. Mouse release could also be lost on the nap card or when lifting the left button first in a chord. The controller can receive a press that the engine would refuse. The [first proposal](power_release-output/power-release.patch) passed 21 simple cases but let such a press take over a real hold. The [independent refusal check](release_reader-output/README.md) blocks that proposal.

Both [revisions](power_release2-output/README.md) preserve release after the refused press. Their handling of **two accepted presses** differs. Only the latest owns release in the minimal option. In the guarded option either may release the waiting jump. Keep the product decision open. Neither changes which press the engine accepts or when a charge is spent.

**Keep both on hold.** The [second challenge](release_reader2-output/README.md) supplied 143 cases per controller. Mouse cancellation without blur can leave a marker that permits an unrelated click to release a hold. A delayed callback from an earlier board can also request a new jump in the supplied sequence. The running and paused paths already have inconsistent behavior with several active controls. No claim of physical reachability, real flight, landing distance or multiplayer behavior. These scripts use stand-ins. No engine or browser run.

## Verified inputs and results

Use clean main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, tree `540abe9b561eacc56774fbebe7224e378109a5d1`, Node 24.22.3 and LF. Each patch stands alone on main. Each changes only game/input.js. No edits to tests, selectors or baselines. Ordinary Git application works with the one omitted space on a blank context line in each patch.

| Option | Applied tree | Blank context line |
| --- | --- | ---: |
| First, blocked | `08174b8645573d9707b27ce83b1ce4e456faca88` | 39 |
| [Minimal](power_release2-output/minimal.patch) | `b8f7f194f0679deaa062a5ebeb575650a0aa33d4` | 39 |
| [Guarded](power_release2-output/guarded.patch) | `b1130e09b2c74f93c38d701084d69d31d23a95a6` | 44 |

Copy the four evidence subdirectories beside a fresh disposable checkout. Remove the last .txt from each check.mjs.txt in the copies. Read all four fixtures, both stages of the generated input checks and the selected controller source before any use. Run from that checkout with Bash. The generated scripts must receive the exact inputs in the table. The reader checks reject the wrong input by hash.

```sh
set -eo pipefail
E=$PWD/..
test -z "$(git status --porcelain)"
node "$E/power_release-output/check.mjs" | node --input-type=module - before
for v in first minimal guarded
do
  p="$E/power_release2-output/$v.patch"
  reader="$E/release_reader2-output"
  if test "$v" = first
  then
    p="$E/power_release-output/power-release.patch"
    reader="$E/release_reader-output"
  fi
  git apply --index "$p"
  git diff --cached --check
  git write-tree
  node "$E/power_release-output/check.mjs" | node --input-type=module - fixed
  cp game/input.js "$E/$v.js"
  git apply --index --reverse "$p"
  test -z "$(git status --porcelain)"
  node "$E/power_release2-output/check.mjs" "$v" < "$E/$v.js" | node --input-type=module
  node "$reader/check.mjs" < "$E/$v.js" | node --input-type=module
done
```

The restored scripts matched all three predictions. The second builder check compares 47 hold cases and six controls at a time. The first independent challenge covers 30 per version. The second covers 143, including failures. Passing a characterization does not resolve its findings.

## Integration boundary

The two revision checks against the unchanged structural limits both exited zero. Adding the minimal option to the [wider bark rehearsal](../2026-12-29-bark/HANDOVER.md) at `1ea729d72ff1757dab987421bead3b3be99d9acf` gave `0e7d21df9e99f001bfa9bef902f1c8f7a81d7de9`. Simple release checks and the second builder's comparison agreed with the standalone option. The 695 rules, online, records and service worker suites passed locally. The structural check read 2,207 functions and 328 imports with 18 unresolved imports. The two older obsolete entries remain.

Neither revision applies directly to the [earlier round combination](../2026-12-29-rounds/HANDOVER.md) at `0eb761c175dc26f2149529c333bbb2c4c8831304`. Keep its separate keyboard guards and the change to where round state lives. Any adapted proposal needs its own evidence.

## Recovery

Parent `8484e40b36c3c0690d3788a27911832ddbe02445`, tree `12d122108cc30e1bf9871a90c66b2ee71df54442`. Verify its [manifest](../2026-12-29-bark/SHA256SUMS) against SHA-256 `f44ec5f189f8a495dd1fa81e6e8e4c2b5242093d9b2d07226274a7281a4fd0b9`. Check all 3,008 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
