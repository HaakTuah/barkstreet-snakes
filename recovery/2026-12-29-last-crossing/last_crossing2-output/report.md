# Known portal deadlines during acceleration

The challenge is valid. At tick 312, the portal opened earlier and began closing at tick 299. Its deadline is after the start of tick 317 and before 318. Main counts four starts, the first proposal counts five, and the bounded alternative counts six. This is a forecast discrepancy. It does not establish which direction a rival would choose at tick 312.

## Recommendation

For forecasting known deadlines, prefer the bounded alternative subject to independent review of the local clock formula. For an immediate-move fix alone, the first proposal remains smaller and its later forecast limit still applies. Both private proposals start at 626653aed2edf3842c4e19ae5f5fdf1189582b7c. They are alternatives. The first proposal remains intact.

The alternative only replaces the positive deadline calculation inside `readPortals` in `ai/portals.js`. It counts starts strictly before the deadline, adding the supplied first tick and forecasting later durations from the public tick, time and tuning. No change to engine, powers, personal wrap, reaction, movement search, global names or inputs. No access to player actions or the engine API from AI code.

The cost is a second implementation of the public clock rule, including startup, which could drift if `engine/core.js:173–177` changes. Similar ramp expressions already occur in `ai/food.js:17` and `ai/leaps.js:219`. Sharing that rule would reach beyond this task. The proposal performs at most 23 additions per closing portal at current settings, derived from the 2000 ms grace period and the 90 ms minimum tick. This bounds even an arbitrarily distant synthetic deadline. It intentionally truncates such a forecast. An engine-created deadline is at most one grace period away or a one-tick extension under current rules. Future extensions, bodies still crossing and historical head projections remain uncertain.

## Isolated evidence

The new `test.patch` adds a single deterministic decision in `tools/rules/23-portals.js` using its normal helpers. At the upper left corner the neck is to the right, a pit is below, up leads off the board and left leads through an open portal with 1 ms left. With no power ready and a fixed tie draw, main picked up. The alternative picked left. This checks a direction on a manually assembled view. The previous rotated check separately verifies engine traversal and expiry, the exposed exit and the incoming strike.

From the private clone with Node 24.22.3, apply just `test.patch` and run `node ../last_crossing2-output/check.cjs` for the failing base. The script extracts only the added block and the original helper declarations. It makes one AI decision and isolated timer reads. The engine clock in the check runs in its own separate scope solely to supply synthetic timestamps. Apply this directory's `fix.patch` and repeat for the passing case. The prior `node ../last_crossing-output/check.cjs` also passed with this alternative. Both hunks passed whitespace and application checks. The private clone is clean again.

| Deadline control | Main | Alternative |
|---|---:|---:|
| Tick 312 to known closure | 4 | 6 |
| Elapsed | 0 | 0 |
| Just below, exactly at, just above one fractional tick | 0, 1, 1 | 1, 1, 2 |
| Just beyond the first two startup intervals | 1 | 3 |
| Full grace at minimum tick | 22 | 23 |
| Body still holding portal, owner absent from sight | 18 | 18 |

The normal view supplies all clock fields. If only duration is missing the forecast derives it from the public clock, including startup. Without a tick number it repeats the supplied duration or the existing 110 ms default. An omitted timestamp produces zero known starts. No stale sighting age is subtracted. An exact fractional flight extension closes at equality. The check also verified the ceiling on an oversized deadline. The added normal rule guards only the immediate movement, so retaining the focused forecast evidence matters.

## Scope and readings

Continued under the earlier report's readings and nine consumer references. Consulted the independent challenge and its focused fixture, `ai/core.js`, `ai/decide.js`, the two ramp readers, `engine/core.js`, rule setup, helper declarations and the portal checks. No other finding or delegated work. No suites, gates, simulations, comparisons of players, studies or timing runs. All holds remain. No balance, performance or delivery claim.
