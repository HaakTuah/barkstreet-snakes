# Barkstreet Snakes · 29 December 2026 · input and replay

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

## Four proposals to evaluate

Use a separate checkout of `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, tree `540abe9b561eacc56774fbebe7224e378109a5d1`. These are local scripted comparisons for #783 and #843. Each proposal is relative to that base. Leave all earlier variants out of the combined input.

| Apply in this order | What the check distinguishes | Main → combined |
| --- | --- | --- |
| [Watch 4](watch4-output/watch4.patch) | Preserve the old board and final result. Distinguish mouse presses 349 and 350 ms apart, late lifts, canceled touch and pen clicks without an ID. | [22/43 → 43/43](watch4-output/WATCH4.md) |
| [Guide 2](guide2-output/guide.patch) | Holding G or H leaves the book open. Escape closes the book first. A fresh Escape still leaves the offline Friends lobby. | [5/14 → 14/14](guide2-output/README.md) |
| [Replay addition](return2-output/archived.patch) | With the same number of ticks on each path the guest and host agree. Only a sampled tab switch during a quiet takeover changes the next position. | [4/5 → 5/5](return2-output/README.md) across the controller change below |
| [Handback](../2026-12-29-controls/return-output/return.patch) | The pilot keeps its turn until input after a host-observed absence. A switch between samples still releases at the next healthy tick. | [6/9 → 9/9](../2026-12-29-controls/return-output/README.md) |

The combined main tree is `3c967041239b8d015d92fc87c44eddb59a4508e2`. Four paths changed, with 88 additions and 18 deletions. No installed limits or prior assertions changed. The replay addition contains all 35 new lines. Its Git export omits a single space on an empty context line. It produces the identical blob `d990084bc90c737e2b57307922745a290e961d1d`.

On this combination the unchanged shape check against main found no new breach. The original 3,079 entries remain. The rules suite passed 695 checks. Online, records, service worker, markup, unused names and crossings also passed. Keep the [two wrong names in the crossing list](../2026-12-29-bindings/HANDOVER.md) open. Browser scope, real focus, event order and capture, persistent records and live transport remain untested. Two interleaved releases can still make a delayed click without identity ambiguous. No formal sign-off.

## Earlier results to preserve

* The [first Watch option](../2026-12-29-controls/HANDOVER.md) could borrow a canceled touch. [Second](watch2-output/WATCH2.md) rejected a fresh legacy pen click. [Third](watch3-output/WATCH3.md) missed the 349 ms case and introduced four shared names. The fourth keeps the handlers local and reads the run of presses after the mouse handler.
* The [first guide option](guide-output/README.md) let Escape change the screen behind the visible book. Its key handler grew to 81 branches. The revised version shares the shortcut mapping, keeps the open-book decision in the book and respects the existing structure limits.
* The [frame and card comparisons](composition-output/README.md) show the board problem predates #915 and #916. Both were in [step 10](composition-output/STEP10-FINAL.md) when all four changes reached `aceae8786b2cdcb11f7f0b0ed3e1717e6b4aca05`. The unchanged guide test passed 13/14 there. Moving only its setup flag to the round map gave 14/14 with the same assertions. Keep both results. The [earlier 32 cases](composition-output/STEP10-WATCH2.md) did not yet include the legacy pen case.

## Reproduce from the saved text

Copy the evidence subdirectories here and in [the first save](../2026-12-29-controls/) beside a separate source checkout. Combine their two `button-reader-output` directories without overwriting a file. Only in that working copy, remove the final `.txt` from scripts, rename `handoff.cjs` to `return-test.cjs`, and rename `guide-cases.cjs` and `lobby-cases.cjs` to `guide-test.cjs` and `lobby-test.cjs` respectively. Use `archived.patch` wherever the replay note names `replay.patch`. For the step 10 comparison alone, apply [the fixture adjustment](composition-output/round-setup.patch) to a separate copy of `watch.mjs` to make `watch-round.mjs`. Use the guide fixture described in the step 10 note.

Inspect the changes and check each application against the exact input before using it. Run these separately from the source checkout using Node 24.22.3. The replay checks require the test addition.

```sh
cat ../watch-output/watch.mjs ../watch2-output/contacts.mjs ../button-reader-output/legacy-pen.mjs ../watch3-output/boundary.mjs ../button-reader-output/mash.mjs | node --input-type=module
node ../guide2-output/lobby-test.cjs
node ../input-reader-output/lobby.cjs
node ../return-output/return-test.cjs
node ../return2-output/focused.cjs
node ../input-reader-output/equal-ticks.cjs
```

Parent `86ab3bb8cdbf22673e4a6da9896de26f6de6b330`, tree `11791c74c6899c62e056c456a09235b3fa58b1c4`. Verify its [manifest](../2026-12-29-bindings/SHA256SUMS) against SHA-256 `e79428676150d20f12c2bfe74df24617632f3df81212ab422a51057ddf09dd0d`. Check all 2,861 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
