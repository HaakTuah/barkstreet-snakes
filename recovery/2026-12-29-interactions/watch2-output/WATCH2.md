# Keep watching with overlapping pointers

Proposal for #783 / #843 on `626653aed2edf3842c4e19ae5f5fdf1189582b7c`. Apply `watch2.patch` directly to main.

The first proposal kept only the latest button press. In the independent probes a mouse went
down on **Keep watching** at 3300 ms. The final appeared at 3600. A touch at 3900 ended at 3950,
either cancelled or suppressed. Releasing the original mouse at 4200 still started a rivals board.
The new proposal retained the final in both cases. A fresh mouse action worked immediately.

| Offline Node 24.22.3 checks | Pass | Fail | Skipped |
| --- | ---: | ---: | ---: |
| Main | 15 | 17 | 0 |
| First proposal | 20 | 12 | 0 |
| Revised proposal | 32 | 0 | 0 |

`contacts.mjs` extends the unchanged 16-case `watch.mjs`. The failures above include synthetic
ordering and identity checks. Separately, the original `probes.mjs` with `watch.mjs` passed 20/20
on the first proposal. It asserts the observed restarts, so those two assertions failed on the
revision (18/20). The original evidence and its hashes are unchanged.

## Scope and limits

Only the implicit secondary action after round end gets the extra guard. It waits for the final.
A numbered primary press belongs to its card through release, including a left mouse button changed
during a chord. Cancellation and an off-button lift drop the press. Each device kind keeps one
release for its next click, consumed even when settling blocks it. Identified clicks must match.
Detail-zero activations keep their own route, including focused Enter and the touch handler's
accepted tap. The normal touch suppression, explicit actions and pause logic are unchanged.

A click lacking both ID and type is indistinguishable from another legacy mouse click.
It can use only the mouse record. An ID-less press in the original traces uses its kind directly.
An untyped pen click may therefore be refused. One slot per kind assumes ordinary release-then-click
order. A second release of the same kind can displace the first. Arbitrarily reordered or missing
events cannot be matched reliably. No native delivery, focus, capture, storage or multiplayer claims.
Next verify physical press, cancellation, touch and release order when browser work is available.

## Reproduce

From a clean checkout at the revision above, set `first` to the original proof directory and
`second` to this directory. Run the commands individually. The first two test runs should exit 1.

```sh
git rev-parse HEAD
git status --short
cat "$first/watch.mjs" "$second/contacts.mjs" | node --input-type=module
git apply "$first/watch.patch"
cat "$first/watch.mjs" "$second/contacts.mjs" | node --input-type=module
git apply --reverse "$first/watch.patch"
git apply --check "$second/watch2.patch"
git apply "$second/watch2.patch"
cat "$first/watch.mjs" "$second/contacts.mjs" | node --input-type=module
node --check game/input.js
git diff --check
git apply --reverse "$second/watch2.patch"
git diff --exit-code
```
