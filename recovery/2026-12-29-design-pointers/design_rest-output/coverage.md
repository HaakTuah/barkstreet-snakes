# Issue 851 design review

The source is the assigned set of tracked design files at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`.

```sh
git ls-files -- 'docs/design/*.md' | grep -Ec '^docs/design/(01|02|05|06|07|08|10|11|12|13|14|15|16|17|18|19|20|22|23|26|28|45)-[^/]+[.]md$'
```

Both counts: 22 tracked files and 22 dispositions.

All 781 lines were reviewed in context, including 176 masked quotation spans, section titles, protocol strings and character dialogue. No direct owner quotation was identified. Seven references in four files promise earlier wording where the proposed archive changes paraphrase an owner contribution. The other 18 files need no change. Archive line numbers refer to the proposed text. Design line numbers refer to the source.

| Path | Lines | Quoted spans | Disposition | References changed | Basis |
| --- | ---: | ---: | --- | ---: | --- |
| `docs/design/01-the-vision-in-one-paragraph.md` | 8 | 0 | nothing | 0 | The design overview refers to past audits without quoting the owner. |
| `docs/design/02-art-direction-storybook-bark-on-a-mossy-log.md` | 68 | 10 | nothing | 0 | The art direction records a choice. The labels, design terms and cast palette reference stand. |
| `docs/design/05-weather.md` | 24 | 6 | nothing | 0 | The weather remarks belong to rivals. Other quoted text identifies sections. |
| `docs/design/06-keeping-it-smooth.md` | 5 | 3 | nothing | 0 | The frame and playback references concern historical measurements. |
| `docs/design/07-borders-and-frames.md` | 4 | 1 | nothing | 0 | The border treatment still points to the same historical account. |
| `docs/design/08-grabbing-attention.md` | 11 | 2 | nothing | 0 | The banner reference, animation cues and game copy stand. |
| `docs/design/10-feel-targets-checked-in-phase-7.md` | 18 | 2 | nothing | 0 | The playtest title and audit section are references. The archived touch target is unchanged. |
| `docs/design/11-the-third-pass-what-it-settles.md` | 41 | 6 | Update | 1 | Lines 15–16. The terminology reference now describes the agreed change. See `docs/archive/design-art-weather-voice.md` line 23. |
| `docs/design/12-the-rounds-arc.md` | 60 | 13 | nothing | 0 | The timeline, end conditions and cited early designs retain their meaning. |
| `docs/design/13-lines-and-announcements.md` | 138 | 45 | nothing | 0 | Speech belongs to rivals and the narrator. First person examples and section titles stand. |
| `docs/design/14-crashes-not-deaths-the-rules-reworked.md` | 19 | 7 | Update | 1 | Lines 5–6. Cite earlier crash rules and measurements. See `docs/archive/design-powers.md` line 25. |
| `docs/design/15-the-rivals-look-further-ahead.md` | 20 | 6 | Update | 4 | Lines 4–5, 9–10, 14–15 and 19–20. Distinguish how planning was chosen, playtest findings and the later suggestion. See `docs/archive/design-rivals.md` lines 48, 52, 86 and 117. |
| `docs/design/16-the-first-seconds.md` | 10 | 3 | nothing | 0 | The opening cues and appearance references point to unchanged passages. |
| `docs/design/17-ouroboros-and-the-golden-beetles-leap.md` | 8 | 4 | nothing | 0 | Both the rival and leap references point to unchanged passages. |
| `docs/design/18-powers-everyone-leaps-and-golden-things-do-more.md` | 16 | 2 | nothing | 0 | The earlier accounts of powers, sudden death and review findings stand. |
| `docs/design/19-looks-and-lines.md` | 14 | 3 | nothing | 0 | The five references describe earlier design sections whose text still matches. |
| `docs/design/20-the-fourth-performance-pass-the-pages-own-work.md` | 5 | 2 | nothing | 0 | The page timing comparison and title animation reference stand. |
| `docs/design/22-play-with-friends-online.md` | 137 | 31 | nothing | 0 | Protocol values, player examples and message descriptions stand. The relay decision remains open. |
| `docs/design/23-architecture-change-and-why.md` | 5 | 1 | nothing | 0 | The history of the architecture split and the current reference stand. |
| `docs/design/26-round-five-star.md` | 48 | 10 | Update | 1 | Lines 3–4. Distinguish the owner’s proposal from the resulting design. Keep the source labels. See `docs/archive/design-rivals.md` line 265. |
| `docs/design/28-the-rivals-think-faster-round-six-as-optimization.md` | 11 | 6 | nothing | 0 | The optimization reference points to the earlier comparison. A quoted verdict belongs to the tool. |
| `docs/design/45-performance.md` | 111 | 13 | nothing | 0 | Performance targets, sprite labels and section titles stand. |
