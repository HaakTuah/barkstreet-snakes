# Recover the right project

Start with [the dated handover](HANDOVER.md) and [the live lease and stop rules](https://github.com/HaakTuah/barkstreet-snakes/issues/856). Recovery is possible from these seven sibling folders and the original main commit. Preserve every dated folder name. Project tree IDs in the tables exclude the recovery folders.

## Check the saved copy

The seventh snapshot has the one parent `d6fdb9575ee62a4938b304977dd684f2674fa2c8`. Check its commit, tree and [manifest](SHA256SUMS) against a separate receipt. Compare the names, sizes and ordinary file modes. Hash every listed file as raw bytes from its own folder. Each manifest omits itself. Comparing all older entries and the 2,566 original project entries against the parent checks for unexpected changes outside this folder.

| Earlier folder | SHA-256 of SHA256SUMS |
| --- | --- |
| [First](../2026-12-27/SHA256SUMS) | `5f329a9d47bd54213c000453589a943fd66eabc4e0508a14759c100df71e7f27` |
| [Follow-up](../2026-12-27-followup/SHA256SUMS) | `952cd1abe0a63b1072126b1041f2d365d4bb4706dc525f8dac62043eea1ab1fc` |
| [Isolation](../2026-12-27-isolation/SHA256SUMS) | `dab93d737422623cf7ca5343804d64e6603ee35accbc3e12444fdecf621851d6` |
| [Boundaries](../2026-12-27-boundaries/SHA256SUMS) | `9583afd7dac90f91bab7c893b87dcee57c33d57e3bc0475c47b30193548c3a5e` |
| [Checks](../2026-12-27-checks/SHA256SUMS) | `edb5be55cfcb649bec043352bb00cce5676dc7af5d425aacb85d2d9151464d63` |
| [Routes](../2026-12-27-routes/SHA256SUMS) | `9663fbb9e6741a2003adf7539f0ed22604aecaf52e4f596ae164689716bb3bfc` |

## Find a patch

Across the six earlier folders, a reader starting from the sixth handover or README can reach 113 distinct files via Markdown. These include all 29 documents, 45 tables, six manifests, two data files and 31 of 124 patches. The remaining 93 patches appear in the tables. Of these, 58 belong to the first folder, 32 to the follow-up and three to isolation. With the patch columns included, all 206 earlier files are accounted for. The [navigation table](folders.tsv) and [93 table-only paths](table-only.tsv) give the breakdown. [File identities](previous.tsv) cover all 206. Read the [path instructions](TREES.md) before resolving those columns.

## Choose the question

| Question | Evidence |
| --- | --- |
| How do I restore a particular project? | [Whole trees and file paths](TREES.md), [160 named applications](trees.tsv) |
| How can two routes end alike? | [Eight pairs](pairs.tsv) and [their reverse paths](predecessors.tsv) |
| Which Git version produced the checks? | [Correction and separate verification](VERSIONS.md) |
| Which lesson changes belong together? | [Three paths](recipe.tsv), [companion files and results](LESSONS.md) |
| Which record does a caller use? | [Identity, late arrival and missing memory](RECORDS.md) |
| What does the crossing list miss? | [Selected positions](READS.md) |
| What actually ran? | [Exit and stream identities](results.tsv) for nine local invocations. A status of 1 has a specific meaning for each deliberate control. |

The [earlier handover](../2026-12-27-routes/HANDOVER.md) retains the preceding controls, alternatives and failed preparations. An earlier file count describes its own date. No installation or application run is needed to inspect the text.
