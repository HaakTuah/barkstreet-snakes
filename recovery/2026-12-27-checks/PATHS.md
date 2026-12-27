# How to find the right difference

In the four earlier folders, 119 patch paths have 116 distinct last names. Keep the directory structure intact. Never pick a change by its last name alone. [The list of exact paths, targets and SHA-256 digests](names.tsv) uses paths relative to the recovery directory.

| Short name | First use | Different use |
| --- | --- | --- |
| editor.patch | The [follow-up](../2026-12-27-followup/changes/editor.patch) extracts the name key handler in game/input.js. It starts the [six-step input recipe](../2026-12-27-isolation/card-input.tsv). | [The later option](../2026-12-27-boundaries/changes/editor.patch) changes game/cards.js during a refresh. It includes the case where the row loses eligibility. |
| guest.patch | [The first choice](../2026-12-27/choices/guest.patch) extracts guest message handlers in game/friends.js. | [The follow-up](../2026-12-27-followup/changes/guest.patch) sets a guest focus preference on the result card in game/round.js. |
| end.patch | [The first choice](../2026-12-27/choices/end.patch) extracts the result presenter in game/round.js. | [The later option](../2026-12-27-isolation/award/end.patch) changes the same file after extraction to group the reward. Check the exact input first. |

For the grouped end state on step 18, the [follow-up table](../2026-12-27-followup/inputs.tsv) names two starting points. Without the guest preference, use end-base, then the end row of [award-inputs.tsv](../2026-12-27-isolation/award-inputs.tsv). With that preference, follow guest and end-last, then the joined row. The latter two rows use the same award/end.patch with different input and output identities. Keep the corresponding Hall change and the existing test and review obligations.

## One two-part test

[The HUD row](../2026-12-27/checks/inputs.tsv) identifies the resulting tools/hud-test.js after both changes. The [first difference](../2026-12-27/checks/hud-test.patch) produces 331 lines and 16,761 bytes, SHA-256 `0bb31d7ab8c771e72fa819e85447fdeee312b68d4aa3ebcc821bd25f721cb7ef`. Then use [the four reuse hunks](../2026-12-27/checks/hud-reuse.patch) linked from [the original guide](../2026-12-27/README.md). The result is 339 lines and 17,112 bytes, SHA-256 `3b738d17844588b9b93f3fea35e173ce7e5328b8ab0b61673e702d6cb980c0e2`. All four hunks reversed to the initial test. This check used text only.

## Independent path checks at the fourth commit

The fourth snapshot `04c9d30816038546fc09a2c7ff1a55df92f60de1` has 166 recovery files totaling 849,741 bytes. The five Git roots from main through the fourth commit agreed on all 39 original entries. Each recovery commit has only its named parent. Its earlier recovery paths remained unchanged.

All four file lists cover their folders exactly. The 18 guides contain 112 internal links to 62 distinct paths. Of these links, 29 cross directories between sets. All resolved. The 23 tables have 368 rows. The patch columns refer to 118 distinct patch files. The HUD reuse link above completes the 119. Starting at [the fourth handover](../2026-12-27-boundaries/HANDOVER.md), following relative Markdown links and then the patch columns relative to each set reaches every file.

Both source lists name the same twelve heads. Each of the 19 successive output trees matches its step in the [placement table](../2026-12-27-isolation/placement.tsv). All 43 follow-up input chains terminate, including 13 rows with predecessors. The longest path takes three changes. All 13 award cases, the six-step card chain, the eight lesson input rows and the eight fourth-set routes have consistent source identities where they overlap. A fresh read at the fourth commit matched every one of the 166 files by length, Git identity and SHA-256. [The four-folder inventory](first-four.tsv) lists those immutable objects. To reproduce the overall check, sort relative paths below recovery by byte order. For each include the lowercase SHA-256 digest, two spaces, the relative path and LF. Include all four manifests. The result is 17,343 bytes with SHA-256 `96fcd5147cfb7ba70ad08cf0455841688971c4ebb202d05d33588c491cb917e6`.

The [patch index](targets.tsv) lists the 206 target sections, 81 different paths and 388 hunks of those 119 draft files. It includes alternatives. These counts do not measure a single combined change. The unified differences have consistent old and new line counts. This checks text, identity and navigation. No project code or test was launched for this verification.
