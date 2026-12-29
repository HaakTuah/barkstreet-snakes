# Steering across the edge

Source only at `626653a`. The first place to check is the turn **out of** the orange oval. The eyes that acknowledge a turn can be behind the very effect that tells you where to look. No frames or play observed. These are risks to verify, in priority order.

## 1. The exit covers the eyes

The player gets a cream outline, a soft halo stronger at the head and a face that leans and looks toward a pending turn (`render/bodies.js:30–67,229–254`, `render/gaze.js:66–81`, `render/marks.js:186–217`). The seam goes down first, then snakes including those details, then both portal fields over them (`render/world.js:65–73`, `render/marks.js:694–713`).

Consider a straight crawl, level face, no bite or jump. In cell units the first head centre is 0.5 in from the exit. The eyes sit another 0.16 × 1.1 forward and 0.2 × 1.1 to either side (`render/looks.js:466–467`, `render/faces.js:103–118`, `render/bodies.js:246–252`). Both centres fit inside the opaque field centred 0.3 in, with radii 0.5 inward and 1 along the edge (`render/portals.js:21–29,53–79`). An obstacle on that cell under an existing portal can lose its centre too.

The blue and orange rims, gold trim, dark entry and bright exit centre still distinguish the pair. The spirals wind opposite ways even when still. The forward arc of the head and halo can project past the field, and a closing pair fades. How much this helps at phone size is open. If the face is lost, keep the rim over the trailing body and let the emerging head and its cream edge break the inward lip. Preserve the two ovals and their still forms.

## 2. The opposite lane gets little advance notice

The glow follows proximity to each wall within three cells, regardless of heading. A corner can light two walls. The two glints follow the perimeter independently of the head. A new pair draws only once present in the portal list (`render/edges.js:17–59`, `render/portals.js:21–29`). For a first straight crawl the drawing leads by at most half a tick, and a second copy requires a segment **centre** past an edge. The halo reaching the edge alone does not trigger it (`game/core.js:400–414`, `render/looks.js:422–427,457–466,482–486`, `render/lead.js:309–335`).

The whole board stays in view and the same row or column gives a reliable bearing. A follower can already see the pair. But a banner over the board can move from a busy top to the foot precisely as you approach a top crossing. Its lookahead discards rows outside the board and misses the wrapped destination. It yields once that head arrives. Upright phones with the banner in the header avoid this (`game/toasts.js:30–74`, design 30, The banner).

First keep both ends clear of on-board banners during that approach. If players still search, try a small stationary echo of the existing glow on the opposite rim only for an outward approach with wrap. Keep the landing cell exposed even when occupied. An alignment cue promises neither clearance nor an open portal.

## 3. A bright edge can outlast your own wrap

The seam and local glow use the longest remaining fade among living snakes. Another golden power keeps your gold outline solid while the wrap glint fades (`render/edges.js:17–20,45–58`, `render/bodies.js:14–16,92–105`). At tag widths up to 175 px, the live player's always-present jump and flash chips cause the entire following wrap chip to disappear (`game/hud.js:195–205`, `style/base.css:387–391`). Wider tags have the loop and seconds. The two-second warning can wait behind another banner, then show the original interval late or be skipped after expiry (`game/lessons.js:74–76,224`, `game/toasts.js:162–169,208–215`). Keep the personal loop visible at compact widths and distinguish its final interval by shape. Avoid a delayed fixed countdown.

A surviving impact has a word, loss where applicable and stun stars. Reduced motion drops the lunge and shake but retains still feedback. A stunned press gets a mark above the impact word. Ordinary steering depends more on the face (`render/events.js:71–115`, `render/looks.js:504–506`, `render/bodies.js:275–281`, `render/sprites.js:719–735`, `render/world.js:87–89`, `render/marks.js:250–270`). Those impact cues arrive too late to choose a route.

## Human check when permitted

On a compact board, head up the middle with a body one step beyond a clear exit. Before crossing, point to the exit and the hazard. Turn immediately on arrival. Can you tell which way the face answered before it clears the oval? Repeat with motion reduced, then on a short landscape screen with a banner. With a rival still wrapping and yours ending, identify when an unmarked edge becomes a wall for you.

## Readings taken

Applied the project instructions and imports, other-builder guidance, both review guides, security and privacy rules, core screen and game guidance, and live design sections 02, 03, 30, 31 and 40. Source inspection only. No helper, render, test or project edit.
