# Separating shared names, controller state and focused input

Start with the [dated handover](HANDOVER.md) and check [the live lease](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting. These are recovery texts for later review. Leave them out of pull requests and deployments.

## Read the limits with each finding

- [Shared-name comparison](CROSSINGS.md) covers 13 decisions on the earlier predicate and seven additional checks of loop scope. The proposed reader still fails two of the original cases. Retain the failure and the installed controls.
- [Lesson history](LESSONS.md) keeps the banner handlers away from the score and room fields. The new assertion failed on the earlier input. Twelve observations matched on the proposed one.
- [An unfinished name](EDITOR.md) describes eight supplied card presentations. The two edits belong together. The comparison makes no claim about actual browser timing.
- [The measured outputs](results.tsv) identify the exit statuses and stream lengths and SHA-256 digests of separate local comparisons. A failure that matches the forecast stays a failure. The table omits raw logs.

## Check the four sets in order

Verify the SHA-256 of [this manifest](SHA256SUMS) against the handover receipt, then every line relative to this directory. The manifest excludes itself. The three previous sets have their own manifest digests.

| Set at the same commit | SHA-256 |
| --- | --- |
| [First](../2026-12-27/SHA256SUMS) | `5f329a9d47bd54213c000453589a943fd66eabc4e0508a14759c100df71e7f27` |
| [Follow-up](../2026-12-27-followup/SHA256SUMS) | `952cd1abe0a63b1072126b1041f2d365d4bb4706dc525f8dac62043eea1ab1fc` |
| [Isolation](../2026-12-27-isolation/SHA256SUMS) | `dab93d737422623cf7ca5343804d64e6603ee35accbc3e12444fdecf621851d6` |

Use [the route table](routes.tsv) to choose an input. The `main` label refers to `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. The `sequence-18` label refers to the last tree of [the first set's sequence](../2026-12-27/sequence/trees.tsv), `f4f525102196ac99ebc64e1ecf3f7a56341b2896`. Reconstruct it in an isolated copy from the designated original. Check every tree identity. Keep the recovery folder out of that copy.

Each row pins one complete input, result and byte count. Group by patch. Check the context of every hunk, compare all output hashes and ensure no extra change. Reverse to the starting hashes. Keep LF line endings. Do not stack unrelated proposals or infer that a patch is approved.

The [earlier card inputs](../2026-12-27-isolation/FIXTURES.md) use a separate six-step input controller for the clearing check. The editor option here changes only the cards source on the recorded sequence input. The loop change starts directly from main. It does not change any allowance, setting, dependency or workflow.
