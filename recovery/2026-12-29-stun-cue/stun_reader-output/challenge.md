# Steering after a crash

**No blocking difference found in the proposed helper.** Node 24.22.3 passed all 13 fixed direction checks on both main at `626653aed2edf3842c4e19ae5f5fdf1189582b7c` and the candidate. The patch’s old lines matched the source. The replay used isolated declarations, a synthetic lookup and a modulo-24 wrap. No renderer, game, suite or gate ran. All holds remain.

- At (0, 7), with the neck at (23, 7), facing north and drawn east, pressing south followed by west kept south. The reverse of the crash facing is legal here. West reaches the neck across the wrap.
- On tick 39 with stun ending at 39, pressing north over a queued turn cleared the cue. A flash armed through 39 returned north. Adding a jump kept north. A later south press beat both. After cancellation, a deliberately retained south queue returned south at 40, when the moving rules take over. An empty queue then gave no cue.
- **Conditional viewer caveat in both versions.** A different viewer querying the old snake got null. Switching to a new record matching the new viewer with the same expiry and no reset reused the old south press over its east queue. Calling `pressed(null)` restored east. The local record at `render/marks.js` lines 225–239 carries no viewer ID. Whether such a switch can occur without a reset lies outside these reads. This limits claims about viewer isolation without establishing a defect in play.

The direction acknowledges input. In motion a queue of west then south in this setup gave no cue because the first differing direction met the neck. The player loop in `engine/step.js` lines 78–86 can skip a neck move and take the next. At expiry `drawPress` still admits equality, while `predict` at `render/lead.js` line 87 only holds a living snake for a later expiry. Design 40 also allows an unsuccessful power and an automatic turn. Neither direction nor mark promises movement.

The property probe counted the same reads of the snake record in both versions. It observed one for a different viewer, three for a local turn, five for the queued fallback, seven for cancellation without power and six for a jump that bypasses flash. The candidate evaluates one extra arrow function expression per stunned viewer call, even for a local turn. Heap allocation and speed are unknown. This trades duplicate fallback text for a local helper. The existing shape baseline lists 18 branches for `queuedOf`. No new shape result is claimed.

## Scope and replay

Read AGENTS and imports, other-builders, reviewer and both review guides, SECURITY, bugs, cleaning, tests, test-writing, code-shape, relevant design passages in 03, 40, 41 and 42, the named marks, lead, step and tuning excerpts, queuedOf baseline entries, and the candidate report, patch and check. From the isolated main checkout, feed the original or replacement hunk directly to the independent check.

```bash
set -eo pipefail
review_cue() {
  sed -n '49,57p' render/lead.js
  sed -n '205p' render/marks.js
  if test "$1" = base; then
    sed -n '206,212p' render/marks.js
  else
    sed -n '/^@@ -206,7 +206,9 @@/,$ { /^[-@]/d; s/^.//p; }' ../stun_seen-output/fix.patch
  fi
  sed -n '213,218p;225,240p' render/marks.js
}
for version in base candidate; do
  printf '%s ' "$version"
  review_cue "$version" | node ../stun_reader-output/check.mjs
done
```
