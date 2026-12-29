# Issue 851 · Tool and test comments

The opening comment at `tools/rules/27-dropped-charges.js:1–3` introduces a quotation from a queue entry. Lines 2–3 read as a gameplay requirement. The comment does not establish who wrote that entry. Check the corresponding queue record for attribution within the authorized source review before treating the quotation as owner speech. No linked material was opened.

No other direct attribution identified in the screened comments. In particular, the opening and continued fragments at `tools/input/06-flags-and-banners-in-turn.js:1–8,98–115,132–135` sit among game messages and UI references. First-person continuations at `tools/rules/30-outline-floor-fight.js:146–159` describe the perspectives of participants in examples. Neither warrants rewriting on punctuation alone.

## Scope and limits

The source is section L of the assigned path index, limited to paths beginning with `tools/`. Each path was checked against the tracked files at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. The count command from the directory containing that index is

    awk '/^L /{i=1;next} /^[A-Z] /{i=0} i' plan.txt | grep -oE '\btools/[-.a-zA-Z0-9_/]+' | sort -u | wc -l

Both counts: 89 source paths and 89 rows.

The in-memory search grouped line and block comments, then checked remaining delimiters for embedded comment fragments. Manual review used masked cues for speakers, introductions, quotations, references, continuations and nearby context. Two passages triggered a conservative exclusion filter and stayed unread. No inference about their content follows. The scan was lexical and can miss ambiguous comment syntax or unattributed wording. No game, suite or simulation ran. The review did not assess logic, behavior, safeguards, data, results or trial evidence.

In the rows below, “nothing” means no candidate for direct owner speech in the reviewed comments. All holds remain.

- `tools/browser.js` — nothing elsewhere. Lines 204–205 withheld by scope filter.
- `tools/chatter-test.js` — nothing.
- `tools/chatter/01-playing-every-voice.js` — nothing.
- `tools/chatter/02-woodpecker-and-choking.js` — nothing.
- `tools/chatter/03-beetles-and-star.js` — nothing.
- `tools/chatter/04-habit-names-whole-rounds.js` — nothing.
- `tools/chatter/05-sound.js` — nothing.
- `tools/chatter/06-babble.js` — nothing.
- `tools/crossings-test.js` — nothing.
- `tools/csp-test.js` — nothing.
- `tools/game-files.js` — nothing.
- `tools/input-test.js` — nothing.
- `tools/input/01-keyboard.js` — nothing.
- `tools/input/02-mouse.js` — nothing.
- `tools/input/03-touch.js` — nothing.
- `tools/input/04-banner-places-and-squashing.js` — nothing.
- `tools/input/05-beetles-and-woodpecker.js` — nothing attributable. Preserve in-game wording and examples.
- `tools/input/06-flags-and-banners-in-turn.js` — nothing attributable. Preserve in-game wording and examples.
- `tools/input/07-cards-setup-and-lessons.js` — nothing.
- `tools/layout/01-probes.js` — nothing.
- `tools/layout/02-helpers.js` — nothing.
- `tools/layout/04-heights-between.js` — nothing.
- `tools/layout/05-score-growing.js` — nothing.
- `tools/layout/06-one-screen.js` — nothing.
- `tools/layout/07-over-the-board.js` — nothing.
- `tools/layout/09-every-80-px.js` — nothing.
- `tools/layout/10-chatter-and-header.js` — nothing.
- `tools/layout/13-the-phones-bottom.js` — nothing.
- `tools/layout/99-summary.js` — nothing. No comment marker found.
- `tools/lessons-test.js` — nothing.
- `tools/licences-test.js` — nothing.
- `tools/licences.js` — nothing.
- `tools/markup-test.js` — nothing.
- `tools/news-starts-test.js` — nothing.
- `tools/news-test.js` — nothing.
- `tools/ok.js` — nothing.
- `tools/online-test.js` — nothing.
- `tools/parts.js` — nothing.
- `tools/records-test.js` — nothing elsewhere. Line 136 withheld by scope filter.
- `tools/render-test.js` — nothing.
- `tools/render/01-flash.js` — nothing.
- `tools/render/02-beads-and-pips.js` — nothing.
- `tools/render/06-flags-strikes-guide.js` — nothing.
- `tools/render/07-woodpecker.js` — nothing.
- `tools/render/09-chomps.js` — nothing.
- `tools/render/11-costume-change.js` — nothing.
- `tools/render/13-gold-portals.js` — nothing.
- `tools/render/14-stamina.js` — nothing.
- `tools/rules/00-setup.js` — nothing.
- `tools/rules/01-crashes.js` — nothing.
- `tools/rules/02-beetles-and-leaps.js` — nothing.
- `tools/rules/03-jump-and-flash.js` — nothing.
- `tools/rules/04-fire-weather-burrows.js` — nothing.
- `tools/rules/05-own-tail.js` — nothing.
- `tools/rules/06-round-four-rivals.js` — nothing.
- `tools/rules/07-round-five-star.js` — nothing.
- `tools/rules/08-round-six-rivals.js` — nothing.
- `tools/rules/09-woodpecker.js` — nothing.
- `tools/rules/12-rivals-pass.js` — nothing.
- `tools/rules/14-the-rivals-who-change.js` — nothing.
- `tools/rules/17-bridges.js` — nothing attributable. Preserve heading references and examples.
- `tools/rules/18-flash-cuts.js` — nothing attributable. Preserve heading references and examples.
- `tools/rules/20-beetles-and-the-beak.js` — nothing.
- `tools/rules/22-hunger-warning.js` — nothing attributable. Preserve heading references and examples.
- `tools/rules/24-stamina-seen.js` — nothing attributable. Preserve heading references and examples.
- `tools/rules/25-stamina-economy.js` — nothing attributable. Preserve heading references and examples.
- `tools/rules/26-noticed-like-people.js` — nothing attributable. Preserve heading references and examples.
- `tools/rules/27-dropped-charges.js` — check provenance of the quotation on lines 2–3 in the opening comment.
- `tools/rules/30-outline-floor-fight.js` — nothing attributable. Preserve heading references and examples.
- `tools/rules/32-online-replay.js` — nothing attributable. Preserve heading references and examples.
- `tools/rules/33-power-styles.js` — nothing attributable. Preserve heading references and examples.
- `tools/rules/33-sim-queue.js` — nothing.
- `tools/rules/35-abtest.js` — nothing.
- `tools/rules/36-standing.js` — nothing.
- `tools/rules/99-fork-moves.js` — nothing.
- `tools/scenes.js` — nothing.
- `tools/scope-test.js` — nothing.
- `tools/seeded.js` — nothing.
- `tools/shots.js` — nothing.
- `tools/sw-test.js` — nothing.
- `tools/title-s.js` — nothing.
- `tools/trace.js` — nothing.
- `tools/ui/01-desktop-picker-cards-and-notes.js` — nothing.
- `tools/ui/02-desktop-death-and-round-cards.js` — nothing.
- `tools/ui/04-column-beside-the-board.js` — nothing.
- `tools/ui/05-fullest-death-card-on-a-phone.js` — nothing.
- `tools/ui/06-phones.js` — nothing.
- `tools/ui/07-last-words-on-phones.js` — nothing.
- `tools/ui/08-update-between-rounds.js` — nothing.
