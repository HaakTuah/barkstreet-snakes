# Barkstreet Snakes · 29 December 2026 · When a phone panel has no room

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

## A fold control without content

With chatter enabled and phone layout active, a zero-height or very short section can keep the button role, tab stop and expanded state even when CSS hides its children. A keyboard user could reach a blank control and change a saved preference. The section can still have an outline. Real focus, visibility and assistive output have not been observed. The [source reading](chatter_access-output/report.md) distinguishes switching the log off, running out of room and leaving phone layout.

The [third proposal](chatter_access3-output/fix.patch) measures with the caret space reserved, waits until the last pass of one column fit, then exposes the button only if the phone strip or panel is present. It requests blur only for the active section on a final enabled phone fit of none. It adds no other focus destination, scheduled correction or event handler for keys.

**Keep the remaining risk.** If a standalone callback sees 7.68 px available it can request blur. A later resize may yield the help row and find 66 px, enough to bring the strip back. The [independent reader](chatter_access_review3-output/challenge.md) reproduced the difference between the ready promise settling first and the resize running first. The third proposal also lost focus in all six separate child-list sequences tested. Those are diagnostics outside the 450 assertions. The order of real callbacks, dialog focus restoration, off and rotation behavior and what the user sees during a transition still require authorised hands-on checks. The fold key can also reach document shortcuts. This proposal leaves that separate concern open.

## Why three versions

| Version | Tree after applying just this version to main | Result |
| --- | --- | --- |
| [First](chatter_access-output/fix.patch) | `3bd3bc507b28ec720815947ad9d2169f23e3837d` | 66 of 66 versus 42 of 66 on main. [Reader](chatter_access_review-output/challenge.md) exposed premature blur in a provisional fit. Installed check rejected 32 branches in fitChatter. |
| [Second](chatter_access2-output/report.md) | `593951395bcdfe0e4661470bfc3ec13aad6469b6` | 246 of 246 versus 138 on main and 222 on the first. [Reader](chatter_access_review2-output/challenge.md) and installed check found two new classic script names. |
| [Third](chatter_access3-output/report.md) | `1d18c654fb11ca2107b45cc41b503b18a4054e7f` | 450 of 450 versus 336 on main, 426 on the first and 444 on the second. Both helpers private. The unchanged structure check passed with 2,190 functions, 328 imports and the 18 unresolved imports still noted. |

The earlier [chatter cleanup](../2026-12-29-panel-controls/HANDOVER.md) is independent. Its patch did not apply on the third revision at game/screen.js line 176. Keep them apart. The changed return contract of fitChatter relies on its existing callers using the registered wrapper or fitColumn. Recheck all call sites if the source moves.

## Reproduce

Use a clean disposable checkout at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, tree `540abe9b561eacc56774fbebe7224e378109a5d1`, LF and local Node 24.22.3. Copy the six output folders beside it and remove only the last .txt from each check.mjs.txt. Inspect the probes first. From the checkout root run the reader on clean source, then choose just one proposal. For the third version

```sh
node ../chatter_access_review3-output/check.mjs
node ../chatter_access3-output/check.mjs
```

The second command is expected to report 114 misses on main and exit 1. For an applied copy continue separately

```sh
git apply --check --index ../chatter_access3-output/fix.patch
git apply --index ../chatter_access3-output/fix.patch
git diff --cached --check
git write-tree
node --check game/screen.js
node --permission --allow-fs-read=game/screen.js ../chatter_access3-output/check.mjs
```

The resulting game/screen.js hashes to `9429de08dc43fa6973a18ecfc9aebb9c8a7153fdd41654922cf63abd215a15e8`. Omit --proposal on a patched checkout. The supplied callback order and dimensions isolate the controller in a mock. No live browser, physical layout or actual focus movement is implied.

## Recovery

See the [previous handover](../2026-12-29-crossing-sight/HANDOVER.md) and the [guide](../2026-12-29-recovery-guide/HANDOVER.md).

Parent `701b5259c429709773294809ccfbb8e2b99a90f3`, tree `1122918c5aa2b4b45ec88eb06ad7c4634d9f1294`. Verify its [manifest](../2026-12-29-crossing-sight/SHA256SUMS) against SHA-256 `dcfbc1837658199be270bccdd9444c4a7aeddd9e6590df9170aacbd3850a0929`. Check all 3,282 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
