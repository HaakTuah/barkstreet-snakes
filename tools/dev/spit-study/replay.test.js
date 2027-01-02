// #583: visible warning, time to steer, and a safe way out are different questions.
'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { dots, load, replay } = require('./replay.js');
const { patch } = require('./approach.js');

function crossing(moves, gap = 3, fixedTick) {
  const game = load(), { T, E } = game, g = game.start(123);
  const [s, target] = g.snakes;
  g.snakes.length = 2;
  g.food.length = 0;
  g.tick = T.OPENING_TICKS;
  g.time = 40000;
  const at = g.tick + moves;
  s.isPlayer = true;
  s.body = Array.from({ length: 4 }, (_, i) => ({ x: 5 - i, y: 10 }));
  s.dir = E.DIRS.right;
  s.cheek = { power: T.SHRINK, spitAt: at, left: 120 };
  // The target comes out of a stun as the mushroom leaves. Its chosen
  // move takes it onto the line, with another direction open either side.
  target.body = Array.from({ length: 5 }, (_, i) => ({ x: 5 + moves + gap, y: 11 + i }));
  target.dir = target.planned = E.DIRS.up;
  target.stunUntil = target.plannedTick = at;
  for (const o of g.snakes) o.nextStarve = g.time + T.HUNGER_MS;
  // Fix the interval between board positions only in the boundary cases.
  const clock = fixedTick ? { ...game, E: { ...E, step(board) {
    const time = board.time;
    E.step(board);
    board.time = time + fixedTick;
  } } } : game;
  return replay(clock, game.save(g), s.id);
}

test('the target can turn off a line it saw in time', () => {
  const r = crossing(4, 3, 120);
  assert.ok(r.hit && r.crossing && r.warned && r.dodge);
  assert.equal(r.aligned, false);
});

test('time after the last steering decision cannot help', () => {
  // About 220 ms at the last decision, 330 ms when the shot hits.
  for (const r of [crossing(2), crossing(4)]) {
    assert.ok(r.hit && r.warned);
    assert.equal(r.dodge, false);
  }
});

test('the release-tick decision needs the full 240 ms before steering', () => {
  for (const r of [crossing(1), crossing(2, 2), crossing(2, 2, 119.5)]) {
    assert.ok(r.hit && !r.warned && !r.dodge);
  }
  const exact = crossing(2, 2, 120);
  assert.ok(exact.hit && exact.warned && exact.dodge);
});

test('a late warning gives no reaction credit', () => {
  const r = crossing(0);
  assert.ok(r.hit && !r.warned && !r.dodge);
});

test('the dots wrap only for the carrier, stop at holes and start anew after a gap', () => {
  const { E, T } = load(), g = { time: 0, holes: new Set([1]) };
  const s = { body: [{ x: T.GRID - 1, y: 0 }], dir: E.DIRS.right, wrapUntil: 500 };
  const earlier = dots(g, s, T, new Map());
  assert.deepEqual([...earlier], [[0, 0]]);
  g.time = 100;
  g.holes.clear();
  const later = dots(g, s, T, earlier);
  assert.equal(later.get(0), 0);
  assert.equal(later.get(1), 100);
  g.time = 500;
  assert.equal(dots(g, s, T, later).size, 0);
});

test('the variant loads against today’s AI and fails closed on drift', () => {
  assert.doesNotThrow(() => load(true));
  assert.throws(() => patch('ai/search.js', ''), /Update spit study/);
  assert.throws(() => patch('ai/spit.js', ''), /Update spit study/);
});

test('all fills count equally and fills in one round share their uncertainty', () => {
  const { summary } = require('./replay.js');
  const gain = { usual: { hit: false }, trial: { hit: true } };
  const lost = { usual: gain.trial, trial: gain.usual };
  const total = rows => summary(rows.map(pairs => ({ pairs })));
  const grouped = total([[gain, gain], [lost], []]);
  assert.deepEqual([grouped.rounds, grouped.withFills, grouped.fills], [3, 2, 3]);
  assert.equal(grouped.totals.hit.deltaPer100, 33.33);
  assert.deepEqual(total([[gain, lost], [gain, lost]]).totals.hit.pointwise95, null);
  assert.ok(total([[gain, gain], [lost, lost]]).totals.hit.pointwise95[0] < 0);
  assert.deepEqual(total([[]]).totals, {});
});

test('only the trial carrier receives the longer approach, all three replays start alike', () => {
  const usual = load(), trial = load(true), { T, E } = usual;
  const g = usual.start(123), [s, target] = g.snakes;
  g.snakes.length = 2;
  g.food.length = 0;
  g.tick = T.OPENING_TICKS;
  g.time = 40000;
  for (const o of g.snakes) o.nextStarve = g.time + T.HUNGER_MS;
  s.body = Array.from({ length: 5 }, (_, i) => ({ x: 5 - i, y: 10 }));
  s.dir = E.DIRS.right;
  s.cheek = { power: T.SHRINK, spitAt: g.tick + 3, left: 120 };
  // A scripted crossing four cells beyond the straight release point.
  target.isPlayer = true;
  target.body = Array.from({ length: 5 }, (_, i) => ({ x: 12, y: 15 + i }));
  target.dir = E.DIRS.up;
  const snakes = g.snakes.map(o => ({ id: o.id, body: o.body, dir: o.dir, stun: 0, leaps: 0, dashes: 0, wrap: 0, air: 0, land: -1 }));
  g.history = [{ snakes, holes: 0, fires: [], pecks: [] }];
  const snap = usual.save(g);
  const baseline = replay(usual, snap, s.id), candidate = replay(trial, snap, s.id);
  assert.equal(baseline.hit, false);
  assert.ok(candidate.hit && candidate.crossing);
  // This crossing is too late to allow a full reaction before impact.
  assert.ok(!candidate.warned && !candidate.dodge);
  const otherCarrier = { ...trial, restore: snapshot => trial.restore(snapshot, target.id) };
  assert.deepEqual(replay(otherCarrier, snap, s.id), baseline);
});

test('an earlier mushroom can hit during the next countdown without scoring for it', () => {
  const game = load(), { T, E } = game, g = game.start(123);
  const [s, target] = g.snakes;
  g.snakes.length = 2;
  g.food.length = 0;
  g.tick = T.OPENING_TICKS;
  g.time = 40000;
  for (const o of g.snakes) {
    o.isPlayer = true;
    o.dir = E.DIRS.right;
    o.nextStarve = g.time + T.HUNGER_MS;
  }
  // The carrier turned down onto a new mushroom on its previous release tick.
  s.body = [{ x: 5, y: 11 }, { x: 5, y: 10 }, { x: 4, y: 10 }];
  s.dir = E.DIRS.down;
  s.cheek = { power: T.SHRINK, spitAt: g.tick + T.CHEEK_TICKS - 1, left: 120 };
  g.spits.push({ x: 7, y: 10, dir: E.DIRS.right, left: 3, by: s.id, power: T.SHRINK, wilt: 60 });
  target.body = Array.from({ length: 5 }, (_, i) => ({ x: 8, y: 10 - i }));
  target.dir = E.DIRS.down;
  const saved = game.save(g);
  E.step(g);
  assert.ok(g.events.some(e => e.type === 'spat' && e.snake === s && e.hit === target.id));
  const r = replay(game, saved, s.id);
  assert.ok(r.released && !r.hit && !r.dodge);
});

test('a head walking onto the new shot on the release tick still counts', () => {
  const r = crossing(4, 2);
  assert.ok(r.released && r.hit && r.crossing && r.warned && r.dodge);
});
