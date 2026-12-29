# Issue 851 • Source comment coverage

At revision `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, this screen found no comment attributing speech to the owner or promising original owner wording. No edit identified. The issue’s timing and review conditions remain in place.

## Scope and count

Source is section L of the source inventory in `plan.txt`, excluding `tools/`. The selected paths are distinct and tracked at the stated revision. Other sections and tools are outside this pass.

```sh
awk '/^L No strong/{a=1;next} a && /^[A-Z] /{exit} a && NF && !/^tools\//{n++} END{print n}' plan.txt
```

Both counts: 118 selected paths, 118 path rows.

Comment counts are lexical units. Each line comment counts once and each block comment counts once across lines. A total of 5,623 units were screened.

- 111 JavaScript files yielded 5,429 comments through static parsing with the parser bundled in Node.
- Six CSS files yielded 169 block comments. The scan skipped strings and reconciled all opening and closing delimiters.
- One HTML file yielded 22 markup comments plus one JavaScript comment in each of three inline scripts. Markup was read with the standard HTML parser and the scripts parsed separately.
- No parser failures or missing paths. No project file was executed.

## How to read the result

The screen checked every extracted comment in memory for attribution, references to original text, reporting verbs, first-person requests and quotation cues. It also grouped consecutive comments, inspected neighboring comment positions across gaps and compared normalized repeats and short fragments. I reviewed masked candidate contexts manually, including the distinction between game actors, interface text and editorial attribution. On audio, character and networking paths the screen concerned comment attribution only. I did not review implementation, media, dialogue, protocol content or data.

At `update.js:120` the comment refers to a request in an update context without naming the requester or giving their words. First-person fragments in AI comments occur amid descriptions of game choices. Neither supplied evidence of owner speech. No parallel source text or linked records were consulted. Unmarked text copied without attribution or a reference far from its source could escape this screen.

Each “nothing” below means no actionable attribution or promise of original wording surfaced under those limits.

| Path | Comments | Finding |
| --- | ---: | --- |
| `ai/beetles.js` | 56 | nothing |
| `ai/buffers.js` | 56 | nothing |
| `ai/core.js` | 92 | nothing |
| `ai/evaluate.js` | 130 | nothing |
| `ai/flash.js` | 36 | nothing |
| `ai/food.js` | 118 | nothing |
| `ai/moods.js` | 47 | nothing |
| `ai/powers.js` | 102 | nothing |
| `ai/risk.js` | 67 | nothing |
| `ai/rivals.js` | 88 | nothing |
| `ai/rivals/capricious.js` | 11 | nothing |
| `ai/rivals/colonist.js` | 10 | nothing |
| `ai/rivals/copycat.js` | 13 | nothing |
| `ai/rivals/creeper.js` | 3 | nothing |
| `ai/rivals/desperado.js` | 5 | nothing |
| `ai/rivals/drab.js` | 2 | nothing |
| `ai/rivals/ghost.js` | 4 | nothing |
| `ai/rivals/gobbler.js` | 7 | nothing |
| `ai/rivals/joker.js` | 7 | nothing |
| `ai/rivals/mason.js` | 5 | nothing |
| `ai/rivals/metagamer.js` | 11 | nothing |
| `ai/rivals/mute.js` | 3 | nothing |
| `ai/rivals/ouroboros.js` | 3 | nothing |
| `ai/rivals/sniper.js` | 3 | nothing |
| `ai/rivals/sovereign.js` | 11 | nothing |
| `ai/rivals/star.js` | 15 | nothing |
| `ai/rivals/vulture.js` | 4 | nothing |
| `ai/rivals/wildcard.js` | 5 | nothing |
| `ai/room.js` | 45 | nothing |
| `ai/search.js` | 34 | nothing |
| `ai/sight.js` | 34 | nothing |
| `ai/spit.js` | 53 | nothing |
| `ai/styles.js` | 45 | nothing |
| `audio/cues.js` | 163 | nothing |
| `audio/music.js` | 90 | nothing |
| `audio/sound.js` | 161 | nothing |
| `audio/weather.js` | 29 | nothing |
| `chatter/impressions.js` | 5 | nothing |
| `chatter/moments.js` | 111 | nothing |
| `chatter/talk.js` | 139 | nothing |
| `chatter/voices.js` | 40 | nothing |
| `chatter/voices/capricious.js` | 2 | nothing |
| `chatter/voices/colonist.js` | 1 | nothing |
| `chatter/voices/copycat.js` | 2 | nothing |
| `chatter/voices/creeper.js` | 1 | nothing |
| `chatter/voices/desperado.js` | 1 | nothing |
| `chatter/voices/drab.js` | 1 | nothing |
| `chatter/voices/ghost.js` | 1 | nothing |
| `chatter/voices/gobbler.js` | 1 | nothing |
| `chatter/voices/joker.js` | 6 | nothing |
| `chatter/voices/mason.js` | 2 | nothing |
| `chatter/voices/metagamer.js` | 1 | nothing |
| `chatter/voices/mute.js` | 2 | nothing |
| `chatter/voices/ouroboros.js` | 1 | nothing |
| `chatter/voices/sniper.js` | 1 | nothing |
| `chatter/voices/sovereign.js` | 1 | nothing |
| `chatter/voices/star.js` | 4 | nothing |
| `chatter/voices/vulture.js` | 1 | nothing |
| `chatter/voices/wildcard.js` | 2 | nothing |
| `docs/archive/handoff/stage-bridge-glitch.js` | 16 | nothing |
| `engine/beetles.js` | 64 | nothing |
| `engine/core.js` | 105 | nothing |
| `engine/crashes.js` | 82 | nothing |
| `engine/fight.js` | 18 | nothing |
| `engine/food.js` | 89 | nothing |
| `engine/landings.js` | 61 | nothing |
| `engine/luck.js` | 9 | nothing |
| `engine/pits.js` | 19 | nothing |
| `engine/roll.js` | 34 | nothing |
| `engine/weather.js` | 38 | nothing |
| `game/banners.js` | 32 | nothing |
| `game/book.js` | 23 | nothing |
| `game/cards.js` | 47 | nothing |
| `game/hud.js` | 95 | nothing |
| `game/input.js` | 205 | nothing |
| `game/lessons.js` | 103 | nothing |
| `game/round.js` | 119 | nothing |
| `game/toasts.js` | 99 | nothing |
| `index.html` | 25 | nothing |
| `lineup.js` | 26 | nothing |
| `net-relays.js` | 151 | nothing |
| `net.js` | 99 | nothing |
| `render/bird-draw.js` | 63 | nothing |
| `render/bird-drum.js` | 35 | nothing |
| `render/bird.js` | 86 | nothing |
| `render/blasts.js` | 17 | nothing |
| `render/bodies.js` | 120 | nothing |
| `render/burrows.js` | 109 | nothing |
| `render/core.js` | 173 | nothing |
| `render/corpses.js` | 16 | nothing |
| `render/cut.js` | 34 | nothing |
| `render/edges.js` | 36 | nothing |
| `render/events.js` | 81 | nothing |
| `render/faces.js` | 139 | nothing |
| `render/gaze.js` | 19 | nothing |
| `render/holes.js` | 114 | nothing |
| `render/jumps.js` | 80 | nothing |
| `render/lead.js` | 151 | nothing |
| `render/looks.js` | 187 | nothing |
| `render/setup.js` | 23 | nothing |
| `render/shadows.js` | 80 | nothing |
| `render/shield.js` | 7 | nothing |
| `render/sprites.js` | 146 | nothing |
| `render/stamina.js` | 34 | nothing |
| `render/tongues.js` | 89 | nothing |
| `render/watch.js` | 9 | nothing |
| `render/world.js` | 51 | nothing |
| `render/you.js` | 31 | nothing |
| `scores-screen.js` | 18 | nothing |
| `style/access.css` | 20 | nothing |
| `style/beside.css` | 16 | nothing |
| `style/font.css` | 1 | nothing |
| `style/header.css` | 25 | nothing |
| `style/panels.css` | 74 | nothing |
| `style/small-boards.css` | 33 | nothing |
| `sw.js` | 15 | nothing |
| `update.js` | 29 | nothing |
| `version.js` | 9 | nothing |
