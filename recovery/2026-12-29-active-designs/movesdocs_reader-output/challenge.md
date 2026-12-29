# Independent wording review for #851

Challenged 29 December 2026 against the seven tracked design files in scope, three proposed replacements and their coverage note. The sole blocking finding was resolved on recheck.

```sh
git ls-tree -r --name-only 626653aed2edf3842c4e19ae5f5fdf1189582b7c docs/design | grep -Ec '^docs/design/(34|35|4[0-4])-'
```

Both counts: 7 tracked files and 7 review entries.

- `34-skipped-or-adapted-guidelines.md` — nothing missing. The 25 quoted checklist labels identify the guidelines assessed. The first-person aside reports the reviewer’s own limitation.
- `35-capricious-copycat-and-wildcard.md` — nothing missing. The examples, dialogue, labels and section titles have no direct owner attribution.
- `40-powers-and-moves.md` — three rewrites. The visual reference and item 3 approval retain their dates and scope. The revised aiming proposal preserves the direction and purpose of the shot.
- `41-crashes.md` — nothing missing. The quoted material gives player feedback and cross-references.
- `42-controls.md` — one rewrite. It retains the newcomer rationale, key order and mouse option. Input examples and help text stay intact.
- `43-the-start-card-and-records.md` — nothing missing. Ranking and sharing decisions are already indirect. Card copy remains intact.
- `44-realms-and-colonies.md` — two rewrites. The tentative observation about lost territory remains distinct from the adopted rule. Visual depth, head-on uncertainty and treatment of both flag owners remain clear.

## Resolved finding

`docs/design/40-powers-and-moves.md` lines 450–452. The first draft could describe aiming directly at a target ahead of the shooter. The revised proposal places the shot in the target’s projected path. It preserves the main use, the chance to see and evade the shot through skill, the rival hit-rate goal, the date and both references. The revised coverage note accurately reports this correction. The recheck against the same main revision found no further gap.

Rule: #851, point 1, preserve the complete decision and its limits.\
Job: asked

## Checks and limits

The coverage note matches the tracked paths and six attributed passages. In-memory comparisons found six changed blocks and 232 double-quoted spans reduced to 226, with every retained span in order. All 65 headings, inline code, dates, issue and entry references, and numeric values survive. The order of numbers changes around item 3. Context checks found no added personal detail, session chatter or new game rules. Review covered wording only. No game checks ran.
