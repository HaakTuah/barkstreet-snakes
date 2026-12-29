# #843 whole HUD comparison with #783 round data

Ran the new round-probe.cjs on Node 24.22.3 against two complete game/hud.js texts. The compared HUD blobs are 7f5ee66e before and 6641a0bd after. Both inputs use game/round.js blob 8c502e10. Only the HUD text executes in isolated contexts. The inputs are file arguments, in that order.

```sh
node round-probe.cjs before-hud.js after-hud.js
```

| Synthetic seat | Input | HUD draws per version | Matched events |
| --- | --- | ---: | ---: |
| Local, seat 0 | Keyboard | 9 | 260 |
| Local, seat 0 | Touch | 9 | 260 |
| Guest, seat 1 | Keyboard | 11 | 420 |
| Guest, seat 1 | Touch | 11 | 420 |

Across 40 draws, the two traces matched on 1,360 events per version. These include synthetic setup changes, draw boundaries, recorded writes, engine queries and effects. The callable gains the enumerable tag property. Neither revision needed a selector or a partial declaration.

- The fixture follows game/round.js lines 8–30 and 46–48. A WeakMap holds a fresh record for each board. The board rejects reads of went, passedBest and steered. The HUD sets passedBest once the local score exceeds best, bumps once, and can bump again on the replacement board. The first record remains distinct. The fixture supplies the saved best after death, following lines 301–312. It does not write storage.
- A lean mark appears after went. A new board clears it until the plentiful mark appears. For the guest, a second forced draw on each board follows supplied seat scores, as in game/friends.js lines 391–398. Seat 0 has 9 and the guest has 2. The display and stamina use the guest. These are post-input values, with no peer, parser, or transport involved.
- The script uses the real buildTags, openNote, noteNowFor and closeNote. The synthetic loss cause stays while the note changes with a rival's power and wrap expiry. The starvation class and accessible text switch at warning values 0.999 and 1. The 125/1000 bar rounds to 13%.

## Shared observation

An old note kept open through a synthetic board replacement briefly regains the expired wrap text. The new board clock starts at zero while the old rival still has its earlier expiry. Both versions refresh the old note on the forced draw. The explicit close then hides it and clears the cause. The card path calls closeNote synchronously in game/cards.js line 44. This observation shows a transient intermediate state only. It establishes neither a visible defect nor a regression.

The fixture models the registry and inputs. It does not execute the controller, run a round, render HTML, validate focus or layout, measure time, play audio or prove network behavior. Full-script results do not resolve any declaration-only harness incompatibility. No installed checks, selectors, contracts, baselines or shipping sources changed. This is supplemental evidence only.
