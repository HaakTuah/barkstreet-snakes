# Barkstreet Snakes · 29 December 2026 · October records

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

Two separate proposals for #851. They cover six of the fifteen dated files in docs/archive/instructions. The index and other files still await the rest of the work. Leave issues, PRs, comments and the existing archive in place. These copies carry no authority to change any of them.

## What to check

- [11–28 October](october-11-28/challenge.md). Three files. The independent reader checked the revised wording again, including the conditions on testing and scheduling, the change in merge authority and the numbering of the audit steps.
- [29–31 October](october-29-31/challenge.md). Three files. The second reader followed all 58 dated entries, including which alternatives were superseded and which preferences were conditional.

Each builder read the passages and wrote new full texts. The proposals retain the decisions, reasons where given, and open questions. The readers checked privacy separately. No copy of superseded language is needed to restore the proposed text. The original headings remain in order. Some entries now have subheadings and links. The references to local files resolve from the intended archive paths. The issue numbers and three repository PR links were checked. The six files go from 8,166 to 5,377 whitespace-separated words in total. Word count does not establish fidelity or measure model tokens.

## Restore for review

Use a separate clean checkout of main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, tree `540abe9b561eacc56774fbebe7224e378109a5d1`. In each selected folder use only the three files named 2026-*.md.txt. Remove the last .txt and place each at docs/archive/instructions under its existing name. Preserve the exact bytes including LF. Keep challenge notes outside that checkout. Check the paths and file count before staging only those replacements, then use `git diff --cached --check` and `git write-tree`. Handle the old text under the privacy rules. Do not publish comparisons containing it.

| Content on the pinned main | Files replaced | Verified source tree |
| --- | ---: | --- |
| october-11-28 | 3 | `21b58fe7c30fa7356086c9dc5eb0eda0456b9920` |
| october-29-31 | 3 | `ba230444ba4caac49960f1d86347e0d47e191758` |
| Both | 6 | `db31b4e242a3b7d47eb5776cc79729beada08fb1` |

All other tracked paths stayed unchanged. This checks recovery only. Recheck the rest of #851, including the archive header and references outside these dates. No publisher, automated rewrite or approval is implied.

## Recovery

Parent `13aee414175c462ef741a83cbe9bf81d7c6c0171`, tree `2a1296565ec02b133d3226485155e01b5174edb4`. Verify its [manifest](../2026-12-29-lessons/SHA256SUMS) against SHA-256 `09f42da12fb37c136c92883f75e9c3d22aec4f9fedf79490ef9ea585b27aa21f`. Check all 2,955 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
