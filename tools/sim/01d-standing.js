// Standing measures from whole rounds. Keep the changes of crown in a save:
// only at the end do we know where a third of the elapsed time fell.
const standing = {
  crown(alive) {
    let top = 0, seat = null;
    for (const s of alive) {
      if (s.body.length > top) { top = s.body.length; seat = s.id; }
      else if (s.body.length === top) seat = null; // (no crown on a tie, as in game/hud.js)
    }
    return seat;
  },

  // The next cell as it stands before anyone moves. timedGrid accounts
  // for tails leaving, including growth and stuns. A portal works only
  // from its own cell in its own direction.
  next(g, N, k, d, wraps) {
    const x = k % N, y = (k - x) / N, nx = x + d.x, ny = y + d.y;
    if (nx >= 0 && nx < N && ny >= 0 && ny < N) return ny * N + nx;
    if (!wraps && !g.portals.some(p => p.x === x && p.y === y && p.dx === d.x && p.dy === d.y)) return -1;
    return ((ny + N) % N) * N + (nx + N) % N;
  },
  burning(g, k) {
    const f = g.fires.get(k);
    return f && f.from <= g.tick && g.tick < f.until;
  },
  // A hop over a hurdle, or leap now over open ground, needs at least
  // one clear landing beyond the first cell. Only existence matters.
  jump(g, T, k, d, wraps) {
    for (let i = 0; i < T.LEAP_REACH; i++) {
      k = this.next(g, T.GRID, k, d, wraps);
      if (k < 0) return false;
      if (land.free[k] <= 1 && !this.burning(g, k)) return true;
    }
    return false;
  },
  flash(g, T, k, d, wraps, gold) {
    const length = gold ? T.DASH_LENGTH : T.FLASH_LENGTH;
    let fires = 0;
    for (let i = 0; i < length; i++) {
      if (k < 0 || land.free[k] > 1) return false;
      if (!gold && this.burning(g, k) && ++fires > 1) return false;
      k = this.next(g, T.GRID, k, d, wraps);
    }
    return true;
  },
  // A proxy for a sensible move: a clear immediate route. Distinct
  // commands count even in the same direction. Stop at two. No guesses
  // about rivals' turns, deliberate crashes, bridges or cuts.
  choices(g, s, E, T) {
    const head = s.body[0], from = head.y * T.GRID + head.x, wraps = s.wrapUntil > g.time;
    let count = 0;
    for (const d of Object.values(E.DIRS)) {
      if (d.x === -s.dir.x && d.y === -s.dir.y) continue;
      const k = this.next(g, T.GRID, from, d, wraps);
      if (k < 0) continue;
      if (land.free[k] <= 1 && !this.burning(g, k)) count++;
      if (count < 2 && E.leapIn(g, s) === 0 && this.jump(g, T, k, d, wraps)) count++;
      if (count < 2 && E.flashIn(g, s) === 0 && this.flash(g, T, k, d, wraps, s.dashes > 0)) count++;
      if (count >= 2) break;
    }
    return count;
  },

  observe(st, E, T) {
    const g = st.g, alive = g.snakes.filter(s => s.alive);
    if (!g.tick) st.standing = { crowns: [], turns: 0, single: 0, confinedMs: 0, outMs: 0 };
    const a = st.standing;
    if (!a) return alive.length; // (older save: never report a partial round)
    const seat = this.crown(alive), ms = E.tickMs(g);
    if (a.crowns.at(-1)?.seat !== seat) a.crowns.push({ time: g.time, seat });
    a.outMs += (g.snakes.length - alive.length) * ms;
    timedGrid(g, T.GRID);
    for (const s of alive) {
      // A ground turn is a new decision. A stun still allows steering
      // ahead, and a golden flight may be steered. Count neither as lost.
      if (s.stunUntil > g.tick || s.flight) continue;
      const n = this.choices(g, s, E, T);
      a.turns++;
      if (n === 1) a.single++;
      if (n <= 1) a.confinedMs += ms;
    }
    return alive.length;
  },
  finish({ g, total, standing: a }) {
    const alive = g.snakes.filter(s => s.alive);
    if (a && g.time < MAX_TIME) {
      const { crowns, ...turns } = a, leader = crowns.findLast(c => c.time <= g.time / 3).seat;
      total.census.standing.push({ seats: g.snakes.length, winner: alive[0]?.id ?? null, leader, ms: g.time, ...turns });
    }
    return alive;
  },

  lines(total) {
    const rows = total.census.standing, n = rows.length;
    const lines = [`standing measures · ${n}/${total.rounds} whole rounds with observations · targets are first guesses`];
    if (n < total.rounds) lines.push('  omitted stalled rounds and rounds from older saves without opening observations');
    if (!n) return lines;
    const sum = key => rows.reduce((a, r) => a + r[key], 0);
    const rate = (wins, starts) => starts ? `${wins}/${starts} (${(100 * wins / starts).toFixed(1)}%)` : 'n/a';
    const seats = Array.from({ length: rows.reduce((most, r) => Math.max(most, r.seats), 0) }, (_, id) =>
      `seat ${id + 1} ${rate(rows.filter(r => r.winner === id).length, rows.filter(r => r.seats > id).length)}`);
    const crowned = rows.filter(r => r.leader !== null);
    const times = rows.map(r => r.ms).sort((a, b) => a - b), q1 = times[n >> 2], q3 = times[(3 * n) >> 2];
    const sec = ms => (ms / 1000).toFixed(1) + 's';
    const out = sum('outMs') / sum('seats'), confined = sum('confinedMs') / sum('seats');
    lines.push(
      `  wins by spawn · ${seats.join(', ')} · aim 25% ±3 points each`,
      `  wins by the leader at one third · ${rate(crowned.filter(r => r.winner === r.leader).length, crowned.length)} · ${n - crowned.length} tied without a crown · aim ≤50%`,
      `  length · median ${sec(times[n >> 1])} (aim 160–180s), middle half ${sec(q1)}–${sec(q3)} (width ${sec(q3 - q1)}, aim ≤60s)`,
      `  per snake · out ${sec(out)} + at most one clear ground move ${sec(confined)} = ${sec(out + confined)} · aim ≤30s`,
      `  exactly one clear move / ground decisions · ${rate(sum('single'), sum('turns'))} · aim ≤20%`);
    return lines;
  },
};
