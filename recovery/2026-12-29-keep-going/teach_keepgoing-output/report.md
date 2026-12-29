# Keep the opening lessons through a nap

Local proposal for entry 4, step 3. All holds remain. No publication.

| Revision | Tree |
| --- | --- |
| main 626653aed2edf3842c4e19ae5f5fdf1189582b7c | 540abe9b561eacc56774fbebe7224e378109a5d1 |
| teach_startwords fix.patch on main | 588d5b61cb23d9440ffadaeb6b153a00e972dfcd |
| This fix.patch on teach_startwords, or whole.patch on main | 0a542b90b0bc911aebca4855c0290bd99cacb6e1 |

The incremental change touches game/round.js alone. The combined patch also contains the earlier change in game/lessons.js.

## Cause and siblings

The second nap during “Ready…” replaced the saved banners with the quiet beat. A quick “Keep going” hid the card and left the saved list unused. Both losses reproduced on main and the parent. Keeping the same snapshot through Ready and restoring it once on either return mends both. Confirming a new start clears it. The instant return restores only for a live player. No change to the pause restrictions, controls, rules, achievements, Go selection, cards, watcher or guest paths.

I also reproduced a loss on an ordinary wake on the parent. With help absent on touch, lean seed 7, tap Play and Go!, then swipe ahead twice with a move after each. Only a dash and a refused dash occur. The opening powers banner has season news, its rule, stamina and the refusal waiting. Pause, wake and finish Ready. Re-entering each through toast counted the interrupted banner among the three waiting lessons. It dropped “Your dash needs a moment.” and stamped every other wait with the resumption time.

Design 30 promises the queue back after a nap. I kept the interrupted banner ahead of those already waiting. Each saved entry retains its original round time and options. The existing nextToast still checks age and eligibility when its turn comes, including the usual exception for a lesson that follows news. After Ready, hideToast(true) schedules that callback through the existing fade and breather. Quick continuation runs it directly after hiding the card. “Awake.” is still written, then the first eligible banner is written immediately in the quick path when it has an announcement. That banner becomes the final status. No new beat, clock, hold, timer value, global, storage or transfer.

## What let it through

A successful ordinary wake with one or two waiting lessons misses the extra pause, the branch that skips Ready and the full queue.
A correct first banner can hide a dropped final lesson or reset ages.
The new checks compare the whole list, original wait stamps in the full case, scheduled callbacks, status writes and the next move.

## Reproduction

Use Node 24.22.3 from the checkout with the sibling outputs alongside. The new check is standalone.

```sh
node --check ../teach_keepgoing-output/check.mjs
node --check game/round.js
node --check game/lessons.js
node ../teach_startwords-output/check.mjs
node ../teach_startread-output/check.mjs --fixed
node ../teach_keepgoing-output/check.mjs
git diff --cached --check HEAD -- game/round.js game/lessons.js
git diff --quiet -- game/round.js game/lessons.js
git write-tree
```

On main both sibling checks passed with --before. On the parent both default sibling checks passed, startread --fixed failed on an empty queue and my default failed on the missing refusal. My --before checks the inherited results on that parent. On the proposed tree startwords passed all 40 starts, startread --fixed passed including both seats, and my nine routes passed. Syntax and scoped whitespace passed. Both patch round trips reproduced the listed trees.

```sh
git apply --reverse --index ../teach_keepgoing-output/fix.patch
git write-tree
node ../teach_keepgoing-output/check.mjs --before
git apply --index ../teach_keepgoing-output/fix.patch
git write-tree
git apply --reverse --index ../teach_keepgoing-output/whole.patch
git write-tree
git apply --index ../teach_keepgoing-output/whole.patch
git write-tree
node ../teach_keepgoing-output/check.mjs
```

Normal seed 12 starts the same way as the lean route. Keyboard uses Enter twice and Right twice. Green moves from (5,3) to (7,3) then (8,3). Each of these four routes uses both input selections.

- Pause, wake, pause during Ready, ask to restart from that nap and choose Keep going. Touch uses the second button twice. Keyboard uses R then P. The wake still has its single Ready return.
- R during play then the touch Keep going button or P. Play resumes directly, without Ready.
- Let the opening banner start leaving, then R and Down. Only stamina and refusal return. The same arrow steers.
- Confirm a restart by R twice, or pause and choose Start over then confirm by touch. Take Go and cancel a fresh restart question. No previous lesson returns, and Down reaches (5,4) in the new game.

In continuations Down takes the next ordinary step to (8,4). The told flags stay unchanged. Touch restores the active power lesson before stamina and refusal. Keyboard leaves out the old Go. The lean opening is the ninth route. It retains all original waiting stamps through wake. The Chatter recipient and in-memory teaching receipts stay empty.

## Readings taken and limits

Read the worker brief, AGENTS and its imports, other builders, security and input, builder guides, bugs, tests, code shape, game design and screen guidance, teaching entry and queue lines 249–275, designs 09 and 30 and applicable season, warning and control rules in 04, 38 and 40. Checked the named sibling reports and checks, round, input, banner, lesson, engine and controller paths. Verified the card clears banners on show and hides the overlay on dismissal in the two permitted card excerpts.

Adapted the startread inert harness, with synthetic button recipients and four human seats supplied to the real engine even on restart. It dispatches the actual keyboard and touch listeners. It advances banner callbacks directly without elapsed time. A retained queue is evidence of order and eligibility at those steps only. In real play later lessons can expire before showing. No claim about speech delivery, screen layout, timing or comprehension. No live game, AI play, renderer, audio, real storage, network play, suites, gates, commits or publication.
