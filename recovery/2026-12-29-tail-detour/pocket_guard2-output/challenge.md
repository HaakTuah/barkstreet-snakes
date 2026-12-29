# Tail-drop lesson, second independent challenge

Reviewed the nested pocket_exit2 proposal against 626653aed2edf3842c4e19ae5f5fdf1189582b7c. **No blocker for the bounded correction.** The earlier additional suppressions on uncertain inputs are resolved in the cases tested. A full body length of distinct steps proves enough room under the stated static assumptions. It does not prove survival.

## Six fixed one-person replays

On the standard 24-cell board, a right turn on the predecessor produces the eleven-cell bend on tick 1 with a ready flash. The exact game/lessons.js line 148 reached the stand-in toast on main. The proposal skipped even the first-use check. Going north twice, east, south twice, then east six times reached (10,3) with all eleven segments, no growth and no events. On the fork below the same eleven steps also succeeded.

With twelve segments, (5,3) opens exactly on step six. Both versions allow the hint before the new veto, which correctly finds room even with three holes around (11,3). Twelve distinct steps finish there, then the next straight move fails. With one growth pending, or an apple at (4,1), the step-six crossing caused a self-crash instead. Both versions kept the hint in each case and on copies omitting growth or food respectively. With down still queued after entering the bend, both kept the hint. Appending up then produced a self-crash at (3,4) because down went first.

## Findings

**Nonblocking for this correction.** Proposed game/banners.js lines 125–132 miss a real escape on a normal board. Replace the hole at (2,1) with holes at (1,2), (0,2) and (0,0). At (3,1) straight is blocked and left goes west. The east branch supports the original escape. Both versions reach the stand-in toast. Swapping turn preference can catch this fork but exchanges one blind spot for another. The proposal accurately describes this limitation. A claim to detect all escapable coils would be blocked.

Job: unforeseen

Proposed lines 116–119 now require the known zero growth, array of food, manual player, empty queue and expired power and stun fields. Inert checks covered missing, previous, current and future ticks, actual power arming calls on copies and the caller's flight exclusion. Engine/step.js lines 51–85, 105–124 and 161–169 allow steering on the stun end tick and can auto-turn then. Skipping that tick is conservative. Lines 128–145 and 334–346 explain same-step tail release and subsequent food effects. The veto avoids present food, live obstacles, repeated segments and blocked cells in the tested controls. Engine changes after observation, later inputs and future food or obstacle movement remain outside this geometric claim.

The cut and flood are unchanged in meaning for the tested live player. The original flood still treats own release optimistically even with growth or a shared cell. The new checks apply only after it would have shown a hint. A sealed coil without a legal first step retained the hint, and a departing tip or blocked exit beyond a cut kept it quiet.

## Reproduction

From the pinned checkout with both output folders alongside it, Node 24.22.3 passed the following.

```sh
{ sed -n '148p;148q' game/lessons.js; sed -n '91,120p;120q' game/banners.js; } | node ../pocket_guard2-output/check.mjs
```

The check verifies the old side of the hunk and evaluates only the named excerpts. News availability, first use, text and toast are stand-ins. Actual presentation, frequency and full integration are unverified. Read the second report, check and patch against the previous review's unchanged project guidance, design, assigned excerpts, engine and tuning passages and rules fixture. No project changes, suite or gate. All holds remain.
