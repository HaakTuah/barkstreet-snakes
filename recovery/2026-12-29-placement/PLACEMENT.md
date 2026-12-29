# #843 banner placement comparison

Use exactly one of the three slot patches, at its own input. Each changes only game/toasts.js. This is source evidence for a proposed integration, with no revision to a review, baseline, selector or test. It does not authorise delivery.

## Source identity

Base 626653aed2edf3842c4e19ae5f5fdf1189582b7c, tree 540abe9b561eacc56774fbebe7224e378109a5d1, game/toasts.js blob 12f6eb72f3b514a3c6d1d9a2384921cd0fa7a041. The 27 December archive heads.tsv lists #914 0c6666c2365c1436f3abcb5ed47d1ac1aad65379, #917 2bfc382de1af9bcf43d6ed7d3d8868eaaa66dace, #918 5fdd6ad642bbc6ec61a81a109010b5f584ec34cc.

Only sequence/00-foundation.patch, 11-notes.patch, 12-other-heads.patch and 16-fade.patch touch game/toasts.js through 16. In a separate main copy, check then apply those in order through the desired step with git apply --include=game/toasts.js, leaving unrelated sources and every check at main. The 00 intermediate is 32b4eba59822f8bab3a7a05a0c146e430720c961. Compare git hash-object game/toasts.js with the relevant column. Tree IDs here identify the archive inputs in sequence/trees.tsv. These narrow reproductions verified the file blobs only. They do not claim a whole archived build.

| Step | Recorded input project at end of step | Toast blob before | Toast blob with corresponding slot patch |
|---|---|---|---|
| 11 | 47f77bc68f9d35a67f2b97d316ee3dc09a1a1fbd | c65ed956feba4abfa5a4cb83db9488b101b143fd | c375fbe09aa8d599cbafab3c8cc50873f0777163 |
| 12 | 8b970c8c8972b6d28d304b821da3f2986311c1ba | c079dc7bd0ea8006d5b49371fd305e37bdb37c87 | 3dce89afaf89f0e6b192aa715fd04161afb9589e |
| 16 | a318e76107704b225a68ba1fa8c84c31e0bc0165 | 09d96f3f3e036636544b3d41dcd606481d41b14f | 9217ae82779fd8deee49d42abddb22b4ceca6c3b |

All three patches passed forward application and reverse checks. Later archived patches crossing the same lines need reconciliation if integrating earlier. Do not stack the different versions of this proposal or apply the separate choices/placement.patch blindly. That experiment's context targets the old fade guard.

## Why separate these responsibilities

One board slot represents both occupied and absent cases. The empty string and low still select the top or foot. Null means the banner lives outside the board, whether in the header, beside the frame or below the speed buttons. A move resets faded and fresh state as before. The fade loop skips null after checking whether a lesson has expired. It reads no extra layout. The two real SLOTS still form the only choices on the board.

The existing shared lexical name toastAbove changes from mutable Boolean to a const function accepting the measured title band. It handles only single-line header fitting. It is a new callable in the lexical environment and cannot serve as the old Boolean. If preserving that internal type is required, decline this candidate. It adds no global name, window or function property. The declaration function placeToast() and its ownership of words, note geometry and relocation stay intact. The title helper is initialized before event registration. No fit work runs on startup. The same DOM, CSS and clock reads occur at the same points in the synthetic samples. The calculation of off-board status now uses the slot instead of synchronizing two pieces of shared state.

No other shipping code or current test referenced either state identifier. The separate saved alternatives/warning-test.patch seeds toastAbove false and supplies a real board slot. It reads the fade body and checks the two board slots. It never tests an off-board banner or calls the new helper. Archived options that match the old guard or reset lines require fresh context. No archived test was edited. The extra offboard control covers this gap locally.

## Costs and evidence

| Step | placeToast lines, depth, branches before | after | toastAbove after | synthetic events matched |
|---|---|---|---|---|
| 11 | 67, 1, 11 | 35, 1, 10 | 35, 1, 2 | 278 |
| 12 | 68, 1, 11 | 35, 1, 10 | 36, 1, 2 | 286 |
| 16 | 69, 1, 12 | 36, 1, 11 | 36, 1, 2 | 284 |

The locked core JavaScript reader sees one more function, with every other function's lines, depth and branches unchanged. At 16 the patch adds 14 lines and removes 9. There is one function created at script evaluation, one extra call per header fit and one slot selection on relocation. No new closure per frame or note and no new options object. The original shape check against main with only the step 16 toast source and its slot patch passed, 2192 functions and 328 imports, 3079 baseline entries, 18 unresolved imports reported. An earlier run correctly rejected six temporary mutation files in the working directory. These were moved outside the checkout before measuring the intended change. No change to the reader or baseline.

Run the following with the matching before and after game/toasts.js source files, changing 16 to 11 or 12 for the other steps. Node v24.22.3. The synthetic traces record DOM reads and writes, text, CSS, timer requests and a supplied clock. No browser or live timer.

    node controls.mjs BEFORE AFTER 16
    node offboard.mjs BEFORE AFTER

These exercised exact and just-missed clearance below the buttons, :has support, 104 px and 420 px side bounds, clipping and height, 90 versus 90.01 units of title text at 90 available, short fallback, repeated notes, return to interrupted full and phone text, and the distinct 350 ms credit at 16. Off-board frames skipped the supplied snakes, resumed a low slot on return, then cleared it on leaving. Frozen options kept identity and an unrelated getter was never read. Seven separate step 16 mutations failed as expected. They made foot clearance strict, made the side minimum strict, made text fit strict, removed elapsed credit, forced the ordinary board, reduced side height clearance by one pixel, or cleared the off-board sentinel. These probes do not test actual fonts, keyboard Tab order or focus, rendering, physical timing, simultaneous browser events or gameplay. Held checks remain open.

## Rejected private alternative

rejected-options.patch moved noteHome inside showToast and installed a per-note resolver by copying the options. It preserved 278, 286 and 284 synthetic events and the step 16 projection passed shape, but a frozen note option with an enumerable unrelated getter went from zero reads to one, and the controller no longer held the caller's object. offboard.mjs rejects that identity change. The shipping tag call omits options, but game/screen.js also permits debug banners with caller options. Reusing the caller's own object by adding a field would break frozen input. The original notes already allow a later retry, resize or replacement, so callback lifetime matters. The slot proposal does not touch that flow.
