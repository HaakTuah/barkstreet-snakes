# Barkstreet Snakes · 29 December 2026 · A meal and a rival

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Small first meal, combined words and visibility

Follow [the ten-file trial](../2026-12-29-two-first-turns/HANDOVER.md) on main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. After the original first warning and the small turn increment expect `bc1ed657c3b8d2095fcfcd025ef836596b288954`. Add [this increment](teach_mealjoin-output/fix.patch) alone to get `4d825166e747ad0c019fe8cb9a3097bd4296a935`. No change to the first warning files, their hold or their scope for a decision.

[Opening moves](teach_mealjoin-output/check.mjs.txt) · [report](teach_mealjoin-output/report.md) · [required setup](../2026-12-29-when-to-eat/teach_afterspit-output/check.mjs.txt).

Green needs food once the mushroom is out. The combined proposal says so on move 87 and leaves the apple clear on 91. It can still clip the apple farther away on 92 if every safe side does. The apple next to Green stays clear. Arrive one move too soon on 95 and no bite. Return on 101 or turn Up to take it on 97 instead. Straight both times loses on 102.

The final script passed twelve fresh openings per control, 24 total, including blocked first placement, forced fallback, resumption and an arrival too late to survive. The starting tree failed on the words. [Words alone](../2026-12-29-when-to-eat/teach_afterspit-output/fix.patch) failed at the covered apple. An unfinished script first stopped with a syntax error. The complete script was checked from scratch and has SHA-256 `ad1f507b5c922982fa87fa5a63d2706cf0259ab3143c0cc26960d45c31e7825d`. The [old observation](../2026-12-29-two-first-turns/teach_openmeal-output/check.mjs.txt) still expects “now” when the mouth is full.

Ten original checks passed unchanged. The other two passed with updated source reads, [growth](teach_snowread2-output/one.mjs.txt) and [queue](../2026-12-29-when-to-eat/teach_snowread-output/skip.mjs.txt). A fixed range in the first restored growth check still ends inside a changed method on the apple and combined trials. See [the isolated read change](teach_snowread2-output/report.md). The corrected growth check passed on all five small trees, including both earlier alternatives. Shape passed on this combined trial, 2,217 functions and 328 imports.

All five offline suites passed here. Chatter 7,090, rules 690, records 49, service worker 79. Guest and host state matched for 5,360 ticks and 101,837 checks. That does not establish equal lesson credit. Another opening already challenges the single urgent receipt. If Green saw “now” before swallowing the mushroom, the change of need may never be explained. Keep the earlier placement and warning holds.

## Separate option for a second speaker

On the [larger proposal](../2026-12-29-two-first-turns/teach_clearturn2-output/whole.patch) at `e81e548f1e74a1d210707ebca395fc45863a20e7` apply [rival spacing](teach_rivalspace-output/fix.patch) to get `2f40f62491e77d7b6763e37caa5b6a00cce1eee6`. [Account](teach_rivalspace-output/report.md) · [test](teach_rivalspace-output/check.mjs.txt). Only Chatter placement changes. During a visible personal lesson, a rival leaves the learner’s head and path clear too. This takes the broader reading of “Rival bubbles make way for it.” No reservation remains for an unplaced line. A rival can return after the meal.

The starting tree failed at (11,8). This option passed, as did seventeen other focused checks including the earlier overlap with --fixed. Shape passed, 2,346 functions and 328 imports. Replayed speech on a human track establishes placement. When a rival would speak remains unknown. The small 4d825166 trial above does not contain this change. Its earlier plain overlap script stops because the lesson already avoids the apple before the press. With --fixed it still fails when a rival occupies turn cells two and three.

[Opening on the larger proposal](teach_mealvoice-output/challenge.md) · [eight replays](teach_mealvoice-output/check.mjs.txt) · [setup](../2026-12-29-two-first-turns/teach_openmeal-output/check.mjs.txt). The old small fixture lacks Records here. With the game's records in memory both larger trees preserve the two saves and both losses. The hunger line at four uses voice, and a meal adds stamina advice. The small trial uses a banner at four, so this script's ordinary voice assertion does not apply there. Both larger trees still say “now” on 87 with a full mouth and can cover the apple on 91.

### Still open immediately after a meal

Run the rival check with --meal. It expects quiet after the apple when the stamina lesson is already learned. On tick 114 the guest can hear “At 3, a crash knocks me out.” on the bite. This fails on both larger trees and on the small one, with no rival speech. Do not assume growth is guaranteed before a collision. Verify the edge, the chance to explain the pickup, and what the learner hears at three later before choosing a correction.

### Recovery

Use `git apply --index` on each stated base, checking `git write-tree`. Restore .mjs.txt as .mjs beside the checkout in the folders named in each check. The mealjoin check reads the earlier afterspit setup. The wider opening check reads the earlier openmeal setup. Run from the corresponding checkout on Node 24.22.3. The earlier wording trial, placement trial and restored small turn cases replayed from Git alone with seven, six and twelve checks respectively.

Both increments apply directly. For the original SHA-256 comparison only, restore one ASCII space at each listed empty context row.

- Small meal 6,22,68 — `e60e94069ea5e823082af8129bcfd8bc33fbebf8f6d501d9038c8c6788c11305`
- Rival spacing 15 — `04a3081776062a16816c8868718da26630b028382c87aa1a57255a32cb377412`
