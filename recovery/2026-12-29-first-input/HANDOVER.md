# Barkstreet Snakes · 29 December 2026 · First input

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

## #763 while the board is missing

The [base control](early-output/README.md) models an early click with no attached listener. No action carried through to board creation. On main, after the input listener attaches but before board creation, start actions, directions, blur and the guide shortcut take different failing paths. The [28 recorded lines](early-output/observations.txt) include ready controls.

An [independent challenge](early_check-output/README.md) used selected handlers from both pinned revisions. With no board the #885 handlers discarded the tested actions, including the start of a touch. The default action on an unknown touch end remains uncanceled. If a separate click arrives after setup, it invokes the current action. When a touch begins with a board and ownership changes before release, both versions can invoke the new action if the hit still belongs to that button. No live event delivery or browser synthesis is established.

Keep #885 in its existing position. No substitute patch. The tests concern controller behavior only. They say nothing about elapsed startup time, getting to a first movement, actual hits, how often this happens or whether a page loads successfully. The first playable input, first drawn board and first movement remain separate checks when authorized. Keep the earlier deadline observations tied to their exact revisions. Leave #905 separate.

## Reproduce

Use Node 24.22.3 and two separate trusted source directories with LF. Main is `626653aed2edf3842c4e19ae5f5fdf1189582b7c` and the #885 draft is `22e7136af78d0df3fa32c8dc12f8af5564151e27`. For the second control only game/core.js, game/input.js, game/round.js and game/book.js are needed at the draft revision. Their verified Git blob IDs are as follows.

| File in game | Blob |
| --- | --- |
| core.js | `34d2c92f1c79dc16021b5a4fe7614a1f24062aaa` |
| input.js | `fbf25ffc8d32a2761e094afb7a97571c6890ae89` |
| round.js | `7438c36e83f7c5dd166f998c49457c6f86d9bed2` |
| book.js | `c7c37c12203a866f65af53e34f4760de27639530` |

Set MAIN and TIP to the absolute source directories. Copy both evidence folders to an empty separate directory. Remove only the last .txt from [first-input](early-output/first-input.mjs.txt) and [challenge](early_check-output/challenge.mjs.txt). Read both before running. From that separate directory use Bash.

```sh
set -eo pipefail
evidence=$PWD
(cd "$MAIN" && node "$evidence/early-output/first-input.mjs") | cmp - early-output/observations.txt
node early_check-output/challenge.mjs "$MAIN" "$TIP"
```

Both scripts check their source digests. The first matched the 1,767 saved bytes. The second passed on both revisions, including the assertions of failure on main. No transition from those failures to success on main is claimed.

## Recovery

Parent `34a2fbb6d69e300b02666d5d81ee5e1c9e2d2c0e`, tree `6d4091fc8b4dbb51974cb2211c2a99547b846755`. Verify its [manifest](../2026-12-29-october/SHA256SUMS) against SHA-256 `c5a35bd3d744aa7f3558e6ad7efc81fb5bfbd9d554aebddfa5a496ac5737b3f8`. Check all 2,965 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
