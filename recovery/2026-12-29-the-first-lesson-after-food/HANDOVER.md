# Barkstreet Snakes · 29 December 2026 · The first lesson after food

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Entry 4, step 3 · A first lesson gets its turn

From main `626653aed2edf3842c4e19ae5f5fdf1189582b7c` choose **one** whole patch. These are independent local trials. The increments instead start from [the previous pair of whole patches](../2026-12-29-the-turn-after-food/HANDOVER.md). No change on main or approval to deliver.

### Smaller · feedback after a meal

[Whole](teach_firstevent-output/whole.patch) · [increment](teach_firstevent-output/fix.patch) · [report](teach_firstevent-output/report.md) · [16 paired jump checks](teach_firstevent-output/check.mjs.txt)

* Parent `059ff08171ba0de50b72166852de4235219d3d1a`
* Applied `df03654fae86538a1adad72bdc86c6a89c4d1bba` by either route. Ten files. Structure check passed at 2,222 functions and 328 imports.

At three, request a jump, then eat on 525 as snow starts. The request expires on 526. With no event row for the expiry, the lesson used to go missing. The player now gets feedback on that move, while hunger can queue on 527 or after a tiring dash on 528. An already taught expiry leaves room for hunger. The first eligible move still asks for one alarm. A local warning record can now exist before the alarm. That new state and a full queue deserve particular care.

The same change gives a first refusal or a mushroom hit its turn. It closes all 26 [paired feedback cases](../2026-12-29-a-warning-on-the-bite/teach_icewake-output/challenge.md) and preserves the earlier 56 snow paths and 40 opening routes through the last meal. Use `--before` on the parent for the jump check. Its current expectation failed there. The smaller change still uses banners for many lessons.

### Larger · read through a quiet jump

[Whole](teach_warmbank-output/whole.patch) · [increment](teach_warmbank-output/fix.patch) · [report](teach_warmbank-output/report.md) · [48 paired crossings](teach_warmbank-output/check.mjs.txt)

* Parent `6e267d964f0ce34a078041285f14d8472e00f895`
* Applied `81dd4e2a335a90b286ab18291118caab270c08a7` by either route. Twelve files. Structure check passed at 2,355 functions and 328 imports.

Take the apple on 4 and jump over the ember on 5. That spends the extra stamina. The placed explanation now stays through 39 and clears on 40. A blocked start earns nothing. A dash on 5 extinguishes the fire and lets the shared-stamina lesson through. Walk into the next ember and the bank explanation gives way. Eat on 9 and the fire advice retires on that meal for both seats. On a separate route, coasting can still collect the second apple one move after the dash. The earlier 31st-move result concerns that particular move.

The integrated patch combines the preceding bank and fire increments unchanged. All 48 crossing pairs and the original 42 fire paths passed. The independent builder also removed each increment in turn and reproduced the corresponding problem. The earlier shielded-stun silence remains.

### Open on the larger proposal · the last turn that can aim

[Finding](teach_lastaim-output/challenge.md) · [64 paired routes](teach_lastaim-output/check.mjs.txt). Sixteen late first credits on the guest, on both parent and integrated tree. A first line can arrive at (13,1) when the shot can no longer change. Up then Right are already queued. Down only appends. The shot leaves at (13,0) and misses. With just Up waiting, Down replaces it. The shot from (13,2) hits the other head at (13,4). The copied board omits the queue. Check the player’s remaining turns at first placement. Keep a line already shown readable. Use `--fixed` to require that change. It fails on both trees.

## Restore

Use `git apply --index` and compare `git write-tree`. Both routes passed reverse checks. Restore each .mjs.txt as .mjs under its named sibling. Firstevent reads [snowsmall](../2026-12-29-after-a-snow-meal/teach_snowsmall-output/check.mjs.txt) and [snowmeal](../2026-12-29-two-equal-waits/teach_snowmeal-output/check.mjs.txt). Warmbank reads snowmeal. Lastaim stands alone. The previous local checkpoint replayed from Git with 1, 14 and 14 selected checks including the expected independent failures. The broader suite and follow-up work on the new trees are separate.

Use Node 24.22.3. Scripted human inputs, offline board copies, inert boxes and recipients, manual queue drains and in-memory credit only. No screen, timing, comprehension or transmission claim. Only for comparison against original SHA-256 restore one ASCII space on each empty context row.

* Smaller increment 15,43 — `d161df6aa470c401966930d3154709eb3b4b0615b38a040860f175f5eda9f0f3`
* Smaller whole 8,16,37,57,62,85,311,403 — `5a3e15cc79e5f11d738d480bcc45940584ea4d43104d5cd24ae07dbcb797765b`
* Larger increment 40,53 — `b1183980f4d6ba0c1fad64ca46efd39b8ccb0cf4f76568f01006c4cb3eea1ef9`
* Larger whole 8,16,37,57,62,85,381,429,440,442,481,532,554,575,577,593,620,657,724,1168 — `540afe7bbb368106a5011ebc0ea20c996845443cd9cdf13a7611c17d347a5b48`
