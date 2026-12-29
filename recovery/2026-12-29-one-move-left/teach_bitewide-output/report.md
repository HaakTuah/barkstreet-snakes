# Teaching entry 4, step 3 · Eating after the spit in the larger trial

Green can now say “At 3, I must eat once I’ve spat.” even after saying “At 3, I need food now.” in the same hunger episode. All holds remain.

## Why

“Now” stops fitting when Green swallows a mushroom. The larger trial correctly retired the line but used its receipt to skip the full-mouth explanation too. This matters before the last turn. The engine frees the mouth before movement and checks starvation after eating, so the spit move itself can save Green.

The increment touches only game/lessons.js. The hunger episode records the full-mouth explanation on first visible placement. One test for which words are still due serves the last-life, urgency, reservation and flight paths. An unseen offer retires on release. A seen explanation can finish without another “now”. Neither creates a second alarm or a device receipt. The combined fire warning still takes priority. No new globals, words, time settings, rules, controls, crash or death changes. The changed functions fit the shape marks by inspection.

## Evidence

On Node 24.22.3 run node ../teach_bitewide-output/check.mjs from the candidate checkout, beside the openmeal fixture. It uses the signalmeal opening setup with Records in memory, Chatter on, inert recipients and real keyboard and touch listeners. Four human seats start from seed 7, normal season. Blocking uses a synthetic rectangle.

* Eight of the 16 mealjudge routes failed before the fix. The full-mouth entry was missing when the plain line had shown. All 16 now pass. Each control covers a clear opening or first space on 92, 93 or 102, each with two endings.
* Green dashes on 1, crashes on 71 and swallows on 93. With a second dash on 96, Up on 102 eats the apple at (15,16) on the spit move and saves Green. Without it, Green crosses the apple while full on 101 and starves on 102. Both paths keep the first crash banner. They clear the warning on the last move.
* Six additional release cases failed before the fix and pass now. A dash on 86 instead brings the spit forward to 101 without a meal. Blocking the explanation through 100 gives no stale advice. A first view on 100 or an interrupted view from 92 gives one log entry and one live announcement through release. Green starves on 102.
* All 22 cases check one hunger alarm and the expected log and learning receipts. The larger trial also teaches stamina and ordinary hunger when visible. It keeps those receipts separate.
* Unchanged checks passed for feedcopy (8 paired paths), growcopy --fixed (24 paired paths), rivalspace --meal (both controls and seats), and signalmeal (20 openings). The copy checks use ordinary offline tick and apply only.

Pinned main 626653aed2edf3842c4e19ae5f5fdf1189582b7c plus signalmeal whole.patch gave b8e95c58c67a433fa028d4f3297c2f4a1f3de648. The feedcopy increment gave 0cbed0b3c053d830f2f49268d1ccdf9c039e6333. Apply fix.patch there or the twelve-path whole.patch on pinned main. Both reproduce 83cb5e5390cbd1c42d1825dadfb1ce32316043b6 after reverse and reapplication. Scoped whitespace, index and working copy checks and JavaScript syntax passed.

## Readings taken

Design 30 gives a fresh consequence its own turn and counts only a visible line. Designs 04 and 40 and the engine order support “once I’ve spat” through release. Checked the hunger gates and related controller and Chatter references, the mealjudge challenge and routes, changebite increment and release cases, signalmeal setup and openmeal adapter. Read AGENTS and imports, other builders, builder and reviewer guidance, both review guides, security and input, bugs, game design, tests and code shape, the teaching entry and handoff, voice and copy and the relevant teaching, hunger and mushroom sections.

This is focused delivery evidence only. No live game, device, browser, rendering, audio output, real storage, network play, AI decisions, studies, timing tests, dependencies, suites, gates, commits or publication.
