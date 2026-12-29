# Independent reading of eight archive files for #851

Challenged 2026-12-29 against the public issue and main at 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Rechecked the five fixes on the same day. All five are resolved. Line references below use the source revision.

Source count in Bash from the repository root

`git ls-tree -r --name-only 626653aed2edf3842c4e19ae5f5fdf1189582b7c -- docs/archive/design-{arc-and-history,online,art-weather-voice,realms,sound,teaching,chatter,performance}.md | wc -l`

Both counts: 8 tracked files and 8 assessments. Full manual reading covered 497 source lines and the four candidate files, including unchanged examples, implicit attribution and player-facing text. The candidates replace nine owner quotations in six passages and update four introductions.

- `design-arc-and-history.md` (69 lines) — nothing missed. The audit and playtest references are narrative. Quoted labels refer to documents and game terms.
- `design-online.md` (73) — nothing missed. Lines 23 and 58 are the archivist crediting the owner. No owner speech or personal detail. Preserve those credits, protocol examples and interface copy.
- `design-art-weather-voice.md` (39) — the introduction on lines 3–4 now discloses paraphrasing. Lines 23 and 39 retain the naming preference, player-facing scope, historical exceptions, follow-up decision and design rationale.
- `design-realms.md` (80) — the introduction now discloses paraphrasing. Line 37 originally lost the owner's tentative preference by recasting it as a question. The revision restores that preference without turning it into a mandate. Lines 60–62 retain the requested depth, collision response and coverage of both rivals. Lines 40 and 47 already summarize decisions. Character dialogue and lessons belong to the game.
- `design-sound.md` (30) — the introduction now discloses paraphrasing. Line 25 preserves the exploratory question and the concern behind the constraint. The distinctions between speakers, levels, limits and exceptions remain intact.
- `design-teaching.md` (152) — the introduction now discloses paraphrasing. Line 11 keeps the readability and phone issues, frequency qualification and suggested alternatives. The later historical explanation and lesson examples stand.
- `design-chatter.md` (29) — nothing missed. First-person remarks, kinship references and personal traits belong to fictional characters. Retain the rejected example and dialogue.
- `design-performance.md` (25) — nothing missed. References are to sections and display elements. The technical evaluation stands.

The four introductions initially claimed exact reproduction despite the rewritten attributions. All four now distinguish the paraphrases and keep their historical context and references. No open findings remain in the assigned scope.

I found no remaining direct owner quotation, personal detail or address from the owner to a session in these texts. An independent comparison also found identical ordered number sequences, inline code, headings and document references in all four pairs. These checks cover only the supplied versions and assigned paths. They establish no wider repository coverage, link resolution or runtime behaviour. No source or candidate edits, hosted changes or game checks.
