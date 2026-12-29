# Preserve an earned record across Clear everything

Detached proposal against main `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. The only proposed insertion is in `tools/records-test.js`. Its existing player helper already supplies isolated storage, and its neighboring tests check the text that accompanies saved results. Keeping this check there reuses that setup without a new entry point.

## Evidence

From the pinned clone root with Node 24.22.3, I ran these commands in order.

```sh
git apply --check --whitespace=error ../badge_guard-output/test.patch
node ../badge_guard-output/check.mjs
node ../badge_guard-output/check.mjs --candidate
```

The patch passed the applicability check. On main the first six assertions passed. The seventh failed with exit 1 and `FAIL: the wake badge keeps [best 18] [best 0]`. The existing assertion helper stops there. With only `../best_replay2-output/fix.patch` substituted in memory, all 22 assertions passed for 18 and 19. The source and existing test remained untouched.

The death card starts with the earned badge and one celebration. The pause card hides the badge. Clearing erases the saved rows, stats and Best. Waking displays the earned badge quietly. The next round-end card displays and announces the same count without restoring records or offering a name. A result with no new record receives no badge or badge announcement. Each celebration effect fires once across those cards.

## Reading and limits

Design 43 defines Best and when to offer a name. It leaves the post-clear wording open. I treated the award as a fact of the finished result and Clear everything as removal of the saved records. The old badge reads the reset controller value. The announcement then copies that badge. Testing saved rows alone misses the disagreement between the retained result and the cleared best.

The runner uses only the proposed block, existing player and assertion helpers, `records.js` and `game/cards.js`. The real `showCard`, ranking, announcement and reset run against in-memory storage, fixed time and randomness, inert elements and effect counters. A supplied formatter marks the badge count independently of copy or punctuation. The test supplies the reward, card transitions and controller reset. It does not test input handling, award eligibility, actual speech or browser rendering. No full test file, suite, gate, game loop, drawing or audio ran. All holds remain.

I consulted AGENTS and its imports, other-builders, the security and privacy rules, bugs, tests, test-writing, cleaning and code-shape guidance, the records and names sections of design 43, the prior reproduction and correction, and relevant code in the records test and helper, records, cards, book, core, round and test launcher.
