# Security

The floor's rules hold here whole: `core/floor/security.md` and `core/floor/topics/`. This file adds, under the
floor's numbers, what only this game has and what the floor leaves to it; who might attack it is
`docs/threat-model.md`, with the floor's.

## What this game adds

3. **The protected files,** besides those the floor names:
   - **what runs by itself or with credentials:** `scripts/cloud-setup.sh`, `docs/pr-pictures.md` (the pushes of PR
     pictures) and `tools/versions.json`, which the monthly versions workflow reads before it opens issues;
   - **the rule files:** `docs/review-guidelines.md`, `docs/slop-bar.md` and `docs/threat-model.md`;
   - **the checks on the work:** the configs of the core's copies, reading-size and licence checks
     (`checks/copies.json`, `tools/copies-baseline.json`, `checks/sizes.json` and `checks/licences.json`), the licence
     audit (`tools/licences.json`), this game's own part of the licence check and its test (`tools/licences.js`,
     `tools/licences-test.js`), and `tools/.npmrc` and `checks/mutation/.npmrc`, which keep install scripts off.
5. **Untrusted input, and its checks:**
   - **Notes on the public relays** (`net-relays.js`): anyone can post under a room's topic (one in 4,096 codes share
     it). A note is kept only in its exact shape (a handshake's point on the curve, ids of our own alphabet and length,
     a sealed box) and fresh; a session description only if it opens with the key the handshake (SPAKE2) agreed, and
     is of bounded length. A room takes one new handshake a second, eight at once, and leaves the relays after 50
     failed guesses (offers that don't open), friends already in staying; a point that unblinds to nothing is answered
     like any other, so that silence says nothing. A joining friend shakes hands with four rooms at most and agrees
     eight keys at most, each room once anew. A relay's own message is read only as Nostr's `EVENT` for our
     subscription, its size capped. Limits: 16,000 characters a note and 32,000 a relay's message, 12,000 a sealed
     session description, a point of 66 and an id of 16; eight friends shaking hands at once, 50 failed guesses, four
     rooms and eight keys a friend, 200 notes remembered; 60 s fresh, one new handshake a second, 6 s to reach a relay;
     hostile tests: `tools/net-test.js`.
   - **Online peers** (PeerJS, `net.js`, `net-relays.js` and `online.js`): anyone with a room code. Their checks: each
     message's pinned shape (`tools/online-test.js`, `tools/protocol-shapes.json`); names through the one cleaner
     (`SnakeRecords.cleanName`), save the host's lobby names on a guest, which are not capped yet (#818); a colour,
     kind or id one of the game's own values; caps on counts and lengths, so nothing a peer sends stalls the host's
     tick; a hello of any version but the host's refused, with words to reload both pages. Limits: 65,536 characters a
     message through the relays, none of our own through PeerJS (its channel holds it); a friend's name in a hello of
     16 characters, before the seat's number the host adds to tell two alike apart, an owner of 40, a line of chatter
     of 200; eight connections and four people a room, 512 portals a tick; a friend let in within 5 s, gone after 20 s unheard, a host after 8 s, a round trip
     counted only between 0 and 5 s; the newest version a host knows, version 32 (`VERSION` in `online.js`, which
     `tools/online-test.js` holds this to); hostile tests: `tools/online-test.js` and `tools/net-test.js`.
   - **Shared records and Halls of Fame** (`records.js`): what friends send is cleaned (`cleanShared`) before it is
     stored or shown. Limits: ten rows a friend and 40 a message on import; a name of 16 characters, an id, owner or
     round of 40, a colour of `#rrggbb`; a place of 1 to 4, 0 to 9,999 eaten, 0 to 3,600,000 ms survived, a date no
     more than a day ahead; none in time, since nothing waits on them; hostile tests: `tools/records-test.js`.
   - **Pages check results** (`scripts/pages-green.mjs`): GitHub reports jobs from other events and apps on the
     same commit. Only this repository's push workflows and their own GitHub Actions jobs can supply the required
     passes. Limits: 8 MiB and 15 seconds per response, 999 runs and 999 checks, 100 commit statuses, 240 API
     requests or 30 minutes waiting, 32 requests per push attempt. Hostile tests: `tools/pages-green-test.mjs`.
   - **Changed paths and workflow pins** (`scripts/isolated.mjs`). The selector reads NUL-delimited changes and
     compares workflow blobs for pin-only edits. A failed Git read stops selection. Limits: 20,000 changes, 512
     UTF-16 code units per path, 8 MiB and 30 seconds per Git read in the selector, 5 minutes for the changes job.
     Hostile tests: `tools/isolation-test.mjs`.
   - **Submitted test tree** (`scripts/isolated.mjs`). Only tracked regular files at safe relative paths enter
     the snapshot. The launcher checks blob headers, lengths and object IDs. Limits: 10,000 files, 512 UTF-16
     code units per path, 48 MiB of file data in total, 4 MiB for the listing and 50 MiB for the batch response.
     Each Git call has 30 seconds within the job's 18-minute test budget. Hostile tests: `tools/isolation-test.mjs`.
   - **Test fonts and notices** (`scripts/isolated.mjs`). The launcher verifies the file, package and pinned
     digest before use. Limits: 12 Liberation fonts up to 1 MiB each, 1 emoji font up to 16 MiB and 2 notices up
     to 128 KiB each, within the 18-minute test budget. Hostile tests: `tools/isolation-test.mjs`.
   - **Isolated test results** (`scripts/isolated.mjs`). A passing exit needs a suite-specific completion marker
     and confirmed cleanup. The host prints only checked fields. Limits: 2 MiB per output stream per call within
     the 18-minute test budget. Each simulation needs 1 fingerprint from 0 through 1,000,000,006 and a final
     verdict. The workflow compares 3 pairs. Hostile tests: `tools/isolation-test.mjs`.
   - **Isolated failure diagnostics** (`scripts/isolated.mjs`). Only an ordinary exit 1 can yield a fixed hint,
     which never changes the failure. Limits: 128 KiB per stream, 256 stdout lines, 32 stack frames, 89 Controls
     checks or 4 Connections milestones, within the same 18-minute test budget. Hostile tests: `tools/isolation-test.mjs`.
   - **STUN in the isolated Connections test** (`scripts/isolated.mjs`): the test accepts only bare IPv4 Binding
     requests on loopback and replies only to the sender. Limits: 20 bytes per request, 32 per reply, 256 requests
     in 180 seconds, 3 seconds to confirm closure. Source ports 1024 to 65535 except the test's own 19302.
     Hostile tests: `tools/isolation-test.mjs`.
   - **URL parameters and room codes:** cleaned to their own alphabet and length (`cleanCode`); `?acts=` taken only as
     three rising times, `?way=` only as one of its two words. Limits: a code of 5 characters of 31; three times for
     `?acts=`; none in time, since a link holds no clock; hostile tests: `tools/online-test.js` and
     `tools/rules/29-woodpecker-acts.js`.
6. **Where markup is built:** `innerHTML` and the HUD's markup (`game/hud.js`, `game/cards.js`), each escaping.
7. **What runs in players' browsers:**
   - **The third-party script:** PeerJS, from cdnjs, with its SRI hash (`PEERJS_SRI` in `net.js`); a new external
     script needs the same, or it does not go in.
   - **The content security policy** (the meta at the top of `index.html`; GitHub Pages sends no headers): the page runs
     code only from this site, its own inline scripts by their hashes and PeerJS's pinned file, and loads from or
     connects over the web only to this site, PeerJS's broker and the Nostr relays `net-relays.js` names, each one
     exact host on a line of its own:
     - `wss://relay.damus.io`
     - `wss://nos.lol`
     - `wss://relay.primal.net`
     - `wss://relay.nsec.app`
     - `wss://nostr.mom`

     The relays carry only handshakes and sealed notes, and nothing they send runs: the curve, the signing and the
     handshake are `net-relays.js`'s own code, on the browser's own crypto, with no script from them or anyone else. What a policy cannot govern stays
     with the reviews (`core/floor/security.md`, rule 8): WebRTC (the STUN servers `net.js` names, and any server a
     script could name for a connection of its own) and leaving the page (a link or `window.open`). A new version of
     PeerJS changes its address there too; anything new the page must load or reach goes into the policy by name, never
     by a wildcard, and into `tools/csp-test.js`, which pins the policy whole.
   - **The service worker** (`sw.js`): caches only this site's own files, never another origin's responses.
   - **Storage keys** (`snake-*`, `barkbite-muted`, `barkbite-music`) and `net.js`'s `PREFIX` are never renamed
     (players' records and online play depend on them), and hold no secret.
10. **What ships** is the files the live site serves; its notices file is
    [`THIRD-PARTY-NOTICES.txt`](THIRD-PARTY-NOTICES.txt), which the licence check holds every shipped entry's name in.
    The audit of every licence, with which list each is held to, is `tools/licences.json`.
15. **No install scripts:** `ignore-scripts` in `tools/.npmrc` and `checks/mutation/.npmrc`, for every install of the
    tools' packages and of the mutation tool's.
17. **Dependabot's package files:** `tools/package.json` and `tools/package-lock.json`, whose every package the
    licence check reads from the lock at each version.

## Reporting a weakness

Through the Security tab, as "Reporting a weakness" in `core/floor/topics/weaknesses.md` says.
