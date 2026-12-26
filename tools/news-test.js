// #887, design 36: one notice can follow another on the same day. Run by sw-test.js.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ok = require('./ok.js');
let updater;
const on = '2026-11-19', later = '2026-11-20';
const store = () => ({ getItem(k) { return this[k] ?? null; }, setItem(k, v) { this[k] = v; } });
const saved = s => JSON.parse(s['snake-news']);
const blocked = () => { throw new Error('Storage unavailable'); };

// One updater per page. Only a sample runs its callbacks, even when the game
// starts and goes straight to running between two samples.
function newsPage(s, line, { day = on, build = 'one', document = { addEventListener() {} } } = {}) {
  const window = { SnakeVersion: { build, news: line ? [{ on: day, line }] : [] }, get localStorage() { return s ?? blocked(); }, addEventListener() {} };
  const timers = [], now = () => 0;
  const page = vm.createContext({
    window, document, location: { protocol: 'file:' }, performance: { now }, Date: class extends Date { static now = now; },
    setInterval: fn => timers.push(fn),
    sample() { for (const tick of timers) tick(); },
  });
  updater ??= new vm.Script(fs.readFileSync(path.join(__dirname, '..', 'update.js'), 'utf8'), { filename: 'update.js' });
  updater.runInContext(page);
  return page;
}

function load(s, line, day, build) {
  const page = newsPage(s, line, { day, build });
  return (...states) => {
    for (const state of states) {
      if (state === 'start') { page.window.SnakeUpdate.started?.(); continue; }
      page.state = state;
      page.sample();
    }
    return page.window.SnakeUpdate.news();
  };
}

