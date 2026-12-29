# Barkstreet Snakes · 29 December 2026 · Steering during and after a stun

[Checkpoint](../2026-12-29-lesson-checkpoint/HANDOVER.md) · [Index](../2026-12-29-lesson-checkpoint/INDEX.md) · [Files](SHA256SUMS) · [Live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856)

**Development stopped.** Historical evidence only. All holds continue. Earlier recommendations and replay steps give no authority to act.

## #843 · Keep remembered turns on their original clock

The [proposal](turn_order-output/report.md) groups ordinary queue insertion and applying a remembered reverse, with a separate local path for a stunned player. Only `turn` in `game/input.js` changes. Keep the [clarified version](turn_order2-output/report.md). The [independent challenge](turn_reader-output/challenge.md) found no difference in the tested transitions and caught a comment that could mislead a reader about the moment a remembered direction expires.

- The same tick can still admit a remembered reversal after 100 synthetic ms. Across ticks, 59.99 ms still qualifies and exactly 60 ms does not. Stun can advance the tick without moving the snake.
- When all three slots are full a correction can still replace the last turn. It differs from appending. A held direction, previous timestamp and queue identity matter.
- Stunned and ordinary turns have different rules. A swipe can request a dash after a remembered direction has landed. Preserve the press order and those rules even when two transitions share a timestamp.

## Restore the two versions separately

Use clean `626653aed2edf3842c4e19ae5f5fdf1189582b7c` with Node 24.22.3. Restore the named sibling directories outside the source root. Drop the final `.txt` only in disposable copies of the probes. The saved challenge omits three spaces on its otherwise blank line 12. To reconstruct its original bytes only, restore those before LF and expect SHA-256 `31dd97590641a8df5fdb312f25201ba49c3387d17a12f23f11b3fff0e613801e`. Neither patch needs editing.

Run both checks below from the clean root and again for each candidate. Use `git apply --check --index`, `git apply --index`, `git diff --cached --check`, `node --check game/input.js`, `git write-tree` and verify reverse applicability. Choose one patch per clone.

```sh
node --permission --allow-fs-read=. ../turn_order-output/check.mjs
node --permission --allow-fs-read=. ../turn_reader-output/check.mjs
```

| Patch against main | Staged tree |
| --- | --- |
| [First](turn_order-output/fix.patch) | `68f646cccc6e86a001d7c3484c8bdbbcfd9956bb` |
| [Clarified](turn_order2-output/fix.patch) | `9c97ffb7f633f6a508aca3523b22cdcd357032d6` |

All three inputs matched 49 turn transitions, three swipe probes and 17 independent presses including two inert dash requests. The writer’s probe caught 25 behavior mutations on main, 26 on each proposal and four source mutations on each input. The installed structure check on the first proposal passed and listed the previous 30-branch function as obsolete. Comparing the two applied source files byte by byte showed a single changed line, comment 56. No baseline write.

## Integration boundary

The separate assembly depends on the [particle proposal](../2026-12-29-mote-batches/HANDOVER.md), which is outside this checkpoint. The 17-press result on that assembly remains historical. Use the independent main-based evidence here.
