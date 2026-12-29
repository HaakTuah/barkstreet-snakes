# Independent challenge for #843

Stance: adversarial.

**8/10 for the local proposal. Defer delivery.** The two ways to settle share a latch, and drawing time and drum priority remain easy to follow. The benefit is modest for a 21-line controller. A private helper would avoid changing how other code can call it.

## Findings

**Nonblocking for the installed callers.** In the candidate at `game/round.js:376–381`, the helper adds one writable, enumerable, configurable own property. The original zero-argument function now reads the current global binding to find it. Save the original, then set the global to a function that calls the saved original. The first watch frame succeeds on the base and throws `TypeError` on the candidate because the wrapper has no `settle`. This also matters for instrumentation that replaces the function while retaining it for forwarding. No existing caller or installed test I found does this.

A smaller split would use `else settle()` and a local function declaration capturing the same four values. It keeps both settling paths together, the ordinary function declaration and the existing global surface. The shape reader counts nested functions separately (`core/scripts/javascript-functions.mjs:17`). The local function could cost a closure per call. No speed claim or implementation trial here. A new global or a new script would be harder to justify.

Job: unforeseen

**Blocking for integration only.** The installed timing assertions in `tools/render/07-woodpecker.js:187–209` cover one drum and one return. The watch test at lines 289–305 checks the drawing. The isolated probes provide useful evidence but leave the project without a durable watch timing or replay check. Preserve those cases in the controller tests first, including 4×, the supported speed at `game/core.js:80–81,443`. Retain the existing end-to-end tests. No baseline change or integration clearance follows from this review.

Rule: core/tasks/cleaning.md — How cleaning is done

Job: asked

## Evidence

The normal path in `game/core.js:336–339` calls directly after drawing. The render test wraps audio playback. The news loader at `tools/news-starts-test.js:29–32` reads the full script and replaces a different function. No cue selector or wrapper dependency surfaced in the installed tools. Both versions keep the two function declarations and the four bindings. The supplied probe's text selects through the following declaration, which includes the added assignment. I read that probe without running it.

Independent Node 24.22.3 run matched 15 synthetic frames and 50 checkpoints per version at 4×. It checked the latch values and board identity during mock calls and on return, pan and playback arguments, thrown callbacks and synchronous reentry. Cases included the 40 ms drum lead, a fractional pre-look, watch and landing cutoffs at 3600 and 1000 board milliseconds, delayed home information, a replacement board and a return to the first board. A board returning after another overwrites the shared latch can sound again on both versions. This is a single most-recent key, not permanent per-board history.

Seven changes in memory each failed an assertion. They changed the watch or landing cutoff, equality at home or the drum lead, board identity, the speed passed to the helper, or the order of watch playback and its latch. Separate assertions reproduced the property and wrapper difference.

From a clean checkout at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, set `proposal` and `probe` to the reviewed `bird.patch` and independent `check.mjs`. Use Bash and GNU patch. The script verifies each full source digest before selecting only the reviewed cue region.

```bash
set -euo pipefail
test "$(git rev-parse HEAD)" = 626653aed2edf3842c4e19ae5f5fdf1189582b7c
git apply --check "$proposal"
patch --batch --fuzz=0 --silent -o - game/round.js < "$proposal" | node "$probe"
git diff --exit-code HEAD -- game/round.js
```

Read the project entry and imports, other-builder and tool guidance, reviewer role and both guidelines, security and data rules, cleaning, code shape, test writing, game and screen rules, designs 21 and 38, and public issue #843. No new input, persistence or network flow. No project code outside the inspected section was executed. Actual audio, rendering, performance, project checks and shape compliance remain unverified.
