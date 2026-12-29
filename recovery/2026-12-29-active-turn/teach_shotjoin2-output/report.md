# Teaching the shot without prompting a fatal dash

Entry 4, step 3. All holds remain. This is a complete replacement for the first joined patch. Apply fix.patch once to a42426df4c846b70c6fe1bff4bc7e5190269673e. Only game/lessons.js changes. The resulting tree is d313405a80f4878a438e2eebd39a642a70a44af2.

## Decisions and evidence

The independent challenge reproduced all three problems on the first joined tree. Its positive mode and the new check both failed on the lost stamina lesson before the fix.

- The routine key waits while the snake carries a mushroom or the warning or aiming lesson needs a turn. Neither the bite nor the next tick spends the key. A blanket flight restriction also hid a later key in the golden refill control. I removed it after checking that the control still had a flight in progress. Eligibility here uses current events and the mouthful. It does not predict whether a dash is safe.
- At (23,0), Down and a jump land alive at (23,2). Crawling and dashing both kill the snake at three. The key stays unspent through landing whether the bite happened here or one cell earlier, hungry or fed. With 4,000 banked at setup a dash is already affordable at landing. After the launch meal the key reaches the player and a plain dash works, to (23,10) or (23,11).
- Once the shot is committed, a fresh power or injury can release the reading for the first warning at three, a new exhaustion lesson or a new refusal. With no competing explanation the line keeps its reading time. On the launch dash to (18,12), a player already warned about crashing gets the shared stamina rule, then the actual refusal at (19,12). Otherwise they get the warning about crashing. Up lives and jumping dies. With stamina already learned, only a new refusal interrupts. With both learned the same shot line stays.
- At wake, a full queue is still correctable only if the last queued direction turns across the previous direction. For one entry that previous direction comes from the neck, using moved from the input code. At (11,0), queued Right was straight despite facing Up. Late Down or Left cannot change the shot from (12,0). The lesson neither logs nor counts. Down while stunned sends the shot from (11,1) and reduces seven to three. In that control the queued turn also takes the last bubble space. A different board confirms the ordinary one-turn correction is offered and hits.
- On the reply board hunger at three still beats a shot received on a refused dash. Down then Left on the launch deadline collects food at (21,11) while the reply hits. Up starves. Gold restores the jump. The ordinary meal saves the player without restoring the jump.

## Verification

Passed with Node 24.22.3 from the patched checkout, alongside syntax, whitespace and application to the specified index.

    node ../teach_shotjoin2-output/check.mjs
    node ../teach_shottrial-output/check.mjs --fixed
    node ../teach_shotjoin-output/check.mjs
    node ../teach_spit2-output/check.mjs
    node ../teach_rations2-output/check.mjs
    node ../teach_foodread-output/check.mjs --fixed
    node ../teach_rests2-output/control.mjs --fixed
    node ../teach_rests2-output/control.mjs --fixed --reachable

The two controls assume opposite answers for ring reach. The new check adapts the independent challenge, adding immediate placement checks, the later successful dash and the known-rule controls. Prior artifacts remain intact. The earlier rests2 check still expects silence over a preexisting bank where the new rule teaches aiming and uses no bank count. The earlier bite and ordinary hunger checks assumed banners. The first aim challenge asserts former defects. I did not rerun those superseded expectations. The inherited refill banner can still coincide with shield speech and lacks a personal log entry when it does.

Fixed human actions on synthetic boards with inert receivers only. No live game, display, browser, storage, audio, network play, AI decisions, measurements, studies, project suites or gates. No conclusions about human reactions or rendered geometry. No coach, guide, engine, leaf or extra dependency changes.

Readings taken include the original AGENTS and imports, builder, privacy, security, bug, game, tests, shape, text, teaching, handoff and powers readings. For this revision I read the independent challenge and check, then checked the named lesson, input, game, voice and control passages. No helper agent.
