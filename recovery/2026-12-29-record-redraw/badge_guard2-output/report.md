# Keep the earned badge when rival scores return

This detached revision preserves the first submission separately. It adds a single scoped block to `tools/records-test.js`, reusing its player and assertion helpers. No application or test file was edited.

## Evidence

From the clone at `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, using Node 24.22.3, I ran the following in order.

```sh
git apply --check --whitespace=error ../badge_guard2-output/test.patch
node ../badge_guard2-output/check.mjs
node ../badge_guard2-output/check.mjs --candidate
```

The whitespace-strict applicability check passed. Main passed eight assertions, including the reset and silence checks, then exited 1 with `FAIL: the wake badge keeps [best 18] [best 0]`. The assertion helper stops there. With only `../best_replay2-output/fix.patch` substituted in memory, all 26 assertions passed. Both final scores, 18 and 19, used the same path.

## What this catches

Each case reuses a single badge for three rounds. A first score of 16 earns no badge. An improvement to 17 earns one. The next record must replace that text, announce the new count and offer a name. The first two rounds are abandoned after the player's death, before rivals finish, so only player rows exist then. The latest score ranks first among those rows. Two survivors put the projected place at third.

After the pause and clear, the saved records are empty and the quiet card must display the latest record without announcing it. One rival went out fourth. The two remaining rivals draw for first after the player went out third. Their three rows enter through `Records.addScore` before the final card. That card must still show and announce the award, keep the name offer hidden, and leave only rival rows with zero personal rounds and Best. Each of the two earned improvements triggers its effects once. The assertion checks the marked badge separately from any score in the card text.

This covers the review's stale text, empty-book fallback, missing initial announcement and missing name offer concerns. I checked main and the proposed correction directly. I did not run altered versions of application logic.

## Scope and readings

The earlier project, security, design 43 and test readings still apply. I checked the independent challenge, original proposal, current records, card, result and placement code. The result remains a fact of the round after a clear, a reading of the card behavior where design 43 leaves that wording open. The prior check kept the book empty on the final card, overlooking rival rows saved at round end.

The runner executes only the patch insertion with the player and assertion helpers, records and cards scripts, fixed time and randomness, distinct synthetic row ids, Map storage, inert elements and effect counters. The inputs supply awards, reset transitions and rival placements. It tests the actual card, announcement, ranking and storage functions. It does not verify controller timing, eligibility or event dispatch. No full test file, suites, gates, browser, audio, drawing or game ran. All holds remain.
