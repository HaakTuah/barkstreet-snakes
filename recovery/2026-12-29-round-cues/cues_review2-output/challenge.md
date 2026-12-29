# #843 follow-up on the local settling helper

Stance: adversarial.

**9/10 as an isolated proposal.** Prefer the nested revision to the function property. My forwarding failure no longer reproduces. The helper and call now travel together in the declaration. The change remains a small readability gain. Keep the integration hold.

## Prior findings

**Resolved.** In the revision at `game/round.js:376–390`, the binding for `settle` belongs to this call to `birdSounds`. A frozen wrapper forwarding to the saved original works. The ordinary function's name, arity, own keys and descriptor flags match the base. No `settle` property appears on the original or the mock page. Extracting through the outer closing brace selects exactly the same region as stopping before `sounds`. Installed loaders and caller are untouched.

**Residual cost, nonblocking.** The two settling conditions now have a shared name and keep their original evaluation order. The declaration passes four existing locals explicitly. That avoids capturing their bindings, though entering the outer function may still instantiate a local function even on an immediate return. No speed or allocation measurement here. I would keep the explicit inputs. A shared global or a property would expand the public surface.

The outer span rises from 21 to 26 lines. By hand I count 9 decisions in the caller and 11 in the helper, each one control block deep. The nested body counts separately under `core/scripts/javascript-functions.mjs`. The 60-line default and the filter at `core/scripts/shape-survey.mjs:52` explain why that line increase alone should not trip a mark. No shape run or baseline change.

Job: unforeseen

**Open, blocking for integration.** The earlier coverage gap remains. The project needs durable controller checks covering watch, landing and missed cues across speed changes alongside the existing render timing assertions at `tools/render/07-woodpecker.js:187–209`. No game, engine, audio, browser, project suites, gates or studies ran.

Rule: core/tasks/cleaning.md — How cleaning is done

Job: asked

## Independent replay and restoration

On Node 24.22.3 the same **19 frames and 59 state checkpoints** matched per version in both direct and frozen forwarding modes. This includes exact and fractional cutoffs, returning to a previous board, a missing landing time, reentrant and throwing collaborators, and separate watch and landing misses at 1× followed immediately by 4×. Both modes detected each of seven deliberate in-memory mistakes involving four boundaries, board identity, passed speed and latch ordering. Only the inspected declarations and four state bindings ran with synthetic collaborators. The supplied report and probe were not executed.

In a clean checkout, set `proposal` to the reviewed second `bird.patch` and `probe` to this independent `check.mjs`. Use Bash, GNU patch and Node 24. The first revision is unnecessary. A reverse patch needs a regular file, so this creates a disposable copy and removes only that copy on exit.

```bash
(
  set -euo pipefail
  test "$(git rev-parse HEAD)" = 626653aed2edf3842c4e19ae5f5fdf1189582b7c
  test -z "$(git status --porcelain)"
  git apply --check "$proposal"
  candidate=$(mktemp .cue.XXXXXXXXXX)
  trap 'unlink -- "$candidate"' EXIT
  patch --batch --fuzz=0 --silent -o - game/round.js < "$proposal" > "$candidate"
  node "$probe" < "$candidate"
  patch --batch --fuzz=0 --silent -R -o - "$candidate" < "$proposal" | cmp - game/round.js
  git diff --exit-code HEAD -- game/round.js
)
git status --porcelain
```

The probe pins both full source digests. Reverse application restored the exact base bytes by `cmp`. The working source stayed untouched and status was clean. The reviewed candidate blob is `2ef7a12d34a47de3e2a302685d5e7e205933eafa`.
