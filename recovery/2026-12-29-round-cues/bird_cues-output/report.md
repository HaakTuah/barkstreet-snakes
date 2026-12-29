# Woodpecker cues on a drawn frame

Local proposal for #843, near #783 step 4. The only source diff is in
`game/round.js` (9 lines added, 2 removed). The existing shape entry lists
20 branches in `birdSounds`. Its caller in `game/core.js` runs immediately
after `Render.frame` and before chatter layout. This concerns the timing of
cue requests. It leaves drawing, sound synthesis and game rules untouched.

## What to review

Keep the clock calculation, target priority and drum scheduling together.
Move the two settling paths, which share a latch, into `birdSounds.settle`.
That property is assigned once when the script loads, like `start.countdown`
in this file. The function object gains an observable property. No new
global name, script, per-frame object or closure is needed. The four existing
state variables, `function birdSounds()` and the following `function sounds(dying, wasAlive)`
remain in place. No selector in the checked tools refers directly to
`birdSounds` or its four state bindings.

`tools/render/07-woodpecker.js` lines 187–209 check the final knock against
the strike and the call against the landing in a round. Its watch check is
visual. `tools/chatter/05-sound.js` covers audio playback rules. Neither
gives isolated proof of cue eligibility at the cutoffs, which misses latch,
or what happens on a different board with the same timestamps.

## Reproduce

Use Node 24 in a clean disposable checkout at the pinned revision. Place
these three files together in a sibling folder named `bird_cues-output`.
Review both source versions before execution. Node VM contexts are for
isolating mocks and state, not for executing untrusted code.

```bash
set -euo pipefail
base=626653aed2edf3842c4e19ae5f5fdf1189582b7c
test "$(git rev-parse HEAD)" = "$base"
git diff --exit-code HEAD -- game/round.js
git show "$base:game/round.js" | node ../bird_cues-output/check.mjs
git apply --check ../bird_cues-output/bird.patch
git apply ../bird_cues-output/bird.patch
git diff --check
git show "$base:game/round.js" | node ../bird_cues-output/check.mjs
```

The first 39 frames passed on untouched source before the edit. Six more
cases were added. Replaying the steps above with Node 24.22.3 passed all
45 frames per version, first with identical source and then with changed
source. Patch applicability and whitespace checks passed.

The probe evaluates only the section from the four cue bindings through
the bird functions in fresh contexts. It supplies synthetic board references,
fractional ticks, a fixed blow table, landing times and pan values. It checks
ordered calls and exact arguments, including game identity, strike count,
delay, skipped duration, rate and pan. Each frame has explicit expected
effects, return value and latch state. The comparison also checks the order
of bird field reads relative to calls. Cases include the 40 ms lead, the
strike itself, the 900 ms watch window, the instant of return, the 250 ms
landing window, both speeds, unknown landing time, repeated and replaced
boards, target priority, suppressed replays and switches between call types.

## Limits and durable proof

This probe cannot establish real frame or audio synchronization, actual pan
values, game integration, performance or shape compliance. It does not
exercise the caller, render code, audio code or engine. No project suites,
simulation, gates or baseline writes were run. No new gameplay bug found.

Before integration, first preserve the independent expectations as a small
controller test using the VM setup pattern in `tools/news-starts-test.js`.
A dedicated `tools/bird-cues-test.js` can be called from a sound part of
`tools/chatter/` via the existing `tools/chatter-test.js` runner. Exercise
the public function with stubbed collaborators. Keep checks of observable
subsequent frames and drop the two-source comparison and private state
reads there. Retain the render checks for end-to-end synchronization.
Normal project checks, review and any justified baseline reduction remain
pending under the existing holds.

## Readings taken

The public #843 description sets cleaning priorities. This local choice
follows the assigned neighboring frame code. The relevant rules were
`AGENTS.md` and its imports, the other-builder and tool guidance, security
and user-data safeguards, cleaning, code shape, test writing and test costs,
game design and screen feedback. Designs 21 and 38 specify drawing-clock
timing, pan and the two settling calls. The exact windows and handling of
late arrivals come from current code. No new product decision is implied.
