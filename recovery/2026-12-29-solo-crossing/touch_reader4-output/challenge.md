# Solo focus-loss follow-up

Challenged 2026-12-29 on main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, revised solo `game/core.js` a064cca7 and `game/input.js` 70c1ec4b.
Stance: adversarial.
Assessment: 9/10 for the narrow follow-up. The previous blocking finding is resolved. No new blocking regression found. The claim about forced release needs a precise boundary. No delivery or merge recommendation.

## What the revision fixes

An **active portal mark at the moment of focus loss** is cancelled. The same interrupted contact's late lift no longer becomes a tap or ends the next held jump. With a golden charge, eastbound from (23,8) over holes (0,8) and (1,8), I checked blur and hiding while running, already paused, in the wake countdown and just back from it. The earlier solo version could launch at wake after release. The revision does not. A timer delivered before, during or after wake cannot by itself recreate the interrupted mark.

A second finger can make a fresh released jump or hold the new golden flight. The delayed old end cannot cut it short when the old mark was active. Cancellation followed by a new contact with the same identifier also works. Moving the old finger or swiping with another finger actually queues and executes a turn with no jump. A voluntary pause preserves an established mark while the finger stays down. Lifting during that pause leaves no deferred attempt. When the timer first fires while paused there is no mark to preserve.

At a clearing exit, a fresh tap followed by the delayed end of one or two interrupted marked fingers gives exactly one new leap request and waits. The earlier solo proposal and main force an open-ground leap. The new handling keeps the previous one-move withdrawal, deferred cue and limited solo scope. Earlier evidence covers the unchanged movement and hazard decisions.

## Nonblocking limits

**A waiting timer can still turn a fresh tap into a double without a late lift.** At `game/input.js:313–317` the ordinary pending-jump branch precedes the portal cancellation guard at 335. At 575–579 the code clears only the portal eligibility of an unmarked touch. Start a touch, lose focus at 79 ms, withhold its timeout during suspension, wake and tap with a new finger. Deliver the old timer before moving. With hunger due on the opposing snake, the exit clears. The old timer sees the fresh jump already armed and requests a second jump. The engine forces an open-ground leap on all three versions. Reusing a touch identifier without receiving the old end first also leaves the old timer able to do this in the modeled ordering. This is inherited. The supplied early-timer check has no competing fresh press.
Job: unforeseen

**Late lifts can still force a double or shorten another hold outside the marked interval.** Leave a touch unmarked at 79 ms, wake after the timer ran while paused, then tap once and deliver the old end. Both presses count on all versions. This also happens with one marked and one younger finger, or with a touch whose attempt was already withdrawn after safe crossing. Withdrawal restores tap eligibility at lines 339 and 343–347. The later focus loss sees no active callback. The old end reaches lines 409–410. If a fresh golden flight is already underway, the unmarked old end can instead shorten it. On the revised entry fixture a 79 ms interruption lets the old end call leap and release, changing the fresh held flag from 1 to 0. A marked interruption at 80 ms gives no such calls and keeps it 1. The old release effect also occurs on flat main. These are input-order witnesses, with no claim about actual device incidence.
Job: unforeseen

Narrow the comment at lines 575–578 to say focus loss prevents a pending portal attempt from starting, and suppresses a late tap only for a still-marked touch. Keep broader touch ownership separate if pursued. A general change would need to protect real new taps, held releases and steering too. The revised report already excludes unmarked lifts. The delayed timer with a fresh press deserves a separate note.

## Callers and evidence

Source command `git grep -n 'napNow(' -- game | grep -v 'function napNow' | wc -l`.
Both counts: 5 callers and 5 lines below.

- Hidden document passes true for forced release.
- Window blur passes true after the existing online, alive and card guards.
- The countdown key calls without an argument.
- The pause button calls without an argument.
- The book calls without an argument.

The revised probe checks the marked fix. Independent `check.cjs` retains the earlier source extraction in script order with inert event targets, supplied clock and real turn, focus, pause, resume, wake, touch and power functions. The additional tests explicitly separate timer dispatch from elapsed time. Scoped assertions fail on main and the previous solo attempt, pass on the revision. The inherited cases print observations, not acceptance of a broader guarantee. All three reached the final control. Syntax and applicability passed.

```sh
node --check ../touch_reader4-output/check.cjs
node ../touch_reader4-output/check.cjs
patch --batch -s -p1 -o - < ../touch_local-output/fix.patch | node ../touch_reader4-output/check.cjs candidate
git apply --check ../touch_local2-output/fix.patch
patch --batch -s -p1 -o - < ../touch_local2-output/fix.patch | node ../touch_reader4-output/check.cjs candidate
```

Readings taken include the previous startup imports, reviewer, privacy, security, bug, test, sweep and applicable design guidance, then the revised patch, report, probe changes and focus, touch, wake and nap callers. Node 24.22.3 only. No full tick, AI, loop, renderer, browser, study, suite, gate, network play or production edit. No checks on actual event delivery or real device timing.
