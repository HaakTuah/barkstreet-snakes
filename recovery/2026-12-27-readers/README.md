# Recover and check the evidence

[Read the current handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before using this [dated copy](HANDOVER.md). Recovery is separate from development. The [source restoration guide](RESTORE.md) explains how to identify original main. The [previous handover](../2026-12-27-handover/HANDOVER.md) covers 160 project paths and the corrected Git attribution.

## Eight cumulative snapshots

The parent of this snapshot is `415c4e622835a17b1a50b528684bf63df1bd98fd`, with tree `016df2bae49bf6ea55ccb33b9144adfe81f19235`. It contains 2,566 original files and 233 earlier recovery entries. Compare every earlier entry against that parent, and the added files against [this manifest](SHA256SUMS) and the separate receipt for this commit. All additions are ordinary files with mode 100644. Compare exact paths and file bytes. Each manifest lists its own folder's contents except itself.

| Earlier folder | SHA-256 of SHA256SUMS |
| --- | --- |
| [First](../2026-12-27/SHA256SUMS) | `5f329a9d47bd54213c000453589a943fd66eabc4e0508a14759c100df71e7f27` |
| [Follow-up](../2026-12-27-followup/SHA256SUMS) | `952cd1abe0a63b1072126b1041f2d365d4bb4706dc525f8dac62043eea1ab1fc` |
| [Isolation](../2026-12-27-isolation/SHA256SUMS) | `dab93d737422623cf7ca5343804d64e6603ee35accbc3e12444fdecf621851d6` |
| [Boundaries](../2026-12-27-boundaries/SHA256SUMS) | `9583afd7dac90f91bab7c893b87dcee57c33d57e3bc0475c47b30193548c3a5e` |
| [Checks](../2026-12-27-checks/SHA256SUMS) | `edb5be55cfcb649bec043352bb00cce5676dc7af5d425aacb85d2d9151464d63` |
| [Routes](../2026-12-27-routes/SHA256SUMS) | `9663fbb9e6741a2003adf7539f0ed22604aecaf52e4f596ae164689716bb3bfc` |
| [Handover](../2026-12-27-handover/SHA256SUMS) | `5940ea663e99a0e7dc7bfb3b5375c84766fd27ea16a7c23378fcf1a66ba89db9` |

## Read the measurements

| Question | Where to look |
| --- | --- |
| How can a restored tree change test counts? | [Git and the installed filters](RESTORE.md), [metadata controls](INTEGRITY.md) |
| Can a list of filenames miss actual script elements? | [Page selection and three inline bodies](PAGE.md) |
| Can the reported count agree while the cases differ? | [Forty-three inputs](SCOPE.md) and [a recursive reference on main](CALLBACK.md) |
| Does a passing object check cover the command? | [Two direct sites and fourteen supplied pairs](CONTRACT.md) |
| When can an active record defer a card? | [Page and frame decisions](TIMING.md) |
| Which warning samples catch a lost pulse or a line drawn past a pit? | [Radii and dot positions](WARNING.md) |
| Which original files and lines were compared? | [Source identities](sources.tsv) and [timing selections](timing-sources.tsv) |

[Local outcomes](results.tsv) give status, byte counts and SHA-256. For the direct calls row, the selector returned zero and the parser returned one after reporting both findings. Other status-one rows report specific disagreements, with any invented changes identified in their notes. A zero means the named comparison agreed. The byte checks include trailing line breaks. The Git comparison is checked against independent expected path counts and digests, without a forecast stream. Each test case remains distinct, including failed agreement checks. All are isolated observations and carry no approval.

The source range table pins full file digests and one-based inclusive lines, including LF. Numeric source columns in this folder start at one unless marked byte0. Keep original names and manifest order. None of this material changes an application file, working test selector, baseline or workflow.
