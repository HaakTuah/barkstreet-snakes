# Barkstreet Snakes · 29 December 2026 · After a snow meal

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Entry 4, step 3 · Two changes still need to meet

**Hold both meal proposals.** The [smaller proposal](../2026-12-29-one-move-left/teach_tinyfeed-output/whole.patch) still saves the last bite, but the next move can lose its explanation. At four, take the apple as snow starts on 521. Press ahead again to spend the bank on 522. Hunger now takes that turn and the stamina lesson can vanish. In the [paired check](teach_snowsmall-output/challenge.md) of 56 paths, ten immediate dash lessons were missing on `453379e8cdd03518c61ed6f22d3335596e00a24a` and none on main. A guest can also warn too early during golden growth. The stricter check fails. This supersedes the earlier preference for the smaller proposal. Keep the original two-file decision separate and pending.

### A second press

After two presses during a stun, the wake-up time can look the same as for one. The [updated observer](teach_pressbird2-output/report.md) lets the explanation of the hole under the body through. On `e38c36edc7f7d2fcf866ffbdef8c31e35542914d` apply the [increment](teach_pressbird2-output/fix.patch), or on main apply its [whole patch](teach_pressbird2-output/whole.patch). Both give `0eae528a9bbee25f4909c16d9664b8fab07e9130`. The new 56 routes failed on the parent and passed here, including a genuine single after a double. Eighteen selected checks passed, including 46 stun routes, 74 press routes and 40 opening meal paths. Shape passed with 2,353 functions and 328 imports. The separate [fresh board check](teach_repeatpress-output/challenge.md) saw exactly two credited rounds per device history across 216 boards and 168 landings. Labels follow the pointer profile at load. A lost second press remains indistinguishable in some cases. The snow meal check still found 26 differences in 36 pairs.

### The meal and the cut

Start separately with [bitewide](../2026-12-29-one-move-left/teach_bitewide-output/whole.patch), tree `83cb5e5390cbd1c42d1825dadfb1ce32316043b6`. The [meal increment](teach_snowcopy-output/fix.patch) gives `37e55f0e78c805ba691e69e868ebb836fe0f22f1`. It retires the old reminder on the learner’s own meal and estimates remaining growth from observed score, length and losses. The guest lacks a prior score on first observation. Do not stop at this tree. Ordinary hunger had 17 branch points against a limit of 15. Add the [eligibility split](teach_snowcopy2-output/fix.patch) to reach `b956eb3f667be3a3e2e783cfb898a83fdf610ea2`. The unchanged structure check passed with 2,351 functions and 328 imports. Fourteen checks passed here including the original 36 snow meals, now with zero differences.

**Six of 22 other pairs still differ.** Eat gold on 404, let the shield take a bump on 405, then lose one segment to a rival’s dash on 406. At three with growth waiting, a guest can hear “At 3, I need food now.” instead of the reason for the cut. This can cost the next ordinary warning and its credit. See the [independent route](teach_growstep-output/challenge.md). Keep the urgent warning when growth is genuinely over. Combine fixes only after testing this path, actual press priority and the dash above.

## Restore

Apply in the stated order with `git apply --index` and compare `git write-tree`. Never stack whole patches. Restore each .mjs.txt as .mjs in its named sibling folder. For the presses use the [preceding press check](../2026-12-29-two-equal-waits/teach_pressbird-output/check.mjs.txt) and [strike adapter](../2026-12-29-a-press-and-a-peck/teach_stillunder-output/check.mjs.txt). Repetition reads [powerheard](../2026-12-29-turns-in-flight/teach_powerheard-output/check.mjs.txt). The four meal checks here read [snowmeal](../2026-12-29-two-equal-waits/teach_snowmeal-output/check.mjs.txt). Use `--main` on main for snowsmall. Its default and growstep’s default reproduce known failures. Use `--fixed` to demand corrections. The previous checkpoint replayed from Git with 8, 3 and 15 checks, including the expected snow discrepancies.

Node 24.22.3, scripted human controls, prepared positions, inert recipients, immediate offline copies and memory receipts. Some callbacks are invoked directly. No result on transport, timing, real screens or comprehension. No change on main.

Patches apply as stored. For original SHA-256 comparison alone restore one ASCII space on each empty context row.

* Press increment 18,27, first remove the final line `# End of patch.` — `db8b20a8029f0bc6b77454005d1b3470727ca1cd93a3ea36bd67964d92aa66ab`
* Press whole 8,16,37,57,62,85,381,429,440,442,481,532,554,575,577,593,620,657,724,912 — `e611454379447a44db82f5c63534b7de26411f571ddf9e029156a07d690a136a`
* Meal 8,29,40 — `87c0db18389e317298442307ee4c4bf4b131ce329af5a18a41ca66f75191c5be`
* Split 8 — `47ab3bbdb5ec01be78ace6cb6b325a98b5ed7410f1479ce54dfe3688f13efd21`
