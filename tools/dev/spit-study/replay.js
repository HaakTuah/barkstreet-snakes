// Play each new cheek from the same board, once as usual, once with
// approach.js. Opponents decide afresh. Neither replay changes the source
// round. Use --jsonl for every pair by source round, including empty rounds.
//   node tools/dev/spit-study/replay.js --seed 287213 --rounds 96
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const { parseArgs } = require('node:util');
const files = require('../../game-files.js'), State = require('../../snapshots/state.js');
const { measure } = require('../../abtest.js');
const seeded = require('../../seeded.js'), { patch, approach } = require('./approach.js');

function load(trial = false) {
  const root = path.join(__dirname, '../../..'), math = Object.create(Math);
  const ctx = vm.createContext({ window: {}, console, Math: math, approach, carrier: -1 });
  for (const file of files(root)) {
    const text = fs.readFileSync(path.join(root, file), 'utf8');
    vm.runInContext(trial ? patch(file, text) : text, ctx, { filename: file });
  }
  const { SnakeEngine: E, TUNING: T } = ctx.window, known = State.known(ctx.window), decode = State.decoder(ctx);
  const save = g => ({ tree: State.encode(g, known), rng: math.random.state() });
  function restore(snapshot, id) {
    math.random = seeded(snapshot.rng);
    ctx.carrier = id;
    return decode(snapshot.tree, known);
  }
  function start(seed) {
    math.random = seeded(seed);
    return E.createGame({ withPlayer: false });
  }
  return { E, T, save, restore, start };
}

// Continuous warning through a particular cell, as drawn by drawSpitLines
// (render/food.js). A turn starts the clock again. Time is simulated game time.
function dots(g, s, T, previous) {
  const since = new Map(), wrap = s.wrapUntil > g.time, size = T.GRID;
  let { x, y } = s.body[0];
  for (let j = 0; j < T.SPIT_REACH; j++) {
    x += s.dir.x; y += s.dir.y;
    if (wrap) { x = (x + size) % size; y = (y + size) % size; }
    const key = y * size + x;
    if (x < 0 || y < 0 || x >= size || y >= size || g.holes.has(key)) break;
    since.set(key, previous.get(key) ?? g.time);
  }
  return since;
}

const playing = g => g.time < 600000 && g.snakes.filter(s => s.alive).length > 1;
const headHit = e => e.type === 'spat' && e.hit >= 0;
const same = (p, q) => p.x === q.x && p.y === q.y;
const onLine = (p, q, d) => (q.x - p.x) * d.y === (q.y - p.y) * d.x;
const lastTick = (at, T) => at + Math.ceil(T.SPIT_REACH / T.SPIT_SPEED) - 1;

// Could a single different crawl, chosen after the warning, avoid this hit?
// An existence check, never used to play. Leave every other choice to the AI.
function survives(game, snapshot, id, hit, tick, d, until) {
  const g = game.restore(snapshot, id), target = g.snakes[hit], at = g.snakes[id].cheek.spitAt;
  while (playing(g) && g.tick <= until) {
    if (g.tick === tick) {
      const h = target.body[0];
      if (target.flight || target.stunUntil > tick || same({ x: h.x + d.x, y: h.y + d.y }, target.body[1])) return false;
      target.planned = d;
      target.plannedTick = tick;
    }
    game.E.step(g);
    // step advanced the tick. Earlier hits belong to a different shot.
    if (!target.alive || g.events.some(e => e.snake === target && e.type === 'crash' ||
      g.tick > at && e.type === 'spat' && e.snake.id === id && e.hit === hit)) return false;
  }
  return g.tick > tick;
}

// REACTION_MS here measures time since the dots on the board. The
// delayed AI view may still show an older line when a turn is possible.
function dodge(game, snapshot, id, impact, until) {
  if (!impact || impact.ms - impact.since < game.T.REACTION_MS) return false;
  const g = game.restore(snapshot, id);
  while (playing(g) && g.tick <= impact.lastMove) {
    if (g.time - impact.since >= game.T.REACTION_MS) {
      for (const d of Object.values(game.E.DIRS)) {
        if (survives(game, snapshot, id, impact.hit, g.tick, d, until)) return true;
      }
    }
    game.E.step(g);
  }
  return false;
}

function launch(s, rivals, T) {
  const h = s.body[0], d = s.dir;
  const near = rivals.filter(q => Math.abs(q.x - h.x) + Math.abs(q.y - h.y) <= T.SPIT_REACH);
  return { h, d, rivals, near: !!near.length,
    aligned: near.some(q => onLine(h, q, d) && (q.x - h.x) * d.x + (q.y - h.y) * d.y > 0) };
}

