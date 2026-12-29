# A meal on the launch turn

Entry 4, step 3, local integration only. All holds remain. The increment fix.patch applies to staged tree d313405a80f4878a438e2eebd39a642a70a44af2 and changes only game/lessons.js. The cumulative whole.patch applies to main at 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Both give tree 197733323538ea00ed8d757508d5ac849b0d3031. I verified the supplied intermediate trees including the separate fire proposal.

## Reading and evidence

The initial check failed with a hunger warning in place of the fire warning. The combined lesson now takes precedence over hunger and aiming at three. A first visible food instruction covers that hunger episode. Ordinary fire uses the existing two-round counter. A blocked offer makes no entry. A first explanation for a refused dash was also lost behind a visible ordinary fire reading. The new check caught this before I let that explanation interrupt. A known refusal leaves the fire reading up.

Spitting precedes movement. A meal on the launch turn can help if the next fire damage comes later. The last possible choice uses the existing landing ring and the release tick. The words “Eat early!” cover a remaining window, which can open only after launch. They do not say the mouth is free now. No pathfinding or assessment of the safety of any particular action. The fire schedule must stay aligned with singe.

- A mushroom at (8,12) leaves three. The apple at (14,12) passes untouched. Down on move 9 aims the shot from (15,13) into the other head, taking seven down to three. Straight instead leaves seven. Right after Down or Down after straight takes the apple at (16,13) on launch, move 10. Enter fire on 6 and the new segment absorbs damage on 11. Enter on 5 and the same apple on 10 is too late, despite the eat event. Checked both outcomes hungry and fed, with room for speech and with the first fit delayed until move 9.
- The instruction ends when a long plain jump commits the snake past the deadline. A formerly blocked line then teaches only the danger. A short hop leaves the saving turn available. A fresh mushroom can also close the window. Stale callbacks cannot count these interrupted readings.
- At (23,0) a queued Down and the opposing body left no place for the lesson. Dashing or crawling died at three. Jumping landed at (23,3), reached food on move 5 and survived the burn on 6. When the crash warning was already learned the key arrived on 6. Otherwise it waited for that warning to fit. A plain dash then worked. The key stays available while the warning is blocked, including on the saving meal.

## Checks

Passed under Node 24.22.3 from the patched checkout. Syntax, whitespace and index application checked.

    node ../teach_heatjoin-output/check.mjs
    node ../teach_shotjoin2-output/check.mjs
    node ../teach_shottrial-output/check.mjs --fixed
    node ../teach_foodread-output/check.mjs --fixed
    node ../teach_rations2-output/check.mjs
    node ../teach_spit2-output/check.mjs
    node ../teach_rests2-output/control.mjs --fixed
    node ../teach_rests2-output/control.mjs --fixed --reachable

The separate alight2 check reached its no-fire control at line 247 and failed. It expects a dash prompt alongside an unseen warning at three. The staged parent already delays the key for this warning. I preserved that decision and checked the later key and actual dash. The original burn trial assumes silence after a blocked instruction during committed flight. The fire proposal keeps a danger-only line. The older bite, firsttwo and rests2 expectations for superseded banners or silence remain unchanged and were not rerun.

The local checks used fixed human actions, real engine steps, voice selection and simulated placement with inert receivers and synthetic time. They do not establish actual readability, reaction speed or guest delivery. The inherited refill banner can still coincide with shield speech. No change to the guide, coach, engine or crash rules. No live game, browser, rendering, audio, storage, network play, AI decisions, measurements, suites or gates.

Read AGENTS and imports, other builders, privacy, security and input, bugs, game and screen design, tests and test writing, shape and wording guidance, the teaching entry, handoff and designs 30, 40 and 41. Used the six supplied increments and checks, their reports or challenge, the separate meal control, shot, fire and golden pickup challenges and checks, the spit test and the named passages on movement, input, food, fire, hunger, powers, lessons, placement and rules setup. Adapted the shot integration fixture. No delegated helpers.
