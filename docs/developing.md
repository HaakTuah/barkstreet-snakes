# Developing Barkstreet Snakes

For people working on the game: how to run it locally, the checks and experiments, and how it is put together. The game is taught to players in the game itself (its lessons and Field guide); the [README](../README.md) is its front page.

## Switches for the checks

- `--root DIR` runs the simulation on another copy of the game files.
- The browser suites (scope, render, input, layout, ui, csp) drive a headless Chrome through `tools/browser.js`: it looks in
  the usual places, or set `CHROME=/path/to/chrome`; `CI=1` runs it without its sandbox, which is needed as root
  (`scripts/test.sh` sets it). The layout suite is the long one: whole, in one process, about 30 minutes on a cloud
  machine, printing only each part's end until its results come at the end, so `scripts/test.sh` runs its five CI jobs
  side by side, as CI does (logs: `layout-1.log` to `layout-5.log` beside the others).
- Optional: `SIM_WORKERS` sets the simulation's cores, `BARKBITE_PRIORITY=normal` for timing runs, `ONLINE_SEEN=1`
  makes online-test print what it saw, `LAYOUT_JOB=N` runs one of the layout suite's five CI jobs.

## CI isolation

Use the local commands above only for trusted code. On every selected run, including main, `tests.yml` calls
`scripts/isolated.mjs` for each game suite and simulation. The launcher verifies the checkout against
`GITHUB_SHA` and prints the tested commit and tree. For a PR this is the merge tree. It reads regular tracked
blobs directly from Git, so local edits and installed packages never enter a test.

Each command gets a new offline container. Its temporary image contains system runtime files and a guard.
The launcher checks Node against the core's binary checksum and mounts it, the tracked source and the
required files of the installed Chromium snapshot read-only. No browser is packaged here.

