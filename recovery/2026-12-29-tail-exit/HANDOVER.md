# Barkstreet Snakes · 29 December 2026 · An escape that keeps all eleven segments

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## A pocket with a longer way out

On the fixed 24 by 24 board a turn on tick 1 leaves an eleven-segment human at (3,3), facing east with a plain flash ready. The lesson can advise a dash through the tail. North, north, east, south, south, east, east reaches (6,3) intact. A flash and one move east reach the same cell sooner with only seven segments. This is evidence for a choice of speed versus length. The condition for teaching the move misclassifies a coil the player can leave without shedding length.

The [small example](pocket_tip-output/report.md) lists the body and five holes. The [independent full-size check](pocket_path-output/challenge.md) includes the predecessor and the lesson gate. The first visit to (4,3) tries the crossing on move two. The tail clears (5,3) on move five, in time for the long path on move six. A shortest-distance search keeping only that first visit misses the detour. A stationary wait would invent an action.

The [#843 simplification](pocket_tip-output/fix.patch) replaces a separate queue and counter with insertion order and size. It preserves the issue. Keep any change to eligibility separate. The isolated lesson condition matched on both versions only when notices were available under the stated controls. Availability, first use and display were simulated. No conclusion about delivery through the full lesson flow, natural occurrence or which choice a person would prefer.

## Verification

I repeated ten fixed cases per side and the independent rules and lesson check with Node 24.22.3 from pinned main. Both predicates were true and the two exits matched. Use a disposable checkout and sibling copies with just the added .txt suffix removed. The scripts compare both sides from the original text and patch. Follow the exact input lines in each note. The cleanup alone on main, tree `fc10b697e3473eab9fc26b00e44b92e0eef0ee40`, passed syntax, whitespace, reverse and unchanged structure checks at 2,188 functions and 328 imports, 3,079 still listed. No suite or adoption.
