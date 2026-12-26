// A refused host tick leaves a guest's entire board and pending turns alone (#817).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const ctx = vm.createContext({ window: {}, console });
for (const file of [...require('./game-files.js')(root), 'records.js', 'online.js']) vm.runInContext(read(file), ctx, { filename: file });
const { SnakeEngine: E, SnakeOnline: O } = ctx.window;
const humans = [{ name: 'A', peer: 'p0', color: O.HUMAN_COLORS[0] }];
const g = E.createGame({ humans, seed: 2 });
const round = O.round(g, humans, '', 'R1');
const first = g.snakes[0], head = first.body[0];
first.queue.push(E.DIRS.up);
g.holes.add(0);
const before = structuredClone(g);
const next = JSON.parse(JSON.stringify(O.tick(g, { holesFrom: 1, tickLen: 120 })));
next.k = 5; next.ms = 9; next.h.push(1);
next.s[0][2]++;
next.s[1][0] = 0;
next.e.push(['death', 1, 'starved', 'hunger', null, 5, 'hunger']);
function refused(msg) {
  const result = O.apply(g, msg, E.DIRS);
  assert.deepEqual(structuredClone(g), before);
  assert.equal(g.snakes[0], first);
  assert.equal(first.body[0], head);
  assert.equal(result, null);
}
refused({ k: 5, ms: 9 });
refused(null);
refused({});
for (const key of ['s', 'f', 'h', 'e', 'bu', 'po', 'sp', 'fi', 'un', 'sky', 'ac', 'w']) {
  const msg = { ...next };
  delete msg[key];
  refused(msg);
}
for (const change of [
  { t: 'plan' }, { k: -1 }, { ms: '9' }, { len: Infinity }, { s: [] }, { s: [...next.s, next.s[0]] },
  { sky: [-1, 0, 10, 0] }, { ac: [1, 1, 2] }, { w: [0] }, { f: [[1, 1, 0]] },
  { s: [...next.s.slice(0, -1), null] }, { f: [...next.f, null] }, { h: [E.GRID ** 2] },
  { e: [['death', 0]] }, { e: [['eat', 1, -1, 0, 0, 0, 0, 0]] }, { e: [['crash', 1]] },
  { e: [...next.e, null] }, { e: [...next.e, ['death', next.s.length, 'starved', 'hunger', null, 5, 'hunger']] },
]) refused({ ...next, ...change });
const maxData = Number(/\bMAX_DATA = (\d+)/.exec(read('net-relays.js'))[1]);
for (const [field, bad] of [
  [0, 2], [1, 4], [2, -1], [3, 'late'], [5, null], [5, []], [5, [E.GRID]], [5, ['<b>']], [5, ['../x']],
  [5, Array(maxData / 2).fill(0)], [27, NaN],
]) {
  const msg = structuredClone(next);
  msg.s.at(-1)[field] = bad;
  refused(msg);
}
const dying = O.apply(g, next, E.DIRS);
assert.equal(g.tick, 5);
assert.equal(g.time, 9);
assert.equal(first.eaten, next.s[0][2]);
assert.equal(first.body[0], head);
assert.equal(first.queue.length, 0);
assert.deepEqual([...g.holes], [0, 1]);
assert.equal(dying[0], g.snakes[1]);
assert.equal(g.events[0].snake, dying[0]);

// A growing snake crosses its own body. It fills the board except for its landing (3, 0).
// The second airborne tick has more segments than there are squares.
{
  const host = E.createGame({ seed: 2, personas: [] }), guest = E.createGame({ seed: 2, personas: [] });
  const s = host.snakes[0], body = [];
  for (let x = 0; x < E.GRID; x++) {
    const top = x < 3 ? 0 : 1;
    if (x % 2) for (let y = E.GRID - 1; y >= top; y--) body.push({ x, y });
    else for (let y = top; y < E.GRID; y++) body.push({ x, y });
  }
  for (let x = E.GRID - 1; x > 3; x--) body.push({ x, y: 0 });
  s.grow = 3;
  s.eaten = body.length - s.body.length + s.grow;
  s.body = body;
  host.food = [];
  E.leap(host, s);
  for (let step = 0; step < 3; step++) {
    E.step(host);
    const tick = JSON.parse(JSON.stringify(O.tick(host, { holesFrom: 0, tickLen: E.tickMs(host) })));
    assert.equal(s.body.length, E.GRID ** 2 + step);
    assert.ok(O.apply(guest, tick, E.DIRS));
    assert.deepEqual(structuredClone(guest.snakes[0].body), structuredClone(s.body));
  }
}

// The guest must wait for a usable board before it starts, or remembers the old cells for drawing.
const calls = [];
Object.assign(ctx, {
  Online: O, DIRS: E.DIRS, CAST: E.PERSONAS, theGame: g, state: 'countdown', online: { seat: -1, room: { id: 'p0' } },
  guesting: () => true, playerAlive: () => true, player: () => ctx.theGame.snakes[0], performance: { now: () => 10 },
  newGame: opts => { calls.push('new'); ctx.theGame = E.createGame({ ...opts, seed: 3 }); },
  go: () => { calls.push('go'); ctx.state = 'running'; },
  rememberPrev: s => calls.push(s.id), afterTick: () => calls.push('after'),
  updateHud() {}, updateControls() {}, showCard() {}, markYou() {},
});
// A guest on an older browser has the same seats, including the host's rivals.
vm.runInContext('Object.hasOwn = undefined', ctx);
const source = read('game/friends.js');
vm.runInContext(source.slice(source.indexOf('function fromHost('), source.indexOf('function hostLost(')), ctx);
ctx.fromHost({ ...round, first: { k: 5, ms: 9 } });
ctx.fromHost({ ...round, personas: round.personas.map(() => 'unknown') });
assert.equal(ctx.online.seat, -1);
assert.equal(ctx.theGame, g);
ctx.fromHost({ ...next, e: null });
assert.deepEqual(calls, []);
ctx.fromHost(round);
assert.equal(ctx.online.seat, 0);
assert.deepEqual(calls, ['new', 0, 1, 2, 3]);
calls.length = 0;
ctx.fromHost(next);
assert.deepEqual(calls, ['go', 0, 1, 2, 3, 'after']);
assert.equal(ctx.tickLen, 120);
assert.equal(ctx.theGame.tick, 5);
calls.length = 0;
ctx.fromHost({ ...next, k: 6, len: 80, s: null });
assert.deepEqual(calls, []);
assert.equal(ctx.theGame.tick, 5);
assert.equal(ctx.tickLen, 120);
ctx.fromHost({ ...next, k: 6, ms: 130, e: [] });
assert.deepEqual(calls, [0, 1, 2, 3, 'after']);
assert.equal(ctx.theGame.tick, 6);

// A spectator joining a round already in progress sees the current tick before the separate Go.
calls.length = 0;
ctx.online.room.id = 'viewer';
ctx.FLAVOR = { spectators: ['Watching'] };
ctx.pick = words => words[0];
ctx.fromHost(O.round(g, humans, '', 'R1'));
assert.equal(ctx.online.seat, -1);
assert.equal(ctx.theGame.tick, g.tick);
assert.equal(ctx.state, 'countdown');
ctx.fromHost({ t: 'phase', s: 'go' });
assert.deepEqual(calls, ['new', 0, 1, 2, 3, 'go']);
