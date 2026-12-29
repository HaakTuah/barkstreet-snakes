# Wet mushroom lesson, structure correction

The earlier candidate a7b97444f6ce10e74251b26aae9833ba2a8eb052 failed the lead’s unchanged structure check. It counted 19 branch points in guestMushroom against a limit of 15. My first manual review missed the excess. All original evidence and holds remain. The lead runs the actual gate separately.

The only incremental change is in game/lessons.js. The guestMushroom method still identifies the learner’s landing, checks the wet deadline and requires matching food, coordinates and power. The new wetPosition method handles a head taking it and a woodpecker moving it or eating it. The event tests and coordinate fallbacks are the same. This adds no global, saved or transmitted field and changes no game rule, control, timer, copy, priority, first crash or death behavior.

Counting the inline callbacks, each logical operator, optional chain, nullish fallback, conditional and if gives 12 possible branch points in 12 lines for guestMushroom and 10 in six lines for wetPosition. There are no nested control blocks. These are manual and text counts on the two methods only.

## Patch verification

The same pinned clone has main 626653aed2edf3842c4e19ae5f5fdf1189582b7c with tree 540abe9b561eacc56774fbebe7224e378109a5d1. Reversing fix.patch restored a7b97444f6ce10e74251b26aae9833ba2a8eb052, with the original whole patch identical byte for byte. Reapplying gave 40ce28d2ad1065ace2c2dcee73861c8f6d53f2db. Reversing whole.patch restored the main tree. Applying again gave 40ce28d2ad1065ace2c2dcee73861c8f6d53f2db. Both new patches matched fresh scoped diffs. Working copy agreement, scoped whitespace and Node syntax passed before and after the split.

## Replay

Use the original teach_wetguest-output/check.mjs from the checkout with Node 24.22.3. No checks or earlier outputs changed. On the incoming candidate the original 20 pairs and all seven companion checks had passed despite the structural failure. The earlier 9fca6951 failure remains recorded in the original report. That tree lost the wet tile reservation on move 12 and missed the guest’s live lesson on 21 in wakeread.

On the corrected candidate all 20 pairs passed. Queue Up then Left after the first bite and Up then Right after move 9. The learner’s shot lands on 12. A blocked slot can open on 16 but earns no first showing on 17. Another player’s simultaneous landing, immediate or next-move consumption, and their strength-five return to the old tile on 24 give no undue credit. The host’s food ownership independently checks the reserved tile. Local and guest screens agree on visible text, personal live text, log and in-memory receipt through both keyboard and touch.

The unchanged companions also passed. Wakeread --fixed covered four unopposed and 24 combined pairs including the urgent injury warning. Aimreply --fixed covered 36 wake and 32 landing pairs, clearstun 14 pairs, quietspend 20 openings, gofruit --fixed 66 paths, warmbank 48 pairs and twomouth --wide 40 paths.

I reread the teaching brief and used the previous AGENTS, core, security, design and gameplay readings in this same clone. The separate knock destination is supported by inspection only. The synthetic board and text boxes, inert recipients, same-step presses and offline gameplay copies cannot establish fit, perception or network behavior. The earlier Go concern and external gaps remain open. No live play, browser, rendering, AI play, audio, real storage, network play, studies, timing measurements, dependencies, project suites, gates, commits, delegation or publication.
