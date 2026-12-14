// The game controller (see game/core.js): what the banners in lessons.js look for on the board
// and how much the first out can say on a phone. The banner itself is in toasts.js.

// Land the woodpecker took this tick, as the chatter sees it (chatter/moments.js):
// 'lostColony' for a colony gone from its snake's memory with a hole where
// its flag stood, 'lostCapital' for a realm moved off a centre that's now
// a hole. A snake's land changes as it thinks, a moment after the strike,
// so each tick's is kept to compare (on a friend's screen too: the memory
// comes with the host's ticks).
function landLost() {
  const was = (theGame.landWas ||= new Map()), hole = c => theGame.holes.has(c.y * GRID_SIZE + c.x), lost = [];
  for (const s of theGame.snakes) {
    const m = s.memory, before = was.get(s.id);
    if (!m?.home && !m?.colonies && !before) continue;
    const home = m.home ? { x: m.home.x, y: m.home.y } : null, cols = (m.colonies || []).map(c => ({ n: c.n, x: c.x, y: c.y }));
    if (before?.home && home && (home.x !== before.home.x || home.y !== before.home.y) && hole(before.home) && !lost.includes('lostCapital')) lost.push('lostCapital');
    if (before?.cols.some(c => hole(c) && !cols.some(k => k.n === c.n && k.x === c.x && k.y === c.y)) && !lost.includes('lostColony')) lost.push('lostColony');
    was.set(s.id, { home, cols });
  }
  return lost;
}
// The first out's banner: its words, and its fewer words on a phone held
// upright (the cause shorter, and where long names don't fit even so, no
// cause at all: "Gran is first out.").
function firstOut(dying) {
  const v = dying[0];
  const killer = theGame.snakes.find(o => o.name === v.killer && o !== v);
  const names = dying.map(d => who(d, true));
  const all = names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : names[0];
  return [dying.length > 1 ? `First out: ${all}.` : killer && killer.alive ? `First blood: ${who(killer, true)} got ${who(v, true)}.` : killer ? `First out: ${who(v, true)} and ${who(killer, true)}, head-on.` : `First out: ${who(v, true)} ${causeFor(v)}.`,
    { phone: dying.length === 1 && !killer ? `First out: ${who(v, true)} ${shortCause(causeFor(v))}.` : '', // (one line on a phone: the cause in fewer words)
      short: dying.length > 1 ? '' : killer && !killer.alive ? `${who(v)} and ${who(killer, true)} are first out.` : isMe(v) ? 'You’re first out.' : `${v.name} is first out.` }];
}

// Another snake's body over a pit (behind its head), within 4 cells of your head?
function bridgeNear(s) {
  const h = s.body[0];
  return theGame.snakes.some(o => o.alive && o !== s && o.body.some((c, j) => j > 0 && Math.abs(c.x - h.x) + Math.abs(c.y - h.y) <= 4 && theGame.holes.has(c.y * GRID_SIZE + c.x)));
}

// Boxed in (less free log you can crawl to than your length), with a hop
// from your head, any way but back, that lands on log you can't crawl to?
function islandNear(s) {
  const G = GRID_SIZE, h = s.body[0], taken = new Set();
  for (const o of theGame.snakes) if (o.alive) for (const c of o.body) taken.add(c.y * G + c.x);
  const blocked = k => theGame.holes.has(k) || !!theGame.fires?.has(k);
  const reach = new Set([h.y * G + h.x]), todo = [h.y * G + h.x];
  let free = 0;
  while (todo.length && free < s.body.length) {
    const k = todo.pop(), x = k % G, y = (k - x) / G;
    for (const [dx, dy] of SIDES4) {
      const nx = x + dx, ny = y + dy, n = ny * G + nx;
      if (nx < 0 || ny < 0 || nx >= G || ny >= G || reach.has(n) || blocked(n)) continue;
      reach.add(n); todo.push(n);
      if (!taken.has(n)) free++;
    }
  }
  if (free >= s.body.length) return false;
  for (const [dx, dy] of SIDES4) {
    if (dx === -s.dir.x && dy === -s.dir.y) continue;
    let x = h.x + dx, y = h.y + dy;
    if (x < 0 || y < 0 || x >= G || y >= G || !(blocked(y * G + x) || taken.has(y * G + x))) continue;
    for (let i = 0; i < TUNE.LEAP_REACH; i++) {
      x += dx; y += dy;
      if (x < 0 || y < 0 || x >= G || y >= G) break;
      const n = y * G + x;
      if (blocked(n) || taken.has(n)) continue;
      if (!reach.has(n)) return true;
      break;
    }
  }
  return false;
}
const SIDES4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];

