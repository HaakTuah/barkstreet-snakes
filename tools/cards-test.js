// Cards share one reward and name offer, keep a field being edited and never carry over an action.
// Run by scope-test.js. Use the page's buttons and pending-card clock without starting a round.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function cardPage(touch = false) {
  const events = [], record = (...args) => events.push(...args), elements = new Map();
  function element(id) {
    if (!elements.has(id)) elements.set(id, {
      style: {}, querySelector: element, querySelectorAll: () => [],
      classList: {
        toggle(key, on) { this[key] = on; }, add(key) { this[key] = true; }, remove(key) { this[key] = false; },
      },
      addEventListener(type, fn) { this[type] = fn; },
      focus({ preventScroll }) { record(id, preventScroll); document.activeElement = this; },
    });
    return elements.get(id);
  }
  const document = { getElementById: element, querySelector: element, querySelectorAll: () => [], addEventListener() {} };
  const records = {
    getBest: () => 128, hasName: () => !!records.name, getName: () => records.name,
    ranks: {}, rankOf: id => records.ranks[id], MAX_SCORES: 10,
    rename(id, value) { record('rename', id, value); records.name = value; },
  };
  const page = vm.createContext({
    document, location: {}, URLSearchParams, matchMedia: () => ({ matches: touch }),
    performance: { now: () => { record('clock'); return 100; } }, TUNE: { CARD_TAP_MS: 10 },
    window: {
      addEventListener() {}, SnakeEngine: {}, SnakeRecords: records,
      SnakeAudio: { unlock() {}, play: record }, SnakeRender: { celebrate: () => record('celebrate') },
    },
    hideToast: () => record('hide'), closeNote: () => record('close'), renderLobby: parts => record(parts),
    setText: (el, text) => { el.textContent = text; }, say: record, flashFrame: record,
    updateControls: () => record('controls'), start: options => record('play', options.aiOnly),
  });
  const run = source => vm.runInContext(source, page);
  for (const file of ['core', 'cards', 'input', 'book']) run(fs.readFileSync(path.join(__dirname, '../game', file + '.js'), 'utf8'));
  page.openRecords = record;
  run('theGame = { snakes: [{ isPlayer: true, alive: false }, { alive: true }] }');
  events.length = 0;
  return { page, element, run, records, expect: (...expected) => assert.deepEqual(events.splice(0), expected) };
}

