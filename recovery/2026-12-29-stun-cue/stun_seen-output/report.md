# Steering feedback during a stun

If I press down after a crash and then change my mind by pressing straight ahead, can I trust the old down cue to clear even while the old turn is still queued?

Yes for the direction returned by `queuedOf` on the same stun, including its last tick. A recorded cancellation suppresses the queue. With no power armed through recovery the result is null. With a jump or flash armed through recovery it is ahead. This acknowledges the request. A power can still fail and the snake may turn aside. No pixels or play were observed.

## Change and limits

In `render/marks.js` the same power fallback appeared twice. A local `powerAhead` function now holds it once and runs only when needed. This keeps a local cancellation distinct from a missing press and preserves the order of reads. A new local function is created in the viewer's stunned branch. No global is added. The moving branch still stops at the first turn unlike the drawn heading, even if that turn points into the neck. The step logic may skip a neck turn, so the cue does not promise a destination.

The baseline lists 18 branches in 14 lines for `queuedOf`. Counting the local function separately by hand gives 14 in the outer function and 2 in the helper. The baseline stays untouched. No gate was run. No bug was established. The patch is a local candidate only. All holds remain.

## Evidence

Node 24.22.3 passed the same 23 synthetic assertions on base 626653aed2edf3842c4e19ae5f5fdf1189582b7c and the patch. They covered viewer identity, missing state, drawn and heard directions, neck rejection, press expiry, crash, cancellation, power boundaries and short circuits. Only isolated declarations ran with made-up records, a direct lookup and identity coordinate wrapping. No board edge, engine, renderer, online or suite result is claimed. The scoped diff and reverse patch checks passed.

Run from the scratch checkout with the check beside it in the output folder.

```sh
{ sed -n '49,57p' render/lead.js; sed -n '205,250{ /^function queuedOf(s, a)/,/^}/p; /^const pressSeen = /,/^}/p; }' render/marks.js; } | node ../stun_seen-output/check.mjs
```

## Readings taken

The brief sets the scope. I read AGENTS and its imports, other-builders, SECURITY, bugs, cleaning, tests, test-writing and code-shape. Design sections 03, 40, 41 and 42 cover the cue, power failure, crash and steering. I checked the specified marks, lead and step passages, steering constants and the two queuedOf baseline references. The helper only decides a fallback direction. Power mark choice and steering rules stay where they are.
