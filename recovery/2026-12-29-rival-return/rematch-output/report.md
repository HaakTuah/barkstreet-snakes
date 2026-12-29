# Solo replay and the next rival

**Play again gives another round, with no claim on the rival who just beat you.** The current solo death and end cards give no way to reserve that rival. To secure a particular opponent, choose them on the start card before playing. A held seat lasts for the visit. A player's wish for a rematch after a surprise loss is plausible. This reading supplies no evidence of how often that happens.

**Smallest cue I would consider** is **Deal & play** in place of **Play again** on both solo player result cards when all three seats are Any. Keep the primary action and its shortcuts, focus, protections against accidental presses, countdown and skip intact. The two sites are `game/round.js` lines 232 and 282. Exclude the host action at 277, the online override at 234, Watch and any round with a held seat. In ordinary solo play the round's chosen flag suffices to distinguish none from some. It cannot distinguish one from three.

This makes a new deal explicit before committing without promising different names. It adds no step, seat editor or persistent state. It costs the familiar Play again wording, may suggest playing cards, and still leaves a player wanting the same opponent without a direct route. It changes the spoken button label too. The automatic card announcement omits actions (`game/cards.js` 20–23, 65–72, 92–100). Fit, comprehension and desirability are unverified. Design 33, “The cards, by the board”, makes extra copy costly on crowded cards. Keep the current words if a cue cannot earn its space. A label alone cannot deliver a requested rematch.

## How long can it take?

From a full 18-key deck with no choices or other draws, six starts of three cover it. These are two possible consecutive shuffles, cut into groups of three.

```text
ABC DEF GHI JKL MNO PQR
BCD EFG HIJ KLM NOP QRA
```

A played in group 1 and can miss all ten intervening groups before returning on the eleventh subsequent start, group 12. This is the extreme for uninterrupted aligned full decks, first group to last group of the next. Six starts measured from an arbitrary point need not cover the cast. In the other direction a previous deck ending ABC can be followed by ABC immediately. Even a single remaining A can yield ABC then ADE when the fresh shuffle begins ABCDE. The copy of A in the new deck waits because it is already seated in the crossing deal. These are constructions, with no frequency estimate.

**Dealt, seated and played differ.** `lineup.js` 40–61 drains eligible keys, shuffles behind the remainder if necessary and skips held names and duplicates within the draw. `game/round.js` 14–26, 52–55, 75–95 marks the lineup spent at countdown. A confirmed restart consumes another deal even if the previous play was cut short. The player's result is saved when known, rival results only at round end (288–312). The deck advances independently of completed scores.

- On ABC, selecting Any again for A can show DBC before a move. A counts as dealt and is left out. Alternatively choose D for A, then release D. A deck headed by D can give DBC again with no held seats. Selecting C from another seat swaps occupants. The Any blurb at `game/cards.js` 203 overstates actual meetings if read literally after edits (179–215, 226–245). A safer meaning is “Any draws from the deck.” A cosmetic cue alone does not fix this separate ambiguity.
- For a held D in seat two, a fresh ordered deck gives ADB, then CDEF on Watch. D is skipped during the draw and remains in the deck if present. Holding all three consumes no cards for solo play. Any held rival marks the round chosen. Automatically holding the last lineup would change future variety and record meaning (`game/round.js` 23, 52–55, 300, 310).
- Deck storage normally persists in the browser, with in-memory fallback. Choices use the visit's tab storage, normally surviving reload. Unspent dealt keys ordinarily return on top when replaced, or at arbitrary positions on page hide. A cache restore removes the returned keys again. These qualifications matter to any forecast (`lineup.js` 10–38, 64–88, `records.js` 18–33, `game/round.js` 16–26, 58–73). A preview that calls deal would spend keys and would need rollback.

## Direct starts in the named controllers

Source count from the checkout root, excluding the function declaration, limited to these seven controller files.

```sh
grep -nE '(^|[^[:alnum:]_])start\(' game/input.js game/round.js game/cards.js game/hud.js game/screen.js game/core.js game/friends.js | grep -v 'function start(' | wc -l
```

Both counts: 7 source lines and 7 rows.

| Direct call | Solo effect |
| --- | --- |
| game/input.js 98 | Ready steering uses the displayed three and goes straight to play. |
| game/input.js 229 | Confirmation with Enter or R while asked starts over with a fresh deal. |
| game/input.js 232 | Ordinary Enter or R when out, watching or over starts player mode, three seats. Ready uses its displayed three. |
| game/input.js 433 | Play from Ready uses those three. Play again after death or a result and Play after Watch deal three subject to holds. |
| game/input.js 438 | Touch Start over while paused and already out starts the current mode anew, three if originally playing, four if Watch only. |
| game/input.js 439 | Watch rivals at Ready keeps the displayed three and adds one. From player results, Watch rivals deals four. Watch again also deals four. |
| game/round.js 186 | Confirming Start over by button while alive redeals, Keep going resumes the existing round. |

Keep watching at death simply hides the card while the current round continues. A nap's Enter ordinarily wakes, R while alive asks, and an ordinary countdown Enter or R goes ahead. A focused button, name field, open picker or pending result can own or intercept a key. See `game/input.js` 147–152, 183–232, 418–440 and `game/round.js` 169–201, 229–235, 274–284. The countdown shows a lineup after commitment. Its seats cannot be chosen there (`game/round.js` 120–129, `game/cards.js` 112–136, 179–184). A rival tag opens a note, not a seat selector (`game/hud.js` 25–49). A host has a separate editable lobby path (`game/friends.js` 67–83, 274–280).

## Readings taken and limits

Revision `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Named sources above plus `game/screen.js` 349–369, 408, `game/core.js` 70–83, 141–142 and the buttons in `index.html` 141–149. Design 39 “The rival line-up”, 33 “The cards, by the board” and 43 “The start card” establish the intended variety and controls. Read AGENTS, its six imports, other-builders, tools, reviewer, both review guidelines, SECURITY, bugs, sweep guidance in cleaning, and tests. No claim of repository-wide coverage or a demonstrated defect in the deal.

`node ../rematch-output/check.mjs` passed under Node 24.22.3 from the checkout root. It runs only lineup and the isolated dealLineUp, lineUp and reseat functions with invented keys, in-memory maps and fixed shuffle permutations. It checks both deck examples, mode-sized draws, holds, edits, returns and cache removal. Mode routing, card wording and result handling are source readings only. No game, suite, browser, player observation or repository change. All holds remain.
