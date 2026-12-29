# Second portal proposal

Challenged 2026-12-29 on 626653aed2edf3842c4e19ae5f5fdf1189582b7c. The bounded forecast resolves the prior counterexample. One maintenance blocker remains before adoption.

## Findings

**Blocking for adoption.** Proposed ai/portals.js:25–26 copies both branches of engine/core.js:173–177. A future change in opening pace or acceleration could independently invalidate the forecast. The existing approximations in food and leaps do not justify another copy. The engine already exports the pure duration calculation as tickMs at engine/step.js:396. Pass only a local object with tick and time derived from the public view. The first supplied duration can still take precedence. Read the helper at decision time, as ai/food.js:166 does for other engine rules. Reuse a local clock object for successive additions. If an AI-only host lacks the helper, document a fixed-duration fallback or provide the shared helper there. In the isolated fixture the separate clock at check.cjs:27–30 would need to expose its existing tickLength as the AI's tickMs to exercise that path.

Rule: core/roles/shared/how-to-work.md: One fact, one place. See core/roles/shared/review-guidelines.md:66.

Job: unchecked rule

**Test gap for exact future timing.** The added block at tools/rules/23-portals.js:121–127 guards the escape now. The prior proposal also takes that escape despite missing move six. Keep a deterministic acceleration assertion and the exact equality boundary with the eventual change. The private check covers them, but the proposed rule addition alone would miss either regression.

Job: asked

## Independent result

From the original clean disposable clone, Node 24.22.3 ran `node ../portal_reader2-output/check.cjs proposal`. It reused the original fixture with only the in-memory hunk source changed. One decision, isolated timer reads and the original engine destination and closure checks passed. Prior work stays unchanged.

- At tick 317 with 0.262838 ms left the fixed-draw rival chose left, exiting at (23,0). Up is off-grid, down a pit and right the neck. The next start has no crossing. The sibling's test uses the same geometry, one millisecond left and positive leapIn and flashIn from tools/rules/06-round-four-rivals.js:4. Its helper's synthetic tick 10, time 30000 and duration 120 do not correspond to a real ramp instant. That does not affect the one-millisecond case. This independent replay uses consistent ramp fields.
- Elapsed, just below one interval, exactly one and just beyond one returned 0, 1, 1, 2. Tick 312 sees six starts through tick 317 for the deadline at tick 299 plus 2000 ms. These are timer counts, with no claim about a choice five moves in advance.
- The proposed formula follows the same operation order as the engine. engine/view.js:136–140 provides current portals, tickMs, tick and timeMs. Age is separate. No hidden input or future action is read. This forecasts the visible deadline only. Later flight extensions and crossings can change it, and shutAt zero still uses the prior body estimate.
- At current tuning, 23 starts fit a 2000 ms grace at 90 ms minimum interval. A one-tick extension also fits. engine/portals.js:41–47 creates no more distant positive deadline. The work is bounded per closing portal per decision, outside the search recursion. Runtime cost remains unmeasured. A shorter minimum, longer grace or new type of extension would warrant rechecking the bound.

Read the four revised sibling files, the prior controlled case, the cited engine, AI and rule helper lines, tools/rules/00-setup.js and the prior review rules. The original nine consumer sites are unchanged. No suite, game, study, browser, delivery or repository edits. All holds remain.