function checkCards() {
  const { page, element, run, records, expect } = cardPage();
  const card = element('.card'), input = element('name-input'), row = element('name-row');
  card.scrollTop = 72;
  const ready = { title: 'Ready?', text: 'Go', opponents: true, primary: 'Play', secondary: 'Watch', friends: true, how: 'Guide' };
  page.showCard(ready);
  expect('hide', 'close', undefined, 'Ready? Go.', '.card', true, 'controls');
  assert.equal(run('shownCard'), ready);
  assert.equal(card.scrollTop, 0);
  assert.equal(element('overlay').classList.hidden, false);
  function visibility(shown, hidden) {
    for (const id of shown) assert.equal(element(id).hidden, false, id);
    for (const id of hidden) assert.equal(element(id).hidden, true, id);
  }
  visibility(['hint', 'opponents', 'friends', 'how', 'card-links'], ['help']);

  run("state = 'lobby'");
  const lobby = { join: true }, actions = { primary: () => page.say('host'), secondary: () => page.say('back') };
  page.showCard({ title: 'Room', primary: 'Host', secondary: 'Back', lobby, actions });
  const click = (id, detail = 0) => element(id).click({ target: element(id), detail });
  click('start'); click('watch');
  expect('hide', 'close', lobby, 'Room.', 'start', true, 'controls', 'ui', 'host', 'ui', 'back');
  assert.equal(element('scoreboard').style.visibility, 'hidden');
  assert.equal(element('overlay-text').textContent, '');
  visibility(['help', 'start', 'watch'], ['hint', 'opponents', 'friends', 'how', 'card-links', 'overlay-text']);

  run("state = 'countdown'");
  page.showCard({ title: '1', primary: 'Go!', quiet: true, beat: true });
  expect('hide', 'close', undefined, '.card', true, 'controls');
  assert.equal(card.classList.beat, true);
  assert.equal(element('scoreboard').style.visibility, '');

  // A survivor still counts ahead. The guide goes to the cause. The clock starts after focus and controls.
  records.ranks.loss = { overall: 3, personal: 1 };
  const reward = { entryId: 'loss', newBest: true };
  page.loss = { title: 'Out!', text: 'Crash · 4th · 128', flavor: '*nods*', primary: 'Again', secondary: 'Watch',
    how: 'Field guide', howRow: 'basic-crash', reward };
  run("state = 'running'; pendingCard = loss");
  assert.equal(page.showPending(false), false);
  expect();
  assert.equal(page.showPending(true), true);
  expect('hide', 'close', undefined, 'best', 'celebrate', 'win', true,
    'Out! Crash, 4th, 128. Mimed: nods. New best: 128! Hall of Fame #4. Tab to carve your name:', '.card', true, 'controls', 'clock');
  assert.equal(run('cardShownAt'), 100);
  assert.equal(page.showPending(true), false);
  visibility(['overlay-text', 'overlay-flavor', 'overlay-badge', 'name-row', 'how', 'card-links'], ['friends']);
  assert.deepEqual(['overlay-title', 'overlay-text', 'overlay-flavor', 'start', 'watch', 'how'].map(id => element(id).textContent),
    ['Out!', 'Crash · 4th · 128', 'nods', 'Again', 'Watch', 'Field guide']);
  click('start', 1); click('how');
  expect('clock', 'ui', 'guide', 'basic-crash');

  run("state = 'over'");
  page.showCard({ title: 'Draw', primary: 'Again', reward });
  click('start');
  expect('hide', 'close', undefined, 'Draw. New best: 128!', 'start', true, 'controls', 'ui', 'play', false);
  assert.equal(card.classList.ended, true);
  assert.equal(card.classList.beat, false);
  assert.equal(run('howRow'), null);
  visibility(['overlay-badge'], ['name-row', 'watch', 'overlay-flavor', 'how', 'card-links']);

  // While typing, the field and the unsaved name survive the next card.
  records.ranks.third = { overall: 3, personal: 1 };
  const typing = { entryId: 'third' };
  page.showCard({ title: 'Bonk', reward: typing });
  input.value = 'Sprout';
  page.document.activeElement = input;
  page.showCard({ title: 'Over', reward: typing });
  input.change();
  expect('hide', 'close', undefined, 'Bonk. Hall of Fame #3. Tab to carve your name:', '.card', true, 'controls',
    'hide', 'close', undefined, 'Over. Hall of Fame #3. Tab to carve your name:', 'controls', 'rename', 'third', 'Sprout');
  assert.equal(row.classList.carved, true);
  assert.equal(element('name-rank').textContent, 'Carved: Sprout.');
  assert.equal(typing.carveOffered, 'Over');
  checkRanks();
  console.log('ok   cards, actions, pending rewards and the name field');
}

function checkRanks() {
  const { page, records, run, element, expect } = cardPage(true);
  run("state = 'over'");
  records.ranks.fourth = { overall: 4, personal: 1 };
  page.showCard({ title: 'Draw', reward: { entryId: 'fourth' } });
  expect('hide', 'close', undefined, 'Draw.', '.card', true, 'controls');
  assert.equal(element('name-row').hidden, true);
  records.ranks.own = { overall: 0, personal: 1 };
  const reward = { entryId: 'own', newBest: true };
  page.showCard({ title: 'Draw', reward });
  expect('hide', 'close', undefined, 'best', 'celebrate', 'win', true,
    'Draw. New best: 128! Top of your own list. Carve your name:', '.card', true, 'controls');
  records.name = 'Moss';
  page.showCard({ title: 'Draw', reward });
  expect('hide', 'close', undefined, 'Draw. New best: 128! Top of your own list, as Moss.', '.card', true, 'controls');
  assert.equal(element('name-input').value, 'Moss');
  assert.equal(element('name-row').classList.carved, true);

  run("state = 'paused'");
  page.showCard({ title: 'Nap', primary: 'Wake', focusCard: true });
  expect('hide', 'close', undefined, 'Nap.', '.card', true, 'controls');
  assert.equal(element('.card').classList.ended, false);
  run("state = 'lobby'");
  page.showCard({ title: 'Room', secondary: 'Back' });
  expect('hide', 'close', undefined, 'Room.', 'watch', true, 'controls');
  assert.equal(element('start').hidden, true);
  assert.equal(element('watch').hidden, false);
  assert.equal(element('overlay-badge').hidden, true);
  assert.equal(element('name-row').hidden, true);
}

module.exports = checkCards;
if (require.main === module) checkCards();
