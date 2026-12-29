# Barkstreet Snakes · 29 December 2026 · Current designs

**Read the [live handover](https://github.com/HaakTuah/barkstreet-snakes/issues/856) before acting.** Check the active holder, stop controls and latest orders. This snapshot grants no start or clearance. Keep all runtime, browser, review, study, step 5 and delivery holds. Both schedules stay disabled. No paid extras, hosted execution, PR changes, merge, deployment or automatic restart. Pause at the next confirmed refill under the current instructions.

## #851

Four writers and four independent readers examined 23 current design records and one draft in docs/handoff. They propose 17 replacements. The seven other files stay as they are. These are record corrections, with no change to game rules, the queue or approvals.

| Records | Reviewed | Changed | Result after challenge |
| --- | ---: | ---: | --- |
| [Feedback and layout](design_feedback-output/coverage.md) | 6 | 3 | [Review](feedback_reader-output/challenge.md) retained the difference between observations and questions, including the desktop and phone contexts. |
| [Food, voice and teaching](design_teaching-output/coverage.md) | 6 | 6 | [Review](teaching_reader-output/challenge.md) distinguishes the sound question from the later requirement. Two archive references now point to the decision and feedback. |
| [Stamina, rivals and woodpecker](design_bird-output/coverage.md) | 5 | 5 | [Review](birddocs_reader-output/challenge.md) restored the allowance for unequal use, the tentative cap and the requirement for advance warning. |
| [Moves and controls](design_moves-output/coverage.md) | 7 | 3 | [Review](movesdocs_reader-output/challenge.md) caught an ambiguity in the proposal to aim ahead of a moving target, giving it a chance to dodge. |

No open findings in the revised group. These reviews do not establish coverage outside the named records. Keep game text, draft status, dates, limits and motivations intact. Do not publish comparisons containing the old owner wording. In the last review note a backslash preserves a Markdown line break originally made with two trailing spaces.

## Restore for review

Use a separate clean checkout at main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, tree `540abe9b561eacc56774fbebe7224e378109a5d1`. Work with LF. Copy the [replacement files](proposals/docs/) only, dropping proposals/ and the final .txt. Append one LF after the existing final LF in each of these two files and nowhere else in this group.

- docs/design/27-round-six-a-fairness-and-fixes.md
- docs/design/37-one-stamina.md

Require 321,123 restored bytes in place of 321,816. All 12 relative Markdown link destinations were present. No network requests were needed for those links. Stage only the intended paths. Check `git diff --cached --check` and `git write-tree`.

| Applied to pinned main | Changed files | Expected tree |
| --- | ---: | --- |
| This group only | 17 | `44fdbf5106c04a88e0b1cb93ec4ec27596476f7a` |
| With the [earlier archive records](../2026-12-29-completed-history/HANDOVER.md) | 58 | `7747f9863c66a2c8c30ef6495263c3cd5691c426` |

Use the second row when checking the two revised archive pointers in 03 and 30. The 41 earlier blobs match tree `2bd316c6f78accd5545e0fd6ea64d52d7917191f` exactly.

### Preserve the other work in 30 and 33

The [assembled round changes](../2026-12-29-rounds/HANDOVER.md), tree `0eb761c175dc26f2149529c333bbb2c4c8831304`, share precisely two paths with these 58 files. Never copy a replacement over that work. In two disposable indexes based on pinned main, applying just the changes to those two files in opposite orders gave the same clean tree `9fa883a33556d6ef4600fc06aa9b24948ee7c920`. Compare both file IDs.

| Under docs/design | Combined blob |
| --- | --- |
| 30-teaching-by-showing.md | `73809e06931149ac4a55e041763510ad5dfbd127` |
| 33-one-screen.md | `baf708a4af4e82d4e1d4a3a6e5cebb6fedabf629` |

The [beads and leaves rehearsal](../2026-12-29-beads-leaves/HANDOVER.md) at `4d21e88df11a2c6e7d55cd60d81cfa72f770eca2` shares no paths with these 58 files. These are path and text checks only. Reconcile changed inputs before adoption.

## Recovery

Parent `ecdfb8d9a857b28b43ea81dbf2ea45c62610bf2c`, tree `ed73995c211ebbc57340e7f1a1bc01b44a1bda5b`. Verify its [manifest](../2026-12-29-beads-leaves/SHA256SUMS) against SHA-256 `b5af71a5c4b7ddb2ff8e336fb6ee110c7d21bc27ad70b8b77f418d4271690262`. Check all 3,120 earlier entries by path, mode, size and object ID. Compare [this manifest](SHA256SUMS) with the digest recorded separately, then every listed file. Reject extra files. Keep all evidence outside the source checkout as explained in [Restore](../2026-12-27-readers/RESTORE.md).
