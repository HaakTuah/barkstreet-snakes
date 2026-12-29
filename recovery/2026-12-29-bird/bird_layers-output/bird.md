# Woodpecker drawing cleanup for #843

Local candidate for 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Only render/bird-draw.js changes. A reader can follow the layer order separately from crest geometry and pupil placement. The two private helpers are created once. The eye still clears birdDark after the gaze reads, before the near wing restores and clears it again.

By inspection, drawBird moves from 66 lines and 17 branch points to 42 and 10. The crest uses 11 and 2, the eye 14 and 5. Maximum control depth is one. The 19,663-byte file remains below 20,480 bytes. These estimates await the shape reader.

## Binding tradeoff

The top-level var retains the shared classic-script property. The named function is assigned inside a private block. A declaration inside that block would depend on legacy browser rules to escape it. Closing over helpers created on every draw would conflict with the frame budget.

The binding is undefined until the assignment runs. Global key enumeration order may also differ. No earlier read or enumeration dependency was found. The sole caller is drawWoodpecker later in this file, reached through render/world.js after the script loads. The scope, unused and crossing selectors recognize top-level var. The codemap grep shows the section heading and helpers but misses the assigned function line. No project test extracts drawBird by declaration. If full declaration hoisting is required, hold this version.

## Evidence

From a clean checkout of that revision with the artifacts in a sibling folder, use Node 24.22.3.

```sh
git apply --check --whitespace=error ../bird_layers-output/bird.patch
git apply --whitespace=error ../bird_layers-output/bird.patch
git diff --check
node --check render/bird-draw.js
node --check ../bird_layers-output/replay.mjs
git show 626653aed2edf3842c4e19ae5f5fdf1189582b7c:render/bird-draw.js | node ../bird_layers-output/replay.mjs
git apply -R ../bird_layers-output/bird.patch
git diff --exit-code
```

The pinned source comparison passed for 3,840 synthetic calls and 458,496 ordered events per side. Inputs covered both cache sizes and directions, feet, blur, gape, blink, crest and the wing and fury cutoffs. Recorded pose and gaze reads, helper arguments with object identities, style changes, path calls and final state matched. The isolated scripts also checked pre-assignment availability, post-load flags, name, arity, stable identity and private helper visibility. Six in-memory controls detected changes to the frenzy threshold, gaze, crest, alpha, wing label and read count.

Stand-ins observe calls only. Actual helper internals, pixel output, timing, allocations, browser loading and integration remain unverified. No new gameplay bug found. No project or shape suites ran here. Before integration, the lead needs the shape and baseline checks, quick and full suites including render, scope, crossings and unused, fingerprint evidence and independent review when authorized. No baseline, selector or threshold changed.

## Readings

Read #843, AGENTS.md and its imports, core/tools/other-builders.md and codex.md, relevant core tasks for cleaning, code shape and tools, and design topics 02, 38 and 45. Checked render/core.js, bird sources and world.js, script order, service worker listing, shape configuration, baseline and reader logic. Inspected scripts/test.sh, codemap and unused, scope, crossings and audit selectors, and tools/render/07-woodpecker.js as text.
