# Independent recovery reading

Reviewed the 32 additions through `a018b571` against main `626653ae`. Paths below are relative to `recovery/`. Keep every prior hold and failure. This reading grants no clearance.

## Findings

1. **Missing check inputs can look like success.** In `2026-12-29-controls/HANDOVER.md` lines 14–20 and `2026-12-29-interactions/HANDOVER.md` lines 28–38, the pipelines concatenate two and five scripts respectively. A reader who copied the evidence but missed stripping the suffix can send empty input to Node. In a default shell, Node can exit zero on that empty module even though the file reader failed. A missing final fragment can also leave only the earlier checks. Block reliance on a zero exit alone. Require Bash with pipefail, verify each working filename before piping, check both statuses and require the full expected case counts. Keep the expected failures separate.
2. **The latest handover misses the index chain.** From `2026-12-29-conditional-counts/HANDOVER.md` lines 7–9 and 42, direct local links between handovers and indexes reach only two of the 32 handovers, including the starting one. The parent link goes to a checksum list. Beginning instead with `2026-12-29-offline-rank/HANDOVER.md` reaches all 31 predecessors and both indexes. In the next recovery note link both of these handovers directly, or give a single directory of the five saves after the last index. The files themselves are present.
3. **Clarify the working directory.** In `2026-12-29-display/HANDOVER.md` lines 22, 28 and 38, a relative scripts path set from the initial directory resolves differently after entering the checkout. Specify an absolute path to the prepared scripts directory before changing directories. Keep it separate from the evidence tree.

## Evidence and limits

A fresh local main clone supplied the rules and source listing. I checked the target commit object, first-parent additions, stored lengths and object IDs with Git. All 2,566 main entries remain unchanged. The 32 directories add 349 files. Their manifests list exactly 317 payloads. All 317 SHA-256 comparisons and 32 parent manifest digests matched. Parent commit IDs, trees and cumulative counts agreed. All 360 relative Markdown link occurrences in the handovers and indexes resolve by path. I checked the 62 replacement names against main and reconciled their recorded group sizes with 13 added LFs and one restored space.

This was a static review of the handovers, indexes, manifest data and byte equality. It did not inspect payload text, apply patches, run examples, confirm rebuilt trees, consult external records or verify live authority. The shell findings are based on command semantics. Earlier checks remain limited to their recorded inputs.
