# Let the old hunger warning go

Local proposal for teaching entry 4, step 3. All holds remain. No publication.

| Revision | Tree |
| --- | --- |
| main 626653aed2edf3842c4e19ae5f5fdf1189582b7c | 540abe9b561eacc56774fbebe7224e378109a5d1 |
| teach_readyagain whole.patch on main | 4ddbe6a94e2ce3ae1ac9d7021d384ec523382766 |
| teach_turnback fix.patch on that parent or whole.patch on main | ca5e59bd07dec294f23df76925afaac042671c52 |

## Cause and siblings

The wait check looked at hunger when the line reached the front. It missed a whole interval of no hunger between two warnings. The first warning still took a slot and could come back with the wrong size. Even a line already showing could be wrong for the current length.

The incremental patch only changes game/lessons.js. On each living player's tick before selecting news, two existing predicates identify and release waiting warnings that stopped applying. Removing the size lesson too matters. With the hunger warning already showing, the obsolete “Down to 3” can crowd out fresh hunger behind wet and banked stamina. This happens in the new replay. The once-per-round size rule stands. Other waiting entries keep their order, time and cap.

If the engine keeps warning through a size change, the waiting advice changes in place. A showing line whose grade changes gets the new words once through showToast, including their usual reading time. Unchanged lines keep their hold. A cleared warning starts the usual fade. A line already leaving or gone stays gone. The next engine warning still goes through normal news selection, with its own alarm. No timer changes, new global, personal save or transfer, new input, rule or wording change. The first crash still reads the same size threshold, has its original priority and keeps its own predicate. The existing death exit stays first.

## What let it through

A single meal and immediate queue advance test present hunger alone. Two separate warnings within one wait expose the stale entry. An alarm can fire while a three-lesson queue drops its line. A check of the alarm alone misses that loss.

## Play

On seed 552 the original napturn case reproduced on the parent. The strict run failed with the old “Starving at 3” in place of wet. The candidate passes the 16 routes through both returns, with and without refusal, and four paired routes. Hunger arriving at 25 clears on the meal at 31. At 67 wet can show. At 68 wet precedes a fresh ordinary line. The earlier stamina, refusal and dash behavior survives.

New seed 9 is naturally lean. Four humans, visible help, one host and one independent guest view. Count the first move as 1. The three other seats turn clockwise every two moves. The selected player takes these turns via real keyboard arrows or touch swipes.

| Seat | Turns |
| --- | --- |
| Host, Green | Down 9, Left 15, Up 19, Right 23, Down 27, Right 36, Down 42, Left 44, Up 56 |
| Guest, Pear | Left 1, Down 8, Left 12, Up 16, Right 20, Down 24, Right 33, Down 39, Left 41, Up 53 |

Advance the banner callbacks by hand after moves 11 and 32. Vary the next advance relative to swallowing by −1, 0, 8, 9, 11, 12, 13, 18 and 19 moves, spanning the swallow, spit, meal, growth and second alarm. Finish the queue after one move past the second alarm.

| Event | Host | Guest |
| --- | --- | --- |
| First ordinary alarm | 37 | 37 |
| Swallow at (19,14), four to three | 41 | 38 |
| Spit | 50 | 47 |
| Wet lesson | 51 | 48 |
| Apple at (9,16), still three and still warned | 53 | 50 |
| Growth to four clears hunger | 54 | 51 |
| Ordinary alarm again | 60 | 57 |

- Waiting through the swallow keeps the original timestamp, updates the words and gives no status write until shown. Waiting past growth releases both obsolete lines. Wet shows first, before the second alarm's own words.
- Advance just before swallowing. The active ordinary line changes to urgent once on shrinking. Neither spit nor bite resets that hold. Growth starts the fade. Wet and the banked stamina lesson precede fresh advice. The general status records the last announcement during fade until another line speaks.
- Each selected seat requests two hunger sounds. The other seat requests only one. A real non-repeating picker with seeded choices distinguishes “Your tummy is rumbling…” from the returning “Getting peckish…”. The parent can show the former for the second alarm while dropping the latter. The candidate queues the latter with its own time. Both status writes and shown entries in the banner log match each route.
- All 36 routes passed in reproduction mode on the parent and strict mode on the candidate. Strict on the parent failed with ordinary advice after shrinking. An initial four-move circuit put another seat on a mushroom and ended the live-only fixture at 44. I discarded that path and used two-move circuits. An initial expectation of a fresh entry after an active warning missed the banked stamina occupying the third slot on the parent. The final test explicitly checks the dropped line there.

## Reproduction

Node 24.22.3 from the proposed checkout. The two strict parent commands below intentionally fail. Run separately.

```sh
git apply --reverse --index ../teach_turnback-output/fix.patch
git write-tree
node ../teach_turnback-output/check.mjs --before
node ../teach_napturn-output/check.mjs
node ../teach_napturn-output/check.mjs --fixed
node ../teach_turnback-output/check.mjs
git apply --index ../teach_turnback-output/fix.patch
git write-tree
git apply --reverse --index ../teach_turnback-output/whole.patch
git write-tree
git apply --index ../teach_turnback-output/whole.patch
git write-tree
git diff --cached --check HEAD -- game/round.js game/lessons.js game/toasts.js
git diff --quiet -- game/round.js game/lessons.js game/toasts.js
node --check game/round.js
node --check game/lessons.js
node --check game/toasts.js
node --check ../teach_turnback-output/check.mjs
node ../teach_turnback-output/check.mjs
node ../teach_napturn-output/check.mjs --fixed
node ../teach_readyagain-output/check.mjs
node ../teach_napread-output/check.mjs --fixed
node ../teach_keepgoing-output/check.mjs
node ../teach_startread-output/check.mjs --fixed
node ../teach_startwords-output/check.mjs
```

Both patch round trips, syntax and scoped whitespace passed. The prior five checks covering dash, wake, restart and Go passed on both trees. No sibling files changed.

## Readings taken and limits

Read the worker brief, AGENTS and imports, other builders, builder guides, security and input, bugs, tests, code shape, game design and screen guidance, the teaching entry and handoff 249–275, designs 09 and 30 and relevant rules of 04, 38 and 40. Used napturn, readyagain, napread, keepgoing, startread, startwords, twomouth and redline evidence. Checked player and tick paths, lessons, banners, controls, round, hunger and meal rules, permitted card excerpts and guest gameplay.

Adapted napturn's inert recipients. Real Chatter, no shared lesson, empty log and memory-only receipts. Guest input is mirrored independently on the host. Online.tick and Online.apply run offline on normal play. These checks show eligibility, order, text, alarm requests and stable holds at manual transitions. No claim about real time, announcement delivery, layout or comprehension. The new play proves continued hunger through shrinking and a meal, then clearance on growth. It does not demonstrate growth that keeps hunger active. Both size directions use the same word selection.

The inherited “Eat now” at three can still meet a full cheek, when the snake cannot eat until the spit. The first Go can still be read as three sentence endings if the countdown cue counts with the two control sentences. Both wording questions remain open. No live game, browser, actual storage, network play, UI, rendering, audio output, AI decisions, suites, gates, commits or publication.
