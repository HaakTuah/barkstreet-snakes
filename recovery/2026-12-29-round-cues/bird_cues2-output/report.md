# A local settling helper for birdSounds

Prefer this candidate over the first patch if the per-call allocation question can
be resolved. Both target the same base. Apply only one.

The earlier property assignment worked for ordinary calls. It failed two
isolated checks with `TypeError: birdSounds.settle is not a function`. A wrapper
that calls the saved function through a new global binding lacks that property.
Selecting only the declaration and four state bindings omits the assignment
entirely. These are compatibility checks. No live caller was found doing either.

The new patch keeps the helper inside the declaration. A target still selects
the drum path exclusively. With no target, `settle` handles both watch and
return calls because they share a latch. It receives the same bird and three
clock values as arguments, reads the same state in the original order and
never looks up the public function. No extra global, property, data object or
persistent state. Only `game/round.js` changes, 13 additions and 8 deletions.

By hand using the branch rules in `core/scripts/javascript-functions.mjs`,
the original 20 decisions divide into 9 in the outer function and 11 in
`settle`. Control blocks remain one deep in each. The outer span grows from
21 to 26 lines. The helper does not escape or capture frame locals. Its nested
declaration can still create a function each time, even on an early return.
No allocation or speed measurement was made. If guaranteed zero extra
allocations per frame is required, keep the test evidence alone for now.

## Replay

Use Bash and Node 24 in a disposable clean checkout at the revision below,
with both output directories beside it. Inspect the source and probe first.
The two alternate invocations transform the existing probe in memory.
The first inserts a plain forwarding wrapper with no helper property.
The second stops extraction at the first closing brace in column one,
after the state and complete outer declaration. Each still checks the
independent expectations before comparing traces.

```bash
set -euo pipefail
probe=../bird_cues-output/check.mjs
base=626653aed2edf3842c4e19ae5f5fdf1189582b7c
check_variant() {
  git show "$base:game/round.js" | node --input-type=module --eval "$(sed "$1" "$probe")"
}
wrapper='/assert.equal(page.birdSounds.length, 0);/a\
  const saved = page.birdSounds;\
  page.birdSounds = function () { return saved(); };\
  assert.equal(Object.hasOwn(page.birdSounds, "settle"), false);'
declaration='/return source.slice/i\
  return source.slice(source.indexOf(start), source.indexOf("\\n}", source.indexOf(start)) + 2);'
test "$(git rev-parse HEAD)" = "$base"
git diff --exit-code HEAD -- game/round.js
check_cues() {
  git show "$base:game/round.js" | node "$probe"
  check_variant "$wrapper"
  check_variant "$declaration"
}
check_cues
git apply --check ../bird_cues2-output/bird.patch
git apply ../bird_cues2-output/bird.patch
git diff --check
check_cues
```

Node 24.22.3 passed all 45 frames per version in each mode on untouched
source before the edit and on the changed source against the same base.
These are three executions of the same cases. The calls and arguments,
bird field read order relative to calls, return values and game-specific
latches matched. The patch applied and the whitespace check passed.
For the earlier failure cases, on another clean copy use the first patch
in the apply lines and run each variant separately.

Only extracted code and synthetic collaborators ran. No game, real timing,
audio, project suite, shape check or baseline change. Keep the independent
controller cases and existing render coverage described in the first report
when project verification is authorized. This is local evidence for #843.
Integration and performance checks remain pending.
