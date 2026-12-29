# Barkstreet Snakes · 29 December 2026 · Lessons and round displays

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

Use main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, tree `540abe9b561eacc56774fbebe7224e378109a5d1`, a separate checkout, LF and Node 24.22.3. Keep the two questions separate.

## Can a new warning displace a retired one?

The [second option](waiting2-output/waiting.patch) replaces the [first option](../2026-12-29-rounds/waiting-output/review.md). Both require the [revised hunger proposal](../2026-12-29-hunger/hunger2-output/hunger.patch). Never apply the waiting options together. Keeping only the hunger proposal still leaves the original admission limit.

Only a fresh warning can make room by removing a permanently retired warning, with protection for pairs. The [builder's controls](waiting2-output/review.md) check the limit, ordering and timing. The [second reader](queue_reader2-output/findings.md) tried separate scripts and wake replay. A closure changes the timing of assignment to the two existing public names. The stand-in loader saw both after the script ran, with no new public helper.

The lean example kept Charged at 6,980 ms. The fresh warning appeared at 12,220 ms aged 5,648 ms, with 352 ms left. A later lesson in another example moved from 2,200 to 4,280 ms. A warning can still expire. On wake, a visible lesson and three waiting still compete for three slots. Ages restart, and the fourth can drop. This also happens without the option. These are supplied events and a game clock. No claim about frequency, live timing or the browser.

### Recheck

Follow the [earlier restore](../2026-12-29-rounds/HANDOVER.md) through the blank context markers, leaving main clean. Set `folder` to the absolute path of this verified evidence folder. In fresh sibling folders copy waiting2-output and queue_reader2-output. Remove the final .txt on both scripts in the copies. Inspect before use. Run in Bash from main.

```sh
set -eo pipefail
sed 's/^$/ /' "$folder/waiting2-output/waiting.patch" > ../waiting2-output/waiting.patch
sha256sum ../waiting2-output/waiting.patch
{ sed 's|../waiting-output/waiting.patch|../waiting2-output/waiting.patch|g' ../waiting-output/waiting.mjs
  cat ../waiting2-output/controls.js
} | node --input-type=module -
node ../queue_reader-output/warning.mjs ../hunger2-output/hunger.patch ../waiting2-output/waiting.patch
node ../queue_reader2-output/loader.mjs ../hunger2-output/hunger.patch ../waiting2-output/waiting.patch
git apply --index ../hunger2-output/hunger.patch
git apply --index ../waiting2-output/waiting.patch
git diff --cached --check
git write-tree
```

Restored patch SHA-256 `fa2b66cc7af23cdecd5fd3a3406ea2c2fb031d95684158a6a15916f4ec51a00d`. Tree `40621c258431ef0e6fea111b2e9deccc9ad0ac6d`. The installed structure check passed here. The first option's failures stay recorded.

Applying only this second waiting patch on top of the [wider display rehearsal](../2026-12-29-display/HANDOVER.md) at `ca39d5944a2e433a06f9bfca3cf5f542d23cd345` produced `f530cae81dbaf4145d1c5a4e375575c8f197c513`. The five warning and nine further controls, crossings and markup passed. The local rules suite passed 695 checks. Online, records and service worker checks passed. The unchanged structure check read 2,199 functions and 328 imports. Keep the advisory on 18 unresolved imports and the existing baseline debt. No gate, baseline or selector change. Keep the timing and loading tradeoffs open.

## Does the HUD read the new round record?

Run the [whole-script comparison](hud_round-output/README.md) with the [probe](hud_round-output/round-probe.cjs.txt) copied as round-probe.cjs. Supply only game/hud.js from the [two earlier trees](../2026-12-29-rounds/HANDOVER.md), in order. The first tree is `7ea68007fed9a1a8873a14fb55e43dc49e085b1c`, HUD blob `7f5ee66eb9a60135383142b561422d8fb91e9b2b`. The second is `0eb761c175dc26f2149529c333bbb2c4c8831304`, HUD blob `6641a0bd22b200d5d8721d8883206cdcf7bf68c4`.

The restored probe matched 1,360 recorded events across 40 synthetic draws per version. The new callable still exposes tag. The same intermediate note appears before close in both versions. Keep the earlier declaration-only limitation and both obsolete entries on the cumulative tree. Neither integration establishes clearance.

## Recovery

Parent `b11ed385c488eefb94a7f5b93844e7d7bdf610d6`, tree `34b9fa4b8abcfcb29a26a75569fea410e0433895`. Verify its [manifest](../2026-12-29-rounds/SHA256SUMS) against SHA-256 `974edbdb754f37efe37e587f288c3c792554d177b75da6994b3522391dcaaff1`. Check all 2,946 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
