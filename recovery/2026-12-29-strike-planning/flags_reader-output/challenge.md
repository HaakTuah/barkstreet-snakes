# Flag visibility and poses · independent challenge for #843

Stance: adversarial.

No blocker found in the proposed extraction. Scope is the flag patch with Git blob 873a10d25847576898f6291e9aef66d556c7ab99 on 626653aed2edf3842c4e19ae5f5fdf1189582b7c. This is a local challenge, with all holds unchanged. It gives no release verdict.

## Can the player still follow a flag?

- **Transfer** (render/flags.js base 333–418, candidate 336–436). A second snake reaching a half-bent flag cannot steal it through list order. When the incumbent moves off, the next live snake takes over from the interpolated pose. A dead incumbent also yields. The saved reference and chosen index agree at the call to setFlagPush. Fresh vertical hits start flat under the head without wrapping. A previously visible flag still wraps through the last instant before the cutoff, with no wrap in reduced motion. The spring expires exactly at its cutoff. The repeated call in one frame keeps the initial identity and pose.
- **Strike** (base 68–102). A cell shared by two realms cuts both before proximity runs. The dropped same-cell test could only match an already selected realm. The frozen cut count prevents neighbours adding a second ring. True side contacts count in all four directions. A diagonal, the next row across a seam and a cell beside an unowned target do not. Original masks stay intact. Replanning reuses and refreshes the spare masks and clears stale selections.
- **Bands and depth** (base 244–262, 543–589, 735–813). A bend still emits both legs in order even with one endpoint outside. Both endpoints off land emit nothing. The bands run tail first before the corner, segment and star calls. Hard and soft widths stay distinct. The three field passes and their realm ordering are unchanged. The patch leaves the deferred flag queue, upper-row ordering, foreground cutout, and under-body versus wrapped-cloth paths intact. This evidence covers state and calls only. Actual legibility and compositing are unverified.
- **Cost and scope.** No new arrays, records, closures or strings per step or draw in the patch. Planning merges a cut scan with the clearing pass. In exchange it reads the shown mask on targets even after the first hit. This gives no speed claim. Three plain helpers introduce no load-time dependency or collision in the three allowed files. Shared names elsewhere remain unverified. No changed input, markup, storage or network boundary. The existing file separates naturally into land preparation, flag poses and field colouring for readers concerned with just one topic. A move would require checking shared script order and caching separately.

## Conditional risks inherited by both versions

1. In isolation, if an entire intervening frame has no flagSeen call, forgetBends alone does not advance the last visible frame. A new flag on the same tile under a vertical head then starts upright and wraps on the next call. This could briefly hide the head where a fresh flag should lie flat. Reachability depends on frame bookkeeping outside these helpers (base 333–338, 408–410).
2. A previously pressing snake removed from the list while its saved object remains alive and on the tile retains the flag (base 383). It could mask a replacement if the surrounding code ever swaps live identities without invalidation.

Neither observation distinguishes the patch from its base. No assertion about game reachability or recommendation to alter behaviour in this cleanup. A later integration review could check the empty-frame and identity-reset contracts if in scope.

## Evidence and limits

Node 24.22.3 ran check.mjs with hand-set inputs and inert calls. The script verifies the patch digest, applies its hunks in memory, checks the result blob prefix and extracts only isolated functions. Four groups passed on each version, zero failed or skipped in the final run. The first release fixture removed a still-live occupant from the list. It failed against the base because of retained identity. The corrected fixture marks that occupant dead and the original condition remains separately checked. Both versions matched on both conditional observations. The patch applied cleanly in a read-only check. The three named product files had no changes. No renderer session, game, browser, timings, suites or gates ran.

Read AGENTS and its imports, other-builders, reviewer and both review guides, SECURITY, bugs, cleaning, test-writing, relevant sections of tools, tests and code-shape, the design index and topic 44 on overlapping fields and flag depth and bending. Product references were limited to render/flags.js, render/core.js and tuning.js.
