# Give the placed words their reading time

Teaching entry 4, step 3. All holds remain.

The original underbody trial treated the tail’s departure as the end of a lesson even after the player had seen its first frame. Two quick departures could spend both rounds. I had also encoded that early dismissal as a required result in the carry and tailLeaves examples.

“Only my head can fall in.” describes a lasting rule. The increment in game/lessons.js uses the existing round receipt, set only in the visible placement callback. Before that receipt the snake must still be across the struck patch. Afterwards Chatter can finish the reading. The current game, player and interruption guards still apply. Nothing changes the credit, words, reserved cells, reading time, jump priority, controls or rules.

## Checks

Node 24.22.3. Both node ../teach_stillunder-output/check.mjs --fixed and node ../teach_underbody2-output/check.mjs failed on the starting tree and passed after reapplication. The first is unchanged. The second keeps the original underbody checks except for the early dismissal assumptions in carry and tailLeaves. It checks visible and live words with one receipt after departure, and still requires absence after blocked placement. The old underbody check remains intact and fails at carry’s old absence assertion on this increment.

* With keyboard and touch on the local board and the ordinary offline guest copy, the six-segment tail left on the next step. On clear log the line now remained through the synthetic instant before its requested 3900 ms expiry and ended at expiry. Two rounds counted, the third stayed quiet.
* At five segments there was no strike under the body. At six a blocked first view followed by departure earned nothing. At seven the next clear step still offered a crossing. The delayed first placement counted once and the reading survived departure.
* Immediate and next-turn pocket jumps retained priority. Crash, hunger and a meal banking stamina still interrupted the reading. A separate in-memory check called the round end’s Chatter.clearBubbles(true) with a placed or blocked offer on both inputs. Neither left a bubble, live words or a held lesson.
* The normal index began at 662d0b587b21716bd577977e353b8caab3113b04. Applying fix.patch gave d5b16c78cb822ca4955c67ececad0f1e9dc36223. Reverse applicability, scoped whitespace, working copy agreement and syntax passed.

## Readings taken

Design 30 lines 174–186 separate placement and reading time. Rechecked the stillunder challenge, both original fixtures, the sole round receipt writer, current guards, Chatter’s hide, drop and expiry logic, and the round end call against the earlier project, security, teaching, voice and bridge readings. No helper delegation. Synthetic clock, geometry, inert recipients and in-memory records only. No human reading, device fit or elapsed time measurements, live game, browser, rendering, real storage, audio output, network play, AI decisions, studies, dependencies, suites, gates, commits or publication.
