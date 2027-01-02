// One alternative to closing on the nearest firing cell. Aim for four straight
// moves before release, far enough ahead of it to show the dotted line. The
// existing search can still break off, e.g. for safety. Only the current
// carrier uses this score, with the ordinary delayed view and no new draws.
'use strict';

function approach({ me, steps, others, heads, age, headAfter, price, free, tune }) {
  const moves = me.spitIn, run = Math.min(4, moves), start = moves - run;
  const room = Math.max(0, start - steps), targets = [];
  others.forEach((o, k) => {
    const loss = Math.min(me.spitPower || tune.SHRINK, o.body.length - tune.MIN_LENGTH);
    if (loss <= 0 || (o.spitIn || 0) - age >= moves) return;
    // A distant head may turn before then. Try just three moves of lead.
    const h = me.body[0], gap = Math.abs(h.x - heads[k].x) + Math.abs(h.y - heads[k].y);
    if (gap <= moves + tune.SPIT_REACH + 5) targets.push({ q: headAfter(k, Math.min(moves + 1, 3)), dir: o.dir, value: loss * price });
  });
  return (x, y, d, body, t, directions) => {
    if (t !== Math.min(moves, steps) || !targets.length) return 0;
    if (t <= start) {
      // Before the run starts, favour places with a good way to turn.
      const ways = directions.filter(v => t < start || d.x !== -v.x || d.y !== -v.y);
      return Math.max(...ways.map(v => line(x, y, v)));
    }
    if (moves < 4 && (me.dir.x !== d.x || me.dir.y !== d.y)) return 0;
    const straight = t - start;
    for (let j = 1; j <= straight; j++) {
      if (body[j - 1].x !== x - d.x * j || body[j - 1].y !== y - d.y * j) return 0;
    }
    return line(x - straight * d.x, y - straight * d.y, d);
  };

  function line(x, y, d) {
    let best = 0;
    for (let j = 1; j <= run + tune.SPIT_REACH; j++) {
      const u = x + j * d.x, v = y + j * d.y;
      if (!free(u, v, Math.min(moves, start + j))) break;
      if (j <= run) continue;
      for (const { q, dir, value } of targets) {
        const gap = Math.abs(u - q.x) + Math.abs(v - q.y);
        const across = dir.x * d.x + dir.y * d.y === 0, lead = (u - q.x) * dir.x + (v - q.y) * dir.y;
        const chance = 1 / (1 + Math.max(0, gap - room) + 0.1 * gap);
        best = Math.max(best, value * chance * (across ? 1 : 0.6) * (lead < 0 ? 0.5 : 1) * (j <= run + 3 ? 1 : 0.8));
      }
    }
    return best;
  }
}

// Patch only the study's copy. Keep the danger calculation and disable the
// ordinary aim and approach together while the trial score is in use.
function insert(text, marker, code) {
  if (text.split(marker).length !== 2) throw Error('Update spit study for the current AI: ' + marker);
  return text.replace(marker, code + '\n' + marker);
}
function patch(file, text) {
  if (file === 'ai/spit.js') return insert('let plan;\n' + text, '  if (AIM && mySpitAt > steps)', `
  plan = me.id === carrier && mySpitAt > 0 ? approach({
    me, steps, others, heads, age, headAfter, price: AIM * (w.aim ?? 1) * SPIT_SEG * appleW, tune: TUNE,
    free: (x, y, t) => inGrid(x, y) && otherFree[y * N + x] - age <= t
  }) : null;
  if (plan) return;`);
  if (file === 'ai/search.js') return insert(text, '  if (t + 1 === mySpitAt && aim.length)', '  if (plan) gain += plan(nx, ny, d, body, t + 1, DIR_LIST);');
  return text;
}
module.exports = { approach, patch };
