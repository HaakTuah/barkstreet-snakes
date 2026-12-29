# Independent challenge for issue 851

Challenged 2026-12-29. No omissions or unwarranted edits found in the assigned design files.

The source is the tracked tree at the pinned main revision, restricted to the assigned prefixes.

```sh
git ls-tree -r --name-only 626653aed2edf3842c4e19ae5f5fdf1189582b7c docs/design | grep -Ec '^docs/design/(01|02|05|06|07|08|10|11|12|13|14|15|16|17|18|19|20|22|23|26|28|45)-'
```

Both counts: 22 tracked paths and 22 dispositions.

I checked all 781 lines with quotation contents masked and compared the coverage table with the source. Its paths, per-file line counts and 176 quoted spans match. Attribution and context did not identify a direct owner quotation or personal detail to remove in these files. The art direction already describes a choice. The pending online relay decision stays open.

The proposed four files change eight lines in seven pointers. I checked the 48 references to 14 design archives against the corresponding sections. Only the seven pointers below claim earlier wording in passages changed by the proposed archive edits. Treat those pointers as dependent on the corresponding edits. Archive line numbers below refer to the proposed archive. No section titles, labels, dates, technical literals, game copy, rule details or measurements changed.

| Design path | Finding |
| --- | --- |
| `docs/design/01-the-vision-in-one-paragraph.md` | nothing |
| `docs/design/02-art-direction-storybook-bark-on-a-mossy-log.md` | nothing |
| `docs/design/05-weather.md` | nothing |
| `docs/design/06-keeping-it-smooth.md` | nothing |
| `docs/design/07-borders-and-frames.md` | nothing |
| `docs/design/08-grabbing-attention.md` | nothing |
| `docs/design/10-feel-targets-checked-in-phase-7.md` | nothing |
| `docs/design/11-the-third-pass-what-it-settles.md` | Lines 15–16. Art, weather and voice line 23 now records the terminology decision and its reach. |
| `docs/design/12-the-rounds-arc.md` | nothing |
| `docs/design/13-lines-and-announcements.md` | nothing |
| `docs/design/14-crashes-not-deaths-the-rules-reworked.md` | Line 5. Powers line 25 now summarizes the head-on collision. The historical rules and measurements remain. |
| `docs/design/15-the-rivals-look-further-ahead.md` | Lines 4, 9, 14 and 19. Rivals lines 48, 52, 86 and 117 changed in four distinct sections. Each keeps the basis for the planning choice, playtest findings or suggestion and its measurements. |
| `docs/design/16-the-first-seconds.md` | nothing |
| `docs/design/17-ouroboros-and-the-golden-beetles-leap.md` | nothing |
| `docs/design/18-powers-everyone-leaps-and-golden-things-do-more.md` | nothing |
| `docs/design/19-looks-and-lines.md` | nothing |
| `docs/design/20-the-fourth-performance-pass-the-pages-own-work.md` | nothing |
| `docs/design/22-play-with-friends-online.md` | nothing |
| `docs/design/23-architecture-change-and-why.md` | nothing |
| `docs/design/26-round-five-star.md` | Line 4. Rivals line 265 now describes the proposal. The following design rationale and mechanics remain separate. |
| `docs/design/28-the-rivals-think-faster-round-six-as-optimization.md` | nothing |
| `docs/design/45-performance.md` | nothing |
