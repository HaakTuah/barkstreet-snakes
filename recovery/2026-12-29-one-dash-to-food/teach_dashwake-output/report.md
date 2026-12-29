# A useful first dash after a nap

Local proposal for teaching entry 4 step 3. All holds remain. No publication.

| Revision | Tree |
| --- | --- |
| Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c | 540abe9b561eacc56774fbebe7224e378109a5d1 |
| teach_swipemeal whole.patch on main | af8b6865faf63f33409e832daf402f51cc9267d8 |
| fix.patch on that parent, or whole.patch on main | 360e1e76e860db02d03be1297e766cc38689a276 |

## Causes and nearby cases

I reproduced both missing returns from startread and the fresh and stale reminders from swiperead. A second nap during Ready saved the quiet countdown in place of the interrupted list. Keeping going from R bypassed restoration. Even an ordinary wake submitted every waiting line as new, resetting ages and dropping the last lesson when all three spaces were taken.

I adapted keepgoing in game/round.js. A nap during Ready keeps the original snapshot. A real start clears it. On either live return the interrupted banner takes its place ahead of the saved entries, with their wait stamps and options intact. The normal fade schedules the existing selector. A quick Keep going invokes that selector directly after hiding the card. The first eligible announcement then follows “Awake.” immediately. A lesson following its news still gets the existing fresh start when that news shows. An old lesson can still expire.

A successful forward press could lose its visit flag when the stamina lesson took the move. In game/lessons.js I adapted the dash part of readyagain. The local dash counts before choosing news, after the existing death exit. The first offer keeps this branch’s deferred hunger condition, the six-second threshold, the free banner and once per round. Life, the unused key and current affordability apply at admission, while waiting and while showing. This retires stale instructions even without a nap. The interrupted opening control pair still returns as a pair under startread. It is distinct from a new claim that a dash is ready. The first control status retains the inherited wording with Go plus two instruction sentences, subject to the prior concern about counting all three together.

I retained this parent’s own hunger, voice, wet and queue code. No change in the incremental patch to controls, wording, counts, beat or timer values, engine, crash or death handling, saved fields or transfers. A single simple wake with an empty queue misses both interruption paths. Checking only the first line misses a lost refusal. Checking only the queue misses a false statement about stamina.

## Play

The unchanged swiperead check supplies four human tracks on normal seed 4. With help hidden, use arrows or swipes. Green goes Up 1, Right 6, Down 16, Left 24, Up 32, Right 40, Down 48, Left 56, Up 64, Right 72, Down 83, Left 91. The fourth seat turns Left on 100. The hunger line at three reached the private status and log on 25. At 91 pause and wake once, pause and wake again during Ready, or use R and cancel with P or the touch Keep going button. All three now restore the appropriate ready instruction. Orange in the guest seat reaches the same choice with Chatter off and no online nap.

After 101 the snake faces Left at (4,8). Left again on 102 reaches the apple at (2,8), scores one and survives. Coasting starves at (3,8). On both trees this gave eight saves and eight losses. On the fixed tree the ready advice fades after use. Instead dash on 95 then press Left again on 96. On 98 the stamina lesson leads with the refusal waiting. On the parent the ready instruction was announced again while the engine still showed recovery.

Seed 12 starts with two forward presses after Go. Green dashes to (7,3), then reaches (8,3) with a refusal. My check interrupts during Ready and in the interval after the beat before the next announcement. Both waiting stamps survive. Down then reaches (8,4). On seed 552 an early dash on 4, a meal on 20 and full readiness by 67 no longer teach the dash again. A first dash after waking on the alternate route travels two cells while a turn or coasting moves one. A jump before restoration removes affordability, and an E press alone retires the key. Paired host and guest starts preserve separate use. On seed 12 a waiting hunger warning returns while applicable and drops after eating at (7,0) on 38. These checks use the real listeners, Chatter and engine with inert recipients, in-memory records and offline gameplay copies through Online.tick and Online.apply.

## Replay and limits

Run separately from the staged checkout with Node 24.22.3 and adjacent named outputs. The local check uses only the keepgoing and readyagain fixtures. It starts no child process.

```sh
node --permission --allow-fs-read=. --allow-fs-read=../teach_dashwake-output/check.mjs --allow-fs-read=../teach_readyagain-output/check.mjs --allow-fs-read=../teach_keepgoing-output/check.mjs ../teach_dashwake-output/check.mjs
node ../teach_startread-output/check.mjs --fixed
node ../teach_swiperead-output/check.mjs --fixed
node ../teach_keepgoing-output/check.mjs
node ../teach_startwords-output/check.mjs
node ../teach_swipemeal-output/check.mjs
git apply --reverse --index ../teach_dashwake-output/fix.patch
git write-tree
node ../teach_dashwake-output/check.mjs --before
node ../teach_startread-output/check.mjs
node ../teach_swiperead-output/check.mjs
git apply --index ../teach_dashwake-output/fix.patch
git write-tree
git apply --reverse --index ../teach_dashwake-output/whole.patch
git write-tree
git apply --index ../teach_dashwake-output/whole.patch
git write-tree
git diff --cached --check HEAD -- chatter/moments.js chatter/talk.js game/core.js game/hud.js game/input.js game/lessons.js game/round.js game/toasts.js style/panels.css version.js
git diff --quiet -- chatter/moments.js chatter/talk.js game/core.js game/hud.js game/input.js game/lessons.js game/round.js game/toasts.js style/panels.css version.js
```

Both patch round trips returned exactly the listed trees. JavaScript syntax and scoped whitespace passed. The strict local check failed on missing stamps on the parent. Both strict review checks failed there. Parent reproductions passed. Final runs passed all 26 local routes, startread with restored interruptions, swiperead’s 18 paths, nine keepgoing routes, 40 startwords starts and 12 swipemeal paths.

The old readyagain standalone check expects false at line 230 where this branch clears hunger to null. Its first parent failure had been the missed host dash. The old napread --fixed check passed four full queues then expected true at 204 where this branch carries a warning object. Those standalone checks remain incompatible. No supplied check was changed. My separate meal check asserts the warning object, cleared null and actual announcement outcomes. The first fixture assembly failed a strict array comparison between JavaScript contexts. Loading the local test helpers in one context resolved that. An unstaged patch reversal left stale Git stat information. Matching file and index hashes, then a scoped refresh, allowed both indexed round trips.

Read the brief, AGENTS and imports, other builders, builder and shared guides, both review guidelines, security and input, bugs, tests, shape, tools, game design and screen guidance, teaching entry and handoff 249–275, designs 09 and 30 and relevant rules in 04, 38 and 40. Checked the named sibling evidence, controller, queue, input, power and gameplay paths. The permitted card excerpts confirm showing a card clears the banner and hiding it clears the overlay. One command selected game/friends.js 375–415 before passing only the last 32 lines to output. Only 384–415 were displayed. I reported this selection error to the lead.

No live game, network play, real storage, rendering, audio, AI play, timing trial, suite, installed gate, commit or publication. These checks establish writes, queue order and scripted choices. They cannot establish speech delivery, comprehension, rendered visibility or real player behavior. Separate held work remains outside this judgment.
