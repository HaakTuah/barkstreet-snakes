# Woodpecker cleanup revision for #843

Local candidate against 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Only render/bird-draw.js changes. The original patch and failed probe remain in bird_layers-output and bird_reader-output.

## Why revise

A separate assignment counted as a use of drawBird even when the caller disappeared. The revision keeps the named function and both private helpers in a single variable initializer. The declaration now spans its internal references. The reader sees the layer sequence first and can follow the crest geometry or gaze calculation independently. The price is a one-time factory and two positional helper arguments. Each call still pays one eye call and an optional crest call. No new closure is created per frame.

By inspection, drawBird drops from 66 lines and 17 branch points to 42 and 10. The factory spans 44 lines with no branches of its own. The crest takes 11 lines and two branch points, the eye 14 and five. File size is 19,646 bytes. The shape reader still needs to confirm these estimates.

## Checks

The selector probe uses the pinned comment stripper and unused-name logic in scripts/unused.js lines 21 and 34–81 on this script with an outside drawWoodpecker reference. All unused-name lists matched exactly, including transitively unused declarations.

| Report drawBird as unused | Main | First patch | Revision |
| --- | --- | --- | --- |
| Current caller | No | No | No |
| Prefix preceding drawWoodpecker | Yes | No | Yes |
| Only the call removed in memory | Yes | Unchecked | Yes |
| Outside reference removed | Yes | Unchecked | Yes |

First-patch evidence comes from bird_reader-output/challenge.md. The installed codemap grep now finds the initializer at 181, the crest at 226 and the eye at 238. Scope and crossing selectors accept top-level var.

Whole-script initialization in fresh Node contexts preserved all 21 enumerable names in order, drawBird seventeenth, the property flags, name, arity and lexical birdDark. None of the three new internal names escaped. **Hoisting still differs.** A read at script entry sees undefined until the initializer runs. An early capture or interrupted initialization could expose this difference. No earlier lookup was found. The sole call in drawWoodpecker runs through render/world.js after script load. If availability before the initializer is required, hold this alternative.

The isolated drawing replay matched 3,840 calls and 458,496 ordered events per side. Both cache sizes and directions, feet, blur, gape, blink, crest and wing and fury cutoffs were exercised. Six deliberate changes were detected. The replay observes reads, helper arguments, identities, writes and state against stand-ins. It cannot establish browser behavior, pixels, real caches, timing, allocations or integration. The prior woodpecker test intent, including pupil positioning, remains intact. No selectors, gates, baselines or tests changed.

## Reproduce

Use a disposable clean checkout at the revision above with the artifacts in a sibling folder and Node 24.22.3. Patch, syntax, whitespace and clean restoration checks passed.

```sh
set -eo pipefail
p=../bird_revision-output/bird.patch
git apply --check --whitespace=error "$p"
git apply --whitespace=error "$p"
git diff --check
node --check render/bird-draw.js
for probe in selector replay; do
  node --check "../bird_revision-output/$probe.mjs"
  git show HEAD:render/bird-draw.js | node "../bird_revision-output/$probe.mjs"
done
git apply --reverse "$p"
git diff --exit-code
```

Read the independent challenge and probe, original evidence, installed selectors, relevant render sources, load order, shape and type configuration, and earlier #843 cleaning, design and gate references. The lead retains shape and baseline verification, project suites including render and unused, fingerprints and independent review when authorized.
