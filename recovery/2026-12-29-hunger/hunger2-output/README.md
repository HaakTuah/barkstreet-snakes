# Keep each hunger lesson tied to the warning that triggered it

The first candidate rechecked only current warning, life and minimum-length wording. It missed
a short recovery while waiting. Hunger can return with the same wording, letting the pre-meal
banner speak for a second warning that already has its own entry.

## Choose one patch

* `hunger.patch` applies directly to main at 626653aed2edf3842c4e19ae5f5fdf1189582b7c.
  It supersedes the first candidate. Forward and reverse application checks and git diff --check passed.
* `hunger-after-05.patch` is the alternative for the extracted #783 lesson memory module at
  game/lessons.js blob 10f8dd2ebefe6290c2fdddf98300df93f5c48b32. It uses the round record the
  extraction already provides and checks the current round before accepting a pending lesson.
  The VM loaded that exact lesson source before and after adaptation with main's other scripts
  and a test WeakMap for the round record. Full-stack composition and project gates remain separate.

With Node 24.22.3 in a disposable checkout of the stated main base, and this folder beside it,
run one command per step. The first run is expected to exit 1.

```sh
node ../hunger2-output/episodes.mjs
git apply --check ../hunger2-output/hunger.patch
git apply ../hunger2-output/hunger.patch
node ../hunger2-output/episodes.mjs
git diff --check
```

For the extraction use its patch instead. An optional first argument to episodes.mjs selects a
standalone lesson file while leaving all other controller scripts at the checkout version.

## Outcomes

The script reported seven failures and two passing controls on unmodified main and on the
unmodified extracted lesson module. Both proposed versions passed all nine cases.

* Lean season, five segments, 5,900 ms left at game time 6,100 ms. The first warning queued
  behind a five-word banner. An apple at +200 ms supplied 8,400 ms. The test applied growth at
  +400 ms. At +2,600 ms the ratio equaled 1. At +2,700 ms hunger returned. On the base and
  first candidate, the announcer received the old line at +3,740 ms and the new one at +7,480 ms.
  The revision skipped the old item at +3,740 ms and wrote only the fresh line then.
  Sound requests stayed at 0 and +2,700 ms. The independent reader's probe confirmed both
  outcomes on main's first and revised candidates.
* A separate path sampled recovery only at exactly 1. Others hid the player or gave a wrap
  lesson priority on the only recovery observation. In each case the fresh warning can now
  trigger without reviving the old one.
* Changing seats, a synthetic same-seat revival after observed death and a replacement round
  all invalidated the saved predicate. These are controller probes, not online sessions.
* A lean apple in snow and a mushroom left genuine warnings active. Both controls stayed valid.
* The earlier independent five-route script also passed on the revised main patch with the same
  game.rng endpoints, cue requests and ordinary expiry as the first candidate.

## State and limits

The existing warnedHunger field holds a distinct plain object with a seat number during each
warning, and false when reset. Only the lesson code reads this field. The new check clears it
before priority returns in Lessons.announce. The cue itself still takes its normal place after
crash and wrap. The predicate checks identity, current player, life, strict ratio below 1 and
the length requirement for wording specific to three. A genuine return after a recovery hidden
by higher-priority news now gets its previously missed cue. The game stream is independent of
the controller's line selection. No changes to the engine, queue order, slot limits or timers.

New games replace the board and hide the banner. Pausing retains banner options. Guest updates
apply state to existing snake objects. The online serializer explicitly selects fields. Each
fixture checked structured cloning of the game, unchanged initial RNG and identical local tick
serialization before and after the initial cue. No function or snake reference enters the field.
The identity check assumes the in-memory controller used by this game. A wholly unobserved
recovery between two already-hungry snapshots cannot be inferred from an eat event alone.
The predicate can reject a stale entry when the queue considers it. It does not reclaim the slot
early, so a full queue can still drop a later lesson.

Node VM only. The fixture uses production consumption, hunger, lesson and banner logic with
manual state and time, deterministic line picks, a DOM stub and logged writes. No live layout,
audible speech, actual playback, peers, full match, simulation or study was evaluated.
