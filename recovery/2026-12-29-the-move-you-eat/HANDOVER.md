# Barkstreet Snakes · 29 December 2026 · The move you eat

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## The turn that saves Green

The apple can be eaten on the very move the mushroom comes out. [Fresh human opening](teach_mealjudge-output/challenge.md) · [replay](teach_mealjudge-output/check.mjs.txt). Use seed 7. Swallow on move 93. At ordinary speed Green reaches the apple on 101 while still unable to eat. Up on 102 misses it and Green starves. Add one forward Down dash on 96. The same Up now spits and lands on the apple just as hunger falls due. Green lives.

On the [smaller parent](../2026-12-29-food-and-rival/HANDOVER.md) `4d825166e747ad0c019fe8cb9a3097bd4296a935` the check fails with eight missed explanations across 16 keyboard and swipe routes. When the player has heard the need for food, Green drops “now” on swallowing but never explains when eating becomes possible. Blocking that first line can make the explanation appear instead.

Two separate options from that same parent. Apply only one at a time here.

* [Changed need](teach_changebite-output/fix.patch) → `46965d614ec107d9caff3b7d987cf9e21fe226d8`. [Report](teach_changebite-output/report.md) · [six openings](teach_changebite-output/check.mjs.txt). One alarm. The new explanation gets its own chance to be seen. The first replay above, the 24 earlier meal cases and the pressed-square check with --fixed all passed. This option alone leaves the rival problem.
* [Rival spacing](teach_rivalspace2-output/fix.patch) → `445a2c7e04925be10e4ce02eb6e0703d63936dd8`. [Report](teach_rivalspace2-output/report.md) · [left turn](teach_rivalspace2-output/check.mjs.txt). The rival can return before the bite when the path clears. Its check, the older rival script, busy turn and pressed-square checks with --fixed passed. The separate --meal guest check still fails. This option alone leaves the changed need.

Both failed their new tests on the parent. Shape passed on each, 2,217 functions and 328 imports. Neither changes the original opening proposal on main.

## Who gets credit when you eat

[Paired check](teach_growcopy-output/check.mjs.txt) · [review](teach_growcopy-output/challenge.md). On the small board, turn Right on 112 for an apple on 114. Food buys time now. The fourth segment waits for a successful next move. On the larger parent `2f40f62491e77d7b6763e37caa5b6a00cce1eee6` the guest could use the round’s warning about crashing at three on the bite. Locally the food lesson came first. A dash could use up the extra stamina before the guest got a chance to learn about it. All 24 pairs reproduced the difference and --fixed failed. Continuing straight after the last-column apple really can still be fatal. Down instead reaches four. Preserve that tradeoff.

1. Apply the [larger meal increment](teach_signalmeal-output/fix.patch) to that parent or the [whole](teach_signalmeal-output/whole.patch) to pinned main. Both give `b8e95c58c67a433fa028d4f3297c2f4a1f3de648`. [Account](teach_signalmeal-output/report.md) · [opening](teach_signalmeal-output/check.mjs.txt). Protect the apple where possible and match the words to a full mouth. This is the first form without the separate chance after an earlier warning.
2. Apply [pickup priority](teach_feedcopy-output/fix.patch) to b8e95c58 to reach `0cbed0b3c053d830f2f49268d1ccdf9c039e6333`. [Account](teach_feedcopy-output/report.md) · [eight pairs](teach_feedcopy-output/check.mjs.txt). Use the guest’s existing personal meal event for this move alone. No change to copying or rules. Both new checks failed on their respective parents and passed after the change. Both structures passed at 2,348 functions and 328 imports.

At 0cbed0b3 the earlier 24 pairs with --fixed, the older --meal case, 18 other focused checks and the larger opening passed. All five offline suites passed. Chatter 7,090, rules 690, records 49, service worker 79. The guest agreed on 5,360 ticks and 101,837 checks. The follow-up case after an earlier hunger line still fails here. The two sizes need separate joins. None of this tests a real screen, reading time, actual use or online delivery. Preserve earlier dissent and the separate receiver-only failure.

## Restoring this checkpoint

Use `git apply --index` and compare `git write-tree` at each step. Restore .mjs.txt as .mjs beside the checkout and run from it on Node 24.22.3. The first two hunger checks also read [afterspit](../2026-12-29-when-to-eat/teach_afterspit-output/check.mjs.txt), the left turn reads [rivalspace](../2026-12-29-food-and-rival/teach_rivalspace-output/check.mjs.txt) and the larger opening reads [openmeal](../2026-12-29-two-first-turns/teach_openmeal-output/check.mjs.txt). The [preceding candidates](../2026-12-29-food-and-rival/HANDOVER.md) were independently reconstructed from Git. All 16 and 19 selected checks passed.

In the saved mealjudge check only, a final blank row was removed. Append one LF after the existing final LF for the original SHA-256 `d4b7f1572ff3b7cc13734b7b3b15fb210bc454e179e336c042915c767c147b06`.

Stored patches apply directly. For original SHA-256 comparison only, restore one ASCII space on these empty context rows.

* Changed need 6,22 — `74773f88cbf67a880e2059e35b07c28a0280e4117d0791850251e27d1e7f6614`
* Rival spacing 18 — `f6cd18330053787a305fa687d7d7e9af661739ee8f6e4a67693bee70fecea876`
* Larger meal 6,23,73 — `fabf5906c9e64e1d3f6ed22847120b07af19450984ad82460cfc5a90bea24700`
* Larger whole 8,16,37,57,62,85,381,429,440,442,481,532,554,575,577,593,620,657,724,1422 — `1c62b9594b33c90f244d27d0f67b0d16eda46773cd7a7e86046719bb2dc60e80`
* Pickup priority 8,19,22 — `07ab550a0594e04536faa39558cd588fe1d008308a441f7716cabcb8348b1834`
