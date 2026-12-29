# The second apple

Stance: adversarial.

8/10 on this challenge. One P1. All holds remain.

## P1 · An already learned refusal can spend both readings of the bank lesson

Use either seed below, with keyboard or touch. On the first two starts skip the apple, jump with two presses on move 2 and press forward on 6. Each refusal gives “I needed more stamina to dash.” once. Start again with the same device memory.

Take the first apple, double-press on 2, then press forward on 6. “I save extra stamina from food.” appears at 170, stays through the jump and disappears at 820. The only event for the learner on 6 is a refusal for resting. No injury, pickup, warning, new lesson or lost opportunity to place the line. The live status goes blank. The log and credit stay. Repeat this opening once, then try it again. Both credits went on 650 of the required 3,900 game milliseconds apiece. The third apple opening stays silent.

Waiting until 30 to make that refused press also cuts the reading short, at 3,686. In both cases turn down on 31 to avoid any second pickup. With no interruption the deadline is 4,070, between moves 33 and 34.

In game/lessons.js 224–234 and 675–701, every refusal interrupts a placed bank line even when refusalLine has nothing to say. Chatter has credited the line on first placement and drops it when its validity changes (chatter/talk.js 442–447, 506–515). The earlier fix deliberately preserved refusals. I disagree with treating a silent refusal as a reason to clear a still-true general lesson. Let that reading finish on its own deadline. Preserve the fresh refusal’s priority and the positive balance requirement before first placement.

Rule: docs/design/30-teaching-by-showing.md 174–186, Your snake's voice, How long and How often
Job: asked

## What a first player gets

A short touch screen starts with “Tap jumps. Swipe ahead dashes.” The keyboard Go says “Slither!” The key help names the dash bindings (game/core.js 74–78). Only the bank line has spoken personally before move 30 on either ordinary apple opening. No proactive dash reminder is due by 31, which begins at 3,686. The reminder waits until 6,000 and the coach is a later step (design 40, Two powers, two presses and design 30, Build order). Neither the bank line nor a refusal instructs someone to retry on 31. I found no requirement to predict this race.

On the short-touch opening, the general live recipient gets the powers text and then “Go.” within go() on both main and the candidate (game/toasts.js 191, game/round.js 158, index.html 188). The visible banner still has the powers text. That is an inherited delivery risk. The checks cannot tell which words a screen reader speaks or what someone understands. A personal lesson has a separate live recipient.

## Replay from Go

Four human seats. Moves count from 1. A jump on 2 below means pressing Space twice or tapping twice, making one jump.

* Seed 552, seat 0. Take the apple on 1, jump on 2, turn up 10, right 13, down 16 and right 27. To skip, turn up 1, right 2 and move the up turn from 10 to 11.
* Seed 1578, seat 1. Take the apple on 1, jump on 2, turn left 12, up 22 and right 27. To skip, turn left 1, down 2 and move the left turn from 12 to 13.

The first apple banks 300. The jump spends it and full stamina is due at 5,670 instead of 5,970. A fresh forward press on 30 is 103 short. It replaces the bank line with “I needed more stamina to dash.” The next board already allows the dash. A fresh Right or swipe right on 31 takes the apple at (23,11) or (16,11) and replaces the explanation with “My jump and dash share stamina.” Skipping the first apple leaves 284 still owing on 31. The unopposed player gets there on 32 by crawling, even after the refused press.

In the contested variation the other player dashes up on 9 for seed 552 or right on 4 for seed 1578. Both follow the turns in race in check.mjs. After 31 that player is one cell above the apple site. On 32 the learner turns down. If the apple has gone the other player turns left, otherwise they take it. Retry after 30 and the learner wins it. Omit the retry or skip apple one and the other player wins it. This is a choice to yield. The winner is not forced by the position. Early route attempts reached the apple too soon or produced a collision. I left them out of the clean comparison.

With one deliberately undersized synthetic layout on 1 the bank never gets credit before being spent. Blocking 30 instead leaves the refusal uncredited when 31 replaces it. Each can earn its first credit next opening. Blocking 31 holds shared stamina until 32, when it earns one credit. An initial fixture changed the measured width alone, which remained cached. Varying the available layout size exercised a fresh placement. No real geometry inferred.

## Evidence

Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c, tree 540abe9b561eacc56774fbebe7224e378109a5d1. The supplied warmbank whole patch gave 81dd4e2a335a90b286ab18291118caab270c08a7, including after reversal and reapplication. Scoped whitespace, working copy agreement and syntax passed.

Run node ../teach_seconddash-output/check.mjs from the candidate using Node 24.22.3. The 96 opening paths passed in reproduction mode. With --fixed the first learned refusal fails the expected uninterrupted reading. Use --go-only to isolate the initial live writes.

Read AGENTS and imports, other builders, reviewer and both guides, security and input, bugs, tests, code shape, game design, the teaching entry and handoff, designs 09 and 30 and relevant rules of 04, 38 and 40. Checked gofruit, warmbank, finishbank and firstdash against the input, engine, copying, lessons, banner, Go and Chatter paths. Adapted gofruit’s inert recipients. Both players drive real keyboard or touch listeners. Guest actions are replayed at the host, with actual offline tick and apply. Other seats follow scripted directions. The fixture uses newGame, go, real engine moves, Chatter and memory-only receipts. Starts carry device history without simulating finished rounds. No game edits, live or network play, real storage, renderer, sound output, AI decisions, studies, measurements of human reaction or frequency, suites, gates, commits or publication.
