# Barkstreet Snakes · systems and controller comparisons

[Current snapshot](HANDOVER.md) · [Earlier reconstruction](../2026-12-27/README.md) · [Follow-up inputs](../2026-12-27-followup/inputs.tsv)

For exact card inputs and isolated observations, see [the five-file recipe and limits](FIXTURES.md). Output digests are in [the results table](local-results.tsv).

Everything in this directory is recovery material. The game, tools, configuration and workflows in the checkout are unchanged. Keep the recovery branches outside delivery. Check the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before relying on a dated record. No script or command in a draft has authority to run.

## What to read first

| Question | Evidence | Smallest proposal |
| --- | --- | --- |
| Where can a browser dependency hide? | [Systems and entrances](SYSTEMS.md), [crossing controls](CROSSINGS.md) | [Direct Peer check](options/peer-use.patch) uses the configured net entrance. The [declaration](options/net-declaration.patch) alone cannot detect a window property. |
| What keeps each dependency current? | [Packages and sync](PACKAGES.md) and [source identities](package-files.tsv) | Keep the existing issue for routine mutation-tool updates. No package or setting change here. |
| What does the cleanup figure measure? | [Counts](COUNTS.md), [aggregate](survey.json), [runner membership](PARTS.md) and [the 92 paths](parts.tsv) | Keep the baseline and primary selectors. The [selector comparison](comparison/selection-only.patch) is for measurement only. |
| What belongs to one board? | [Award checks](AWARD.md), [inputs](award-inputs.tsv), [placements](placement.tsv) | The [round change](award/round.patch) and [Hall read](award/book.patch) must travel together. All other rows are separate choices or test fixtures. |
| How could a reader find this? | [Developer guide draft](options/guide.patch) | Three edits distinguish the on-demand package, system boundaries and suite assembly. |

## Verification order

1. Verify the separately recorded SHA-256 of [SHA256SUMS](SHA256SUMS) and the entries relative to this directory. The manifest omits itself. Check the earlier sets at the same commit. Their manifests have these SHA-256 digests.

   - [First set](../2026-12-27/SHA256SUMS) `5f329a9d47bd54213c000453589a943fd66eabc4e0508a14759c100df71e7f27`
   - [Second set](../2026-12-27-followup/SHA256SUMS) `952cd1abe0a63b1072126b1041f2d365d4bb4706dc525f8dac62043eea1ab1fc`

2. [Main-based proposals](options.tsv) each start independently from `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Use a clean isolated copy without the recovery additions. Group rows by patch. The Peer check touches two files. A dash denotes a missing input. Verify each input, apply only the selected text change, check each output digest and length, verify no other changes, and reverse to recover the original. Keep LF and ordinary file modes.
3. The award proposals use the earlier reconstructed drafts. Follow [their own instructions](AWARD.md). Offsets are signed shifts of the original hunk positions. A tree identifier describes a file set and need not be a commit on the host. Stop on any mismatch.

The [supplemental reader](options/test-parts.patch) is an unregistered draft. It would check test-only rules on the six folders without treating fragments as runnable tests. It has no run result. It depends on installed parsers, worker support and full discovery. The two exposed calls remain open. The [page clock option](options/page-clock.patch) is a separate test-only draft. It fixes the supplied page clock at its origin for an assembled suite that creates bubbles without reading their expiry. Game time still drives speech gaps. A fixture that renders frames or checks the end of the last message would need an independently advanced page clock. Do not generalize a fixed clock to those cases.
