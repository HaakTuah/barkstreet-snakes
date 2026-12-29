# Independent check of late arrivals after the round data move

High confidence in this adaptation for the board selection hazard. No change in behavior found. I compared the adapted diff and both evidence files with `game/friends.js` at `0eb761c175dc26f2149529c333bbb2c4c8831304`.

The host still binds `fromFriend` at line 132. The declaration selector spans 175–225 before and 175–234 after. The helper gets the disambiguated name and closes over the sender id. After scores and the notice, the guard still tests countdown first and running only if needed. Only those two states reach the single board lookup. The snapshot reads the board again and uses the stored humans, rivals line, round id and chosen flag in that order. Running is checked again after sending.

The original start path at 275–288 stores the seated roster before any later admission. Appending a lobby player leaves that roster unchanged. The receiving path at 391–399 still finds a seated peer by index and chooses spectator text for an absent peer. Neither path changed. The earlier main-only patch uses different fields and lacks the fifth argument.

The supplied eight cases check the isolated tail (203–209 before, 207–212 after), including both flag values. They miss the call site and use one fixed board, an empty roster and a numeric id. Alone they cannot exclude an early board capture or prove which peer is seated.

On Node 24.22.3, `board.mjs` passed on both complete declarations. Feed the specified source on stdin and the adapted patch as argument 1. A synthetic notification switches between two local boards with different rosters and flags to expose stale reads. The trace checks the resolved name, lookup and send order, method bindings, five argument identities and the distinction between a seated peer and a newly admitted spectator. This switch is a test device. Guest selection was checked against source and stand-in data only. No gameplay, transport, project suites or formal clearance. All holds remain.
