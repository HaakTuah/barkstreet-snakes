# Entry 4, step 3 · Snow meals and the next move

**Blocking, 7/10.** The smaller proposal preserves the last-life line on the bite. A dash immediately afterwards can lose its own stamina lesson. A guest can also get hunger ahead of stamina while golden growth is still pending.

Stance: adversarial.

## 1. First warning consumes the dash turn · blocking

Start at four facing right from (4,0) in clear weather just before snow. Hunger is outside warning range. Eat at (5,0) as snow arrives on 521. Press Right again for 522 to dash through to (7,0), then Down for 523. The dash consumes the bank, leaving stamina at step zero. Both seats receive the same plain dash event.

| Fruit and season | Main, either seat | Proposal local | Proposal guest |
| --- | --- | --- | --- |
| Ordinary, normal or lean | Stamina queued | Stamina missing | Stamina missing |
| Golden, lean | Stamina queued | Stamina queued | Stamina missing |
| Golden, normal | Stamina queued | Stamina queued | Stamina queued |

The proposal shows the bank or shield on 521. On each miss it queues hunger on 522, never requests “One stamina: jump or dash, your choice.” and leaves told.stamina unset. The loss lasts for this move. A later qualifying move can still teach it. On main, the warning took 521 itself and left 522 available. The proposal rightly saves the bite, then moves that conflict to the next action.

In game/lessons.js 132–144 the first call eligible for hunger returns true. Line 196 exits before the plain dash at 241. Local golden growth has one segment left after a two-cell dash, so the local warning waits. A guest has no grow field updated by the board copy and the guest meal check covers the bite alone. A normal golden dash at four reaches six outside warning range, avoiding the conflict. Keep the hunger episode and its single alarm separate from whether that turn’s other lesson gets processed. Give the qualifying action its place before ordinary hunger.

Rule: docs/design/30-teaching-by-showing.md, Lessons, Once a round
Job: asked

## 2. A guest can see hunger first during golden growth · blocking for seat parity

On a normal board start at three facing right from (4,0). Snow begins on 521. At (5,0), the edge, path and adjacent mushroom at (5,1) leave no place for the urgent line with the fixture’s lesson box. Eat the golden apple at (6,0) on 522. Shield and bank already taught. Press Right to dash to (8,0) on 523, then Down. Both reach five with one segment pending. The local banner shows stamina. The guest shows ordinary hunger and queues stamina behind it. Both have a single alarm until warning range ends on 524. No fabricated eat events, queue or forced exclusion were needed here.

With a turn instead of a dash, head right to (5,0), turn Down into a golden apple at (5,1) on 522 and grow to four on 523. The guest shows hunger on 523 while the local player waits. In normal snow the warning ends at six on 525 and returns on 526. Local shows hunger on 526, guest queues it again. In lean snow the warning stays continuous and local shows hunger on 525. In game/lessons.js 67–70 and 132–143, only local play defers a new offer through pending growth. Main did not have this difference between seats. Keep an already waiting banner distinct from a new offer.

Job: unforeseen

## Controls and limitations

- Both controls and both seasons, ordinary apple at three with a blocked urgent line. Both seats show hunger at four on 523 exactly once. When the warning already spoke in the centre, its bubble and live words clear on the bite. The single log entry stays. No atThree credit spent. No repeated alarm within any continuous warning tested.
- Four shrinking to three on 522, meal on 523. With an occupied queue, the ordinary apple gives queued then shown when drained at four. Drained at three it gives queued, skipped, queued, shown. These are deliberate callback order checks. The earlier synthetic pickup on a growth move without another meal stamp is unnecessary.
- With a normal golden apple eaten at four as snow arrives and no dash, main requests alarms on 521 and 529. The proposal requests one locally on 529, two on the guest on 522 and 529. The warning truly ends on 523 and returns on 529. The count already existed on main. The seat difference is new. None of this is a claim about a spoken ordinary hunger lesson or device credit. Both ordinary hunger and stamina are banners here.

## Evidence

Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Tinyfeed whole.patch indexed as 453379e8cdd03518c61ed6f22d3335596e00a24a. Node 24.22.3 syntax passed. From the candidate root run node ../teach_snowsmall-output/check.mjs with the adjacent snowmeal fixture. Both revisions passed their observed assertions for 56 pairs each. Ten of the 16 seat and control combinations in the immediate dash case missed stamina on the proposal, zero on main. Add --fixed to require stamina and aligned seats. It fails on the normal ordinary apple, keyboard, local 522.

For the main comparison, use --main in a pinned original checkout or feed the named originals to --base from the patched checkout as tested.

```bash
{
  git show HEAD:game/core.js; printf '\0'
  git show HEAD:game/toasts.js; printf '\0'
  git show HEAD:game/lessons.js; printf '\0'
  git show HEAD:game/input.js; printf '\0'
  git show HEAD:chatter/talk.js; printf '\0'
  git show HEAD:chatter/moments.js
} | node ../teach_snowsmall-output/check.mjs --base
```

Scripted mid-round boards, seed 7, two human tracks, real listeners, Chatter and toast queue, memory-only records, offline Online.tick and Online.apply. Inert boxes and screen reader recipients. Queue callbacks invoked manually to test eligibility without claiming elapsed time or actual delivery. The three-segment lean starts test the warning from first observation. The first dash loss starts outside warning range in both seasons. No gameplay edits, device, browser, rendering, emitted sound, real storage, connection, AI decisions, studies, timing tests, dependencies, suites, gates, commits or publication. All holds remain.

Read AGENTS and imports, other builders, reviewer and both guides, security and input, bugs, game design, tests and code shape, teaching entry and handoff, designs 04, 09, 30 and 40. Checked meal and movement rules, hunger and weather, input and guest copying, Chatter, lesson and banner paths. Used tinyfeed, tinyfeed2, snowmeal, edgebite, lightbite and the earlier snowread and snowread2 material to separate the contracts.
