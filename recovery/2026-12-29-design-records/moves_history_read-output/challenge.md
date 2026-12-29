# Independent challenge for #851

Challenged 2026-12-29. I compared the three assigned files on main at `626653aed2edf3842c4e19ae5f5fdf1189582b7c` with the corresponding drafts under `archive_moves-output/docs/archive/`. I read the full histories in context, including unchanged material. I found no remaining owner quotation, personal detail, lost decision or change in meaning. Each introduction now describes summaries on lines 3–4 and preserves the reference to current rules.

Source count command

```sh
git ls-tree -r --name-only 626653aed2edf3842c4e19ae5f5fdf1189582b7c -- docs/archive/design-powers.md docs/archive/design-food.md docs/archive/design-woodpecker.md | wc -l
```

Both counts: 3 source files and 3 findings rows. All 631 source lines have draft counterparts. Line positions, headings, list nesting, dates and numbered references match. The retained quoted passages match source text and serve as game copy, examples, cross-references or editorial explanations.

| File under docs/archive | Source / draft lines | Changed lines | Independent findings and limits |
| --- | ---: | ---: | --- |
| design-powers.md | 276 / 276 | 31 | High confidence. The successive bead rules remain distinct. The flight example, fixed landing distance, bridge timing, edge protection and two stages of mushroom aiming keep their rationale and limits. Line 155 drops a count from agreement alone. Line 238 retains point 3 and PR #195, consistent with the earlier design measured at line 244. I did not independently reproduce those measurements. |
| design-food.md | 178 / 178 | 11 | High confidence. The beetle escape minimum, earlier tuning ranges, experimental status of burrow changes, trial and review, and response to a threatened island remain clear. The table and teaching examples survive. I checked the reported values against the file only. |
| design-woodpecker.md | 177 / 177 | 15 | High confidence. The preference for smaller losses remains conditional. Performance observations, motion and sound suggestions, scale choices, overlap allowance and landscape cropping retain their scope. I checked the written layout constraints only. |

This is a review of the assigned historical records. It does not establish coverage elsewhere in the repository or verify current gameplay. No checkout or proposal changed. All holds remain.
