# Where the game starts and what each system exposes

At main 626653ae, the 132 external script tags in index.html 253–384 are local, classic and distinct. They load in one shared page scope. Each matches exactly one named system. The shape configuration names 12 systems across eight domains. The page loads 11 of those systems across seven domains. The twelfth system is tooling.

| System and domain | Shape lines | Page lines | Tags | Declared entrance and observed public point |
| --- | --- | --- | ---: | --- |
| tuning · rules | 6–11 | 253 | 1 | tuning.js:4 publishes the frozen TUNING object |
| ai · computer-players | 18–23 | 254–289 | 36 | ai/decide.js:91 publishes SnakeAI |
| engine · rules | 12–17 | 290–305 | 16 | engine/step.js:394–397 publishes SnakeEngine |
| records · saved-data | 42–47 | 306–308 | 3 | records.js:6 publishes SnakeRecords. lineup.js:88 and scores-screen.js:133 extend that same object |
| chatter · display | 36–41 | 309–330 | 22 | chatter/moments.js:382 publishes SnakeChatter |
| audio · display | 24–29 | 331–334 | 4 | audio/sound.js:29 publishes SnakeAudio after three local helper scripts |
| render · display | 30–35 | 335–368 | 34 | render/world.js:111 publishes SnakeRender |
| online · network | 48–53 | 369 | 1 | online.js:98,473 publishes SnakeOnline for message handling |
| net · network | 54–59 | 370–371 | 2 | net.js:18,325 publishes SnakeNet for connections. net-relays.js:14 supplies its helper |
| update · platform | 60–65 | 372–373 | 2 | update.js is declared. Game calls the optional SnakeUpdate interface at round.js:101, friends.js:130,313,356 and screen.js:368. This is caller evidence only |
| game · input | 66–71 | 374–384 | 11 | game/screen.js:405–412 starts the page. Its SnakeDebug hook at 416–418 is conditional |
| tools · tools | 72–77 | outside page | 0 | tools/game-files.js:17–24 exports a CommonJS selector for 53 files, including tuning, AI and engine |

Shape lines refer to checks/shape.json. The directory systems own their folders. Root scripts are divided among tuning, records, online, net and update. types/globals.d.ts belongs to online and supplies types only. The page shell itself has no shape path. Its three inline scripts start at index.html:241,245,385.

## How to read that map

- **Loading and using an interface are different.** The controller first takes aliases in game/core.js:23–30. Keyboard setup at game/input.js:178 precedes startup. The wrapper file often publishes a namespace after related scripts have supplied shared identifiers. Script order alone does not show which names a caller takes.
- **Two name dependencies are missing from the declared uses.** The engine captures SnakeAI.decide at engine/core.js:37 and calls it at engine/view.js:162. AI reads the engine later at ai/food.js:166,178. This is a two-way dependency in the classic page. Rendering reads an AI binding, PERSONAS, directly at render/looks.js:63. The configuration declares neither engine → ai nor render → ai. There is no claim of a module import cycle.
- **Several declared dependencies are indirect.** Game reaches tuning through TUNE from ai/core.js:62 at game/core.js:225. Rendering reaches tuning through T from engine/core.js:33 at render/looks.js:13. Game passes Online.newCode to Net.host at game/friends.js:132. Net receives and uses it at net.js:107,174–176. Message callbacks go back to game, as do Chatter callbacks registered at game/round.js:337 and game/friends.js:472.
- **Only one third-party browser package was identified.** No root package manifest is needed for the page. When a connection calls for PeerJS, net.js:19,53–62,89 can reuse an existing Peer or request PeerJS 1.5.5. Its relay helper is local. TypeScript, Playwright and mutation tooling have separate development manifests. This distinction resolves the conflicting dependency wording at docs/developing.md:25,30–35,188–189.
- **Other execution contexts are separate.** index.html:387 requests registration of sw.js on load under its stated browser conditions. game/core.js:389–395 creates a separate worker from a Blob for a hidden host. Neither adds a classic external page tag. Registration does not establish worker execution.

The governing design rule is core/tasks/code-shape.md:11–15,43–68. The import checks and shared-name checks measure different things. core/scripts/shape-survey.mjs:200–220,311–324 checks imports and counts shared declarations. tools/dev/audit/uses.js:27–29 groups the page into six folders and one root part. tools/crossings.json:3–24 limits namespace access and lists earlier bare names. A listed crossing is evidence about the check. It does not make a shared internal identifier a public entrance.
