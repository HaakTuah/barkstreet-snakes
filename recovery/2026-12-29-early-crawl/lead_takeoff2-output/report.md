# Keep the wake move and hold the distant-third crash

Use this replacement patch alone against `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. It changes only `meetings` in `render/lead.js`. The first proposal and its checks are intact.

## Reproduce

From the pinned clean scratch checkout with Node 24.22.3, run the following.

```
node ../lead_takeoff2-output/check.mjs base
git apply ../lead_takeoff2-output/fix.patch
node ../lead_takeoff2-output/check.mjs candidate
```

Each intended mode passed 28 three-step human boards and 20 isolated checks. The revised expectations failed on clean main for an ordinary crawl and on the first patch for the wake. Forward and reverse patch and whitespace checks passed. The checker includes the local direction fallback for the additional viewer cases. No frame, suite, gate or publication. All holds remain.

## Why change the first guard

* A stuck head may auto-turn as its stun expires in `engine/step.js`. The direct timer fixture waits two moves at (9,9), facing east, then goes south to (9,10). With no power or steering input, the first patch newly held it. The revision leaves that tick alone, including cases where steering would override the turn. Main’s incorrect eastward guess remains. This fixture does not recreate the original crash.
* My earlier reason for guarding against a new span from a dash was mistaken. In `engine/powers.js`, even when cutting, the hole test still runs after the cut counter decreases. A flash stops at the hole or sooner. Settling only shortens its path. Only cells before the last go into the body before collision checks. A cut removes support. A distant third therefore no longer prevents a hold when the sole flier’s current head is over a pit. That head still rules out support on a landing or bump under `bridgeAt`.
* Over bark a bump can restore support. The hold there requires an ordinary flight with an airborne step remaining and only two living snakes. `render/marks.js` lines 661–678 fill the live list with the actual living objects before prediction and meetings. Its length replaces the previous scan.
* A retained segment can belong to a flier. Conversely, a lifted body can conceal a valid jump landing from `hopsTo`. The correction remains after head comparisons, skips airborne riders and visible power requests, and leaves jump planning alone. This preserves a shared target hold and both queued jump plus flash takeoffs.

## Independent controls

The rider advances east toward (10,9). A jumper heads north over pits at (10,9) and (10,8), with the latter removed for the settled crossing. Both viewer choices and both live orders give the same results. Advance and hold describe the raw movement bit after meetings.

| Third move | Main | Revision | Actual rider |
| --- | --- | --- | --- |
| Crawl | Advance | Hold | Crashes |
| Known jump | Advance | Advance | Takes off |
| Jump after prediction | Advance | Hold | Takes off |
| Turn after prediction | Advance | Hold | Turns north |
| Settled crossing | Advance | Advance | Crosses |
| Opposing rider | Hold | Hold | Crashes |
| Distant third | Advance | Hold | Crashes |
| Stun expires | Advance | Advance | Turns south |

A later jump or turn changes the outcome of an identical preview. The patch cannot anticipate either. No claim about input freshness, network delivery or final pose.

## Earlier controls and limits

At (10,3) the two-seat cases still hold the three crashes per order and keep both crossings. On three-human boards the real crossing after a bump advances, as do two no-bump crashes above bark. Both hidden-landing crawls hold. The north and south takeoffs still advance with or without a simultaneous flash, even though the preview misses lift. A flash alone still advances before a crash. The checker verifies raw offsets at zero, quarter and half cell before move three. It checks no eventual landing.

The earlier 18 isolated controls remain, with the over-pit grounded-third expectation corrected. Two additional controls distinguish wake from one tick past wake. The original passing ground crossings alone would have missed the automatically steered move. The independent wake and distant-third boards now catch both shortcomings.

Same pinned project, builder, privacy, bug, cleaning, test and shape guidance, design 03, 40 and 42 passages, preview and rule sources and seeded rules setup as in the first proposal. Added the independent challenge and checker, verified the live list passage and rechecked the power, step and bridge rules. The preview and body shaping sections could be separated for readers needing only prediction.
