# Offline Hall regression, independent reading

Base `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Test patch SHA-256 `97c3f38415541c82884443a7ece619b9cd71a4317cedd5e56bd9b525aa8db4e8`. Rank patch SHA-256 `c183789ff483bfa2557ebf4fa418b42ebcaf065bdca33399a66a72681c6bc445`.

No blocking issue in the final five cases. I read the report and test patch against the clean base and the previously reviewed rank correction. No supplied or project code ran in this review.

## What the cases catch

The player row initially ranks first. All five fixtures have two living rivals, so the original `game/cards.js:83–90` always returns 3. The real records API inserts three rival rows after the estimate. Place 1 and 2 always finish higher. The third rival determines the difference.

The player ate five and survived 62 seconds in every case.

| Player place | Rival place | Rival time (s) | Rival food | Final rank | Why |
| ---: | ---: | ---: | ---: | ---: | --- |
| 3 | 3 | 62 | 4 | 3 | Player ate more |
| 3 | 3 | 62 | 5 | 3 | Same survival and food, earlier player row |
| 3 | 3 | 62 | 6 | 4 | Rival ate more on the same tick |
| 4 | 3 | 63 | 4 | 4 | A later loss took third, ahead despite less food |
| 3 | 4 | 61 | 6 | 3 | An earlier loss took fourth, behind despite more food |

The test supplies independent expected ranks and compares with `Records.rankOf` after genuine inserts. No sorting or prediction logic is copied. It also holds both personal ranks at 1. Replacing strict food comparison with an inclusive comparison would fail case two. Fixing only shared losses would pass the first three then fail case four.

**The fifth case closes the earlier gap.** At `tools/records-test.js:216`, the six-food rival went out before the player. The first two survivors finish ahead and the fourth-place rival finishes behind. Counting better placement or more food unconditionally would put this rival ahead too, predicting rank 4 instead of 3. That mistake passes the first four cases. The saved test has no substitution of the implementation and uses a distinct rival object in each case.

The revised report's counts agree with the code. The 49 existing checks and two passing new cases lead to 51 passed, 1 failed and 2 unrun on the original implementation because `tools/ok.js:4` exits on case three. The corrected rank gives 54 expected passes. The faulty comparison described in the report should give 53 passed and only the fifth failed. These are static deductions. I did not repeat the writer's runs.

## Isolation and discovery

- The single hunk adds 30 lines before the success message. All 49 preceding assertions remain. The existing `records` entry in `scripts/test.sh:8,33`, workflow invocation at `.github/workflows/tests.yml:114` and test pattern in `checks/shape.json` cover the same file. No change to discovery or configuration.
- Each `player()` at `tools/records-test.js:16–21` creates a separate map and records context. No real browser storage is used. Positive dates 1 and 2 are accepted by `records.js:46` without a lower age limit. Fixed row IDs, food and survival avoid time-sensitive comparisons. Existing record validation and generated owner IDs still use the host clock internally. No measured timing, new direct clock access or dependence on the generated owner's value.
- The compiled card script runs in a fresh context for each row. Its classic script function declaration exposes `yourRank`. The fixture supplies the top-level `touchFirst`, picker lookups and inert listeners needed at `game/cards.js:79,176,250–261`. The shared target retains no callbacks. Context-local `player` returns the same object as seat zero. Future eager UI initialization or changing the global function to a lexical binding could require updating this fixture.
- The fourth case injects the post-loss snapshot directly. It does not prove that the watch, pause or resume path will call the estimator. No card display, naming, flush timing, abandonment, online or top-ten test is added. Those limits are compatible with the focused regression.

Static checks from the pinned checkout passed.

```sh
git apply --check --whitespace=error ../rank_regression-output/rank_regression.patch
git apply --numstat ../rank_regression-output/rank_regression.patch
grep -c '^ok(' tools/records-test.js
```

Read the existing records harness, relevant card and record code, test-writing guidance, test discovery and failure handling alongside the earlier design and privacy review. No delivery or integration judgment. All holds remain.
