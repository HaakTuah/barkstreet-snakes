# Barkstreet Snakes · 27 December 2026 draft sources

These files preserve draft differences for later comparison. All of the game and its checks remain at the parent revision. **Keep this branch out of the delivery queue.** Nothing here changes a review, run, release or safety decision. Start any later implementation from its own verified base and check the current instructions first.

## Reconstructing the comparisons

1. Verify the independently recorded SHA-256 digest of [SHA256SUMS](SHA256SUMS), then check the files listed in it from this directory. Its paths are relative to this directory. It omits itself.
2. The twelve [source revisions](heads.tsv) identify the draft inputs. The [ordered differences](sequence/trees.tsv) are sufficient for reconstruction starting from commit `626653aed2edf3842c4e19ae5f5fdf1189582b7c` with tree `540abe9b561eacc56774fbebe7224e378109a5d1`. Use a separate clean copy of that commit without this directory. Tree IDs identify complete file sets. They need not be commits available for checkout.
3. In numeric order, compare each row’s input tree, check and apply its text patch with ordinary Git context matching, then compare the resulting tree. Use LF and preserve file modes. Stop on a mismatch. The original patches keep their own index lines and line numbers. They are intended for ordinary text application in the isolated copy, without an index or a three-way merge. For instance, the second startup hunk in step 18 starts one line later here. Compare the entire output tree even when Git accepts an offset.

| Steps | What the comparison contains |
| --- | --- |
| 00 | #901 guide assertions, #914 banner fit and #878 wording after #891. This includes the crash guide and the input test entry and section seven. |
| 01–08 | #907 land and the rest of the #783 step 4 sequence. Keep the #891 countdown calls. The two shipping callers supply a fifth argument for chosen rivals. The four-argument debug call still differs. |
| 09–11 | #915 frame, #916 card and #917 rival notes. Keep both scope calls and inspect the exact baseline changes separately. |
| 12 | Remaining combined differences from #909, #912, #913, #918 and #885. The phone test keeps both groups of name checks. The first notice is the loader line. This is the unadjusted comparison at `8b970c8c8972b6d28d304b821da3f2986311c1ba`. |
| 13–14 | The guest fixture base followed by the extension. The extension needs the base. |
| 15–16 | A test for a warning that moves while faded, then credit for elapsed reading time on this version of the controller. |
| 17–18 | Startup control test, then the saved mute-state proposal. Keep the inline script and its content hash together. This reaches the adjusted comparison at `f4f525102196ac99ebc64e1ecf3f7a56341b2896`. |

## Separate options

Each row in [alternatives](alternatives/trees.tsv) names its own starting tree. The warning base adds #913 and #918 to step 00. Use the timing patch appropriate to the input, once only. The notice-order comparison moves both warning lines above the loader line. Choosing which message appears first affects returning players. The font and board-scale tests address different reasons text can move. The latter requires both the label and loss queries for its full comparison. The phone Close test checks button identity.

[Controller choices](choices/trees.tsv) are independent experiments for #843. Each tree column shows just that one edit on the indicated comparison. A lower count of long functions can come at the cost of more helpers and more work per frame. Retain the original HUD and banner declarations. The combined #914 and #917 placement function still exceeds the existing limit. Keep that check binding. No single change to adopt all nineteen is proposed.

[Candidate tests](checks/inputs.tsv) name the resulting files and hashes. Apply the HUD test before [its reuse update](checks/hud-reuse.patch). The recorded digest is for the updated version. Loading the first three modules runs their checks. The others require an explicit call to their export when imported. Check the exact source selections on the intended tree before relying on a test. The caption and cause tests can be considered independently of the controller edits. The banner paths test requires the later warning controller.

These are proposals. No new test is registered by storing its difference here. Check coverage, costs and readability before choosing which tests to maintain. The isolated controller checks leave real layout, keyboard focus, timing and play open. A combined tree does not settle the order of delivery, earlier stopped checks or independent review.
