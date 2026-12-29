# Round sound controller coverage for #843

Base `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. One proposed new suite part, `tools/chatter/07-round-sound.js`. No changes to existing files. Passes on unchanged main, as expected for characterization before cleaning.

## What the test guards

- 15 frame checks exercise the whole controller’s `birdSounds` with synthetic inputs. Every frame repeats to catch duplicate plays. Check arrival versus later looks, paused and resumed play, scheduled and late drums, a missed strike, home and watch cutoffs, stale calls after a speed change and fresh boards reusing ticks. The requests capture cue, pan, strike, rate, delay, elapsed drum time and settling. A short synthetic cadence distinguishes the chosen strike from the default.
- Nine `dangerOf` checks use a guest in seat two, another human in seat three, a distant host and a dead head directly ahead. They cover the 0.25 boundary, a hole, competing proximity and room, the guest’s own body, an edge, a clear turn, death and watching. The supplied player resolves identity. Actual seat selection belongs to the caller.
- The render suite already checks normal-speed synchronization during a round. The sound parts check the audio side. These controller checks add frame boundaries and danger outputs with no real clock, engine, browser or audio. No defect observed in the sampled cases.

## Local evidence

Node 24.22.3 passed syntax and all 24 assertions. The isolated command supplies the suite globals and uses the project's simple assertion helper. Run from the repository root after applying the patch.

```sh
node --check tools/chatter/07-round-sound.js
node -e "const fs=require('fs'), vm=require('vm'), path=require('path'), ROOT='.', check=require('./tools/ok.js'); vm.runInThisContext(fs.readFileSync('tools/chatter/07-round-sound.js','utf8'))"
```

`git apply --cached --check --whitespace=error ../round_checks-output/controller.patch` passed against the unchanged base index.

## Integration limits

Static review found only inert top-level initialization and listener registrations in `game/round.js`. The test reads that entire file in a new VM context with inert listeners. No startup or other production files run. Recheck initialization after future edits.

`tools/chatter-test.js` uses `tools/parts.js` to read all JavaScript parts in order. Parts 00 and 01 supply the shared globals and count assertions. The new file fits the existing folder rule in `tools/unused.json`. The workflow’s code selector includes this path and runs Chatter when code is selected. The file is a suite part and has no independent test entry in the shape config. The runner header’s inventory ends at 06. Updating that inventory is outside this one-file proposal.

This is isolated evidence only. The brief holds full suites, quick checks, simulation, project checks and changes to runners. No integration run, CI run, mutation run or post-refactor result is claimed. CI pins Node 26.14.0. The project’s normal proof and reviews remain outstanding.

## Readings

AGENTS and its imports, other builders, security and privacy rules, workflow rules, cleaning, code shape, tests and test writing, public issue #843, designs 21 and 38, controller and caller excerpts, prior sound, render and VM tests, suite loader, selector and test configuration. Small synthetic fixtures use Node built-ins and the existing suite helpers. No package or external content was needed.
