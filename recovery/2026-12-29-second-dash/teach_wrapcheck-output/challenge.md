# Golden mushroom delivery review

Stance: adversarial.
Score: 7/10 for direct integration. Hold until the receipt and priority contracts are explicit.

## Findings

**Blocking. A canceled line can still display.** In `wrap.js` 20–25 and 30–42, the callback tests the live effect, which may outlast the selection. In `memory.js` 33–42, the new receipt also needs the actual current selection. The old call passing a Boolean in that slot never records a sighting. In the unguarded probe the canceled pickup appears once and spends nothing. Checking after display is too late to prevent the wrong words or log entry.

Use `check.mjs` 63–96 as an isolated bridge. In the source, give teach a ready callback. Put `still: () => visible ? still() : ready()` on its options and guard shown before flipping visible. Supply `ready = () => receipt.ready(state, player(), selected)`. Keep the candidate's own still unchanged because ready calls it. At first visible placement call `state = receipt.shown(state, player(), selected)` synchronously, then release the matching selection. Subsequent checks use live relevance alone. Never discard that relevance on a pause. Recheck on the first running layout.

Rule: docs/design/30-teaching-by-showing.md, Your snake's voice, How long.
Job: asked.

**Blocking. Replacing a blocked receipt with the same chatter key can lose the warning.** Under the delivery report's same-key confirmation contract, a repeated request may succeed without installing new callbacks. In `check.mjs` 112–115 the canceled callback correctly refuses to show, yet the fresh request is stranded. Retain a valid pending selection across retries. When cancellation is necessary, clear the old delivery before reusing that key or distinguish the delivery attempt from the stable memory event. On rejection leave the prior valid selection intact. Preserve the pickup candidate across eventless ticks, since `wrap.js` 14 only creates it on the eat tick. Reoffer an unplaced candidate against current memory after another line lands.

Job: unforeseen.

**Blocking. A delayed inventory report can use the whole warning window.** In `check.mjs` 177–221 a leaf total becomes eligible before the warning. Giving it the blocked warning's slot with 1.8 s left can leave no warning by expiry. Prioritize a pending or active wrap warning over delayed inventory and routine advice. A fresh unrelated pickup also has a longer useful life if its held count stays true. I would defer that pickup through the warning and revalidate its count. A fresh golden mushroom instead changes the deadline and retires the warning immediately. After first placement a new warning offer returns null, so retain the active line's priority independently until it ceases to hold.

A genuine last move to eat at three takes priority. In `check.mjs` 223 onward the warning resumes eligibility after the danger clears with 1.4 s left. If danger lasts through expiry, the single line cannot show both. A warning that already appeared before another emergency took over is spent. No claim that every warning gets a full reading hold is possible. Keep the existing edge cue.

Rule: docs/design/40-powers-and-moves.md, The wrap.
Job: asked.

**Nonblocking wording concern.** The pickup is a truthful rounded snapshot through an extension or cap. Its wording reads like a report. Consider “My wrap reached about 12s.” For the short warning, “My edges are coming back.” names the danger more directly than “My wrap’s ending.” Both warnings have a requested reading hold longer than the designed two-second window. Keep onset and expiry tied to the live rule. Avoid a fixed countdown on delayed display.

Job: unforeseen.

## Evidence and limits

Node 24.22.3, `node check.mjs`, passed the reproduction assertions and guarded cases. Actual wrap, line and revised memory handoffs ran with tuning, synthetic local and guest identities, hand-set game times and an inert delivery recorder following the report. Checked rival, spectator, death, autopilot, blocked and refused placement, cancellation, pause, resumed calls, replacement, old game, 12 s pickup, 20 s cap, 14 s extension, same-deadline different rules, exact warning and expiry boundaries, overlap and fresh statuses with two prior rounds. Keep the revised memory's uncapped status interpretation per design 30, Lessons. The earlier wrap test's two-round cutoff and old shown signature no longer apply.

Reviewed project instructions and imports, builder and reviewer guidance, privacy and security, bug, testing, shape and teaching guidance, queue entry and spec, designs 30 and 40, local player and announcement, lessons, allowed wrap references, tuning and chatter passages, wrap proposal and check, revised memory and report, line table, recall challenge and revised delivery report. The adapter simulates selection and placement. Actual integration, readability and delivery remain unverified. No project changes or additional work initiated. All holds remain.
