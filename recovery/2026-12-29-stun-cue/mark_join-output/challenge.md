# A canceled turn beside the power cues

Five fixed cases gave identical results on 626653aed2edf3842c4e19ae5f5fdf1189582b7c and with power_marks, ready_flick and stun_seen applied in that order. I found no interaction regression. This is local evidence only. All holds remain.

## Challenge

At the last tick of a stun, a snake at the top left faces down, neck to the right. A left press is followed by straight ahead while the queue still says left. The displayed stamina reaches the jump cost. The snake has three golden dashes, with either zero or three golden jumps. I supplied the jump feasibility result and the readiness inputs. These are records constructed to put the decisions in conflict. No reachability claim follows.

| Golden jumps | Both requests | Hop answer | Readiness output | Press output | Tip y |
| --- | --- | --- | --- | --- | --- |
| 0 | through recovery | yes | ring and sky flick | sky hop ahead | 88.531 |
| 0 | through recovery | no | ring and sky flick | Honey double chevron ahead | 85.331 |
| 3 | through recovery | yes | none | Honey hop ahead | 111.122 |
| 3 | through recovery | no | none | Honey double chevron ahead | 107.922 |
| 0 | expired | unused | ring and sky flick | none | — |

The local cancellation wins every time. No left cue reappears. Both armed requests test the hop in the resulting direction. A rejected hop leaves a dash request even while the jump flicks ready. That flick concerns stamina. The direction and power mark acknowledge a request that could still fail. With both kinds of gold held, neither wait is queried. The ring is absent and no new flick starts. The separate ready callback in `render/world.js:114` also writes flick timestamps. The fixture assumes no prior timestamp and does not exercise that callback.

The moved flag survives the first fit and the least-shift fallback. The star centre lies 43.731 or 66.322 units below the head for three or six pips respectively. Tip positions alone cannot prove full clearance. In the downward case the hop begins 0.40 cells below the star centre and the second dash chevron reaches back to 0.41 cells. Both fall inside the conservative 0.42-cell vertical reach before stroke width. Horizontal placement and actual star shapes matter. This existing geometry establishes no collision or defect.

## Check

Use Node 24.22.3 from the combined checkout, with `base` set to the pinned clean checkout. Supply the two declaration prefixes through the closing braces of pressMark.

```sh
{
  sed -n '49,57p' render/lead.js
  head -n 299 "$base/render/marks.js"
  printf '%s\n' '---joined---'
  sed -n '49,57p' render/lead.js
  head -n 314 render/marks.js
} | node --permission ../mark_join-output/check.mjs
```

The check compares coordinates, path commands, strokes, ring and flick calls, and pip buffers, with assertions for direction, eligibility queries, colour, mark, offset and tip. It uses a synthetic 32-unit cell, a 24-cell board, a 2.3-unit pip ring, fixed times, an identity wrap and inert recorders. The scoped whitespace check passed. No running game, renderer, browser, project suite or gate was used. Legibility, actual play and appearance remain unverified.

Read for the challenge were AGENTS and its imports, other-builders, both review guides, SECURITY, bugs, cleaning, tests, test-writing, code-shape, the current design passages on powers and steering in 03, 37, 40 and 42, the supplied patches and reports, the stated marks and lead prefixes, the world readiness line and tuning constants.
