# Barkstreet Snakes · 29 December 2026 · A held jump at the edge

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

## Keep both proposals on hold

At (23,0) a five-segment snake faces right with an upward turn queued. The open northbound entry leads onto a hole at (23,23). A stationary touch still down at the 80 ms timer leaves no pending jump or predicted landing. The snake crashes and loses two segments. Lift at 79 ms or press Space and the predicted ring is at (23,22). Space crosses in the air and lands there. The [corner case](touch_crossing-output/report.md) separates a through route from another entry at the same corner.

The problem is the decision to send the request. The prediction can already follow that opening when asked. **A false request can also cost control.** A thumb left on the glass can turn the next deliberate tap into a forced jump over clear ground. Passing the positive jump case alone is insufficient.

| Alternative | Benefit | Why it stops |
| --- | --- | --- |
| [Look through the portal](touch_crossing-output/fix.patch) | Restored the early request. Excluded a departing tip and an unlit warning on the new path. | [First review](touch_reader-output/challenge.md). A second turn, an expiring fire or a departing body can invalidate the path before use. A closing entry can cause a fizzle. The structure check rejected 28 branch points in hurdleAhead. |
| [Only the next move](touch_crossing2-output/fix.patch) | Handles the corner and last open step. The second turn, approaching closure and earlier clearing cases no longer prime the jump. Structure check passed. | [Second review](touch_reader2-output/challenge.md). Hunger or a mushroom can shorten a body before the step, freeing the exit. A guest can see the old heading when the host already has a turn. In all three examples the next tap can still force a jump. |

The second proposal deliberately leaves the two earlier approach cases open. It can miss a grounded neck of a flier. On four consecutive holes the request fizzles, then the snake crashes. Neither version promises a legal landing. On the controlled boards with no landing, no hidden request remained after that hit. Preserve the timing and retraction of a swipe, the resting thumb, the second intentional press, the distinct lesson caller and the unchanged personal wrap path. Keep the existing [cancellation](../2026-12-29-cancellation/HANDOVER.md) and [release](../2026-12-29-release-controls/HANDOVER.md) proposals separate.

## Reproduce and distinguish the checks

Use clean disposable checkouts at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, tree `540abe9b561eacc56774fbebe7224e378109a5d1`, LF and local Node 24.22.3. Copy all four output folders beside each checkout and remove only the final .txt from their check.cjs.txt files after inspecting them. Run the matching writer and reader on unmodified main, then apply **one** patch per checkout. Run each command separately. Expected failures are part of the evidence.

For the first version, run the probes in touch_crossing-output and touch_reader-output. The first writer passed 17 of 26 on main and 26 with the change. The first reader exits 1 on both. With just that patch, the tree must be `43287ad8802554ade77c5fb7d5da7047427549f1`.

For the second version, first check the base

```sh
node ../touch_crossing2-output/check.cjs
node ../touch_reader2-output/check.cjs
```

Both finish with exit 1. Then in the clean copy run

```sh
git apply --index --check ../touch_crossing2-output/fix.patch
git apply --index ../touch_crossing2-output/fix.patch
git diff --cached --check
git write-tree
node --check game/banners.js
node ../touch_crossing2-output/check.cjs
node ../touch_reader2-output/check.cjs
```

Require `3259b8c6d6bfe8b452edfc8dcd12d2b98f28b9e2`. The [second writer](touch_crossing2-output/report.md) passed 46 of 46 on this revision versus 36 on main and 35 on the first. The reader still exits 1 for the new counterexamples. The changed game/banners.js hashes to `4db4fd3a4c86b5e537593fa281ec4b3eb0719b39c860ec0cda2b687136b417c8`. There were 2,190 functions and 328 imports in the passing structure check. The 18 unresolved imports were still noted.

An added writer diagnostic initially stopped because bridgeFor was missing. It now loads the actual bridge helpers and has a dedicated fallback assertion. The first reader's mock lacked Engine.leapIn for revision two. Use the second reader for that version. All reported final comparisons completed with the corrected harnesses. No full game or real input, drawing, network play, suite or browser. Controlled events and clocks demonstrate the effect of a particular order only.

## Next decision

Require an intentional press to remain a first press when the obstacle clears. Check the first safe action, including later taps, after both a real jump and a false alarm. Keep uncertainty over an online heading separate from immediate solo input. The [player guide](../2026-12-29-player-guide/HANDOVER.md) links earlier evidence. The [contested landing](../2026-12-29-contested-landing/HANDOVER.md) concerns a different decision after takeoff.

## Recovery

See the [previous handover](../2026-12-29-contested-landing/HANDOVER.md) and the [guide](../2026-12-29-recovery-guide/HANDOVER.md).

Parent `af4476a7b02ea8cddb85c5b115aac1d4754a2597`, tree `18ab03dc5620a5838f980ee2261c84ad671c9b3b`. Verify its [manifest](../2026-12-29-contested-landing/SHA256SUMS) against SHA-256 `ceb44e1c2b41c3f41191a8336561faf3be8b6d9f2c841c4a170ce4905283dc6d`. Check all 3,325 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
