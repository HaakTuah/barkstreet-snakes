# Food after the spit

Teaching entry 4, step 3. Separate local proposal. All holds remain.

The supplied bite and smallturn patches on 626653aed2edf3842c4e19ae5f5fdf1189582b7c gave c0c67dd0caf98ee85138617352e8abe1fc9fd6ed and bc1ed657c3b8d2095fcfcd025ef836596b288954. The increment in fix.patch against the latter affects game/lessons.js alone. Its tree is 2c9d1eb435aa25359f17d50e419c3a20e66b7ef8. Syntax, scoped whitespace, forward application against the base index and reverse application checks passed. No commit.

## Readings taken

“At 3, I must eat once I’ve spat.” is 32 characters. It states a need, gives no instruction to press anything, and promises neither time nor a meal. Spitting is automatic before movement. Food on that very move can count. “Once I’ve spat” also applies while the mouth is free and Green still needs food. The choice of words is a judgment. Learner understanding remains untested.

The original line used “now” even with food sliding under a full mouth. The new urgent variant uses the cheek at first visible placement. An unseen offer expires if that condition changes. If the mouth is free when space first opens, the ordinary wording applies. A seen full-mouth line keeps its reading interval across the spit while the same need lasts. A “now” line cannot stay up if a mushroom fills the mouth. Both variants use the existing single receipt, live status, log, hunger alarm and retirement checks. No new global. The changed functions fit the stated shape marks by inspection. No other lesson, input, timing rule, queue, control or game change.

## Fixed evidence

Run check.mjs from the patched checkout with Node 24.22.3. It adapts the openmeal check. On the base the original passed and this check failed on “now”. On the increment this check passed. The unchanged original stops at its old literal on move 87, as expected. All its original actions, outcomes and placement checks are exercised with the new expected words on both controls.

* Seed 7, normal, four humans. Hunger at four on 37, mushroom at three on 87. Going right on 93 brings Green below the apple on 96 as the mushroom leaves. Up on 97 saves Green. Straight loses to hunger on 102.
* Right on 92 instead puts Green over the apple on 95 while full. It stays there. Going straight loses on 102. Returning eats on 101 and grows on 102.
* While blocked, no credit before placement. First space on 95 gives the new words. First space on 96 or 97 gives the existing words. After an interruption the seen line resumes on 96 with one log entry. Blocked until after a meal gives no entry. Each replay requests the hunger alarm just once.
* Delaying Down to 83 then turning Left on 92 reaches the same mushroom on 95. Green dies of hunger on 102 before it can come out. The line clears then.

The earlier aiming lesson still waits. The synthetic box still covers the distant apple on 91 but clears the saving turn on 96. Neither issue was changed. The checks use the real keyboard and touch listeners with synthetic events, Chatter on and inert recipients. They establish logical placement and delivery calls only. No real game, browser, rendering, audio output, real storage, AI decisions, network play, studies, timing measurements, gates, suites or release work.

Read AGENTS and imports, other builders, security including privacy and input, bugs, game design, tests and code shape, teaching entry and queue specification, designs 09, 30 and the hunger and mushroom rules in 04 and 40. Checked the openmeal example, related placement and warning evidence, the lesson and Chatter paths, rules setup and engine eating, spitting and starvation order. No separate bug found.
