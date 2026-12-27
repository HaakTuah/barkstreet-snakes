# Barkstreet Snakes · recovery guide

[Current handover](HANDOVER.md) · [Local observations](EVIDENCE.md) · [Patch inputs](inputs.tsv) · [Earlier reconstruction](../2026-12-27/README.md)

This snapshot adds **38 separate draft patches** and records five inputs already saved in the preceding snapshot. The game, tests, workflows and deployment files in the checkout are unchanged. Keep recovery branches outside the delivery queue.

## Check before using

1. Verify the independently recorded SHA-256 of [SHA256SUMS](SHA256SUMS) and every listed file from this directory. The [previous manifest](../2026-12-27/SHA256SUMS) has SHA-256 `5f329a9d47bd54213c000453589a943fd66eabc4e0508a14759c100df71e7f27`. It belongs to commit `d10ad5630879d226eb776c96c1c40a7db917e0a8`. Verify that set too.
2. Reconstruct the adjusted comparison in an isolated copy of main `626653aed2edf3842c4e19ae5f5fdf1189582b7c` using steps 00 through 18 of the [original sequence](../2026-12-27/sequence/trees.tsv). Check each resulting Git tree. The adjusted tree is `f4f525102196ac99ebc64e1ecf3f7a56341b2896`. This is the common starting point for the rows here.
3. Choose a row in [inputs.tsv](inputs.tsv). Follow its previous column back to a dash, then take just that chain in forward order. All paths in the patch column are relative to this directory. The five starting patches with a parent directory come from the earlier snapshot. The target column is relative to the project root. Check each patch digest and the exact target bytes before applying. A dash in the input digest means the file must be absent.
4. In the isolated copy check and apply one patch at a time. Verify the output byte count and SHA-256 in that row and confirm all other files stayed unchanged. Offsets are signed line shifts for individual hunks on this input. Only `four-cards` shifts, by five lines after `three-cards`. Check the entire result even if a patch tool accepts an offset. Reverse in the opposite order to recover every input.

The register describes changes to **one file at a time**. Its previous column does not encode relationships between files. Make separate copies for competing options. A matching digest establishes the source text only.

## Choose the right combination

| Question | Relationships between files |
| --- | --- |
| Does text move after a resize or a font load? | `speech-width` measures surviving speech bubbles before placement. `steer-width` updates the separate steering cache. Use each before its own font option. The width-only steering change leaves the same-width case open. `steer-check` expects `steer-width`. Neither sliced steering check exercises the font listeners. |
| Which notices need a new measurement? | Use `font-base`, then `hint-font`, then `all-visible`. Use the expanded `font-check` on top of `font-check-base`. The old test lacks the board binding. Keep the existing placement function and size check. |
| Does the canvas scale follow its CSS size? | `resize-check` needs the loss queries in the combined inputs. Compare before and after the [separate scale change](../2026-12-27/alternatives/scale.patch). No browser was run for this recovery. |
| Where does focus go? | `book-whole` produces exactly the same bytes as `book-clear` → `book-hidden` → `book-default`. Choose one route. The guest default also needs the result preference from `guest` or an equivalent joined result. A deliberate visible secondary choice is distinct. `editor` addresses Enter in the name field. `rename` tests a separate persistence question. |
| Which result should the tests expect? | `guest` → `end-last` and `end-base` → `focus-last` converge byte for byte. Use `expected-guest` after `expected-base` for that preference. Keep the original expectations for unflagged behavior. |
| Which card tests overlap? | `three-cards` already includes `clear-check` and expects the clear and editor changes. `four-cards` adds label checks. These fixtures supply the result and do not construct it or close the guide. `card-handoff` supplies an end during a frame. The desktop mouse and keyboard proposals need separate real checks. |
| Which frame checks can coexist? | `lead-check` extends `speed-check`. `frame-check` constructs its own version of that fixture. Keep the two routes apart. Compare stages with and without `frame-state`. |
| Which lesson checks overlap? | `cue-check` and `loss-check` both extend the end of the same file. The latter also reads the banner detector. `warning-queue` assumes the virtual clock used by the combined input checks. |
| What do the rendering alternatives cover? | `crossing` checks the first repeated cell with or without `cut`. `leaf` covers launch. `origin` and `same-tick` are competing beetle options. Both have limits. The ordinary `beetles` test cannot settle repeated draws during a tick. |

These are draft comparisons. No test is registered, no review is requested and no release or runtime hold changes.
