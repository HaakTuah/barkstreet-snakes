# Barkstreet Snakes · 29 December 2026 · Player decisions and recovery map

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

## Where to start

Use the [catalogue of all 51 preceding folders](CATALOG.md) for the local copy, original save and manifest of each. For instructions that changed, also read the [corrections to older restores](../2026-12-29-recovery-guide/HANDOVER.md). Older status messages may have been superseded. The [existing order and holds](https://github.com/HaakTuah/barkstreet-snakes/issues/856) still govern. The evidence below does not establish that anyone saw, heard or acted on a cue.

| What the player needs | Start here | Keep separate |
| --- | --- | --- |
| Aim for the first clear cell through a portal | [Approach and turn](../2026-12-29-crossing-sight/HANDOVER.md). A turn just before crossing lands on the wrong side for this route. Both eyes can be behind the rim during the next decision. | A visible arc can still signal arrival. First identify what the player uses at an authorised hands-on check. |
| Recover once without more steering | [Head-on](../2026-12-29-edge-recovery/HANDOVER.md). Use the third test and original fix. All 695 local rule checks passed. | A blocked side can still force a repeat. Preserve explicit steering and test the dash reservation too. |
| Reach a visible phone control | [Phone focus](../2026-12-29-phone-focus/HANDOVER.md). The third proposal passed 450 mock assertions. | A separate callback can still lose focus. The [panel cleanup](../2026-12-29-panel-controls/HANDOVER.md) overlaps and should stay apart. That folder also covers draft names and card focus. |
| Hear the danger cue in time | [Controller checks](../2026-12-29-controller-checks/HANDOVER.md). The third test checks the first draw of the tick and then the redraw. | The [cue refactors](../2026-12-29-round-cues/HANDOVER.md) are separate proposals. Keep the failed wrapper comparison and deferred score work. |
| Understand an adjacent strike | [Strike card](../2026-12-29-strike-card/HANDOVER.md). The marked tile can drop while the tile under the head stays. | Preserve the corrected test scope and both overlapping text decisions. |

The two rule totals for the strike and the head-on were measured on different proposals against the same starting source. Likewise the phones and controller checks concern different inputs. Do not sum totals or assume a joint tree has passed.

## Verify a recovered copy

The 51 earlier folders at `909af951b11f88c85f4d70a77d9d4a926a578f98` cover 745 tracked files, 694 payloads and 51 manifests, beside the unchanged 2,566 main files. The 42 folders of 29 December and nine of 27 December each first appeared in a single additive commit. The [manifest list](PRIOR.sha256) names those earlier folders only. The 29 December work here starts from `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. The cumulative branch holds recovery text. Keep that tree separate from each application checkout.

After checking this guide's own manifest against its separately recorded digest, inspect the paths first. Reject absolute names, traversals, symlinks and unlisted files. The earlier list hashes to `ac8e3d924c7cf3d8d41c6d629c71b9baf698b46750e2267e70ae280cc314f8d2`. In the root of this guide's verified recovery checkout with Bash and GNU coreutils, the two counts below should be 51 and 694, with success from every command.

```sh
set -eo pipefail
guide=recovery/2026-12-29-player-guide
sha256sum --strict -c "$guide/PRIOR.sha256" | grep -c ': OK$'
while read -r digest file; do
  (cd "$(dirname "$file")" && sha256sum --strict -c SHA256SUMS)
done < "$guide/PRIOR.sha256" | grep -c ': OK$'
```

This checks listed bytes. Verify the exact tree, modes and complete file set independently. The catalogue does not vouch for records outside these folders or grant permission to read a held area. Inspect each isolated probe before restoring its extension. Where a version was superseded, preserve it for its counterexample only.

## Recovery

See the [previous handover](../2026-12-29-edge-recovery/HANDOVER.md) and the [guide](../2026-12-29-recovery-guide/HANDOVER.md).

Parent `909af951b11f88c85f4d70a77d9d4a926a578f98`, tree `a3fc9f57ab6914e6d2c40f0e527fd9d690e83955`. Verify its [manifest](../2026-12-29-edge-recovery/SHA256SUMS) against SHA-256 `1d262b152c1d22a27424ee525c706d8cc3189a091fd82922b0e49c542b4ab831`. Check all 3,311 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
