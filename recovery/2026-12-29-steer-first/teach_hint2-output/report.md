# Steering hint and local speech

This standalone replacement for the first steering patch applies to tree 5df0c900a0bf6ad6e1f0d843f080fbc36da3d9cd after the four supplied patches on 626653aed2edf3842c4e19ae5f5fdf1189582b7c. The changes are confined to chatter/talk.js, game/core.js, game/toasts.js and game/hud.js.

## Cause and correction

Before placement a new rival had no transform for the HUD to read. In the 360 px example the rival appeared at (171,40) and the hint at (147,35), overlapping by 80 × 15 px. The hint only moved to x=4 on the next frame. The earlier isolated notice check used a stand-in for steering.

The controller passes toastFade.placeNotices through the existing fifth layout argument. A settled rectangle remains accepted. Without a live lesson, including a paused, invalidated or just-expired one, chatter places rivals before the hint and banner. With a live lesson, the hint and banner settle first. The hint remains reserved for the lesson and rivals, including a final visibility check after gliding. Hidden transforms cannot influence the steering hint. Empty and zero-size frames still run the controller function once. The near-head fade was moved unchanged into a helper. The frame and layout functions both shrink. No new exported name or per-frame geometry read was added.

## Global name

The first proposal declared placeNotices at the top level. The lead reported that the existing structure check rejects that additional name. This replacement attaches the same callback to toastFade. The callback and its call site are the only code changes relative to the first proposal. The isolated recorder now also checks that placeNotices is absent from its global object. This assertion failed on the first proposal and passed with the replacement. No baseline was edited.

## Evidence

From the scratch checkout run `node ../teach_hint2-output/check.mjs` under Node 24.22.3. The first-rival assertion failed before the correction with x=147 instead of 4. The supplied steering reproduction independently confirmed the overlap. After correction the new check passed the first rival at x=4 for the hint, active lesson and new rival clearance, direct hint rectangles, no space and recovery, hidden transforms, validity loss, exact expiry, pause and wake, same-frame banner relocation, empty and zero-size frames. It counts notice placements and verifies stable width reads after the existing separate chatter and HUD caches have each seen a bubble. The first draft of the cache assertion took its baseline before the HUD had seen the first visible transform. The final check includes that first HUD pass before comparing unchanged frames. Git whitespace and forward index and reverse working-copy applicability checks passed.

The recorder uses isolated production layout, HUD, banner, player and frame statements with inert objects and fixed inputs. It does not establish browser appearance, font metrics, frequency or real-play behavior. No suite or gate ran. All holds remain.

## Readings taken

Project and imported builder instructions, security, other builders, tools, bugs, testing and code shape, relevant game design, teaching queue and design 30, the named steering and voice checks and findings, layout and lesson code, frame and round passages, notice, hint and bubble display rules and tuning. This addresses the steering regression only. Lesson eligibility, wording and delivery policy remain as supplied.
