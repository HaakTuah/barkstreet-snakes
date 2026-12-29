# Independent challenge for #843

Reviewed the isolated bird patch against 626653aed2edf3842c4e19ae5f5fdf1189582b7c. Hold this version for the lost unused-code signal. No change to the current caller's drawing sequence found. This is local evidence only.

## A caller deletion escapes detection

**Blocking for adoption.** In the candidate, render/bird-draw.js:181 declares the variable alone. At line 213 the assignment names it again outside that declaration. The project selector excludes a declaration's own lines, so the assignment counts as use even if the sole call at 347 disappears. On main the function body belongs to its declaration. This also matters for names only reached through a dead function. The codemap misses the assigned function itself, a separate navigation cost.

The probe uses the original selector from scripts/unused.js:21,34–81 and its comment stripper. The corpus contains just the file plus a fixed outside reference to drawWoodpecker to keep it live. The second column uses the unmodified prefix ending immediately before the final function drawWoodpecker. No other file in the searched source corpus references drawBird.

| Input | Full file reported unused | Prefix reported unused | drawBird lines after comment stripping |
| --- | --- | --- | --- |
| main | no | yes | 180, 337 |
| candidate | no | no | 181, 213, 347 |

One option is a single variable initializer calling a factory once. Pass the eye and crest helpers as arguments after the factory body and return the named drawBird function from it. The initializer would span all self-references. Keep the factory short enough for the shape reader, compare readability and verify the selectors again. This idea has not been applied or measured. It retains the timing change below. Keep the existing checks intact.

Rule: core/roles/shared/review-guidelines.md, What blocks, For every reviewer, checks weakened or narrowed.
Job: unforeseen

## Loading and cost

Main creates the function at declaration instantiation. The candidate exposes an initially undefined variable on a fresh global until assignment. An earlier capture would preserve undefined, and an abrupt exit before assignment would leave it unavailable. The earlier initializers here construct arrays, maps, literal values and functions without calling the renderer. No such capture or lookup was found. index.html:354–369 loads the bird scripts in order before world.js. Both paths in render/world.js:91,144 reach the sole call inside drawWoodpecker after load. The unchanged service worker still lists this script. Scope and crossing readers recognize a top-level var. jsconfig.json excludes this script. No test lookup by declaration found.

The probe loads each complete script's initializers alone without invoking any renderer. In Node the same 21 enumerable keys appeared in the same order, with drawBird seventeenth. This says nothing about pre-existing browser properties. No new cross-part data, public helper, input or persistent state was found.

The crest guard, four tips, gaze and pose reads, blink, glow, near-wing redraw and alpha restoration retain their order. At fury 0.5 cached feathers use the dark variant while crest and eye colour still use the lighter choice. Both helpers are created once. Each drawing call adds an eye call and optionally a crest call. The existing glow still builds a colour string. There is no timing or allocation measurement here.

## Limits and reproduction

The supplied replay substitutes helpers and intercepts birdDark as a property in an extracted region. Production uses a lexical binding and real caches. The replay cannot establish the cache contents, raster output, browser loading, frame cost or full integration. The existing woodpecker suite includes a pixel-based pupil check. None of the project tests, comparisons from prior work, or rendering were run here. Shape and baseline verification, project suites, fingerprints and formal review remain open.

With Node 24.22.3 and GNU patch, from the pinned repository root and both artifacts in sibling folders, run the following. The probe pins source, patch, resulting text and both selector sources by digest. The patch goes to standard output.

```sh
set -o pipefail
p=../bird_layers-output/bird.patch
patch -s --batch -F0 -o - render/bird-draw.js < "$p" | node ../bird_reader-output/challenge.mjs "$p"
```

Read AGENTS.md and imports, core tool and review guidance, SECURITY.md, the cleaning, shape and coverage rules, relevant design sections 02, 38 and 45, the bird source and callers, script and cache lists, type configuration, shape, unused, codemap, scope and crossing selectors, woodpecker suite and supplied artifacts.
