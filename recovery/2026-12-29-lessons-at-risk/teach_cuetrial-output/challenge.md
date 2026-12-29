# Golden pickup control challenge

Stance: adversarial.
Score 8/10 for the control increment alone. Candidate tree 1db7296f8d64ffcbe25fabc51fdce50215585046 on abbf9c4d25524a81d0bad8e74a734ad2281067db. No changes to the candidate.

## Blocking for the directional mark

At chatter/talk.js 354–363 the arrow points at the last queued turn. That matches the swipe recognized by game/input.js 64–68. It can contradict both the word “ahead” and the direction in which the dash will run. A player cannot tell from the cue that these can differ.

With a leaf collected at (11,9) moving right, swipe left then up before the next step. The reverse held by game/input.js 53–58 makes the queue up then left. The arrow points left. A fresh left swipe actually arms the dash because the recorded turn was up. The engine takes the first queued turn at engine/step.js 80–85. With an open path the head goes three cells up to (11,6). Against an approaching second human it crashes at that destination and stays at (11,7). Without the extra swipe it safely moves up to (11,8). Both snakes survive this collision. After a single up turn, immediately repeating the displayed up swipe instead does nothing under the separate turn guards at game/input.js 67 and 353–354.

A small remedy is to withhold the touch dash mark through ambiguous turns, leaving the count and hazard visible. Rotating to the first turn alone would also be misleading, as the gesture is read against the last one. Preserve a still-unseen cue for fallback. Test actual turn and swipe inputs against the outcome, since asserting the last direction alone misses this.
Rule: core/kinds/screens.md point 13, Readable and true.
Job: unforeseen

## Limits and loss

- At game/lessons.js 117–122 and 134–140, a hole four cells ahead allows the cue for one step. The first layout spends the cue. One ordinary move brings the hole within three and removes the mark. “Mind holes & edges” remains, with no explicit control banner. A first E or swipe then kills the snake. At three cells initially the label is withheld and “Never at edges or holes” is in the banner. At five, a dash after one move survives. No test showed a visible mark still offered within three of a known hole. This leaves very little opportunity to read a binding near danger. A one-step margin or keeping the stronger caution deserves consideration. No measured user response or claim of a safe route.
- At game/lessons.js 187–188 the existing fallback spends the receipt before toast accepts it. With blocked first placement, a clear queue delivers once and one prior round notice defers it successfully. A swipe consumed while queued makes it skip. Three previously waiting lessons drop it, and an expired one goes stale at game/toasts.js 169 and 218. Neither restores a control when room returns. These are existing queue limits, distinct from the arrow issue. A plain count can coexist with a banner repeating count and caution. No double control in those cases.

## Other observations

Six actual input bindings armed the intended power. Held key repeats did nothing. After arming, a layout removed the live control. Double tap and double Space launched golden jumps. Following a successful first use by key or touch, a second scripted board in the same lesson context produced no repeat binding. No movement rule changed.

## Evidence

Run check.mjs with Node 24.22.3 from the candidate checkout. Assertions reproduce the observations, including the counterexamples, so a passing run records the current flaws. Reused the candidate’s inert element and setup adapter. Actual input listeners, Lessons, Chatter and toast queue functions with synthetic recipients, fixed board dimensions and human commands. Queue progression invoked directly, with no real timers. Unrelated incidental news disabled. No actual drawing, human response, accessibility output, audio, online play, persistent state, AI decisions, studies, suites, release checks or helper sessions. Holds unchanged.

Read AGENTS and its imports, other-builder and reviewer guidance, both review guidelines, text, security and input guidance including privacy rule 11, bugs, game and screen design, screens, tests and code shape. Read the teaching entry and queue section, design 30 and relevant golden controls in design 40, the last patch and its report and check, relevant input, game state, lesson, banner, voice, panel style, tuning, engine step and power code, and the named fixed-board helpers.
