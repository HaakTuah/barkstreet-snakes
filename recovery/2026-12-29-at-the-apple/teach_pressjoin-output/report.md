# Jump advice across a queued turn

Teaching entry 4, step 3. All holds remain.

The incremental fix.patch takes 4167871e10225168b149d55429a89a8a630f9434 to 1dbb881aa60eebecaf28e7512ed6162a0d35d7cc. The whole.patch takes main 626653aed2edf3842c4e19ae5f5fdf1189582b7c to that same tree. Reversed and reapplied both with the ordinary index. Syntax and scoped whitespace passed.

## Readings taken

Joined pending2 then powerheard over hungrytail without additional source edits. Only game/input.js and game/lessons.js change in the increment. After the normal guest sends, the lesson hears a direction or jump. Both can be waiting at once. A copied launch resolves the jump. An ordinary flight and its landing still leave the turn waiting. The lesson can use a later matching direction. As in the component proposals a missing press can hide a cue briefly, and a late move can outlast the bounded wait. Input rules, messages, moves, copy, wording and timing are unchanged.

The known sideways finding still reproduces. After Down then Right into a leaf the guest can show a downward dash gesture even though Right remains queued. Dash work stays separate.

## Evidence

Node 24.22.3. The new check.mjs first failed on the starting tree when a single press left the guest's two-press cue up. The unchanged pendingread --fixed first failed there on countdown readiness. On the joined tree both passed. Both pendingread findings now agree with local play on keys and touch, including a turn just after takeoff and a single jump before or after placement. Unchanged pending2, powerheard, supportread --fixed and planks --fixed passed. Sideways ran only in reproduction mode.

In the new check the learner turns Right while the other human double jumps. At (10,9) the learner sees the two-press or two-tap line and its control. The first press retires the line and control while leaving one log entry and one receipt. Zero or one press causes a crash at (13,9) on tick 44, costing a segment and a stun. Two presses cross above the other head as it lands there. The learner lands at (14,9) with all four segments on tick 45.

Down just after launch, either before or after the guest sees takeoff, stays queued through landing. Jump advice remains unavailable until the next crawl takes that turn to (14,10). Without Down, readiness returns at landing and the snake continues to (15,9). The local and copied positions, lengths, headings, flight and jump arm matched the moving board each step. Guest presses left the copied snakes untouched.

Read AGENTS and imports, other builders, privacy, project security and input, bugs, tests, code shape, game design, teaching entry and handoff, designs 09, 30 and relevant moves in 40. Used the supplied reports, challenges, examples and relevant input, lesson, setup, jump and movement paths. The new check adapts powerheard with real keyboard and touch listeners, fixed human moves, Chatter, inert recipients, synthetic boxes, memory receipts and ordinary in-memory Online.tick and Online.apply. No claim about device fit, reaction time or actual delivery. No live play, browser, renderer, audio, real storage, network play, AI decisions, studies, timing measurements, dependencies, suites, gates, delegation, commits or publication.
