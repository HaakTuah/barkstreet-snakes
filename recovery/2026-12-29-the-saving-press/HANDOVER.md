# Barkstreet Snakes · 29 December 2026 · The saving press

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

**Withdrawn.** Keep the 40-path result as historical evidence. The smaller ten-file proposal can suppress the first refusal or the chance to aim a reply. See [the later assessment](../2026-12-29-new-player-checks/HANDOVER.md). This does not invalidate the separate nine-file control.

## Earlier comparison

Keep the last apple visible while the snake explains when it can eat. A mushroom on 93 closes the mouth. In the seed 7 opening a fresh forward dash on 96 puts the apple one cell above the head at 101. Up on 102 spits and eats in time. Coast on 96 and the snake crosses the apple too early and starves. This works locally and for the guest. [Inputs and limits](../2026-12-29-the-guest-turn/teach_twomouth-output/challenge.md).

The two comparison inputs are the [smaller trial](../2026-12-29-one-move-left/teach_tinyfeed-output/whole.patch) and the [larger trial](../2026-12-29-one-move-left/teach_bitewide-output/whole.patch).

| Check | Smaller | Larger |
| --- | --- | --- |
| Applied tree | `453379e8cdd03518c61ed6f22d3335596e00a24a` | `83cb5e5390cbd1c42d1825dadfb1ce32316043b6` |
| Files | 10 | 12 |
| Last apple | 40 of 40 | 40 of 40 |
| Local offline suites | 5 of 5 | 5 of 5 |
| One unresolved risk | [A meal at the edge](../2026-12-29-one-move-left/teach_edgebite-output/challenge.md) does not guarantee safe growth | [A guest who already pressed twice](../2026-12-29-the-guest-turn/teach_recharge-output/challenge.md) can spend a two-press lesson |

Both pass the structure check on the approved local runtime. Keep earlier dissent. The smaller trial still uses banners for other lessons. No human recognition, real geometry, accessibility playback, delivery, launch or required host review has been established. Preserve the separate blocked phone work and delivery order. The [woodpecker trial](../2026-12-29-the-guest-turn/teach_underbody-output/report.md) is a separate increment with an open short-reading finding.

## Replay from two saved files

After the live authority and stop checks, start at the root of the original repository in a shell with Node 24.22.3. This makes an isolated local checkout in the temporary directory. Keep the recovery branch out of the game. Stop on any mismatch.

After matching the exact fetched recovery commit to the current handover, set `VERIFIED_RECOVERY_TIP` to that full ID. These historical instructions assume a normal clone with the two branch references present. They are for later authorised work only.

```bash
set -e
test "$(node -v)" = v24.22.3
test "$(git rev-parse main)" = 626653aed2edf3842c4e19ae5f5fdf1189582b7c
m=refs/remotes/origin/recovery/barkstreet-snakes-20261229-lesson-checkpoint
test "$(git rev-parse "$m")" = "${VERIFIED_RECOVERY_TIP:?Verify the full commit against the live handover}"
d=$(mktemp -d)
git show "$m:recovery/2026-12-29-one-move-left/teach_tinyfeed-output/whole.patch" > "$d/save.patch"
git show "$m:recovery/2026-12-29-the-guest-turn/teach_twomouth-output/check.mjs.txt" > "$d/check.mjs"
(
  cd "$d"
  echo '362e3bee5595eb228b2e6170d029b1cdd9f1b7cfc09f29e903547dd6264117a3  save.patch' | sha256sum -c -
  echo 'b4ac03b00f9c2d722cc599e12138222efa67895a0a1bd36260479675fccca3b0  check.mjs' | sha256sum -c -
)
GIT_ALLOW_PROTOCOL=file git -c maintenance.auto=false -c gc.autoDetach=false clone -q --local --single-branch --no-tags --sparse -b main . "$d/trial"
cd "$d/trial"
git sparse-checkout set --cone game style chatter engine ai tools/rules docs/design
test "$(git rev-parse HEAD)" = 626653aed2edf3842c4e19ae5f5fdf1189582b7c
git apply --check --index ../save.patch
git apply --index ../save.patch
git apply --check --cached --reverse ../save.patch
git diff --cached --check
test "$(git write-tree)" = 453379e8cdd03518c61ed6f22d3335596e00a24a
node --permission --allow-fs-read=game/lessons.js --allow-fs-read=index.html --allow-fs-read=online.js \
  --allow-fs-read=tuning.js --allow-fs-read=engine --allow-fs-read=ai \
  --allow-fs-read=tools/seeded.js --allow-fs-read=tools/game-files.js --allow-fs-read=tools/rules/00-setup.js \
  --allow-fs-read=game/core.js --allow-fs-read=game/toasts.js --allow-fs-read=chatter/talk.js \
  --allow-fs-read=game/round.js --allow-fs-read=game/input.js --allow-fs-read=chatter/moments.js \
  --allow-fs-read=game/banners.js --allow-fs-read=records.js ../check.mjs
git diff --quiet
git write-tree
```

Expect 40 paths and the smaller tree above. For the larger trial repeat in a fresh directory from the original repository, using `teach_bitewide-output` in place of `teach_tinyfeed-output`, patch SHA-256 `7cc12f8c9d969e1e4ee24645fce5605e4f61d4ebe96d2d25e7c58f65c348bc74`, the larger tree in the comparison and --wide after ../check.mjs. The check file is identical. Keep docs/design in the sparse selection. Omitting it prevented the larger patch from applying in the first rehearsal. Both procedures above were then tested in fresh copies with matching checksums and 40 passes each.

For the longer path, [see the fixtures and suite counts](../2026-12-29-the-guest-turn/HANDOVER.md). Git-only recovery passed 25 selected checks for the smaller patch, including the twelve earlier fixtures with the guest declaration loaded. The broader input check and its 48-case jump discrepancy reproduction also ran from Git. Ten checks passed on the separate strike increment. None of these removes the remaining questions.
