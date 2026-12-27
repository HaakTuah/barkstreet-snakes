# What a warning remembers

Start from the [nineteen-step comparison](../2026-12-27/sequence/trees.tsv) at `f4f525102196ac99ebc64e1ecf3f7a56341b2896`. The [previous proposal](../2026-12-27-boundaries/LESSONS.md) groups seven fields under one lesson record. The matching test in the [fourth set](../2026-12-27-boundaries/routes.tsv) has 67 lines. Its first new assertion was the second observation overall.

## A choice of tests

[The route table](routes.tsv) gives exact inputs, outputs and sizes for the new test differences. All target tools/lesson-news-test.js. Append the [loss queue test](changes/deferred-loss.patch) to the 67-line proposal to get the 100-line starting point. Each further option appends a different test at that same ending. Select one option at a time. A combined test would need new context, ordering and verification. These are text differences for later consideration. No test was registered.

**A death tick can silence a notice.** The local player died with a loss already detected and a beetle supplied. Only the first-out sound was requested. A second death then produced the riser and a two-survivor notice. The queued loss appeared on the next call before the supplied beetle. Another spawn then produced its flash and notice. All five observations matched. Sending the queue to the parent instead left one loss there and failed exactly the third assertion. This test supplies the detector response. It cannot by itself show that old positions survive.

**A new map on every call can lose both detections.** The [two-board option](changes/previous-land.patch) uses the selected landLost detector from game/banners.js. The pinned file has SHA-256 `ec5c1db56628fa8d9814cc6d948f1cf8f58186b5ab6ba6a8a9d49bc02cebd151`. The two boards have the same actor numbers on different rows. Both first report intact land. In the deliberate control, the old positions existed before announcement but the detector received an empty map. It missed the capital and flag even with holes over their old positions. Assertion two failed. Keeping the map led to a capital notice on each changed board, its own later flag notice and then silence. All five checks passed. This option has its own dictionary, registry, watcher and log.

**Five flashes can conceal a missing notice.** In the [second storm option](changes/next-storm.patch) the first bolt, another bolt, rain, the start of a new storm and the next bolt each caused a flash. A reset on the parent left the child flag set and lost the final bolt notice. The fourth assertion caught that error. On the proposed record the flag stayed set through rain, cleared when the new storm arrived, then set again. The first and last bolts requested notices. All six checks passed.

## Where the earlier changes fit

[The offsets](offsets.tsv) are signed shifts from the hunk headers for insertion after each stage. The complete lesson test, implementation and references fit from 05. The round and Hall reward pair fits from 06. Inserting both after 08 avoids a later change to the sound patch. At that point the second input-04 reference hunk starts nine lines early and the Hall hunk thirteen lines early. Insertion of the pair just after 06 moves the step-07 round hunk from 394 to 396.

All 14 lesson positions crossed with all 13 reward positions produced the same [eight selected files](selected.tsv) and reversed to their originals. This includes both orders at the 13 common positions. The SHA-256 of the final eight-line list, each lowercase digest followed by two spaces, relative path and LF in path order, was `6d533df88c94950ff08a5e00da4d0c703789e622966e700ea4294092e67dd07c`. The placement check predates the new appended tests. No whole-tree or integration verdict follows.

## What ran

[The stream identities](results.tsv) distinguish the separate exit-one land control from a deliberate rejection caught inside an otherwise successful comparison. The queue and storm comparisons each required their intended rejection before checking the intact selection. Each new controller comparison ran only the new observations, using the relevant original selections with supplied inputs and inert outputs. No full extended test file ran. No real display, weather generation, game progression, browser focus, time or delivered sound is established.
