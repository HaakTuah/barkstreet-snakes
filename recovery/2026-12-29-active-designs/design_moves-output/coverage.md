# Design notes reviewed for #851

The source was the tracked Markdown in the assigned seven prefixes on public main at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`.

```sh
git ls-tree -r --name-only 626653aed2edf3842c4e19ae5f5fdf1189582b7c docs/design | grep -Ec '^docs/design/(34|35|4[0-4])-.*\.md$'
```

Both counts: 7 source files and 7 findings below. Six owner quotations were rewritten in three files. Four files stayed unchanged.

- `docs/design/34-skipped-or-adapted-guidelines.md` — nothing to change. The quoted guidelines are checklist headings, with no direct attribution to the owner.
- `docs/design/35-capricious-copycat-and-wildcard.md` — nothing to change. Retained the examples, character lines and section references.
- `docs/design/40-powers-and-moves.md` — three changes covering the portals' appearance, approval of item 3 and the proposed improvement to mushroom shots. Rechecked #583 and corrected the draft to describe aiming into a moving target's path, keeping the goal of more hits between rivals and a chance to dodge through skill.
- `docs/design/41-crashes.md` — nothing to change. The quoted text is game copy, sound cues and cross-references.
- `docs/design/42-controls.md` — one change explaining why steering instructions introduce the arrow keys first.
- `docs/design/43-the-start-card-and-records.md` — nothing to change. Owner decisions are already indirect. The quoted text is game copy and references.
- `docs/design/44-realms-and-colonies.md` — two changes covering the tentative suggestion about lost flags and the requested handling of depth and collisions.

This review covers the seven full files only. It treats guideline titles as references and leaves indirect accounts in place. A text comparison confirmed that headings, references by number, numeric values, code spans and the other quoted strings match the source. No game checks ran.
