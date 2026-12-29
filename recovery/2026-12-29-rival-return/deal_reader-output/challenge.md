# When a solo rival comes back

Revision `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Independent adversarial reading, 2026-12-29.

**A rival you just played can miss eleven more starts even with every seat on Any.** The twelfth must include them. Ten is tight only for the aligned case. The same trio can also return in the same order on the very next start.

Count the next accepted solo player starts, with the same pins, a preserved deck and no intervening selections, returns or other draws. Track an unpinned rival by key. The bounds describe possible orders in the dealing code. They give neither elapsed time nor the odds of an outcome.

| Other seats pinned | Eligible keys | Draws per start | Most starts missed | Back by subsequent start |
| --- | ---: | ---: | ---: | ---: |
| None, always aligned | 18 | 3 | 10 | 11 |
| None, arbitrary valid remainder | 18 | 3 | 11 | 12 |
| One | 17 | 2 | 16 | 17 |
| Two | 16 | 1 | 30 | 31 |

A pinned target appears every time. With all three seats held, there is no unpinned target in that round.

## Upper bound and witnesses

In `lineup.js` 44–61 the saved deck is deduplicated. A deal drains eligible keys in order. A refill appends all missing keys, including keys already emitted in this call. Those already emitted are skipped and left in the deck. They cannot appear twice in one deal. A pin is skipped too. There are enough distinct keys to fill every open seat on that first refill.

Let E count eligible rivals and k count open seats. If the target is still in the deck it returns within ceil(E/k) further starts, since a refill waits until all eligible leftovers are drawn. Otherwise at most r = E−1 eligible keys remain. Before the target returns at most r old keys and E−1 other keys in the next shuffle can go out. A key skipped across that boundary still uses only one slot in the new shuffle. Thus at most floor((r + E−1)/k) whole starts miss. Aligned triples have r ≤ 15 once the target has been drawn. The other maxima use r = E−1.

The isolated script checks each extremum from empty storage with fixed seat states. For the eleven misses, number the keys 0 through 17. Put 17 first by swapping it with 0 in each of the first two shuffles, leaving the other positions alone. Select Any again for the middle seat before the first start. That spends four keys altogether. Four more starts consume twelve, leaving 16 and 0. The next start gets 16, 0, 17. Now 17 is the target.

- The next five starts use 1 through 15.
- Start six takes 16 and 0, refills in numeric order, skips 0 and takes 1.
- Starts seven to eleven use 0 and 2 through 15. Start twelve gets 16 and 17 plus a third key.

A previous Ready → Watch can account for the same four initial keys. With one pin, eight pairs leave one old key. Draw the target from the fresh shuffle beside it and place it last in the following shuffle. With two pins, single draws from first to last in consecutive shuffles suffice.

The script uses dyadic fractions strictly inside Fisher–Yates buckets. Only their bucket choices matter. For a first-to-last example the other positions can vary. The deal uses `Math.random`, independent of the engine's seeded replay mechanism (`engine/core.js` 108–125). No specific browser stream, seed or probability is established.

## Challenge to the initial reading

I read `rematch-output/report.md` and its fixture after deriving and checking the bounds. Its ten-miss claim is correctly limited to aligned triples. Extending it to ordinary unpinned replay would fail after a single Any edit. Its zero and 0.99 constants select valid shuffle buckets, and its four-card draw after the pinned example represents a later Watch. Watching directly from Ready instead keeps the displayed trio and adds one. The fixture's direct seat writes set up states. Solo results offer no such editor.

I confirmed the seven direct start lines it names and their interpretation. In particular, starting consumes the lineup at countdown (`game/round.js` 75–95), including an abandoned start. Skipping the countdown, resuming, or keeping watch on a death card does not deal again. Confirmed Start over does. Fresh Watch deals four minus pins. Extra Watch rounds, rejected ready seats or abandoned starts can repeatedly consume the target outside the rounds a player counts. There is no corresponding guarantee for completed player rounds across those interruptions. Page hide can return unspent keys and a restored page can remove them again (`game/round.js` 58–73). Multiple writers or storage loss would also invalidate a single-deck forecast.

A matching human name is suffixed by the engine, leaving the rival's key intact (`engine/core.js` 88–90, 112–125). A tag can describe another rival's style without substituting that rival (`game/hud.js` 56–58). The picker can swap names or release a pin only while choosing. A rejected deal counts as met (`game/cards.js` 179–203, 228–256). A seat can therefore show the same rival on release, and a different one can be spent unseen.

## Wording

**Keep “Play again”.** “Deal & play” accurately signals an action with all three seats open, even if they repeat. It may suggest cards or a chance to review the deal, and gives no way to secure another encounter. It would be false for three held seats. It also changes the accessible button name without adding the cue to the automatic announcement (`game/cards.js` 20–23, 65–72, 92–100). The two solo cards have little spare space (design 33). There is no evidence here of player demand or comprehension.

If the aim is explaining Any, consider replacing its existing promise at `game/cards.js` 203 with “This seat gets a draw each round.” That keeps the explanation where the choice is made and avoids a promise of meetings after discarded draws. It will not help someone seeking a rematch after a loss. Pinning before play remains the way to guarantee a particular rival. No dealing defect established.

## Scope and evidence

`node ../deal_reader-output/check.mjs` passed from the reviewed checkout with Node 24.22.3. Invented keys, in-memory storage, isolated current `lineup.js`, `dealLineUp`, `reseat` and `lineUp` only. Other routes and the companion fixture were read as source. No game, browser, suite or repository edit. All holds stand.

Read AGENTS and its imports, other-builders, tools, reviewer and both review guidelines, SECURITY, slop bar, tests, bugs and cleaning. Consulted designs 39 “The rival line-up”, 33 “The cards, by the board”, 43 “The start card” and named index entries. In addition to the citations above, checked the relevant controller lines in `game/input.js`, `game/core.js`, `game/friends.js` and `game/screen.js`, script entries in `index.html`, storage in `records.js`, count in `tuning.js`, pool and seed declarations in the directly linked AI and engine files, and the relevant records and input test references. The aligned first-deck checks in `tools/records-test.js` 174–200 do not establish an arbitrary sliding six-start guarantee.
