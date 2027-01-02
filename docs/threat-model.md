# The threat model: Barkstreet Snakes

What this game adds to the floor's threat model (`core/floor/threat-model.md`), which is part of it; a security review
reads both. Rules cited: `SECURITY.md`'s, whose numbers are the floor's.

- **Who, besides:** anyone who joins an online game with a room code, or sends a shared record or a link.
- **Players:** their browsers and their saved records: code run in a browser (`SECURITY.md`, rules 5 to 7), records
  wiped or forged, or an online game stalled or taken over (`SECURITY.md`, rules 5 and 7).
- **The ways in, besides:** online peers' messages, notes on the public relays that introduce them, shared records, URL
  parameters and room codes (`SECURITY.md`, rule 5).
- **What the relays see:** which of 4,096 topics a room uses, and handshakes that say nothing of its code; the
  browsers' addresses go only inside notes sealed with the key the handshake agreed. Nothing seen there can be
  searched offline for the code: one who tries codes gets one guess a try against the room itself, which answers one
  newcomer a second and leaves the relays after 50 failed guesses, so a code is found one time in about 140 at
  most; one posing as rooms to a joining friend gets eight guesses from that join at most. Someone flooding a room's topic, or answering friends' handshakes as fake rooms, can keep the relays busy or
  make the room leave them, so that friends join through the broker only; friends already in stay. That is all.
- **Lower stakes:** the floor's slowdown or crash from input someone else shaped includes one reached by another player
  online. Cheating against the rivals in a single-player game is not a security matter.

## Submitted code in tests

Game scripts, including `game/input.js`, `game/screen.js` and `version.js`, execute on the page. Rules and service-worker tests also
run game code in Node. Browser test parts run in the Node driver itself. The driver, Chromium (without its own
sandbox on CI) and their output are all untrusted. The launcher in `scripts/isolated.mjs` keeps them away from
the runner account, Git credentials, network, Docker socket, host caches and Actions command files. Only the
launcher controls Docker. A shared kernel remains, so use only disposable VMs without private resources.

The trusted image supplies Chromium. Only its direct root-owned links and fixed snapshot path qualify.
The launcher checks the selected files and parent directories before using the loader. It excludes setuid
helpers and writable or redirected browser files. These checks depend on the image publisher for the actual
contents and licences. They cannot establish the provenance of a replacement installed by root.

Treat the test fonts and notices under `/usr/share` as mutable data. On Linux x64 the launcher pins each
named path component without following links, then reads a bounded candidate from the same regular file
through its kernel descriptor. Metadata alone cannot identify a replacement already present at open.
Only bytes matching the reviewed [image inventory](developing.md#ci-isolation) and installed package
checks enter the image, as read-only data. This exception never applies to programs or libraries.

Before allowing external code to run, independently review the whole diff on the exact base, head and merge
tree, including all workflows, the launcher, host tools and locked inputs. Repeat after any change. A changed
workflow cannot vouch for itself. The tests workflow additionally rejects external changes to host commands,
their configuration, module resolution and the page manifest used by the static crossings check. Static
source readers inspect game scripts as text. A submitted test can report success without checking the intended
behavior. Require independent evidence for that behavior.

Connections uses a temporary STUN responder inside that same container. Only its preflight supplies a socket
factory, once, to the test process. The browser's two exact name mappings do not change the runner or the
container's resolver. The responder handles no player data and accepts no destination from a packet.
See [the input limits](../SECURITY.md). Two source ports show separate sockets, not the identity of the
senders or a successful connection. The real two-window checks remain necessary.

The host fixture imports the reviewed browser driver to check its argument selection with invented values.
It exercises STUN packet handling and cleanup with a fake socket and clock.
It loads no suite, runs no page code and starts no browser or server. Keep the driver free of startup effects.
The external path check protects the driver, fixture and package metadata. The actual driver runs with the
game and browser inside the isolated test.

An interrupted daemon request can finish after cleanup appears complete. An uncertain result fails the job.
Discard the VM even if later checks found nothing. Never reuse a runner after cancellation.
