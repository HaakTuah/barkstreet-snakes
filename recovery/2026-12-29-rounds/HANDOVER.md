# Barkstreet Snakes · 29 December 2026 · Round changes

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

Use main `626653aed2edf3842c4e19ae5f5fdf1189582b7c` with tree `540abe9b561eacc56774fbebe7224e378109a5d1`, a separate checkout of verified texts, LF and Node 24.22.3. All examples are scripted. No browser, game session, live transport, study input or project suite was used to draw the controller conclusions here.

## When someone joins

The replay fixture starts with two players seated. The [supplement](hello-output/README.md) exercises the host's actual admission handler in the lobby, in countdown and while playing, then starts the next round. In the last two cases the new player first watches and then plays. All six cases passed on main and the step 16 placement source. The host metadata moves in steps 04 and 06. The intervening lesson move does not change admission.

Copy this folder's evidence subdirectories beside a separate plain main checkout. In that copy remove the final `.txt` from the three scripts and inspect them before use. Follow the [placement paths](../2026-12-29-placement/PATHS.md) in a sibling named `banner-composition` to produce the tree referenced in the [hello instructions](hello-output/README.md). Compared with the original step 16 archive, only `game/toasts.js` differs. We verified the game/friends.js and game/round.js source pair before running the [six checks](hello-output/hello.mjs.txt). This checks arguments to a simulated encoder. It does not prove transport or decoding.

The [separate one-line correction](hello-output/protocol.patch) changes Design 22 to say Protocol 32. The [evidence](hello-output/protocol.md) includes the source and the shapes file. This single patch on main yielded `2e152310336255c32c65d3e369ac21385f7e152c`. No protocol change.

## What can fit in the lesson queue

The [additional option](waiting-output/waiting.patch) follows only the revised [main hunger proposal](../2026-12-29-hunger/hunger2-output/hunger.patch). It tries to reclaim one permanently retired warning when a new warning arrives at capacity. **Keep the option separate and blocked.** It adds a shared name, `lateLesson`, and takes `toast` from 16 to 22 branches. The unchanged structural check rejected tree `9de871b7c8b56cfbddcc9e272c4e9aa0ef12d450`. No exception or baseline change.

The [first comparison](waiting-output/review.md) restored a skipped hunger banner. In another case a later lesson moved from 2,200 to 4,280 ms. The [independent example](queue_reader-output/findings.md) queued a fresh warning at 6,536 ms, kept the preceding valid lesson and showed the new one at 12,220 ms. Its game-time age was 5,648 ms, just 352 ms under the limit. Without the option, it was dropped. Actual play frequency, wake replay and future arrivals remain separate questions. The synthetic events do not prove a complete game trajectory.

From the clean main checkout, set `folder` to the absolute path of this verified folder in the evidence tree. In a separate working copy of the evidence restore the blank context markers for the readers.

```sh
mkdir ../hunger2-output
sed 's/^$/ /' "$folder/../2026-12-29-hunger/hunger2-output/hunger.patch" > ../hunger2-output/hunger.patch
sed 's/^$/ /' "$folder/waiting-output/waiting.patch" > ../waiting-output/waiting.patch
node ../waiting-output/waiting.mjs
node ../queue_reader-output/warning.mjs ../hunger2-output/hunger.patch
node ../queue_reader-output/warning.mjs ../hunger2-output/hunger.patch ../waiting-output/waiting.patch
```

## Later integration

From the [scoped timing example](../2026-12-29-hunger/HANDOVER.md) at `7ea68007fed9a1a8873a14fb55e43dc49e085b1c` apply the one-line protocol documentation correction, the after-05 hunger proposal and both [display proposals](../2026-12-29-display/HANDOVER.md). The result is tree `0eb761c175dc26f2149529c333bbb2c4c8831304`. It excludes the waiting option. The structural check against main now fails on the obsolete `shiftAlone` and `updateHud` entries. The combined earlier source already changes the baseline, so these findings are binding. Keep the holds. No browser or delivery inference.

## Recovery

Parent `88ef68b66560356795edb3e208ea68ec77744494`, tree `7b01e6c97d19a5681534b64f6032f9793b88fd21`. Verify its [manifest](../2026-12-29-display/SHA256SUMS) against SHA-256 `a7ab91a185ae3ab7e1633ff12d9036e3cbebb72f1c894c337ce919d77b1a607f`. Check all 2,935 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
