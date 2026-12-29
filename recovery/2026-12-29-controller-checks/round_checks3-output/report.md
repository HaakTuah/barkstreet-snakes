# Round sound controller coverage for #843

Stand-alone replacement against `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Apply this patch alone. Its sole addition is `tools/chatter/07-round-sound.js`. All 55 isolated checks passed on the unchanged controller under Node 24.22.3. No defect observed in these cases.

## What this adds

A tick may draw only once. The 22 frame scenarios each check the first draw against its expected sequence, then clear the captured calls and require a silent redraw. This catches cues deferred to the redraw as well as duplicate cues. Failures identify drawing time, state, draw, expected requests and actual requests. The 44 draw checks and 11 danger checks preserve the prior scenarios.

- Two timely looks at ticks 30 and 50 on one board each require a call. Strikes at 90 and 157 each require a drum on that board. The second cannot be suppressed by the first.
- The local bird starts without a peck count. The first request must name strike zero. Both drums run at normal speed, with 520 ms mock duration. One starts 30 ms later and the other starts 20 ms into the drum. The original double-speed cases still need rate two.
- The last gaze and look time persist during strikes. Repeating the return draws and drawing again half a tick later must leave just one settling call per strike. Treating the old look as active again can rearm the landing call.
- A live AI head two steps away beats the more distant human head. A separate AI position puts its head five steps away and its tail on the next cell. The expected danger values are 0.75 and 0.85.

The frame scenarios also cover arrival, pause and resume, pan, the schedule boundary, partial and missed drums, exact home and watch cutoffs, expired calls after speeding up and repeated ticks on fresh boards. The 11 danger checks include a guest in seat two, a human rival in seat three, the 0.25 boundary, a dead head directly ahead, a hole, competing risks, the guest’s own body, a wall, a clear turn, death and watching.

## Scope of the evidence

The entire reviewed `game/round.js` runs in a fresh VM. Initialization registers inert listeners. Only the two controller functions are called. The engine’s state transitions in `engine/woodpecker.js` explain the absent first count, retained gaze and cleared target. Keeping a stale target at tick 80 tests a defensive boundary only. The engine normally clears it on the strike.

Board positions, cadence endpoints, tick duration, drawing times, return flight duration and player identity are synthetic. These tests check controller outputs to the audio interface and the danger score. They do not validate seat resolution, actual audio, artwork or the frame loop. The render suite already checks ordinary synchronization. No engine, browser, real clock or audio ran here.

## Reproduction

Run from the repository root with this part present. The command supplies the suite globals and uses the project’s simple assertion helper.

```sh
node --check tools/chatter/07-round-sound.js
node -e "const fs=require('fs'), vm=require('vm'), path=require('path'), ROOT='.', check=require('./tools/ok.js'); vm.runInThisContext(fs.readFileSync('tools/chatter/07-round-sound.js','utf8'))"
```

`git apply --cached --check --whitespace=error ../round_checks3-output/controller.patch` passed against the base index. No mutation scripts, project gates, full suites, quick checks, simulation, integration or post-refactor runs were performed. CI pins Node 26.14.0. The brief keeps those checks on hold.

## Registration and readings

Static review confirms `tools/chatter-test.js` runs the folder’s JavaScript files in order through `tools/parts.js`. Parts 00 and 01 supply the shared globals and count assertions. This part is covered by the existing folder rule in `tools/unused.json`. The workflow code selector includes this path and invokes Chatter. This is a suite part with no independent entry in the shape test patterns. The suite header lists parts through 06. Align the header inventory with part 07 at integration as `docs/developing.md` line 125 describes. This proposal leaves existing files untouched.

Readings include AGENTS and imports, other builders, privacy and security, workflow, tests, test writing, shape and cleaning rules, public #843, designs 21 and 38, the controller, caller and bird-state definitions, prior sound, render and VM checks, loader and selection configuration. The fixtures use existing helpers and Node built-ins.
