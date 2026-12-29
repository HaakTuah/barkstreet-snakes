# Immediate portal crossing under a held touch

Challenged 2026-12-29 against main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, proposed `game/banners.js` blob `8c9064926b256f1317b16be2309fad871f2f01f7`. Prior review artifacts preserved.

Stance: adversarial.
Assessment: 7/10. Hold this proposal. Immediate entry onto a hole is fixed. The approach regressions from the earlier candidate are gone. Even on the very next move, a body that appears stationary in the scan can clear by the time the engine checks the exit.

## Blocking findings

**A resting thumb forces the next tap to leap over clear ground.** Proposed lines 136–139 predict the moving tip from current growth and stun. Engine movement first applies hunger and mushroom hits (`engine/step.js:28–42`), then determines the departing tip and occupied cells (128–146). One movement can vacate more than one cell at the tail.

At tick 134, time 16000, put the player at (13,0) heading north through the open entry to (13,23). A five-cell eastbound snake lies from (16,23) to (12,23), with no growth. Its hunger deadline is 16000. Hold a stationary thumb for 80 ms. Hunger pops (12,23). The new tip at the exit then leaves. The unchanged hop code sees clear bark, so the request armed by this patch remains pending. After crossing, the next single tap produces an immediate leap event with the `now` flag, spending stamina. Main waits. With a deadline of 16001, the exit remains occupied and the patch correctly requests a legal hop. A stunned snake can also lose the tip to hunger before occupancy.

A second example starts with the other snake from (15,23) to (11,23). A third player at (15,22) spits downward before turning east. The mushroom shrinks the first snake by two and its tip then clears the exit. Again a single subsequent tap waits on main and forces a jump with the patch. See `engine/food.js:188–193,212–251`, `engine/powers.js:9–13,87–99,129–131` and `game/input.js:254–263,297–314`. The same hunger blind spot exists in both versions on an ordinary in-bounds line. This candidate introduces it at a portal.
Job: unforeseen

**A guest can signal a jump down the wrong route.** The guest has an exit hole straight ahead. The host has already queued left for that guest. `online.js:221–227,359` clears the queue at a tick and excludes the local seat from plan application. The test applies that plan to seat 1 and delivers the guest's requests to the host's power handler before the next move. Proposed lines 125–135 use the guest's stale heading. The host turns onto clear bark with a jump still armed. The next guest tap forces a jump. Main waits. This proves the consequence of that input order using inert handlers. It establishes neither actual delivery timing nor incidence. See `game/friends.js:212–221,375`, `game/input.js:94,111–115`.
Job: unforeseen

## Controls and remaining scope

- With a genuinely stationary exit obstacle, a player ready to move and able to jump, and the right heading, the proposed timer arms at 80 ms. The last currently open crossing still works. A mismatched direction or entry, missing portal data, a turn away during the timer, own neck, a stunned player or a player already flying gives no new request. A turn through the entry queued first works even if another turn follows.
- Exact stamina threshold arms. One millisecond short stays idle unless a golden charge is present. The first and last burning ticks count. A future or expired fire does not count. Ordinary grounded segments, growing tips and stunned tips count. The usual departing tip does not.
- An airborne segment over the exit is correctly ignored. The blanket flier exclusion on line 137 also ignores a grounded neck behind a lifted head and a body returning to ground on this move. Both are legal immediate hops in the occupancy and path probe. Both versions miss them. A growing tip viewed on a guest can appear to be departing because growth is absent from the snapshot. These remain misses. No flight or growth inference is safe from incomplete guest data alone.
- A ground head moving onto the intended landing and four consecutive holes each produce a request, a landing fizzle and immediate disarm in the candidate. Main makes no request. The new feedback follows a genuine hazard with no legal landing. No forced second press survived those rejections.
- A swipe by the same or another finger retracts the pending request. A genuine second hold over clear bark after a prior armed jump still triggers an immediate leap. Closing on approach, the earlier departing-body, expiring-fire and second-queued-turn regressions all stay clear. In the latter three controls, a later tap waits.
- **Deferred original scope.** An approach to an entry, a hole past a clear exit, a sixth-cell portal hurdle and fire maturing on cell three still miss the early request. The second script expects idle for these cases to reflect the narrower proposal. They remain open relative to the wider objective.

## Recommendation

Limit the first fix to reliable local immediate hazards such as an exit hole. For moving bodies use authoritative occupancy after pre-move changes, or keep uncertain cases deferred. A hunger-only adjustment misses the mushroom case. Avoid inferring an online route from a view without the active queue. Retain the controls for prior regressions and immediate legal jumps. More simultaneous changes, such as a rival dousing fire, and delayed online presses remain unverified.

Source command `git grep -n 'hurdleAhead(' -- '*.js' | grep -v 'function hurdleAhead' | wc -l`.
Both counts: 2 callers and 2 lines below.

- `game/input.js:312` invokes next-move mode with the existing window and separate armed-jump fallback.
- `game/lessons.js:142` invokes default mode. The unwrapped edge still ends its search.

## Evidence and limits

The old harness lacked the `Engine.leapIn` binding and cannot judge this revision. This new script binds the actual engine function and uses the jump, stamina, bridge, fire, portal, hunger, mushroom, movement, occupancy, touch and guest plan functions from the pinned source. All scripted players are human-controlled. No full tick, AI, suite, gameplay, browser, renderer, study or network play. One or two safe ground advances are scripted where needed. This is a limited functional probe. No broad gameplay or timing inference follows.

In addition to the startup imports, security, privacy, reviewer, test, bug, sweep and applicable design sections read in the first pass, I reviewed the second patch and report, movement order, shrink, stamina, bridge and guest queue handling. From the clean checkout with sibling output folders, syntax and applicability pass. Both probes complete with exit 1. Main misses the intended immediate activations. The candidate fails the new false-activation controls.

```sh
node --check ../touch_reader2-output/check.cjs
node ../touch_reader2-output/check.cjs
git apply --check ../touch_crossing2-output/fix.patch
patch -s -o - game/banners.js < ../touch_crossing2-output/fix.patch | node ../touch_reader2-output/check.cjs candidate
```
