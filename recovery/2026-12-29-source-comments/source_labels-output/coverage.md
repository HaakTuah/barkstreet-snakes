# Issue 851 · Source comment and titles

Challenged 2026-12-29. At 626653aed2edf3842c4e19ae5f5fdf1189582b7c I checked the reported comment and title references and the archive pointer against the current issue. The sole proposed change is a standalone comment. No repository file changed.

Both counts: 12 tracked paths and 12 rows. Count the paths with `git ls-files -- AGENTS.md tools/chatter/00-lines-and-chinese.js game/core.js style/base.css style/phones.css tools/layout-test.js tools/layout/14-the-bigger-woodpecker.js tools/rules/23-portals.js tools/rules/29-woodpecker-acts.js tools/rules/31-never-know-a-person.js tools/ui-test.js tools/ui/03-header-over-the-board.js | wc -l`.

| Path | Line(s) | Finding |
| --- | --- | --- |
| tools/chatter/00-lines-and-chinese.js | 112 | Replace the explanatory comment. Preserve authorship and the exception allowing a recurring pattern to keep the joke intact. No date or item number occurs here. |
| game/core.js | 162 | Keep. Design 30 line 1. |
| style/base.css | 99 | Keep. Design 33 line 1. |
| style/phones.css | 128, 224–225 | Keep both. Design 31 line 34. |
| tools/layout-test.js | 23, 71, 93 | Keep. Design 33 line 1, 31 line 34 and 30 line 1 respectively. |
| tools/layout/14-the-bigger-woodpecker.js | 10 | Keep. Design 31 line 47. |
| tools/rules/23-portals.js | 2 | Keep. Design 40 line 327. |
| tools/rules/29-woodpecker-acts.js | 2 | Keep. Design 38 line 10. |
| tools/rules/31-never-know-a-person.js | 2 | Keep. Explicit reference to core game design guidance. Its target was outside this heading check. |
| tools/ui-test.js | 4 | Keep. Design 32 line 1. |
| tools/ui/03-header-over-the-board.js | 17 | Keep. Design 33 line 1. |
| AGENTS.md | 63–64 | Advice only. The archive reference may suggest that readers can recover exact wording. Line 39 already describes summaries. A future clarification could identify the archived decisions and reasons while preserving the pointer, section names and standing rules. |

I compared 13 title citations in memory. Twelve matched all or part of a design heading after case and punctuation normalization. One identifies a separate written source. Matching headings support retaining titles but cannot establish who first coined a phrase. The comparison covered current design headings except topic 25 and archived design headings.

The main risk is accidentally changing dialogue or the test. I checked the source line begins with a comment at byte zero, and the proposal contains a single printable comment line without the quoted joke. This focused check excludes behaviour, unflagged source and archive contents. No tests ran. The other review inputs were the source and reference coverage reports, AGENTS.md and imports, other-builder and tool guidance, cleaning and sweep rules, security and protected-file rules, and both review guides.
