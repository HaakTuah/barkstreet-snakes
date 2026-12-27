# Which files are part of a suite?

At main 626653ae, six suites select **92 distinct test parts** by folder. The patterns in checks/shape.json:4 identify all six launchers and none of the 92 parts. A file may supply only shared setup or a summary and still be part of the assembled test.

| Folder in tools | Launcher in tools | Parts | Selection |
| --- | --- | ---: | --- |
| chatter | chatter-test.js:49 | 7 | Shared VM |
| rules | rules-test.js:13 | 39 | Shared VM |
| input | input-test.js:60,223 | 7 | Shared async body |
| layout | layout-test.js:115,122–154 | 17 | Shared async body with a job filter |
| render | render-test.js:100,158 | 14 | Shared async body |
| ui | ui-test.js:55,207 | 8 | Shared async body |

scripts/test.sh:8,12,17–21,33 takes named suites or its default list. tools/parts.js:14–23,34–35 sorts the immediate children ending in .js. It runs each selected script in the shared context or joins them into a single async body. Numbering is a sorting convention. Rules has two files starting with 20 and two with 33, all selected.

## Layout selection

Without a job, layout takes every file. The shell driver requests five jobs. Each takes 00, 01, 02 and 99. Additional file prefixes in each job follow tools/layout-test.js:122.

| Job | Additional prefixes |
| --- | --- |
| 1 | 03 first share, 07, 09 |
| 2 | 03 second share, 05, 13, 15 |
| 3 | 06 first share, 10 |
| 4 | 06 second share, 11, 12 |
| 5 | 04, 08, 14 |

The two split files appear in both corresponding bodies. The share helper slices lists of screens with floor-based boundaries at layout-test.js:137–142. The callers are layout/03-devices.js:1 and layout/06-one-screen.js:9,22,27. The five jobs select 35 file occurrences across 17 paths. This count says nothing about completed assertions.

## Where the boundary falls

Direct membership follows the six folder selectors. Requiring a helper from a test does not turn the helper into a suite part. In particular, tools/rules/36-standing.js:3,60 imports the simulator and a snapshot helper. tools/simulate.js:98–101 separately joins eight files under tools/sim. Those files also support simulation outside tests. There is no evidence here for treating all of tools as tests.

Six immediate-child globs of the form `:(glob)tools/rules/*.js`, one per table row, would match the 92 paths and none of the other compared files. This is a membership comparison only. Different treatment of these files in shape checks, including test-specific checks, would need separate assessment.
