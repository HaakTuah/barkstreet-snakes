# Pausing with a full queue

Stance: adversarial.

7/10. Block the combined proposal. Keeping the queue works. Resuming now repeats two false instructions on a path where they previously disappeared along with the useful lessons. This finding concerns the resumption change. The first Go correction stands separately.

| Revision | Tree |
| --- | --- |
| main 626653aed2edf3842c4e19ae5f5fdf1189582b7c | 540abe9b561eacc56774fbebe7224e378109a5d1 |
| teach_startwords fix.patch on main | 588d5b61cb23d9440ffadaeb6b153a00e972dfcd |
| teach_keepgoing whole.patch on main | 0a542b90b0bc911aebca4855c0290bd99cacb6e1 |

## Findings

**P1. Green is told to eat immediately after eating.** On seed 12, take Play then Go. Start toward the right and turn on these moves. Down 8, Left 15, Up 22, Right 29, Up 34, Left 37. The hunger warning arrives at move 37. At 38 Green is at (8,0) and still needs the warning. At 39 Green eats the apple at (7,0). The engine's hunger warning clears and warnedHunger is false. Press R and Down to keep playing, or R then tap Keep going. Both write “Awake.” then “Your tummy is rumbling. Time for a snack.” The latter also takes the banner ahead of “Meals top up stamina. Past full, it banks: you glow.” That banked stamina lesson should be first. The original hungry case a move earlier must keep its warning.

On the proposal game/round.js 211–216 calls nextToast on quick continuation. The existing predicate in game/lessons.js 85–87 checks only life after admission, so the queue still accepts an obsolete warning. Keep the current hunger test in the lesson's continuing eligibility, including the current life guard.

Rule: docs/design/30-teaching-by-showing.md, Lessons, Waiting.
Job: unforeseen.

**P1. Green is told the dash is ready immediately after a refused dash.** Seed 552 with visible help. Down 1, Left 6, Up 11, Right 16, Up 22, Right 25, Down 33, Left 40, Up 47, Right 52, Down 59, Left 64. The turn sequence passes an ordinary apple on move 21. Green at (10,7) has the ready prompt at 67. Left 68 dashes, Left 69 gets a resting refusal. Engine.flashIn is now positive. Use the same R and Down or R and Keep going. The prompt returns first, ahead of stamina and “Your dash needs a moment.” Touch receives “Your dash is ready: swipe the way you’re going.” Keyboard receives “Your dash is ready: E, Shift, or the key you’re going.” At move 67 before using the dash that prompt was still valid. After spending it, the two waiting lessons should come back in order without the ready prompt.

The same quick continuation replays game/lessons.js 148. Its admission tests readiness and prior use but it has no continuing eligibility check. Keep current readiness, life and the visit's prior use on replay. Admission-only checks such as newsFree and once are unsuitable for a replay.

Rule: docs/design/30-teaching-by-showing.md, Lessons, Waiting and Once a round.
Job: unforeseen.

Both errors reproduced with touch and keyboard selection. On main and the predecessor, ordinary pause, wake, finish Ready and take the next banner already replayed the false instructions. R and Keep going on those trees lost everything, including the lessons still owed. The proposed quick path newly re-announces stale instructions. Its ordinary path inherits the existing error. The display and final general status agree on the false instruction. This is separate from an active line remaining on screen while play changes.

## What survived

Four full opening queues, both control preferences on each route. Play, Go, Right twice with a move after each. Green dashes and then gets the resting refusal. Season news and its rule, stamina and refusal wait. Touch has the active controls lesson. Keyboard has Slither! which should stay out of the resumed queue.

- Plentiful seed 4. Queue Down, press R, then Left on keyboard. With touch, use R and tap Keep going through its button listener, then swipe Left.
- Lean seed 7. After queuing Down, pause and wake three times without advancing Ready between those pairs. Finish Ready once. Before a waiting line takes its turn, press R and continue as above. All original waiting stamps survive the repeated wake before R.

Both turns survive. The next two moves reach (8,4), then (7,4). The controls lesson returns once where appropriate and each pending line takes one turn in order. Another Left after a further step produces another resting refusal without any second lesson, new status or changed told flag. The same turns work on the earlier trees, which lose the lessons.

The ready state and first countdown leave the controls eligible. The first qualifying Go alone writes “Go. Tap jumps. Swipe ahead dashes.” on both proposals. On main the two writes end with just “Go.” No title UI was exercised. This establishes the first Go change separately from interruption behavior.

## Reproduction and limits

Use Node 24.22.3 from the checkout with its named sibling outputs. Starting on the proposed tree, these checks reproduce the observations. The final command intentionally fails there. It requires the first still-valid status, all other queued lines, unchanged full queues and the neighboring valid prompts.

```sh
node --check ../teach_napread-output/check.mjs
git apply --reverse --index ../teach_keepgoing-output/whole.patch
git write-tree
node ../teach_napread-output/check.mjs --main
git apply --index ../teach_startwords-output/fix.patch
git write-tree
node ../teach_napread-output/check.mjs --parent
git apply --reverse --index ../teach_startwords-output/fix.patch
git write-tree
git apply --index ../teach_keepgoing-output/whole.patch
git write-tree
node --check game/round.js
node --check game/lessons.js
git diff --cached --check HEAD -- game/round.js game/lessons.js
git diff --quiet -- game/round.js game/lessons.js
node ../teach_napread-output/check.mjs
node ../teach_napread-output/check.mjs --fixed
```

Syntax, scoped whitespace and reversals passed. All three reproduction modes passed. The strict run failed first on the seed 12 touch quick return with the stale hunger line in place of the banked stamina line. An initial dash route on seed 12 encountered a spawn on move 47, failing the clean event check. Seed 552 keeps the asserted clean route, with the single ordinary meal before the dash. No edited game state or skipped events.

Read the teaching brief, AGENTS and imports, other builders, reviewer and both review guides, security, input, bugs, tests, code shape, game design and game screen guidance, progress entry 4 and queue lines 249–275, design 09, design 30 including 174–186, relevant food, warning and controls rules in 04, 38 and 40, the named proposal, sibling explanations and harnesses. Checked the controller, cards excerpts, banners, lessons, engine and inputs. No new data source, save or transfer in the proposal.

Adapted the keepgoing inert recipients and real local game harness. Actual key and touch handlers drive Green. The other three human seats turn clockwise each four moves in the two longer cases through the game's swipe function. Real Chatter, empty log and memory-only teaching receipts. The scheduled callbacks are inert. Banner transitions are invoked directly, so this checks eligibility, order and writes at those transitions. It does not measure actual holds, speech or layout. No real UI, rendering, audio, AI play, online play, timed tests, suites, gates, product edits beyond patch application and reversal, commits or publication. All holds remain.
