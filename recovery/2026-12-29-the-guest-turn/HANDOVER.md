# Barkstreet Snakes · 29 December 2026 · The guest turn

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## A guest can take the last apple

[Two complete proposals](../2026-12-29-one-move-left/HANDOVER.md) · [Independent account](teach_twomouth-output/challenge.md) · [40 paths per proposal](teach_twomouth-output/check.mjs.txt).

For this one opportunity, start with the [ten-file patch](../2026-12-29-one-move-left/teach_tinyfeed-output/whole.patch) when permitted. The [larger alternative](../2026-12-29-one-move-left/teach_bitewide-output/whole.patch) covers more of the voice system. They agree on this result. Both patches are separate from the earlier nine-file version.

Reproduce on Node 24.22.3. With sibling evidence folders restored and .mjs.txt renamed to .mjs, apply one patch to pinned main with `git apply --index`. Check `git write-tree`. Run `node ../teach_twomouth-output/check.mjs` on the small tree `453379e8cdd03518c61ed6f22d3335596e00a24a`. Pass --wide on the larger tree `83cb5e5390cbd1c42d1825dadfb1ce32316043b6`.

* Seed 7, normal season, four human seats. As the guest Orange in seat 2 press Left on 1 to dash, Up 2, Right 5, Up 8 and Left 14. That joins Green’s local route at (15,11) on move 17. Up 28, Right 36, Down 44, Left 52, Up 60, Right 76 and Down 82. Swallow the mushroom at (11,12) on 93.
* Right 98 and Up 102 alone lose. Add one fresh Down on 96. That extra step leaves Orange below the apple. Up on 102 now spits and eats at (15,16) in time. Both controls and five opening points passed on each seat, for both endings. A first opening on 101 is too late to explain the earlier dash.
* Both trees passed five offline suites. Each gave Chatter 7,090, rules 690, records 49, service worker 79. The guest matched the host on 5,360 ticks and 101,837 checks. In the focused route the guest uses real listeners with parallel immediate host input. No transport, device or human comprehension result.

## Restored local checks

[Loader](teach_tinyfeed2-output/check.mjs.txt) · [account](teach_tinyfeed2-output/report.md). On the smaller tree run one older fixture per process with `node --import ../teach_tinyfeed2-output/check.mjs ../teach_bite-output/check.mjs`, substituting the named fixture. The preload supplies the declaration already in game/core.js line 224 to local lesson contexts that lack it. All twelve passed with their original assertions and script hashes. Nine used it. Keep the original failures without that setup visible. Treating any meal event as local growth instead reverses the order in the snow case that supplies a spill event without a new meal stamp. The game was left alone.

Use check.mjs for teach_hint2, teach_three2, teach_live2, teach_food, teach_waiting, teach_urgent, teach_steer2, teach_say2 and teach_bite. Include teach_live2 extra.mjs, teach_snowread2 one.mjs and teach_snowread skip.mjs. Folder names end in -output. This loader belongs to scratch tests only.

## Two independent findings on the larger tree

[Shared stamina](teach_recharge-output/challenge.md) · [48 paths](teach_recharge-output/check.mjs.txt). The check uses the [openmeal fixture](../2026-12-29-two-first-turns/teach_openmeal-output/check.mjs.txt). From Go dash on 1, try again on 2, Up 9, Right 13, eat on 18, Up 19. Jump on 23 and 24. Stamina falls just short through move 29. Neither player jumps. Only the guest can get and spend the bare-bark two-press lesson. A single on 24 gets that line for both, while 24 plus 25 actually jumps on 30. The words are true for a retry. They do not explain the missed double. Explicit refusals, pickups and successful retries passed. Keep the credit difference open.

[Woodpecker under the body](teach_underbody-output/report.md) · [increment](teach_underbody-output/fix.patch) · [test](teach_underbody-output/check.mjs.txt). On 83cb5e53 this produces `662d0b587b21716bd577977e353b8caab3113b04`. Turning Up at (14,10) lets the bird peck under the body while the head escapes. Right then straight takes the apple at (16,9). “Only my head can fall in.” explains why a body survives without promising a bridge to someone else. The parent failed its new check. Ten selected checks passed on the proposal, as did shape with 2,351 functions and 328 imports. Tail clearance can end a very short reading even after placement is counted. Keep the duration question open and the earlier design 38 wording in view.

## Recovered from Git

Replayed the previous smaller pair with 22 checks, the small pickup increment with three and the larger increment with five. Direct application from main reproduced the same small and large trees with all 15 and 24 selected checks respectively. The twelve separate local fixtures above include three of those 15. Their nine setup failures are resolved by the loader alone.
