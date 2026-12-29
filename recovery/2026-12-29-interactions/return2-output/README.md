# Replay regression proposal

`replay.patch` adds 35 lines to `tools/rules/32-online-replay.js` at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. It leaves all existing assertions intact. The original one-line controller change stays separate.

From a disposable checkout of that base, set `proof` to this folder and `fix` to the original `return.patch`. Run separately with Node 24.22.3.

```sh
git apply "$proof/replay.patch"
node "$proof/focused.cjs"
git apply "$fix"
node "$proof/focused.cjs"
```

**Main passed four of five checks. The controller candidate passed five.** Only a sampled tab switch during an active quiet takeover failed. On host seed 42, guest seed 43, silence of 751 ms and a bite staged above (18,5), the first healthy tick after back and jump release moved left to (17,5) on main, pilot off. The candidate moved up to (18,4), pilot on. The decoded guest agreed in both cases.

Traffic alone and away/back between ticks both released control. An immediate downward swipe entered the queue and moved down. A perpendicular swipe after the healthy tick also steered on each board.

This focused runner loads the suite setup, comparison helpers and the new cases through the existing host and guest fixtures. Silence is supplied. No transport, screen or full round ran. Earlier quick checks covered the original trees before this test addition. Run the full rules suite with both patches before adoption.
