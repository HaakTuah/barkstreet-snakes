# Progress

Each lane has its own builder. Claim work with a draft PR as described in `AGENTS.md` and
`core/roles/shared/work-flow.md`. See [the specs](handoff/queue-specs.md) by entry title and
[the archive](archive/progress-done/queue-done.md) for earlier work.

## State

**2y++ step 4 leads the main lane.** Recover and verify the saved studies before continuing 2y++
or Wildcard in 3b. Keep every completed block. See [the hand-off](https://github.com/HaakTuah/barkstreet-snakes/issues/856).
The next 3b++ trial can proceed independently. Entry 4 can start in its own lane alongside polish
and the workshop. Keep the main lane's merge order.

## For the owner

Open [ideas](https://github.com/HaakTuah/barkstreet-snakes/issues?q=is%3Aopen+label%3Aenhancement) (`enhancement`) and
[bugs](https://github.com/HaakTuah/barkstreet-snakes/issues?q=is%3Aopen+label%3Abug) (`bug`), by
`core/roles/shared/inbox.md`.

## The polish lane

See “The polish lane” in the specs and [earlier fixes](archive/progress-done/polish-lane.md).

- #863, teach when to turn and how much tail a crash costs ([PR 878](https://github.com/HaakTuah/barkstreet-snakes/pull/878)).
- #763, make Play usable sooner on a first visit ([PR 885](https://github.com/HaakTuah/barkstreet-snakes/pull/885)).
- #879, keep the room's copy confirmation clear of the buttons on short phones.
- #884, keep the loss number and steering instructions readable on phones.
- #880, keep the cause of a loss and the board visible while inspecting a rival.
- #887, show a returning player a second news item on the same day.

## The workshop lane (splits by meaning, leftovers, the file-by-file review)

See [earlier work](archive/workshop-lane-done.md). Changes to AI, engine rules and online messages
go in the main lane. See the specs for “The file-by-file review” and “The shared core”.

- #829, five census measures ([PR 882](https://github.com/HaakTuah/barkstreet-snakes/pull/882)),
  then one run comparing three strategies for spending powers (when useful, always, never).
  Mark the initial threshold provisional.
- #764, follow the code audit with the cleaning work below.
- #766, the first-player report waits on the owner's decision on #864. Leave the PR untouched.
- #767, trial of a public rule set.
- #768, measure two independent rival entries side by side.
- #769, change probe against the audit baseline.
- #783, step 4. Move the controller's round flags into their own object and turn the event switches
  into tables. Prove each split preserves play. Step 5 stays at 8c.
- #840, three choice records ([PR 883](https://github.com/HaakTuah/barkstreet-snakes/pull/883))
  and a separate security reading.
- #839, judge the choices as if building today. This waits on #840.
- #808, reconcile remaining starter-kit differences against the installed release.
- #813, review the setup hook only.
- #826, align test selection and run timing with the core.
- #827, measure changed lines with the mutation tool.
- #830, set the art direction and a crowded scene for screen checks.
- #831, give the queue milestones and link each spec to its issue.
- #832, bring PR descriptions and review requests into line with the installed checks.
- #833 and #844, one code audit with a fresh challenge and a recorded baseline.
- #834, document the voice preference and saved record versions.
- #837, publish only after all checks pass for the current main commit.
- #838, upkeep of the mutation tool waits on review of the protected file list.
- #842, record the existing debug and performance inputs and limits.

#792 superseded #765. Leave #851 behind the release 11 sync and #771 for later after #783 and #840.

## Online fixes alongside the main lane

- #817, check the whole tick before changing a guest's board.
- #818, apply the existing name limit to the host's lobby list on a guest.

## The queue, in order

### 2y++. The golden flight, followed up (#399 and #401; side lanes now, the last step after part 7)

Resume step 4 from [PR 861](https://github.com/HaakTuah/barkstreet-snakes/pull/861).
The spec “2y++. The golden flight, followed up” sets the condition for a design change.

### 3b++. The spit lands more, and stays a shot you can dodge (#583; after part 7)

Choose a new approach after [the earlier-aim trial](https://github.com/HaakTuah/barkstreet-snakes/pull/865).
Keep the warning and time to dodge. See the 3b++ spec and design 40, “The spit flies along the line”.

### 3b. The rivals who change: Capricious, Copycat and Wildcard (Wildcard's part)

The selective port from `wildcard-shows-its-mix` is in [PR 870](https://github.com/HaakTuah/barkstreet-snakes/pull/870).
Capricious and Copycat: PRs #126 and #142. Spec:
`docs/handoff/queue-specs.md`, "3b. The rivals who change: Capricious, Copycat and Wildcard".

### 3c. A new rival: the Charmer (an AI entry; waits on 3b's Wildcard part)

Spec: `docs/handoff/queue-specs.md`, "3c. A new rival: the Charmer"; his look and his mark on death wait for the
owner's description.

### 3d. A new rival: Barkis & Boot-Snake, one snake with two sides (an AI entry; waits on 3c)

Spec: `docs/handoff/queue-specs.md`, "3d. A new rival: Barkis & Boot-Snake, one snake with two sides".

### 4. The teaching system, steps 2–6 (a lane of its own)

Start with the upright phone in the step 2 spec. Check the current perch against design 32 before
changing it. See “4. The teaching system, steps 2–6” and design 30, “Teaching by showing”.

### 6. Round six C: the woodpecker in three acts

Next is part 4, the food comparison. Follow with skeletons and memorials, then measure 2h again.
Merge each playable step before the next. See “6. Round six C” in the specs.

### 7. Then: local multiplayer (PR D)

As planned: up to 4 players, key sets, gamepads, and local and online play together.

### 8. Near the end: beetles who meet, fight (an engine-rules entry, last but the writing pass)

Spec: `docs/handoff/queue-specs.md`, "8. Near the end: beetles who meet, fight".

### 8b. #595, fed rivals take the apple on the edge row (an AI entry, one at a time; after 8, before the writing pass)

Spec: the issue's text and `docs/handoff/queue-specs.md`, "8b. Fed rivals take the apple on the edge row"; design 39, "A
meal isn't a pin".

### 8c. The cleaning lane's engine and AI step (#783, step 5; one at a time, as engine and AI work)

Spec: #783 and the audit's "Findings and proposals" it names.

### Rival trial

- #787, test Vulture's hover and appetite for beads separately. Trial only.

### 9. At the very end: the writing pass (Fable; after everything else, entry 8 included)

Spec: `docs/handoff/queue-specs.md`, "9. At the very end: the writing pass".