function replay(game, snapshot, id) {
  const { E, T } = game, g = game.restore(snapshot, id), s = g.snakes[id];
  const at = s.cheek.spitAt, until = lastTick(at, T);
  let shot, impact, last, marks = new Map(), crash = false;
  while (playing(g) && g.tick <= until) {
    if (g.tick <= at) {
      marks = dots(g, s, T, last && same(last, s.dir) ? marks : new Map());
      last = s.dir;
    }
    const heads = g.snakes.filter(o => o.alive && o !== s).map(o => ({ id: o.id, ...o.body[0] }));
    const facing = g.tick === at && s.alive && launch(s, heads, T);
    // Both kinds of contact and every steering decision precede the
    // clock increment at the end of step. Count only time already elapsed.
    const now = g.time;
    E.step(g);
    for (const e of g.events) if (e.snake === s) {
      if (e.type === 'crash') crash = true;
      if (e.type === 'spit') shot = facing;
      // A previous shot can still hit during this countdown. Its flight
      // ends before this release, whose own hit can happen on this tick.
      if (shot && headHit(e)) impact = received(e, g, T, heads, shot, marks, now);
    }
  }
  return { released: !!shot, near: !!shot?.near, aligned: !!shot?.aligned, hit: !!impact,
    crossing: !!impact?.crossing, warned: !!impact && impact.ms - impact.since >= T.REACTION_MS,
    dodge: dodge(game, snapshot, id, impact, until), crash, dead: !s.alive };
}

function received(e, g, T, heads, shot, marks, now) {
  const target = shot.rivals.find(o => o.id === e.hit);
  // Flight reaches a stationary head before that tick's steering. A head
  // moving onto a hanging mushroom could still steer on the impact tick.
  const before = heads.some(o => o.id === e.hit && same(o, e));
  return { hit: e.hit, ms: now, since: marks.get(e.y * T.GRID + e.x) ?? now,
    crossing: !onLine(shot.h, target, shot.d), lastMove: g.tick - (before ? 2 : 1) };
}

function round(source, control, trial, seed) {
  const g = source.start(seed), pairs = [];
  let releases = 0, hits = 0;
  while (playing(g)) {
    source.E.step(g);
    for (const e of g.events) {
      if (e.type === 'spit') releases++;
      if (headHit(e)) hits++;
    }
    for (const s of g.snakes) if (s.alive && s.cheek?.spitAt === g.tick - 1 + source.T.CHEEK_TICKS) {
      const snapshot = source.save(g);
      pairs.push({ tick: g.tick, id: s.id, usual: replay(control, snapshot, s.id), trial: replay(trial, snapshot, s.id) });
    }
  }
  assert.equal(pairs.filter(p => p.usual.released).length, releases);
  assert.equal(pairs.filter(p => p.usual.hit).length, hits);
  return { seed, pairs };
}

// Each observation for the interval is a *round*. The ratio weighs all
// cheek fills equally, even when the carrier dies before releasing.
function summary(rows) {
  const usual = rows.map(r => r.pairs.map(p => p.usual)), trial = rows.map(r => r.pairs.map(p => p.trial));
  const fills = usual.reduce((n, r) => n + r.length, 0), totals = {};
  const fields = rows.find(r => r.pairs.length)?.pairs[0].usual;
  for (const key of Object.keys(fields || {})) {
    const num = round => round.filter(r => r[key]).length;
    const count = side => side.reduce((n, r) => n + num(r), 0);
    const a = count(usual), b = count(trial);
    const m = measure({ num, den: round => round.length, scale: 100 }, usual, trial, 0.05);
    const ci = rows.length > 1 && m.lo < m.hi ? [m.lo, m.hi].map(x => +x.toFixed(2)) : null;
    totals[key] = { usual: a, trial: b, deltaPer100: +m.diff.toFixed(2), pointwise95: ci };
  }
  return { rounds: rows.length, withFills: usual.filter(r => r.length).length, fills, totals };
}

if (require.main === module) {
  const { values } = parseArgs({ options: { jsonl: { type: 'boolean' }, seed: { type: 'string', default: '82139' }, rounds: { type: 'string', default: '1' } } });
  const seed = Number(values.seed), rounds = Number(values.rounds);
  assert(Number.isSafeInteger(seed) && Number.isSafeInteger(rounds) && rounds > 0 && seed >= 0 && seed + 7919 * (rounds - 1) <= 0xffffffff);
  const source = load(), control = load(), trial = load(true);
  const rows = [];
  for (let i = 0; i < rounds; i++) {
    const row = round(source, control, trial, seed + i * 7919);
    if (values.jsonl) console.log(JSON.stringify(row));
    else rows.push(row);
  }
  if (!values.jsonl) console.log(JSON.stringify(summary(rows), null, 2));
}
module.exports = { dots, load, replay, summary };
