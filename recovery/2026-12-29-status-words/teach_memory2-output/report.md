# Personal lesson memory, alternate proposal

This interpretation is proposed, with no owner decision. It leaves the first candidate intact.

Design 30 lines 38–42 distinguish information that changes from rules learned. Under lines 178–185, keep two distinct visibly taught rounds per lesson, including ordinary hunger. A new hunger interval may speak again within either round. Golden jump, dash, spill and wrap totals, wrap expiry and being cut are current information. Each fresh event remains eligible in later rounds without a count. Crash to three and being at three return each round. Starvation at three can recur each warning.

## One local controller

1. Create `voiceMemory(ownLines)` once. Keep `state = round()` and one `selected` receipt locally. At new game use `round(state.taught)`, at a future guide reset use `tellAgain()`. Clear pending selections in either case. Keep the same state across pause and resume.
2. Collect personal candidates independently of banner returns. Resolve the affected snake as subject, choose the crash key from its outcome, and bypass eager personal once flags. Call `offer(state, { player: player(), subject, key, why, event, still })`. Null lets the next candidate compete. Keep the coach and shared news separate.
3. Use one stable token per discrete update or warning interval, unchanged through retries. Track warning transitions even on busy ticks. Keep the same token across growth or a change of urgency while the warning holds. A visible urgent warning suppresses ordinary hunger in that interval. Ordinary hunger never blocks escalation. A missed urgent offer costs nothing.
4. Supply a read-only `still()` returning true only for the current game, subject and event. Check the actual wrap deadline and window, latest relevant pickup and held totals, or warning identity, feeding and current size. Never resubmit a retired event. The helper retains only the latest visible token per repeating rule.
5. Choose one receipt `r` and set `selected = r`. Clear on cancellation and replace on preemption. Immediately before first display require `r.ready(state, player(), selected)`. On first visible placement synchronously assign `state = r.shown(state, player(), selected)` and clear the matching selection. Both calls read the controller's current selection and state. A cached boolean cannot substitute. Keep checking the original live condition while displayed, since ready expires at placement.
6. Any accepted receipt retires the batch by replacing the state object. Reoffer a still-relevant candidate against that new state. Never reactivate an old receipt. The only prospective device value for `snake-taught` is the bounded counts in `state.taught`. No storage is used.

## Evidence

Node 24.22.3, `node check.mjs` passed with synthetic inputs. Cases include both delayed-receipt orders for all six status lines, a superseded selection before display, an extended wrap, relevance lost after the precheck, both hunger orders, later rounds, refusal reasons, local eligibility, coverage and reset.

Read the earlier builder and teaching references plus the recall challenge and probes, revised three-life patch and wrap candidate. No live integration or project suites. All holds remain.
