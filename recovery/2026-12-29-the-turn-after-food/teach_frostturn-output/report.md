# Teaching entry 4, step 3 · The move after a meal

The two smaller-proposal regressions reproduce on the bite patch and pass here. Both stamina and ordinary hunger remain banners. All holds stand.

## What changed

The first eligible hunger alarm returned before the dash lesson could see its only event. The existing tired-move predicate now also lets that event through on a warning turn. An urgent voice and the single alarm retain their priority. Ordinary hunger can be offered again on a later eligible turn. A move already taught does not block it.

A guest knew about the bite but had no grow or ateTick. The new per-snake lesson record uses the score increase, spends pending growth on successful steps including a dash, and allows for a new mouthful, stun or overdue hunger. A cut can shorten a body even as it grows, so length alone cannot do this. Tracking runs once per announced guest tick before competing news. It leaves the snake, saved data and board copy alone. Only new hunger offers wait for feeding. The existing queue still decides whether to show or skip an older offer. No change to the controls, timers, rules, speech, first crash or death handling.

The first move uses the initial score of zero. If the first observed board comes mid-round or the previous tick is missing, only meals seen on the current move count. That fallback counts a golden apple by its tuning and other meals as one. It cannot reconstruct growth already pending before observation or guarantee every meal value across a gap. Normal consecutive play uses the actual score changes. No change to how a guest gets the board. I treated only consecutive ordinary gameplay and the specified apple starts as in scope.

## Evidence

Pinned main 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Applying tinyfeed whole.patch gave 453379e8cdd03518c61ed6f22d3335596e00a24a. Apply fix.patch to that tree, game/lessons.js only, or whole.patch to main. Both gave 059ff08171ba0de50b72166852de4235219d3d1a. Scoped whitespace and index checks, reverse application checks, direct reapplication and syntax of the changed lesson and check passed. The increment matched the indexed difference. Changed functions fit the shape marks by inspection.

Run from the checkout root with Node 24.22.3 and the adjacent fixtures.

- node ../teach_snowsmall-output/check.mjs --main on main, without a flag on tinyfeed and with --fixed here. Across 56 paired paths each, 0, 10 and 0 first tired dash lessons missed respectively. The fixed assertions failed first on tinyfeed at the ordinary apple, normal season, local keyboard dash on 522. Both seats now request stamina on the move, behind the shield or bank if shown. Both defer new ordinary warnings through golden growth, including a normal snow run with the first alarm on 529.
- node ../teach_frostturn-output/check.mjs --before on tinyfeed and without a flag here. The fixture reuses snowmeal, growstep and snowsmall human tracks and recipients. Twelve paired growth paths include another apple during a dash, shrinking, a jump, a cut, a shield stun and a cut within it. When cut to three with three segments pending, the old guest alone gave the urgent warning on moves 6–9. Both now hold it through growth. Eight more pairs check action order and queue callbacks. A waiting hunger offer shows at four on move 4. One skipped at three queues anew on move 6 when the golden growth ends. Each requests one alarm. In lean snow the bank shows on move 1, stamina queues on 2, ordinary hunger on 3 and the manual drain shows stamina. The first draft compared two different fixture names for the cutter. The two boards now use the same invented name.
- The unchanged tinyfeed, twomouth and mealjoin checks passed 24 paired paths, 40 paths and 12 openings per control respectively. The snowread2 one.mjs and snowread skip.mjs checks passed with node --import ../teach_tinyfeed2-output/check.mjs supplying the existing guesting helper to those fixtures only. These cover urgent priority, waiting and skipped warnings, repeated growth, callbacks, pickup and queue limits.

Scripted boards and human input listeners, Chatter, inert boxes and live text recipients, in-memory records, offline Online.tick and Online.apply. Alarm counts are requests. Queue drains were manual. No claims about actual devices, reading time or delivery. No browser, renderer, real play, audio output, real storage, connections, AI decisions, studies, timing checks, dependencies, suites, gates, commits or publication.

## Readings taken

AGENTS and imports, other builders, reviewer and both review guides, security and input, bugs, game design, tests and code shape. Teaching entry and handoff, designs 04, 09, 30, 38 and 40. Checked the smaller proposal, snow challenge and adjacent examples against meal, movement, stamina, crash, guest copying, input, Chatter, speech and queue paths. Design 40 ties stamina teaching to the first tiring plain power. Design 30 allows returning to a current warning and leaves stale ones behind. No further feature proposed.
