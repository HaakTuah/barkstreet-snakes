# Golden jump and dash pickup proposal

One standalone change in game/lessons.js against tree 435406eab36ffcc01528d795a6efa09d6babd736. The first teaching patch is in the private clone’s index. The change is in its working file and fix.patch. No commit or publication. All holds remain.

## Readings taken

A first mixed pickup offers “My dash. Holes & edges can kill.” before round news can return. A player can die on the next move. “Can” allows for a wrap or portal. The pips still carry both totals. Once the warning is seen, the voice offers both counts, waiting for the warning’s hold. A dash-only pickup says “My 2 dashes. Mind holes & edges.” with the actual held count. That line leaves the lethal consequence implicit. A jump-only pickup names free golden jumps. The danger lines rely on the pickup and gold marks for context.

The warning is a separate rule, marked in the existing round flags only on first placement. The future two-round gate belongs at that selection and shown callback. Each fresh count is live status, including another pickup at full capacity. A single gold flash and one offer cover all local charge pickups during a step, using final holdings after any spending. A spend can refresh an unread count but cannot start a pickup. An expired, refused or replaced attempt cannot mark a new one. An already visible warning remains true while golden dashes remain. The last chance to eat and the wrap expiry window take priority, leaving an unread count pending. The existing goldcap and wrap code is unchanged.

The first-use beetle and leaf banner slots still map Space or click and E or right-click on desktop, tap and swipe ahead on touch. The jump flag is visit-local like the existing dash flag. These banners can repeat before use and can still be skipped or delayed by the existing queue. A new grab, use, death or role change invalidates old cues. The shared spill lesson stays. The personal spill banner becomes speech. Spills never had a dedicated control cue. The plain ready-dash and drop-tail prompts now give way while golden dashes are held, including a prompt already showing. No path is judged safe.

## Limits

The controller offers a warning before the next move. It cannot guarantee placement before that move. Several ticks can precede layout, the board can be crowded, or a more urgent warning can intervene. Keeping key cues can duplicate information and occupy banner space. Removing them needs proven keycaps and touch pictures. This proposal does not implement those, the future memory gate or a shared scheduler across other unmerged proposals. Reconcile the shared speech helper and priority calls before combining with expiry work. No claim about visual fit, announcements heard, timings, or banner coverage.

## Evidence

With Node 24.22.3, run `node ../teach_charge-output/check.mjs` from the patched clone. It evaluates the lesson controller with synthetic state and inert recipients. Before the change, the first beetle speech was absent. Afterward, records passed for all 16 inventory pairs, each first mixed offer before supplied death or turn, delayed placement and confirmation, stale callbacks, competing warnings, multiple meals and full-cap renewal, spending, early round news, controls, validity of plain prompts, local identity, role, life, autopilot, changing food cells and a changed game. The recorder models a busy slot, not layout. The standalone patch applies to the specified index. No real game, browser, engine run, renderer, audio, storage, network play, study, suites or project gate.

Read the project and other-builder instructions, manifest, security and privacy rules, builder imports, bug and game design guidance and relevant screen, test and shape passages. Read the teaching entry and spec, design 30, gold sections of 40, the lesson, announcement, pause, banner and speech paths, charge and movement references in tuning and engine, and the supplied gold proposal and checks, staged challenge, truth lines and memory report.