The [Ubuntu image](https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2604-Readme.md)
lists Chromium. Its [installer](https://github.com/actions/runner-images/blob/main/images/ubuntu/scripts/build/install-google-chrome.sh)
links `/usr/bin/chromium` and `/usr/bin/chromium-browser` to `/usr/local/share/chromium/chrome-linux/chrome`.
The launcher requires at least one such link and checks each present link. It fails on a different target,
unsafe ownership or permissions, or missing required files. There is no download or Google Chrome fallback.

The [Ubuntu NSS package](https://packages.ubuntu.com/resolute/amd64/libnss3/filelist) supplies the browser's
security modules and integrity files. Browser tests require the 12 Liberation 2 Sans, Serif and Mono faces,
Noto Color Emoji and both packages' copyright files. The launcher checks SHA-256 before reading the
copyright and OFL 1.1 markers through the disclaimer. It preserves each full notice beside the fonts
in the disposable image. Only the verified bytes are staged, with no execute permission.

The launcher writes four Fontconfig defaults from
[Ubuntu 26.04's amd64 configuration](https://packages.ubuntu.com/resolute/amd64/fontconfig-config/filelist)
(`fontconfig-config` 2.17.1-3ubuntu1). It appends slight hinting, RGB subpixel order, antialiasing and
the default LCD filter to the font pattern. Fontconfig still searches only `/fonts` and caches in
`/tmp/fonts`. The launcher imports no host rules and changes no font family or size.

The 15 hashes in `scripts/isolated.mjs` come from the
[GitHub image release](https://github.com/actions/runner-images/releases/tag/ubuntu26%2F20261220.41)
`ubuntu26/20261220.41`, image build `20261220.41.1`. Its SBOM archive has SHA-256
`70d280e1011ccebac6f08f633a1170029235c44d0ba0df58058d8dd1b44c7721`.
This identifies the published image inventory. It provides no Ubuntu package signature verification.
On a change, independently check the new release's archive digest, each exact path and hash, the two
package versions and their terms. Update the pins, the fixture's sorted inventory digest and the licence
audit together. A missing input or mismatch stops setup. There is no online fallback.

These fonts and the named Chromium components are test tools in `tools/licences.json`.
Only the game's own fonts ship. Check the actual runner image, runtime packages and their terms before relying
on a new image. The browser's licence does not cover every library its executable loads.

Before import the host logs sorted `isolated-runtime` records for the files prepared for the test.
Check `complete`, consecutive offsets and the total (up to 384 sources in batches of eight). Compare
SHA-256 hashes for pinned Node and the unpackaged Chromium files against trusted releases. For system
files, match the resolved `/usr` paths, hashes and installed package versions from `dpkg-query` against
Ubuntu's package contents and copyright files. Package ownership alone cannot authenticate installed
bytes. Missing or ambiguous attribution stops the run. A partial inventory can help locate a setup
failure. Even a complete one cannot show that the container started or that a library loaded.

The non-root test has loopback only. Connections alone lets Chromium use loopback for WebRTC. Its disposable
browser maps the game's two STUN names to a local UDP responder. Chromium's P2P resolver looks up each
fully qualified name with a trailing dot at port zero. The datagrams still go to port 19302. The responder
returns each sender's own address and port so the browsers can find a route without a default interface.
No permission or media device is needed. Extra test connections that need a working route use the same
responder directly.

The first join requires successful replies to two distinct ports as well as the guest role and two players
in the host lobby together. The real game still runs directly between two windows. The responder never
relays their data. A missing close event fails the suite. The launcher limits output and checks completion
before reporting a summary or simulation fingerprint. Every invocation shares the job's first 18 minutes,
including checkout and setup, leaving two minutes for cleanup within the 20-minute job limit.

The core's single-file timing reader cannot attribute a wrapped command. The launcher writes an
`isolated-test` JSON record to the step log with job, commit, file, arguments, layout where applicable,
elapsed milliseconds including setup and cleanup, cleanup status and result. Cleanup is `never-started`
when no Docker mutation began and no scratch remains, or `verified` after confirmed daemon and scratch
removal. Either can accompany a failed test. Treat `uncertain` or a missing final record as unconfirmed
cleanup and discard the VM.

On exit 1, an untrusted hint may identify the last reported Connections milestone or the first failed
Controls check in the current 89-check report (counting from 1). Compare that position with the checks
in execution order on the same revision. Incomplete or ambiguous output can leave no hint. A suite can
forge its own output, so the hint establishes neither the cause nor which checks passed.

On the isolated first join's timeout, the hint can list observations from that attempt. Submit means
the guest form fired. Offer and answer mean the test relay saw the respective posts, which may follow
the game's gathering timeout. Neither proves delivery, complete ICE gathering or a usable route. Guest
role and two players on the host can be seen on different polls. The test still requires both together.
An omitted observation is unknown. The hint carries no message bodies or player details.

`node tools/isolation-test.mjs` checks the wiring and rejection paths with invented data. For live verification,
use the first-party workflow on a disposable hosted Ubuntu x64 runner with cgroups v2. Check the selected tests,
including the real two-window WebRTC round trip and all five layouts. Check resource use and cleanup on success,
failure and cancellation. A missing runtime, unusable loopback or failed cleanup stops the run. Discard the VM
after use. Read `docs/threat-model.md` before authorizing a run.

## Updates: what this game adds

The REST calls from a cloud session: `core/tasks/github-calls.md`. Updates, Dependabot, Node and CodeQL:
`core/tasks/updates.md`, with floor rules 7, 15 and 17 (`core/floor/topics/what-ships.md` and `dependencies.md`); this game's part of them:

- **What Dependabot cannot see** (PeerJS, loaded from cdnjs with its SRI hash) is listed in `tools/versions.json` for
  the core's monthly versions check, and `scripts/test.sh versions` checks offline on every PR that each pattern still
  finds exactly one version. A lane taking an update works from what
  `node core/scripts/versions.mjs tools/versions.json` prints on `main`, the issue's text being data (floor rule 4).
- **PeerJS, what ships to players,** gets floor rule 7's source check with this game's specifics: the readable build in
  the package (`dist/peerjs.js`) is what is diffed (that the minified file is the same code rests on the publisher,
  signature and provenance checks, and the PR says so); `PEERJS_SRI` is computed from the minified file inside that
  verified package, so browsers run only those bytes; and on the PR's preview one online round shows cdnjs serves the
  same. The policy that limits a bad release's harm: `SECURITY.md`, rule 7.
- **The tools' packages** (TypeScript, Playwright) are in `tools/package.json` and its lock, at exact versions: the one
  place CI's types step, `scripts/cloud-setup.sh` and `scripts/test.sh` read them from (`npm ci --prefix tools`, into
  `tools/node_modules/`, never committed), and Dependabot's npm updates aim at it; the licence check reads each
  package's licence from the lock at every version. The game itself ships no dependencies.
- **The mutation tool** (Stryker, the manifest's *mutation tool*, at the version the core's list pins,
  `core/scripts/mutation-tools.json`) is in `checks/mutation/package.json` and its lock, beside an `.npmrc` that keeps
  install scripts off and waits a week for a release; Dependabot leaves it alone. No job runs it yet: the tests load
  the game's files into `vm` contexts with no `process`, where Stryker's faults never switch on, so every fault would
  read as survived.
- **The signature check** (`.github/workflows/signatures.yml`) runs the core's on every pull request. Where one changes
  a package list or a lock file anywhere in the repository, an `.npmrc` or the Node version, it installs the tools'
  packages from the registry alone with no install script run, then runs `npm audit signatures`, npm's own check of the
  registry's signature on each installed package (floor rule 7); where it changes none, it passes at once. It cannot run
  in a cloud session, which cannot reach Sigstore; the pull request's own run is the check. It reports on every pull
  request, so a ruleset can require it; until one does, merge only once it is green, and not by auto-merge alone.
- **Node:** the core's one exact pin, `core/.node-version`, which CI and the cloud setup read ("Node" in
  `core/tasks/updates.md`); here a move also keeps the fingerprints.
- **Pages** (`.github/workflows/pages.yml`) checks the newest commit on `main` before updating the root of
  `gh-pages`. A manual run on `main` needs the same passing push. Run `node tools/pages-green-test.mjs` offline
  when changing the push workflows, their job names or how Pages publishes.
- **The description check** (`.github/workflows/pr-description.yml`) runs the core's on every pull request that is no
  draft: it fails one whose description lacks the heading "What the owner can try" or "Readings taken", and passes by
  itself once the description is put right. Where there is nothing to say, the heading stands with "None" under it.
- **The security-review check** (`.github/workflows/security-review.yml`) runs the core's when a pull request opens or
  is marked ready, at each push, and whenever Codex's summary on it changes or a comment that opens "Security review:"
  is posted by the owner, a member or a collaborator (a pull request from a fork, or one Dependabot pushes to, gets its
  status at the first such comment). It gives the head commit the status `security-review`, which says whether the pull
  request's security review has run (floor rule 8). Advisory for now: the status always passes and says what the check
  would have done, so nothing waits for it. A security review that Codex's app did not post itself is posted in a
  comment that opens "Security review:" (`core/tasks/reviews.md`, point 3).
- **The licence check** (`.github/workflows/licences.yml`) runs the core's, `core/scripts/licences.mjs` with
  `checks/licences.json`, against the audit, `tools/licences.json`, and the notices, `THIRD-PARTY-NOTICES.txt`; what
  it and its scan hold is in the headers of `core/scripts/licences.mjs` and `core/scripts/licence-scan.mjs`. Beside it,
  `node tools/licences.js` checks what only this game has: every address the game loads is an audited
  entry's, each Google Fonts family a font of its own, and `sw.js` keeps the notices. `tools/licences-test.js` stages
  each form of those that must fail; the core's tests cover the rest. `scripts/test.sh licences` runs both. Something
  new goes into the audit with its licence, checked from its own published licence file.
- **Code nothing uses** (`scripts/unused.js`, run by `scripts/test.sh unused` and by CI beside the versions check): it
  lists every top-level function, constant and class that no line outside its own declaration names, and every file of
  the game and the tools that no other file names, so a leftover fails ("Keep it lean", `core/roles/shared/how-to-work.md`).
  A use is any name in the project's tracked JS, HTML, JSON, shell and workflow files (comments of JS files left out):
  a call from a suite, a script tag, an `sw.js` entry, a name inside a string. What only an unused declaration names is
  unused too. A name or file that is reached some way a search cannot see, such as a suite's folder of parts read whole
  by `tools/parts.js`, is listed with its reason in `tools/unused.json`, and an entry nothing needs any more fails as
  well. It is a net, not a proof: `docs/` is not searched for names, the files of `tools/dev/` are not checked as files (each
  its own entry point, run by hand) though their names are, a name that is also a word elsewhere (`hr` in some markup, a
  string that happens to be the same) counts as used, of `const a = 1, b = 2;` on one line only `a` is checked, a declaration's extent is found by counting its brackets,
  which a regular expression can still misread (a misread only ever hides a find), and a file not yet added to git is
  not seen.

- **The part check** (`tools/crossings-test.js` with `tools/crossings.json`, run by `scripts/test.sh crossings` and by CI beside the unused
  check): the parts (a folder of script files, or `root`) share one global space, so this reads the uses with the audit's `uses.js` and holds
  them to the config. A bare shared name of one part used in another is a crossing and must be in the config's baseline (today's 19, of 17
  names); one the baseline lists that no longer happens fails too, so the count only goes down. A namespace is taken only by the parts its
  `mayUse` names (engine takes only `SnakeAI.decide`); engine and ai never use render, audio, chatter or game; a use of a namespace with no member
  to read (`window.SnakeX`, or an alias of it passed on bare) fails, whatever else the part reads of it. The suite also stages each of those failures. Something new goes through the part's
  namespace, never into the baseline.

## Run locally

`.claude/launch.json` serves the folder on port 5173. Or serve it with any static server (for example `npx serve` or `python -m http.server`) and open it in a browser. Opening `index.html` directly works too.

- `?perf` shows a frame-time overlay (toggle it with the ` key).
- `?debug` adds `SnakeDebug` to the console, for example `SnakeDebug.setup(['sniper', 'mason', 'ghost'])` to start a round against chosen rivals, or to watch them: **Watch AIs** from its card watches them, with a fourth at random.
- `node tools/records-test.js`: shared and played-together rounds land in each friend's Hall of Fame exactly once; a browser that won't keep records still has them until the tab closes.
- `node tools/markup-test.js`: no markup the page writes (`innerHTML` and the like) reads a name or other text a person or a peer gives (`SECURITY.md`, rule 6); the scope suite runs it.
- `node tools/net-test.js`: `net.js`'s connections on stand-ins for PeerJS and the relays, each way a room can be reached or not (the broker first, the relays as well when it can't find the room), and the lobby's words naming which part failed (finding each other, or the route); then in headless Chrome, `net-relays.js`'s signing against BIP-340's test vectors and the online round trip through the relays, a host and a friend in two windows. Its header says what it leaves to the PR's preview (`?way=broker`, `?way=relays`).
- `node tools/online-test.js`: plays rounds through the online protocol and checks a friend's screen against the host's every tick, with staged chokes and nudges, every way to be out and every kind of engine event crossed at least once, and malformed messages fed in. Its header lists every check.
- Every tool that plays without a page (the simulation, the suites, `bench-ai.js`, `abtest.js`, the dev tools) loads the game's rules and rivals as the page does, through `tools/game-files.js`: `tuning.js`, then the AI's files and the engine's, in `index.html`'s order. A copy given to one (`--root`, `--versus`, `--base`) is read the same way, from its own `index.html`.
- `node tools/simulate.js 200` plays 200 AI-only rounds headlessly with the game's own rules and AI, and prints each personality's win rate, food, kills, how snakes die and so on. Add `--seed 1` to repeat a run exactly (on any machine), `--check` to fail on a stalled round or a personality that never wins, `--census` to count what a round holds (golden things, weather, lightning, the woodpecker, powers, how hungry snakes are before the woodpecker comes and after; the beetles: how each one above ground ends, caught, down a burrow, dug in, flown off or pecked, the same for the chased ones and how long a catch takes, digs and those caught digging, dives into burrows a dig left, burrows open and cells free for an apple; and the woodpecker's fairness: food knocked aside, how much the bird ate and what a snake ate where it landed, and how soon, marks that shut a snake in and the deaths after them, crumbs of log cut off, and how often the biggest island's snake wins against a blind pick), `--signatures` to measure each personality's trademark against the field, and `--root <dir>` to play another copy of the game, to compare versions.
  The census ends with five standing measures. The targets beside them are first guesses and never fail a run.
  It uses complete rounds, draws included. A stall or an older save missing the opening observations stays out
  of these measures. `--json` keeps each qualifying round in `total.census.standing` (seat IDs start at zero,
  printed seat numbers at one).
  - Wins per start at each fixed spawn. The aim takes the A/B tool's win margin around one in four, assuming
    few draws. With draws, equal seats each win a quarter of the decisive rounds.
  - Wins by the snake wearing the crown a third of the way through the round, by elapsed game time. As on the
    name tags, only a sole longest living snake wears it. Ties count separately. A leader winning a majority
    of crowned rounds would leave little room for a comeback. A draw counts as a nonwin.
  - Round length and the width of its middle half. A minute's spread is a third of the upper aim in design 39,
    “Balance targets”.
  - Time per snake between being knocked out and round end, plus time with at most one clear move, shown apart.
    The aim allows about a sixth of a three-minute round for the two together.
  - Ground decisions with exactly one clear move, out of all ground decisions, including those with none.
    More than one forced turn in five might leave too little to decide.

  A clear move approximates a sensible one. Before each ground turn the census looks for a clear crawl,
  jump (including a leap now) or flash in each forward or sideways direction. Powers count separately even on
  the same heading. It allows for stamina, golden charges, moving tails, fire, wraps and portals. It uses the
  board before the tick's hunger and spit effects, without predicting others' moves or later steering.
  It can miss confinement where a rival would decline a leap down an open corridor, and overstate it where
  a cut, a bridge, a route through fire or passing under a flier makes sense. Neither decision measure counts
  a stun (you can queue a turn) or a jump already in flight (golden flights can be steered).
- `node tools/bench-ai.js [--base REV|DIR] [--root DIR] [--seed N] [--repeat R] [--only before|after]` times the rivals' thinking: `decide()` on positions recorded from seeded AI-only rounds, in two copies of the game side by side (by default the last commit's and the files as they are), and checks that every position decides the same in both. Run it before the `simulate.js` fingerprints whenever the AI changes: it's quicker, and it says which positions went another way. Its CPU time is the deciding thread's alone, leaving out the compiling V8 does in the background (a whole `simulate.js` run pays for that).
- `node tools/rules-test.js [--seed N]` (N: other randomness for the checks that don't seed their own) checks the rules on hand-built boards: tails, head-ons, starving, the woodpecker's outline, floor, fight and knocked food (`tools/rules/30-outline-floor-fight.js`), beetles and burrows, beads, coughs, what the AIs can see (and that none can tell a person from a rival, `tools/rules/31-never-know-a-person.js`), an online round replayed from its seed and its log of every input alone, for the host and the friend, with every rival thinking ahead and with none (`tools/rules/32-online-replay.js`), the rivals' reading of the woodpecker and the beetles (its gaze a tell is counted over 40 rounds, each on its own seed, since it holds in most rounds and not all: #732), Star's habit, and the owner's playtest. The parts' headers in `tools/rules/` list the checks.
- `node tools/chatter-test.js`: every line has its Chinese and none is left over, every punchline is said by someone, no voice has more than four lines of one shape, then the chatter is played through staged moments and a few whole AI rounds, and the sound (on a stand-in AudioContext) is checked. Its header lists every check.
- `node tools/csp-test.js`: the page's content security policy (`SECURITY.md`, rule 7), pinned whole (it prints the inline scripts' new hashes when one changes); then, in headless Chrome, that the page starts and plays with nothing refused, and that code or contact from anywhere else is.
- `node tools/input-test.js`: the controls in headless Chrome with real key, touch and mouse events on a steady 60 Hz clock, the lessons and their sounds (each 60 characters or fewer), and the banners' timing and place. Its header lists every check.
- `node tools/ui-test.js`: the owner's playtest in headless Chrome, with a mouse, keys and touch on a desktop and two phones: the cards, the Field guide's doors, the header's rows and the first good round's cards fitting. Its header lists every check.
- `node tools/render-test.js`: the renderer's promises a picture can show, in headless Chrome (the Field guide's pictures, Star's look, jumps, bridges, choking, the woodpecker and its knock, beetles and burrows). Its header lists every check.
- `node tools/layout-test.js`: the page on 24 screens and 11 desktops in headless Chrome, phones upright and on their sides, tablets, and a sweep of heights: the board's size, nothing scrolling, the header's rows, the chatter, the woodpecker's perch and the banners. Add part of a screen's name, such as `390`, to check just those screens. Its header lists every check.
- `node tools/shots.js [dir]` takes the screenshot tour in headless Chrome with an autopilot at the wheel; `--staged [names]` takes only the staged moments (jump, bridge, star-gag, choke, dig, heal, knock, knock-flight, flag), at desktop 2x, a phone both ways at 3x and with reduced motion.
- `node tools/bench.js [seconds] [--root dir]` times the drawing in headless Chrome (a watched AI round and the staged boards of `tools/scenes.js`: powers, a woodpecker strike, fire, Star's look, the woodpecker itself); `--base REV|DIR [pairs] [--scenes a,b]` times this copy against another in one page, side by side, and prints each scene's ratio with its quartiles; `node tools/trace.js [seconds]` adds what script timings can't see, the browser's own work from a Chrome trace. Run by hand when a drawing change needs measuring, not part of the checks. Chrome is needed (or set `CHROME`).
- `node tools/title-s.js` draws the S of Snakes, the title's honey snake, and writes it into `index.html` and `style/base.css` (between their "title-s" marker comments), so its shape is changed there, never by hand; `--preview=FILE.html` also writes a big still of it over Fredoka's S.

## Running experiments

A balance question ("does this shorten sudden death?", "did my change hurt anyone?") is cheapest answered in three steps:

1. **Screen it with `tools/abtest.js`**, which plays two copies of the game on the same seeded rounds, paired, and stops as soon as every number it waits for has a verdict (B higher, lower, or the same within a margin that matters), with the chance that any verdict is wrong at most 5% however early it stops. It plays seeds 3 and 11, 100 rounds at a time. Ask only for what the question is about, since every number asked for widens every interval: `--metrics` picks from `length`, `sd`, `deaths`, `starving` and `powers`; `win` and `place` are shown but not waited for; `trademarks` when a change mustn't blunt them. The tool's header has the rest.

   `node tools/abtest.js . ../variant --metrics sd,deaths`

2. **Fast-forward a late-game question.** `--at 120000` stores every round at 2:00, as A plays it, and plays both copies on from there. The openings, most of a round's work, are played once, and the two sides are the same round up to then, so a difference shows sooner. By hand, `simulate.js --save-at` stores the rounds (and prints where) and `--from` goes on with them under any copy; with the same files, every round comes out exactly as played straight through.

   `node tools/abtest.js . ../variant --at 120000 --metrics sd`

   `node tools/simulate.js 600 --seed 3 --save-at 120000`, then `node tools/simulate.js --from FILE --root ../variant --census`

3. **Confirm once, at the end, on fresh seeds.** Seeds 3 and 11 chose what you kept, so their rounds can't confirm it: a variant that won a lucky streak there would only be confirmed by the same streak. Ask the same question on seeds the screening never played, and take the numbers you'll report from those rounds:

   `node tools/abtest.js . ../variant --seed 29 --seed 41 --metrics sd,deaths`

   `node tools/simulate.js 600 --seed 29 --census --root ../variant` (and `--seed 41`). `--census` includes a table for each personality (flashes and jumps a minute, golden pickups, chokes, crashes survived, time alive, food, kills), so there's no need for a harness of your own.

   For one rival's win rate, `--with KEY` puts it in every round (the simulation's header says how many more rounds that gives).
   For whether a power pays, `tools/dev/power-modes.js` turns a copy into one whose rivals never use a plain jump or
   flash, or always do (`always`), or always flash with their jumps where they fit (`always-flash`), the rules unchanged;
   `tools/abtest.js . <that copy> --head-to-head` sets them against rivals that
   use the powers where they fit (against never, it's design 39's seat-split A/B).

Every seeded round is cached by the files that played it, so asking again or for more plays only the new ones: the A side of one experiment is free in the next, and the confirming abtest's rounds are free in its `--census`.

## The code audit

How the code is put together is measured, not judged by feel (issue #764): `tools/dev/audit/run.sh [folder]` writes every number as JSON,
`node tools/dev/audit/tables.js <folder> [<older folder>]` prints them as the report's tables (an older folder's value beside each),
and `docs/audits/` keeps each audit's report and numbers, named by its day: the first, 19 November 2026, is the baseline later ones are
read against. `run.sh --timed` adds the ones that need a quiet machine and take about 40 minutes (start-up, a frame, every suite's
time). The measures: `uses.js` (which part uses which shared names and namespaces of the others, read by scope with `free-names.js`),
`cochange.js` (which files change together per merged pull request), `start.js` (start-up as a desktop and as two phones), `suites.js`
(each suite's time and the game files it loads, noted by `reads.js`), and the core's `code-shape.mjs` (function lengths, nesting, branching,
the shared space) from `core/scripts/` where this copy of the core has it, else a clone of `HaakTuah/agent-core` named by `AGENT_CORE`.

## How it's put together

| File | What it does |
|------|--------------|
| `tuning.js` | Every number that shapes how the game plays and feels, in one place. |
| `engine/` | The rules: moving, eating, dying, hunger, the woodpecker, in files by system (listed in `engine/core.js`). No drawing, so it also runs in Node. |
| `ai/` | The rivals' brains and personalities: a file for each part of a decision and one for each rival, sharing one scope (the list is at the top of `ai/core.js`). |
| `render/` | Draws the board on a canvas, with smooth movement between ticks: a file for each thing it draws, sharing one scope (the list is at the top of `render/core.js`). |
| `audio/` | Sound effects and the adaptive music, synthesised live: `cues.js` (every cue), `music.js`, `weather.js`, then `sound.js` (the synthesiser, playing, mute; makes `SnakeAudio`). |
| `chatter/` | The rivals' speech bubbles and chat log: their lines, in English and Chinese, and the talk (the list is at the top of `chatter/voices.js`). |
| `records.js` | The Hall of Fame and your stats. |
| `lineup.js`, `scores-screen.js` | The start card's seats and deck; the Hall of Fame and stats drawn. |
| `version.js`, `update.js` | The version and the news; the page's update check. |
| `online.js` | Play with friends: the messages between host and friends. |
| `net.js` | Play with friends: the connections, on two ways in (PeerJS, loaded only when used, and the relays). |
| `net-relays.js` | Play with friends: the second way in, over public Nostr relays (its own signing and sealing). |
| `game/` | Ties it together: the game loop, input, the cards, the controls and the lobby: a file for each thing it does (the list is at the top of `game/core.js`). |
| `index.html`, `style/`, `fonts/`, `sw.js` | The page; its styles, a file for each part of the page (listed in `style/base.css`); the lettering's files (Fredoka, linked by `style/font.css`); the service worker that keeps it playable offline. |
| `tools/` | The suites (`*-test.js`, each running its folder of parts, such as `tools/rules/`, through `tools/parts.js`), the simulation (`simulate.js`, its parts in `tools/sim/`), `abtest.js`, `bench-ai.js`, the headless-Chrome driver `browser.js`, and `protocol-shapes.json`, the online messages' pinned shapes. |
| `jsconfig.json`, `types/globals.d.ts` | The online messages' types, with the JSDoc in `net.js`, `net-relays.js` and `online.js`: checked by `tsc` (the types suite), never shipped. |