function checkNotices() {
  const s = store();
  ok(load(s, 'First')() === '' && saved(s).left === 0, 'a first visit skips the current notice');
  ok(load(s, 'First', on, 'two')() === '' && saved(s).left === 0, 'a build without a new line stays quiet');
  const second = load(s, 'Second');
  ok(second() === 'New: Second' && saved(s).left === 3, 'another notice the same day gets three starts after a spent one');
  second('ready', 'start', 'countdown', 'countdown', 'running', 'paused', 'countdown');
  ok(saved(s).left === 2, 'a start counts once and waking takes no round');
  ok(load(s, 'Second')() === 'New: Second' && saved(s).left === 2, 'reopening the game keeps the two remaining starts');
  ok(load(s, 'Second', later)() === 'New: Second' && saved(s).left === 2, 'the same words keep their count across dates');
  const third = load(s, 'Third', later);
  ok(third() === 'New: Third' && saved(s).left === 3, 'different words the same day replace a partly spent notice');
  ok(third('ready', 'start', 'countdown', 'over', 'start', 'countdown') === 'New: Third' && saved(s).left === 1, 'starts from both cards count');
  ok(third('over', 'start', 'countdown') === '' && load(s, 'Third', later)() === '' && saved(s).left === 0, 'gone after three starts, including on reload');
  ok(load(s, 'Fourth', '2026-11-21')() === 'New: Fourth' && saved(s).left === 3, 'new words on a new date still count');

  for (const left of [0, 1, 3]) {
    const old = store();
    old['snake-news'] = JSON.stringify({ on, left });
    ok(load(old, 'First')() === (left ? 'New: First' : '') && saved(old).left === left, `a date alone keeps ${left} starts on the same day`);
    ok(load(old, 'Second')() === 'New: Second' && saved(old).left === 3, `a later change that day gets three starts after inheriting ${left}`);
  }
  const old = store();
  old['snake-news'] = JSON.stringify({ on, left: 0 });
  ok(load(old, 'Third', later)() === 'New: Third' && saved(old).left === 3, 'a date alone still recognises a new day');
  ok(load(old, null)('ready', 'start', 'countdown') === '' && saved(old).left === 3, 'no news consumes nothing');

  const bad = [null, true, [], {}, ...['not a date', '2026-02-31', '../path', '<b>hi</b>', [on]].map(on => ({ on, left: 1 })),
    ...[-1, 4, 0.5, '2', [], {}].map(left => ({ on, left })),
    ...[0, null, [], {}, '', ' ', 'x'.repeat(51)].map(line => ({ on, line, left: 1 }))];
  const failed = ['{', ...bad.map(v => JSON.stringify(v))].filter(raw => {
    const broken = { ...store(), 'snake-news': raw };
    return load(broken, 'First')() !== '' || saved(broken).left !== 0;
  });
  ok(!failed.length, 'malformed records alone are no sign of a returning player', failed.join(', '));
  ok(load(null, 'First')() === '', 'blocked storage still lets the page start');
  ok(load({ ...store(), getItem: blocked }, 'First')() === '', 'a read error is harmless');
  ok(load({ ...store(), 'snake-deck': '[]' }, 'First')() === '', 'a saved deck alone still counts as a first visit');
  for (const key of ['snake-name', 'snake-best', 'snake-highscores', 'snake-stats']) {
    const prior = { ...store(), [key]: '1' };
    ok(load(prior, 'First')() === 'New: First' && saved(prior).left === 3, `${key} marks a previous visit without a notice`);
  }
  const full = { ...store(), 'snake-name': '"Ada"', setItem: blocked };
  const first = load(full, 'First');
  ok(first('ready', 'start', 'countdown') === 'New: First', 'a name still counts when the browser cannot save the notice');
  ok(first('ready', 'start', 'countdown', 'ready', 'start', 'countdown') === '', 'the count still expires in the tab if saving fails');

  for (const day of [on, later]) {
    const shared = { ...store(), 'snake-best': '1' };
    const earlier = load(shared, 'First'), newer = load(shared, 'Second', day, 'two');
    newer('ready', 'start', 'countdown');
    earlier('ready', 'start', 'countdown');
    ok(saved(shared).line === 'Second' && saved(shared).left === 2, `an older tab leaves the replacement on ${day} alone`);
    newer('over', 'start', 'countdown', 'over', 'start', 'countdown');
    earlier('over', 'start', 'countdown');
    ok(load(shared, 'Second', day)() === '' && saved(shared).left === 0, `a spent replacement on ${day} stays gone on reload`);

    const pair = { ...store(), 'snake-news': JSON.stringify({ on, left: 3 }) };
    const a = load(pair, 'First'), b = load(pair, 'First', day, 'two');
    b('ready', 'start', 'countdown');
    a('ready', 'start', 'countdown');
    ok(saved(pair).on === day && saved(pair).left === 1, `tabs with the same words share starts and keep the date ${day}`);
    ok(a('over', 'start', 'countdown') === '' && saved(pair).left === 0, `the third start across both tabs finishes the notice on ${day}`);
    ok(b('over', 'start', 'countdown') === '' && saved(pair).left === 0, `the other tab cannot bring back the notice on ${day}`);
  }

  const again = { ...store(), 'snake-best': '1' };
  const before = load(again, 'First');
  before('ready', 'start', 'countdown', 'over', 'start', 'countdown');
  ok(saved(again).left === 1, 'a tab keeps one start before the words change');
  load(again, 'Second');
  const after = load(again, 'First');
  ok(saved(again).left === 3, 'the first words get three fresh starts when they return');
  before('ready', 'start', 'countdown');
  ok(saved(again).left === 2 && before() === 'New: First', 'the earlier tab spends just one of the three fresh starts', `left ${saved(again).left}`);
  after('over', 'start', 'countdown');
  ok(saved(again).left === 1, 'the new tab shares the remaining starts');
  ok(before('over', 'start', 'countdown') === '' && saved(again).left === 0, 'the last shared start clears the returning notice');

  load(again, 'Second');
  load(again, 'First');
  ok(before('start') === '' && saved(again).left === 3, 'a tab already showing the intro leaves the fresh notice alone');

  const delayed = { ...store(), 'snake-best': '1' };
  const here = load(delayed, 'First'), there = load(delayed, 'First');
  delayed.setItem = blocked;
  here('start');
  delayed.setItem = store().setItem;
  there('start');
  ok(saved(delayed).left === 2, 'the other tab spends one start while the first has an unsaved start');
  ok(here('start') === '' && saved(delayed).left === 0, 'once saving works, both tabs’ starts count');

  const changed = { ...store(), 'snake-best': '1' };
  const early = load(changed, 'First');
  early('start');
  changed.setItem = blocked;
  early('start');
  ok(saved(changed).left === 2, 'the second start could not be saved');
  changed.setItem = store().setItem;
  load(changed, 'Second');
  load(changed, 'First');
  early('start');
  ok(saved(changed).left === 2, 'a higher saved count means the unsaved start belonged to an earlier notice', `left ${saved(changed).left}`);

  const direct = { ...store(), 'snake-best': '1' };
  const play = load(direct, 'First');
  play('ready', 'countdown', 'running', 'paused', 'countdown');
  ok(saved(direct).left === 3, 'polling alone never spends a notice');
  play('start');
  ok(saved(direct).left === 2, 'an accepted start spends one before any timer tick');
}

module.exports = { newsPage, store, checkNotices };
if (require.main === module) checkNotices();
