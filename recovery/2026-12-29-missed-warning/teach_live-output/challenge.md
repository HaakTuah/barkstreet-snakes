# The saving turn

Stance: adversarial.

**7/10 on the two supplied patches. One blocking finding.** This is a local fixed-board review. All holds remain.

## A brief obstruction costs the player the rest of the urgent line

**Blocking.** In `chatter/talk.js:309–314`, an ordinary offer can replace an urgent warning as soon as the warning has no space. At `game/lessons.js:68–74`, the first visible frame records the warning, then later steps offer the ordinary crash reminder. Once the reminder wins, the food warning cannot resume in that hunger episode.

The final case of `check.mjs` reproduces this with no artificial obstruction. A hungry length-three player heads right from (6,21), with an apple at (8,20). On a 360 px board and a 124 by 36 px box, the food line appears at x=7. At x=8 the adjacent apple takes the available side, and the box hides. At x=9 the food line still applies and most of its 3.9 seconds remain. The crash line appears and goes to the log and live region instead. The player got about one move to read the urgent line.

Preserve a valid urgent line with time left across a blocked frame when the new offer is ordinary. Keep the ability for urgent news to displace an ordinary line. The last assertion requires the original message and exactly one delivery after the side frees.

Rule: docs/design/30-teaching-by-showing.md, Your snake's voice, How long.
Job: unforeseen

## What passed

- The second human seat starts facing right. At (9,10), starvation is due on the next move. Its ordinary apple at (9,9) remains clear before and after queuing up. Both placements give the same box at (81,175), width 124 and height 36, clear of the head, straight path and turn. Up eats on the deadline. Straight dies of hunger on the identical board.
- Both outcomes cancel the cue and clear its live text. With chatter disabled, one named log entry and one named polite status update remain in the record. The first layout sets the hunger receipt. Neither rival hook fires.
- After the meal and growth a staged clock change reaches a fresh warning. A real shrink from four to three retires the ordinary banner and delivers another urgent line. Two episodes give two alarm requests.
- In snow the meal leaves the hunger indicator in range. With or without a preceding wrap warning there is no fresh food line or alarm on the meal step. When wrap came first, the following growth step can issue the ordinary length-four alarm while still in range.
- A blocked ordinary reminder only gets its receipt on first placement.

## Differences from earlier probes

The onset example in the action check counts offers. On the supplied code one urgent offer succeeds and two ordinary retries are refused, giving a single named delivery. Counting only offers masks the obstruction bug. The food fixture needs an inert MutationObserver even when the board has no banner. The join fixture expected a generic told flag and a banner. Hunger now uses the current warning's shown flag, and the ordinary reminder is a string delivered through the same voice with its own atThree receipt. The check reads the current lesson copy and exercises the actual callbacks.

## Limits and method

Run `node ../teach_live-output/check.mjs` from the disposable checkout with both patches applied. Node 24.22.3 uses the project's rules setup, game file loader and seeded helper. All boards use queued human moves and direct steps. The local player selector, event-to-cue dispatch, lesson selection, chatter export and layout callbacks run against inert recording objects. Dimensions and head centers are supplied. No rendering, assistive technology, audio, network play, rounds or suites were tested. Pixel fit on a real device and actual speech remain unverified.

Read the project instructions and imports, builder and reviewer guidance, security rules, bug, game design, test and code shape guidance, teaching queue and design, named patches and three earlier checks. Checked the announcement order, hunger calculation, food resolution, banner validity, chatter layout, log and live region, and relevant styles.
