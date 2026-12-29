# Teaching entry 4, step 3 · Hunger with a full mouth

The larger candidate now says “At 3, I must eat once I’ve spat.” while the mouth is full. The urgent warning leaves ordinary and golden apples clear when it can. All holds remain.

## Scope and readings taken

The engine skips a meal while the mushroom is in the cheek, spits before movement and settles hunger after eating. The old “now” could describe an impossible meal. An unseen warning must match the mouth on first placement. After placement, a need to eat once the shot leaves remains true across the spit. A visible “now” cannot remain true on taking a mushroom. Both forms own the same hunger slot. The 32-character variant uses the existing word-based duration and no press cue.

The old layout could cover a distant apple even with a safe side free. Design 30 protects the subject. I treated more distant apples as a preference for the two urgent hunger lines. A blocked warning can lose the player a chance to turn. Both attempts retain every original constraint, including nearby food, aim, wet mushroom and pressed path. The rival receives exactly the same part of the reserved path as before. No other lesson gains the preference. No new globals. The edited functions fit the shape marks by inspection. No change to the separate guest status after eating.

Read AGENTS and imports, other builders, security and input, bugs, tests, code shape, game design, teaching entry and handoff, designs 09 and 30, hunger in 04 and mushrooms in 40. Checked the prior mealvoice, mealjoin, openmeal, showmeal, afterspit, clearturn, clearturn2 and rivalspace work against the lesson, placement, eating and starvation paths.

## Results

Run node ../teach_signalmeal-output/check.mjs from the candidate checkout with Node 24.22.3. It adapts mealvoice using the opening fixture from openmeal. The original mealvoice passed on the starting tree. The new check failed there on the old warning, then with words alone on the covered apple on move 91. During development I corrected an expectation for an unseen offer before the spit. The held key can change while blocked. The check now distinguishes that from a visible line, including the first live announcement.

Ten fresh openings passed per control, using the actual keyboard and touch listeners, four humans, normal season, seed 7, Chatter on. Records uses memory only.

* One alarm and ordinary hunger credit on 37. A mushroom on 87 leaves Green at three. On 91, at (11,16), the apple at (15,16) is clear on all four ordinary routes.
* Right 93 leaves the apple clear before and after pressing Up on the spit step. Up 97 eats it. Right 92 crosses the apple on 95 while full. It stays. Down 97, Left 99 and Up 100 return to eat it on 101. Either meal replaces the warning with stamina, adds one stamina receipt and grows the tail next move. Going straight after either Right loses on 102.
* When the only safe side covered the distant apple, first placement still worked on 91 while full and 97 after spitting. Leaving only the side over an adjacent apple on 96 hid the line. Checked heads, path, aim, wet and adjacent food on visible urgent placements.
* No announcement or credit while awaiting first placement. Space opening on 95 gives the new words, on 96 the ordinary words. An interruption from 92 through 95 resumes without another log or status write. Blocked through the meal gives no urgent entry. No extra alarm, mushroom lesson or at-three receipt.
* Unchanged checks passed for busyturn --fixed, clearturn2, nextsquare --fixed, rivalspace, clearturn, firstdash, startfresh, sideways --fixed and pendingread --fixed. The in-memory copies use only ordinary gameplay. No separate guest meal diagnostic.

Main 626653aed2edf3842c4e19ae5f5fdf1189582b7c plus clearturn2 whole.patch gave e81e548f1e74a1d210707ebca395fc45863a20e7. The rivalspace increment gave 2f40f62491e77d7b6763e37caa5b6a00cce1eee6. The two-file increment in fix.patch gives b8e95c58c67a433fa028d4f3297c2f4a1f3de648. The twelve-path whole.patch starts at main. The scoped index diff matches the increment. Syntax, scoped whitespace and reverse application checks passed.

Synthetic 140 by 30 lesson boxes on a 360 board and inert recipients establish logical placement only. No evidence about devices or comprehension. No live game, browser, rendering, actual audio, real storage, network play, AI decisions, studies, timing tests, dependencies, suites, gates, commit or publication.
