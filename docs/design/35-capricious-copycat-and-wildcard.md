## Capricious, Copycat and Wildcard

Three rivals change who they are: Capricious by the moment, Copycat by whoever leads, Wildcard by the round. Each is a
clear character with a tell. Capricious (PR #126), Copycat (PR #142) and Wildcard (PR #870) are built as below.
The earlier proposals and measures are in
`docs/archive/design-rivals.md`. Elsewhere: their looks and a costume change (`03-the-snake-as-a-character.md`, "The
rivals' looks", "Copycat in the flag's red", "Copycat's face", "Wildcard's hair" and "A costume change"); the rest of
the cast (`39-the-rivals.md`).

### Capricious: every rival, by turns

- **The deck** (`MOODS` in `ai/moods.js`): it does impressions of every other rival, the 16 others (not Drab, whose
  habits are its undecided self, nor itself), dealt from a shuffled deck so it shows each once before any comes back;
  the top of a fresh deck is never the mood just over. A round's moods rarely get through all 16, so a round shows each
  rival at most once.
- **The moods:** it starts each round undecided for 3.5 to 5.5 s; then each mood lasts 8–15 s, with 1.2 to 2 s of
  dithering in between, undecided again. Undecided, it plays Drab's habits.
- **Short forms** (`MOOD_FORMS`): a rival whose style needs long memory gets the short form of it for the mood's
  length. Sovereign claims a small home and guards it (from radius 4, growing to 5 at most, where its own grows to 7);
  Colonist plants one flag of radius 3 where the mood starts and no more (a pecked one is replanted); Ouroboros coils
  from 7 long, not 10. Each mood starts with its driver's memory empty (`MOOD_MEMORY`), so Metagamer counters whoever
  it watched during the mood, Copycat shadows the leader, Wildcard draws a mix for the mood, and a realm or a flag goes
  when its mood does. The rest play as themselves (Star spends its powers the moment it can).
- **The tell:** for each mood its head wears the rival's face as a costume on its own pink head (`coatOf` in
  `render/looks.js`: Sovereign's crown, Star's mustache, Copycat's ears, Wildcard's pompadour, and so on); doing Star,
  it keeps a round head and wears Star's mustache. Faces that are only eyes (Ghost, Creeper) or cheeks (Gobbler) are
  weak tells, so its name tag's note also says who it is doing ("Doing its best Ghost now.").
- **The impression:** it opens each mood with one of the rival's own `start` lines, marked as an impression
  (`chatter/impressions.js`): `*does its best Sovereign*: “Kneel.”` (a mime's, all stage direction). Copycat echoes it
  in Chinese. Field guide row: "Capricious".
- **Measured by:** while a mood lasts, the rival's trademark shows at a rate near the rival's own, and Capricious stays
  in the band. The simulation's `--signatures` counts each mood's ticks again under the mood's name, and prints each
  impression's trademark beside the rival's own.

### Copycat: copies the winner's play, not just its steering

- **Its model** is whoever leads (the longest snake). It changes model only when another snake leads by 3 or more.
- **It reads every leader by behaviour alone,** rival or person: the AI's view carries no persona, and must not ("The
  rivals never treat a person differently"). Over the ticks it has watched (each at the moment it noticed it, as it
  saw it: `late` in `aiView()`), each snake's eight traits: moves per turn, coiling, riding tails, distance from
  heads, heads near, growth, jumps and flashes, and how far it strays (`watchStyles`, `traitsOf` in `ai/moods.js`).
  The style is the nearest of twelve rivals' own (`styleOf`, `STYLES`, measured by `tools/dev/copycat-styles.js`),
  after 60 ticks watched (`STYLE_MIN`). So a person is copied as Mason if they run long and straight, as Gobbler if
  they eat a lot and go near heads, and so on.
- **Not styles:** Capricious, Copycat and Wildcard (mixes of others); Mute and Metagamer, which play like Sniper and
  Drab from outside; Colonist, whose mark is its flags.
- **It takes the style's habits:** its weights (the short forms of `MOOD_FORMS`, as Capricious's) and its driver, with
  its pull to move the way its model moves cut from 120 to 40 (`COPY_MIMIC`) so the habits show. A new read of its
  model holds 40 ticks (`STYLE_HOLD`) before Copycat changes style (its first, it takes at once), so a realm or a victim
  doesn't come and go with a moment's change of pace. A new model, or a new read of it, starts the copy's memory afresh
  (`COPY_MEMORY`).
- **It shadows its model** a few cells away (its lure), unless its copy has a lure or a victim of its own: copying
  Joker or Vulture it lures whoever they would, and copying Sniper its model may be its prey. Copying Sovereign it
  plants a small home where it is, and its pull toward its model works against it. As the rival it copies would.
- **The cue:** its pale copy of the model's colours ("Copycat in the flag's red" in `03-the-snake-as-a-character.md`);
  its note says "Copying Mason, playing as Mason does." (or "Copying you, playing as Gobbler does."). Field guide row:
  "Copycat".

### Wildcard: a few strong traits each round, and you can see them

- **The draw.** On its first move Wildcard draws two or three habits, equally often, then draws each in turn from the
  compatible habits left (`wildcardMix` in `ai/rivals/wildcard.js`). It keeps them for the round. Capricious doing
  Wildcard draws afresh for the mood. The cast's occasional power style is a separate draw ("Every rival has a power
  style" in `39-the-rivals.md`).
- **The habits.** Over Drab's plain play, hungry chases food harder, reckless leaves little room and takes more risks
  near heads, hunter pursues a victim, coward keeps clear of heads, wall-hugger skims walls and bodies, territorial
  guards a home against intruders, tail-rider follows other snakes' tails, and show-off looks every way for a flash
  and pays less for safe powers. It still minds its reserve. Only Star jumps any safe hurdle for the fun of it.
  Hunger prices a head-on in the same apples as before, so wanting food more gives no extra nerve of its own.
- **Which go together.** A coward is never reckless and never pursues a victim, a trespasser or a tail. Guarding a home
  rules out chasing a victim or a tail across the board. Whichever comes first, the habits play the same.
- **The tell.** Wildcard's first line brags about the first habit. Its name tag's note lists them all ("This round:
  grabs food, takes risks and hunts."). The Field guide explains where to see the mix under Rivals who change. The guest gets
  the same list in protocol 33 and clears it when the host does.
- **How it shows in play.** `--with wildcard --signatures` compares rounds with and without each habit, and the rival
  whose play it resembles. Incompatible habits limit the other draws, so this describes each mix in play rather than
  isolating one habit's effect. Without a home there is no time at home to measure.

### The rules that stand, for all three

No `isPlayer`; every trademark measured before and after; every new look a cue with its Field guide line; and online
in step (the mood, the copied model and the round's mix travel with the snakes, with a protocol bump).