// In a pocket smaller than you (less free log you can crawl to than your
// length), with your own body one thick within a flash ahead, free log
// beyond it, and at least 3 left in front of the cut?
// A rival in the air coming down on the line ahead of you, within LEAP_REACH + 1 cells: a leap now could meet it (see leapNow).
function fliersAhead(me) {
  const h = me.body[0], d = me.dir;
  return theGame.snakes.some(o => o !== me && o.alive && o.flight && [1, 2, 3, 4].slice(0, TUNE.LEAP_REACH + 1).some(n => landingOf(o).x === h.x + d.x * n && landingOf(o).y === h.y + d.y * n));
}
// Where a jump in the air comes down: its ring (a committed golden flight's, GOLD_FLY cells out).
const landingOf = o => o.flight.ring || o.flight.land;
// The fliers whose rings s's head could crawl onto before they're down (2y: a body there takes the landing).
function ringsInReach(s) {
  const h = s.body[0];
  return theGame.snakes.filter(o => o !== s && o.alive && o.flight?.ring && inRingReach(h, o.flight.ring)); // (see render/jumps.js)
}
function tailToDrop(s) {
  const G = GRID_SIZE, h = s.body[0], taken = new Set();
  for (const o of theGame.snakes) if (o.alive) for (const c of o.body) taken.add(c.y * G + c.x);
  const blocked = k => theGame.holes.has(k) || !!theGame.fires?.has(k);
  const out = (x, y) => x < 0 || y < 0 || x >= G || y >= G;
  // (your own body counts as free where its tail will have left by the time
  // your head could crawl there: a coil you can crawl out of is no pocket)
  const own = new Map(s.body.map((c, j) => [c.y * G + c.x, j])), len = s.body.length;
  const reach = new Map([[h.y * G + h.x, 0]]), todo = [h.y * G + h.x];
  let free = 0;
  for (let q = 0; q < todo.length && free < len; q++) {
    const k = todo[q], x = k % G, y = (k - x) / G, d = reach.get(k) + 1;
    for (const [dx, dy] of SIDES4) {
      const nx = x + dx, ny = y + dy, n = ny * G + nx;
      if (out(nx, ny) || reach.has(n) || blocked(n)) continue;
      if (taken.has(n) && !(own.has(n) && d >= len - own.get(n))) continue;
      reach.set(n, d); todo.push(n); free++;
    }
  }
  if (free >= s.body.length) return false;
  for (let i = 1, x = h.x, y = h.y; i <= TUNE.FLASH_LENGTH; i++) {
    x += s.dir.x; y += s.dir.y;
    if (out(x, y)) return false;
    const j = s.body.findIndex(c => c.x === x && c.y === y);
    if (j < 0) { if (blocked(y * G + x) || taken.has(y * G + x)) return false; continue; }
    const bx = x + s.dir.x, by = y + s.dir.y;
    return j >= TUNE.MIN_LENGTH && !out(bx, by) && !theGame.holes.has(by * G + bx) && !taken.has(by * G + bx);
  }
  return false;
}

// Is there something to hop on your line, within n cells (a body, a hole, fire)?
// (next: on the way it goes next, a turn queued included.)
function hurdleAhead(s, n, next = false) {
  const d = next && s.queue.length ? s.queue[0] : s.dir, wrap = s.wrapUntil > theGame.time;
  for (let i = 1, x = s.body[0].x, y = s.body[0].y; i <= n; i++) {
    x += d.x; y += d.y;
    if (wrap) { x = (x + GRID_SIZE) % GRID_SIZE; y = (y + GRID_SIZE) % GRID_SIZE; } // (the edges wrapping: on round)
    else if (x < 0 || y < 0 || x >= GRID_SIZE || y >= GRID_SIZE) return false;
    const k = y * GRID_SIZE + x;
    if (theGame.holes.has(k) || theGame.fires?.has(k)) return true;
    for (const o of theGame.snakes) if (o.alive && o.body.some(c => c.x === x && c.y === y)) return true;
  }
  return false;
}

// Could a routine banner show now (no card up, none showing, fading or
// taking its breather, none waiting)? News and lessons that are over in a
// moment (a spawn, a dig) show only then, and aren't spent otherwise: the
// next one tells it.
const newsFree = () => overlay.classList.contains('hidden') && !waiting.length && performance.now() >= freeAt;
const DIG_NEAR = TUNE.BEETLE_DIG + 1; // (a beetle digging in this near your head, in cells across and down: one you could still catch, a move a tick through its dig and one flash's extra cell)
