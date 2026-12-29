# Barkstreet Snakes · 29 December 2026 · New player checks

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## Start with a real move

**The smallest independent correction here is the first touch status.** With the help hidden, tap Play and Go, then swipe ahead. On the normal seed 12 opening Green dashes two cells. Swipe ahead again. The second dash is refused. The opening line explaining both controls still comes first. The general status on main loses those instructions immediately. The [standalone two-source-file change](../2026-12-29-the-first-touch/HANDOVER.md) writes “Go. Tap jumps. Swipe ahead dashes.” once. This is a written result. Whether a player hears it remains unknown. Keep the original cue wording question and the separate pause findings open.

**Do not select a meal proposal from an older guide for delivery.** The [earlier recommendation](../2026-12-29-the-saving-press/HANDOVER.md) was withdrawn. That concerns the later ten-file proposal. The [original saving-turn control](../2026-12-29-saving-turn/HANDOVER.md) remains useful on its own with its known guest placement gap.

| To check | Whole patch on main | What still matters |
| --- | --- | --- |
| First touch only | [startwords](../2026-12-29-the-first-touch/teach_startwords-output/fix.patch) · 2 files | [Independent opening](../2026-12-29-the-first-touch/teach_startread-output/challenge.md). Repeated interruption can still lose feedback. |
| Resuming play | [readyagain](../2026-12-29-after-the-dash/teach_readyagain-output/whole.patch) · 2 files | The [warning at three](../2026-12-29-after-the-dash/teach_napturn-output/challenge.md) can recur at four. Keep it held. |
| Smaller meal proposal | [oldslot](../2026-12-29-one-press-later/teach_oldslot-output/whole.patch) · 10 files | The [new jump admission](../2026-12-29-one-press-later/teach_oldread-output/challenge.md) costs the first shield explanation. Keep it held. |
| Larger meal proposal | [wetguest2](../2026-12-29-whose-mushroom/teach_wetguest2-output/whole.patch) · 12 files | Both seats can identify their wet mushroom. The [jump question](../2026-12-29-one-press-later/teach_jumpnow-output/challenge.md) still conflicts with urgent warnings. Keep it held. |

Each row starts independently. Each passed the installed structure check and the five local offline suites on Node 24.22.3. Do not stack the rows. Check the current authority, source revisions, approvals and reviews before any work. All parked work stays parked. Keep the original delivery order, with #914 before #878 and then #885 and #913 before #918. Keep #917 and teaching separate. This does not grant access to any held material. For the installed game design guidance use `core/kinds/game/game-design.md`. The older link in AGENTS.md is stale on this main revision.

### Two turns worth preserving

1. **The last apple.** Seed 7, normal season. The [full route](../2026-12-29-the-guest-turn/teach_twomouth-output/challenge.md) includes a mushroom on 93. Dash forward on 96. Turn right on 98 and up on 102. The learner spits and eats on the very move that would otherwise be fatal. Coasting over the apple early can kill the snake. Both meal proposals passed the same 40 openings, using `--wide` for the larger one.
2. **Over Peach.** Use the [different continuation](../2026-12-29-one-press-later/HANDOVER.md) with a jump press on 93 and Down then Right on 99. Press jump on 149. A second press on 154 launches immediately and lands on Peach. On 155 or 156 it instead clears Peach. Continuing straight without it loses. Turning around Peach is also possible. The smaller proposal puts advice in the queue too late. The larger one keeps the urgent food line. A person may need more time than either offers.

## Rebuild the opening alone

Read the checks and patch before use. With the live checks clear, start in the original repository. This creates a fresh local trial and reads just two recovery files from the stated commit. It leaves main untouched. Stop on any mismatch.

After matching the exact fetched recovery commit to the current handover, set `VERIFIED_RECOVERY_TIP` to that full ID. These historical instructions assume a normal clone with the two branch references present. They are for later authorised work only.

```bash
set -eu
test "$(node -v)" = v24.22.3
test "$(git rev-parse main)" = 626653aed2edf3842c4e19ae5f5fdf1189582b7c
m=refs/remotes/origin/recovery/barkstreet-snakes-20261229-lesson-checkpoint
test "$(git rev-parse "$m")" = "${VERIFIED_RECOVERY_TIP:?Verify the full commit against the live handover}"
d=$(mktemp -d)
git show "$m:recovery/2026-12-29-the-first-touch/teach_startwords-output/fix.patch" > "$d/start.patch"
git show "$m:recovery/2026-12-29-the-first-touch/teach_startwords-output/check.mjs.txt" > "$d/open.mjs"
(
  cd "$d"
  echo '92d2b11c4993763a5f8b723a222aa443117460ec295fcce2c168b8f41455ac2e  start.patch' | sha256sum -c -
  echo 'af16948e229460910a9f431a3d632d9b4f9d9692f549c4d12773f1dc93771194  open.mjs' | sha256sum -c -
)
GIT_ALLOW_PROTOCOL=file git -c maintenance.auto=false -c gc.autoDetach=false clone -q --local --sparse --single-branch --no-tags -b main . "$d/trial"
cd "$d/trial"
git sparse-checkout set --cone game chatter engine ai tools/rules
test "$(git rev-parse HEAD)" = 626653aed2edf3842c4e19ae5f5fdf1189582b7c
check_opening() {
  node --permission --allow-fs-read=game/lessons.js --allow-fs-read=index.html --allow-fs-read=online.js \
    --allow-fs-read=tuning.js --allow-fs-read=engine --allow-fs-read=ai \
    --allow-fs-read=tools/seeded.js --allow-fs-read=tools/game-files.js --allow-fs-read=tools/rules/00-setup.js \
    --allow-fs-read=game/core.js --allow-fs-read=game/toasts.js --allow-fs-read=chatter/talk.js \
    --allow-fs-read=game/round.js --allow-fs-read=game/input.js --allow-fs-read=chatter/moments.js \
    --allow-fs-read=game/banners.js --allow-fs-read=records.js ../open.mjs "$@"
}
check_opening --before
git apply --check --index ../start.patch
git apply --index ../start.patch
git apply --check --cached --reverse ../start.patch
git diff --cached --check -- game/lessons.js game/round.js
test "$(git write-tree)" = 588d5b61cb23d9440ffadaeb6b153a00e972dfcd
check_opening
git diff --quiet -- game/lessons.js game/round.js
git write-tree
```

The original check ran in a fresh copy before the stop. Only the reference to the recovery files has changed here. The two hashes matched. Each side produced 40 starts, eight eligible. The original made two writes. The proposal made one complete write and gave the stated tree. The checks use scripted inputs and inert recipients. No real screen, hearing, reading time or transport result. The other three rows also replayed from local Git with the recorded failures preserved.
