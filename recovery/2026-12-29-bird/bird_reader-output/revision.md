# Independent follow-up for #843

**The original unused-code objection is resolved.** This is a local assessment of the revision against 626653aed2edf3842c4e19ae5f5fdf1189582b7c. No formal approval or readiness judgment is implied.

## Why the warning returns

After comment stripping, the revised script mentions drawBird on lines 181, 182 and 344. The bracket depth used by scripts/unused.js:48–51 first closes the declaration at the end of line 252. The named function on 182 is internal. The variable's own line mentions it just once, so the special case at scripts/unused.js:75 does not apply. This leaves only the call at 344. Losing the caller now leaves no outside reference, including when the caller itself becomes dead. This agrees with the four cases in the supplied selector probe. They use a synthetic outside reference and compare all reported names within one file. The prior separate assignment at 213 is gone. The codemap pattern now sees the initializer and both helper expressions.

## Independent static check

The revised patch has SHA-256 61cae90122bdc594e2dc50db3dae76b236e69868ae1086e5ad944b6d4e9eaa90. From the pinned checkout, with both artifact folders as siblings, use GNU patch and Node 24.22.3.

```sh
set -o pipefail
patch -s --batch -F0 -o - render/bird-draw.js < ../bird_revision-output/bird.patch | node ../bird_reader-output/revision.mjs
```

The check pins both texts and the project's comment stripper. It matched the declaration end and occurrences above, the unchanged prefix and suffix, and 59 lines in five moved ranges after removing leading indentation. Separate assertions verify helper argument order, parameter names, call sites and the crest guard. No drawing code runs. The initial expected caller line came from the earlier patch. Correcting that expectation to 344 accounts for the revision's net seven added lines.

The helpers refer to the same pose, graphics object, gaze, oval function and lexical birdDark. They read no caller-local value other than their two parameters. The eye still reads gaze before clearing birdDark. The different cached feather and eye cutoffs at half fury stay intact. No new frame-time helper construction appears. A one-time factory, two positional arguments and one or two extra calls per draw remain a readability and cost tradeoff.

## Remaining limits

The function is available only after initialization. Early capture or interruption could distinguish it from main. The earlier caller and load-order findings still apply. The project has no identified dependence on that early value. The supplied contexts model fresh globals only. The supplied replay still substitutes helpers and represents birdDark with a property. Its event counts are supplied evidence, not a fresh run here. Source equality cannot establish timing, actual caches, pixels, browser behavior or integration.

Read the revised patch, report, selector and replay delta, prior challenge, and relevant source and selector rules. No project suite, game, browser, prior replay or study ran. Full shape and baseline verification, project checks including render and unused, fingerprints and formal review remain open.
