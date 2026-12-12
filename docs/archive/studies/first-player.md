# What a first-time player could tell from the screen

**You can steer while the stars circle your head.** The first crash lesson left that choice unexplained.
The player knew the next crash would be fatal but had no way to tell when a turn would count. That gap is
[#863](https://github.com/HaakTuah/barkstreet-snakes/issues/863).

## One round, 12 December 2026

For [#766](https://github.com/HaakTuah/barkstreet-snakes/issues/766), a fresh Codex session opened the live game
at `b6927e6` in a desktop browser. It had only the screen and recorded what it expected before each action.
Your story showed no previous games. The player could pause but played in real time between pauses, without
single-stepping. A separate reader checked the account against the game afterwards.

### What could a careful player have known?

**Before play.** The first card showed only Play. A click seemed to do nothing until “Ready, Green?” appeared.
The player could not tell whether the click had worked. The slow first visit is already tracked in #763.
Browser latency makes this a poor measure of load time. How to play suggested practice to the player. It opened
the Field guide, which explained that survival wins and food scores. Lessons appear during play.

**The first turn and crash.** The YOU arrow and key hint showed whom to steer and how. P paused the game.
Down woke it and steered. Hitting Metagamer brought stars, “Bonk!”, −1 and a warning about the next crash. Four visible segments and
the 4 beside the name made it possible to read “at 3” as length. That one loss gave no clue how much a longer snake
would lose. An ordinary unshielded crash costs up to three segments, leaving at least three on survival. A crash
at three, or with no way out when movement would resume, puts that snake out.

The [crash rules](../../design/41-crashes.md) give the player four ticks of stun in which to choose a turn.
The stars show the stop. Neither the lesson nor the Steering and Crashes rows explain the choice during it.
The player turned right and hit the edge. We cannot tell whether knowing the rule would have saved the snake.

**The cause of death.** The player briefly suspected starvation. “Eat now” was still visible beside the crossed-out
name and “Crunch!” at the edge. The Hunger row points to the bar but leaves the time to eat unclear. At three,
a meal can still save you on the tick you would starve. The card said “You hit the edge at your smallest”.
Its Crashes link and Your story confirmed the cause.
The [lesson fade](../../design/30-teaching-by-showing.md) takes 0.24 seconds after the warning stops applying
(#231). One glimpse cannot tell us whether it lingered longer.

**Watching at 4×.** Metagamer called being unable to eat its own drop a “Known bug”. The Beads row explains
how flattening your own beads denies them to others. The snow banner suggested danger. Weather (#739) explained
that apples grow scarce and hunger runs 1.75 times as fast. The warning to get off the shaded piece before it
fell needed no lookup.

## What the trial added and cost

The steering gap was new to this search of the issues and polish record. The trial also showed how an old
warning can briefly compete with the actual cause of death. Keep this as an occasional check of what players
can discover from a screen. One round gives too little evidence to require a first player on every change.

The browser session took about nine minutes (17:20–17:29 UTC), including waiting and spectating. The game
recorded four seconds alive, fourth place and zero points. The nine minutes exclude checking the rules and writing
this report. No token or monetary cost was shown.
