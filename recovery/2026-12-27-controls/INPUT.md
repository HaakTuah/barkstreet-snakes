# Which action does a control take?

Three comparisons used selected decision code on original main with supplied state and event records. Each used an isolated local Node 24.22.3 process. [Source selections](sources.tsv) and [observed digests](checks.tsv) identify the inputs and outcomes. No page, real connection, game, AI or project suite ran.

## The old button and the new state

The interim card still says **Keep watching** when the supplied state changes to over. The button has no explicit action override. The handler in `game/input.js` 435–440 chooses the fallback from the current state. While running, the fallback hides the card. Once over, it requests an AI-only start. A fresh accepted click can therefore request a restart even while the old label is showing.

[Six mouse cases](watch.tsv) use a visible interim card stamped at 1350 ms. Except for the running control, the duel ends at 3000 and the different final card is due at 3600. Inputs include both a mouse press and a positive-detail click. For the rapid sequence only the last press receives a click. The settle interval is 500 ms from the displayed card's stamp, and a gap of 350 ms starts a new sequence. Immediately after the supplied 3300 ms frame check, a fresh mouse click with detail 1 sees a settled interim card. With no click the visible overlay permits delivery at 3600 even with last words active. At 3900 the new card is too recent. At 4200 the same handler sees **Watch rivals** on the actual final.

The recorder stopped at the start request with the shown and pending card references still distinct. It did not observe a new board, cancellation of the final, countdown, storage or lost results. The comparison supplied both descriptions, a valid enabled target, a clock and the relevant display effects. The frame and page clocks have separate roles as shown in [the timing guide](../2026-12-27-readers/TIMING.md).

## The guide and the repeat guard

With a paused offline card and no picker, [the first G](keys.tsv) requested focus on Close. A repeated G sent there closed the guide and requested its opener. A further repeat did nothing. In the release control, keyup alone left the guide open. A new press closed it. Repeated P on the closed card made no nap request. Fresh P made one.

The open guide path at `game/input.js` 204–209 precedes the general repeat guard at line 214. Selecting the same tab again reaches `game/book.js` 126–130. Under these conditions the delivered repeat conflicts with the held-key rule in `docs/design/42-controls.md` 17–20. The supplied target follows a successful focus request. Native focus and delivery have yet to be checked.

## Two reasons to give up control

In [the ordered samples](return.tsv), a healthy sample returned control after silence alone. A tab switch alone kept the stand-in until an accepted turn. When silence came first, the later away sample kept the original reason for taking over. After back, the first healthy sample returned control before a turn.

The threshold is strict. A quiet interval of 750 ms did not start the stand-in and 751 did. In `game/friends.js` 234–240 the reason is stored on acquisition. The overlapping case assumes the same eligible seat, one away sample and no intervening healthy sample before away. In the table a numeric input is the supplied quiet interval. When away is set, the lookup is skipped. Handback records a request only. See `docs/design/22-play-with-friends-online.md` 110–119 for the two intended behaviors. No transport ordering or actual steering was observed.
