# Issue #851 · Attribution and archive references

The source is the ten assigned prose files tracked at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Count them with `git ls-tree -r --name-only HEAD -- AGENTS.md DESIGN.md docs/PROGRESS.md docs/choices.md docs/developing.md docs/review-guidelines.md CLAUDE.md README.md docs/pr-pictures.md docs/slop-bar.md | wc -l` at that revision.

Both counts: 10 tracked files and 10 rows below.

The 47 spans count paired straight and curly double quotation marks, including pairs that cross a line. I checked attribution in context, including unquoted references. I found 0 quotations attributed to the owner, 0 unresolved attributions and 1 pointer for future review.

| File | Lines | Spans | Owner quotes | Pointers to review | Disposition |
| --- | ---: | ---: | ---: | ---: | --- |
| `AGENTS.md` | 97 | 12 | 0 | 1 | Review 63–64. The archive pointer can imply access to the original wording. Lines 35 and 39 describe summaries. The quotations at 66–78 name rules and the dates at 71 and 78 cite decisions. |
| `DESIGN.md` | 57 | 4 | 0 | 0 | Keep. Lines 4, 6 and 14 identify sections, a change and an art topic. Lines 32, 35, 36 and 44 index records or findings without promising a transcript. |
| `docs/PROGRESS.md` | 119 | 16 | 0 | 0 | Keep. Lines 24, 36 and 64–119 use titles to locate other sections. Lines 42 and 79–80 refer to pending input. Line 52 retains the hold. |
| `docs/choices.md` | 141 | 3 | 0 | 0 | Keep. Lines 11–12 cite project text. Line 85 matches the rule in `AGENTS.md` line 79. Lines 66–67 summarize a requirement and 108 describes a future condition. |
| `docs/developing.md` | 193 | 11 | 0 | 0 | Keep. Lines 45–69, 110 and 133 identify labels, markers and headings. Line 137 uses illustrative questions. Lines 124 and 128 identify playtest coverage. |
| `docs/review-guidelines.md` | 8 | 0 | 0 | 0 | Keep. Line 4 cites the dated authority for a rule. It makes no claim that the archive reproduces speech. |
| `CLAUDE.md` | 9 | 0 | 0 | 0 | None. Lines 3–8 identify instructions and imports. |
| `README.md` | 59 | 0 | 0 | 0 | None. Lines 9–35 describe gameplay and interface strings. |
| `docs/pr-pictures.md` | 9 | 0 | 0 | 0 | None. Lines 3–9 describe a procedure. |
| `docs/slop-bar.md` | 14 | 1 | 0 | 0 | Keep. Lines 3–4 cite a heading and a dated decision. |

Future review should compare `AGENTS.md` lines 63–64 with line 39 and clarify that the archive records decisions and reasons, preserving the reference and the rules. This is a potential misdescription. I did not verify linked targets or inspect study evidence. Attribution rests on these files alone and cannot establish the origin of unattributed wording. No project files changed.
