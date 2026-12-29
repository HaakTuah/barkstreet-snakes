# Protocol number in Design 22

On main commit `626653aed2edf3842c4e19ae5f5fdf1189582b7c`, `docs/design/22-play-with-friends-online.md:73` says Protocol 22. The topic number stays 22. The protocol is 32.

- `online.js:99` declares `VERSION = 32` and lists the changes through 32.
- `tools/protocol-shapes.json:2` pins version 32. Line 8 includes the numeric version field in hello.
- `game/friends.js:318` writes `Online.VERSION` in hello and line 177 compares it on receipt.

`protocol.patch` replaces just the numeral on line 73. From the unchanged checkout with outputs beside it, `git apply --check ../hello-output/protocol.patch` succeeded and `git apply --numstat ../hello-output/protocol.patch` reported one insertion and one deletion for this page only. No files in the checkout were changed. No version bump, protocol edit, or pin update.
