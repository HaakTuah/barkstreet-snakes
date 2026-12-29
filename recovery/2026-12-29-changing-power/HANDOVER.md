# Barkstreet Snakes · 29 December 2026 · Changing power before landing

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## What a second dash actually does

Two alternative trials share earlier voice work. Do not stack their whole patches. The [last turn](../2026-12-29-last-air-turn/HANDOVER.md) records the problems and separate moves. Here and below, apply a patch with `git apply --index` to its exact base and compare `git write-tree`. Main throughout means `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Restore any named .mjs.txt fixture as .mjs outside the game. Run from the proposed tree under Node 24.22.3. No first crash, death, coaching, picture or engine change in these increments.

### A dash which gains range on the way down

[Report](teach_choices2-output/report.md) · [increment](teach_choices2-output/fix.patch) on `b70c70987b6547d424043ecd183b8074fc182be4` or [whole](teach_choices2-output/whole.patch) on main → `7552debc4de525fe1b7aef1e6858bd26f49a9b9d`.

A leaf or a spill can turn the two cells into three. A thick body can also defeat the first key offered at pickup. Both checks now cover a prompt already in view and the fallback announcement. A later usable turn can still get the key. This version carries the interrupted refill through the competing wrap lesson. The [new moves](teach_choices2-output/check.mjs.txt) failed before the change. They and fifteen earlier checks passed on this tree. The shape gate passed. An earlier challenge at gainsread line 245 still expects a reminder with a rival too close. Do not count that as passing.

The [independent check](teach_choiceread2-output/check.mjs.txt) knows the new ring helpers. Observation on the parent reproduced seven bad hints. --fixed failed there and passed here. [A further challenge](teach_choiceread2-output/challenge.md) with --fixed --expiry reproduced **four remaining false hints**. Adding --expiry-fixed failed. At tick 121 with three moves to the ring at (10,9), expiry 121 or 122 leaves a plain dash into two layers and death at three. Down instead survives. Expiry 123 feeds the snake on landing before removal, so the golden cut survives. Check both pickups and both new and retained prompts. Carry this objection forward.

### Steering before the refill

[Report](teach_wings-output/report.md) · [increment](teach_wings-output/fix.patch) on `394811fa3ca73119d6bd0d93a780eb673b41fa56` or [whole](teach_wings-output/whole.patch) on main → `a7fe3560cc10e5afbfce94d488eb38a32379a3b3`.

[The moves](teach_wings-output/check.mjs.txt) clear three fires and take the last turn before the contested ring. Up gets gold and a dash back through fire. An ordinary apple cannot pay for that dash. Replacing a refill with steering must leave the unread refill available. Even an artificially late callback from the displaced line cannot count a later offer. No evidence the real display makes that late call. Nineteen checks including the new fixture passed, as did the shape gate. The older aloft assertion at line 212 expects a banking banner now spoken. This branch lacks the other trial's cut and range work. Join them and verify the shared reading order before considering either.

### Patch bytes

The stored copies apply directly. For original byte comparison only, put one ASCII space on each listed empty context row. The values are SHA-256 before those spaces were removed.

- choices2 fix, rows 14,22,35,57,119,122,128,152 — `2b8612be99951ec7acfb646f300dccfe46e60a6441e4f26a062eeeb034e76425`
- choices2 whole, rows 8,16,37,57,62,85,363,402,458,983 — `5b5a1326540393fc09825634f88a890526e872ae22bc00b8e72ffa87fd9a3fb9`
- wings fix, rows 41,50,70,161,166,227,240 — `0c1cbedac62409c2def77829d05fb3b25bfdf8318ec8a3a0c53cd28e9e1d5827`
- wings whole, rows 8,16,37,57,62,85,363,435,444,952 — `3128f6543f022d7e83532bd387ce64431a46471bf0fb7fca9decce08cabf877c`
