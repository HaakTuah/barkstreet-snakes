# Barkstreet Snakes · 29 December 2026 · Beetle drawing

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

## One #843 option

The [proposal](beetle_draw-output/proposal.patch) separates the beetle's position, wing movement, light and shadow, legs, and shell. It changes one section in render/sprites.js. Keep the [builder's evidence](beetle_draw-output/README.md) with the [independent reading](shell_reader-output/challenge.md). Nothing here changes tracking, repeated ticks or reuse of a cell.

**Keep this option on hold.** The same writable name and three arguments are available after loading. Assignment now happens during script execution. The old declaration was already available at entry. Some tools lose the declaration, including the markup reader's index of values returned from functions. The reader still scans the sinks. A full draw takes five extra calls and extra reads. The proof relies on ordinary look records. No performance, rendering or delivery conclusion.

## What we restored

Use a clean main checkout at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, tree `540abe9b561eacc56774fbebe7224e378109a5d1`, LF and Node 24.22.3. Copy the evidence subdirectories beside the checkout. In the copies remove the final .txt from [trace](beetle_draw-output/trace.mjs.txt), [scope](beetle_draw-output/scope.cjs.txt) and [dispatch](shell_reader-output/dispatch.mjs.txt). Inspect before any run. The patch omits one space on a blank context line. Ordinary Git application works as saved. Restoring that space on line 244 gives SHA-256 `8d89bc7423883005043b45ae09de7b605d00f36f1637aa73609dd02f7b2ae4d9`.

```sh
set -eo pipefail
E=../beetle_draw-output
git show HEAD:render/sprites.js | node "$E/trace.mjs"
git apply --index "$E/proposal.patch"
git diff --cached --check
git write-tree
{
  git show HEAD:render/sprites.js | node "$E/trace.mjs"
  git show HEAD:render/sprites.js | node --expose-internals "$E/scope.cjs"
} | cmp - "$E/result.txt"
git show HEAD:render/sprites.js | node ../shell_reader-output/dispatch.mjs
```

- Standalone tree `60097e5f73e074e86d153fccac61d6bc4e1a92df`. The restored trace and scope matched the [recorded result](beetle_draw-output/result.txt). Across 134 cases the 9,665 ordered events matched. Eight additional controls detected deliberate changes. The script retains 76 top-level names.
- The independent fixture caught a deliberate turn-rate difference. It matched 611 events and three state snapshots on the original and on the proposal with ordinary and strict scripts. The fixture uses six renderer scripts and only the beetle branch of the food loop.
- Adding this patch alone to the [wider lesson rehearsal](../2026-12-29-lessons/HANDOVER.md) at `f530cae81dbaf4145d1c5a4e375575c8f197c513` gave `f92d2c5edc51e38f8dd4b415535d58c7661c341e`. Dispatch matched here too. Crossings, markup, 695 rules, online, records and service worker checks passed locally. These suites do not establish loaded-page behavior.
- The unchanged structure check on the wider tree reported 2,204 functions, 328 imports and 18 unresolved imports. It reported obsolete entries for updateHud and drawBeetle. On the standalone tree only drawBeetle was obsolete. Both checks exited zero. No baseline, contract, selector or test edits to qualify the option.

## Recovery

Parent `1a1fede74a0318f078dbba3c7abf9469b5a2911a`, tree `54a4a312afc9717b022e8260e23b8f95c167104b`. Verify its [manifest](../2026-12-29-november/SHA256SUMS) against SHA-256 `81b94dc1111796e786479280ee89415f8e1cee74090f1a824f57b75646edea8a`. Check all 2,985 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
