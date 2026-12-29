# The first Go and the two touch controls

Teaching entry 4, step 3. Local proposal on main 626653aed2edf3842c4e19ae5f5fdf1189582b7c, base tree 540abe9b561eacc56774fbebe7224e378109a5d1. Applying fix.patch to that base gives 588d5b61cb23d9440ffadaeb6b153a00e972dfcd. Only game/lessons.js and game/round.js change. All holds remain.

## Reproduction and cause

On a fresh touch visit with the help absent, start the countdown and swipe up as Green. The first banner reads “Tap jumps. Swipe ahead dashes.” The general status receives those words from showToast, then “Go.” from go in the same call. Its final text loses the controls. Partly obscured help yields the same result. The separate Chatter recipient has no line to recover them.

The first lesson now returns its own words to go. It uses the existing quiet option for the initial toast. One final status write reads “Go. Tap jumps. Swipe ahead dashes.” I treated “Go.” as the existing countdown cue and kept the two sentences of the existing lesson together. The banner still uses its own words and lesson kind. A permanent quiet option would silence the restored lesson following a nap. The local option is therefore reset immediately after the synchronous toast call, since the banner holds that same object for replay.

## What let it through

The banner can be right even when the final status has lost the lesson. Checking the banner or the existence of the first write alone would miss this.
The earlier seconddash reproduction deliberately expects both original writes. It remains unchanged.
The new check asserts every write in order, the final text, the banner words and kind, the turn, and the later replay.

## Replays

From the checkout use Node 24.22.3 and run node ../teach_startwords-output/check.mjs. Use --before on main to require the original failure pattern. The strict check failed on main with two writes in place of one. Reproduction passed before the edit and after reversing it. Strict passed after the edit and after reapplication. Syntax and scoped whitespace checks passed and the staged files agree with the working copy.

- 40 starts, 8 with the powers lesson, 32 with just “Go.” in the general status. The inert banner received “Slither!” on ordinary starts, using the first of the existing choices.
- Normal season seed 552, four scripted human seats. In the local controller an Up key or swipe skips the countdown. Move 1 takes Green from (5,3) to (5,2). The eight local starts cover both controls and four synthetic help states, absent, fully shown, exactly at the allowed edge and beyond it. After a pause, resume writes “Awake.”, shows the quiet “Ready…” and returns without a new Go. A restored powers lesson still writes just its original text when its turn comes.
- In paired starts the host steers up and seat 1 steers left to (19,5) on move 1. The actual listeners feed inert recipients. The guest direction is replayed independently on the host. Online.tick and Online.apply copy ordinary gameplay offline at setup and after the move. The visible and edge cases leave the lesson available on a later partly obscured start. The following hidden start does not repeat it. Lean seed 7 and plentiful seed 4 each queue season news and the rule after the first lesson, only news after the repeat Go. The two visits use fresh recipients. No first turn produced an event. The Chatter log stayed empty and no lesson credit appeared.
- Fixture development exposed missing environment and controller stubs and a missing separate voice node on main. The check uses just the relevant flavor fields and tests the inert body and log. An initial seed 1 opening produced a move event, so the clean turn uses 552. No game state was edited to suppress an event.

## Readings and limits

Read AGENTS and imports, other builders, builder guides, security and input, bugs, game design and screen, testing and code shape guidance, the teaching entry and handoff, designs 09 and 30 and the relevant rules in 04, 38 and 40. Checked the start, input, lesson, banner, Chatter, receiver and gameplay paths. Consulted the named seconddash, gofruit, firstdash, twomouth, openmeal and firsttwo materials. Adapted the inert seconddash listener and recipient setup. Sibling paths checked include ordinary Go, the returned banner and the season queue. No other change proposed.

These checks establish written text only. Speech delivery and player comprehension are unknown. The local branch uses a synthetic all-human game to avoid AI play. Session state survives repeat starts without completed rounds. Queue transitions are called directly. No timing, live game, screen, watcher, browser, rendering, audio, real storage, network play, studies, suites, gates, version change, commit or publication.
