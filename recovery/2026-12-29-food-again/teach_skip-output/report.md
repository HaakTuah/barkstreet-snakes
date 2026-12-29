# Hunger warning after growth

Use fix.patch only on staged tree `435406eab36ffcc01528d795a6efa09d6babd736` from first.patch on `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. The incremental patch touches game/lessons.js and game/toasts.js only.

## Cause and fix

An ordinary warning reserved its banner when offered. At length three, the queue could skip that banner while the urgent line had no space. Growth after a meal in snow could end the urgent line without ending the warning. The reservation then prevented either lesson from reaching the player.

A skipped banner releases its reservation only while the same local snake is alive, the same hunger warning remains active and the urgent line is unspoken. In that case length is the only failed condition. A queued banner keeps its place. Display disarms the skip callback, including for a note or nap that returns a displayed banner to the queue. The ordinary fallback runs through existing news selection and keeps the episode's single alarm. The three-lesson cap, expiry, card handling and urgent placement rules stand. A dropped or stale banner can still go unseen.

## Evidence

Node 24.22.3 from the candidate checkout, with synthetic records and inert callbacks only. Both checks use the same line ranges on the staged candidate and after this fix.

- `node ../teach_one-output/check.mjs` reproduced zero ordinary displays when drained at three, against one after growth. After the fix the first path queued, skipped, queued and showed once. The control queued and showed once. Both recorded one alarm.
- `node ../teach_skip-output/check.mjs` first failed on the missing offer before the meal. After the fix it passed for skips before and after the meal, a pending offer, visible or interrupted offers, resubmitted display options, a visible urgent line before or after the skip, obsolete callbacks, repeated shrink and growth, resolution on a crash tick, renewal, queue cap, expiry, spectator selection and a simultaneous pickup. An inert flash callback was added to the pickup fixture after the first run of that extra case exposed its absence.
- The scoped whitespace check and cached patch applicability check passed. No real play, output, nap sequence, transport, project suite or gate was exercised. All holds remain.

## Readings taken

Teaching entry 4 step 3, queue specification 249–275 and design 30 support warning once per episode and preserving a blocked line. Read AGENTS and its imports, other-builder guidance, SECURITY and privacy, bug, game design, test and code shape guidance, the challenge and its check. Inspected the scoped lesson, queue and nap paths, selector, hunger formula, tuning and the challenge's placement helpers. No other bug or idea identified in this scope.
