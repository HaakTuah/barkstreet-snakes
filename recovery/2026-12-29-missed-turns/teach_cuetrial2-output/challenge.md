# Golden pickup control recheck

Stance: adversarial.
Score 8/10. The ambiguous arrow is fixed. One blocking issue remains in the replacement on tree b7b5c84ce55ba70d466de153febf4c19b44b8bd7.

## Blocking — an expired lesson comes back

At game/lessons.js 190–199 and 202–222 an unseen banner leaves its binding awaiting display. When game/toasts.js 218 discards the stale item, it does not call still(). As soon as game/banners.js 141 reports a free banner, the unchanged binding becomes pending again. The next request gets a fresh queue date. The count remains accurate, but the same pickup lesson can appear after its six-second deadline without another golden meal.

With two normal round notices ahead, block first placement and release it at the next step. Take an ordinary meal between notices, with its stamina lesson already seen. The original two-dash lesson goes queued, stale, shown. Its identical words appear 7,975 synthetic milliseconds after the first request. With no ordinary meal, hunger takes precedence. The same lesson then goes queued, stale, queued, shown after 12,933 synthetic milliseconds. A changed count or actual use retires the obsolete binding. At 5,999 and 6,000 the original is eligible. At 6,001 the original expires correctly, then its replacement can still show.

Keep a single deadline from the first opportunity for that pickup, across all retries. Check it both when reoffering and when displaying a queued retry. The next genuinely fresh pickup can have its own opportunity.
Rule: docs/design/30-teaching-by-showing.md, Lessons, Waiting. See also game/toasts.js 141–144 and tuning.js 120.
Job: asked

## Direction and danger

Real left then up swipes while moving right still queue up then left. A third left swipe dashes upward and can collide with the approaching second human. The revised control disappears before that swipe. The same turn without the third swipe stays clear. Clear paths regain a usable banner after either an ordinary turn or this U-turn when the original control had not been seen. An already displayed label is spent. All six input bindings armed, and repeated keydown was ignored.

A blocked first layout with an immediate up turn gives no directional mark. After the guards clear three ordinary steps later the first banner says “2 golden dashes: swipe ahead. Never at edges or holes.” With a hole initially six cells up from the pickup, a fresh up swipe then blows up. At seven cells on these fixed boards it survives. The banner retains its warning, and the count had already cautioned about holes when placement returned. The recovered binding describes input, without guaranteeing a safe opening. Direct pickup near a hole now avoids the old single-step mark at four cells.

## Evidence and limits

The original challenge is intact. Verified the first staged tree, reversed only its control patch, verified the intermediate tree and staged the replacement. Read the replacement patch, check and report, game/banners.js, related queue, input, lesson, tuning and Chatter paths and the earlier design and project guidance. No helpers.

Run check.mjs from the replacement checkout in Node 24.22.3. Passing assertions reproduce the reported failures and positive cases. Actual game/banners.js newsFree and board predicates, banner, lesson, Chatter and input handlers ran against inert recipients and fixed human commands. Queue transitions used explicit synthetic times, including hold, fade and breather boundaries. No movement was simulated across clock jumps. These numbers establish logic boundaries, not real response times. No rendering, player study, live timer, sound, AI decisions, live storage, online play, suites, gates or publication. All holds remain.
