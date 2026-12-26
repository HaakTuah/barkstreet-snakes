// Design 36, #887. A direction can start and reach Go between two updater checks.
// Use the page's handlers and notice store. No ticks, drawing or connections.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ok = require('./ok.js');
const { newsPage, store, checkNotices } = require('./news-test.js');
const returning = () => ({ ...store(), 'snake-name': '"Ada"' });
const element = () => ({ hidden: true, addEventListener(type, fn) { this[type] = fn; } });

let scripts;
function load(localStorage = returning()) {
  const page = newsPage(localStorage, 'Second', { build: 'dev', document: element() });
  const DIRS = { right: { x: 1, y: 0 }, up: { x: 0, y: -1 } };
  const snake = { dir: DIRS.right, body: [{ x: 1, y: 0 }, { x: 0, y: 0 }], queue: [] };
  Object.assign(page, {
    navigator: {}, $: element,
    state: 'ready', pendingCard: null, cardActions: null, napOver: null, online: null, touchFirst: false,
    hosting: () => page.online?.role === 'host', guesting: () => page.online?.role === 'guest',
    DIRS, TUNE: { QUEUE: 2, OPPONENTS: 3 }, FLAVOR: {}, pick: () => '', player: () => snake, playerAlive: () => true,
    Sound: { unlock() {}, play() {} }, Render: {}, Chatter: { onBubble() {}, onSpeak() {} }, Lessons: { atGo() {} },
    updateControls() {}, buildOpponents() {}, hideCard() {}, hideToast() {}, markYou() {}, flashFrame() {}, say() {},
    lineUp: () => [], updateHud() {}, showCard() {}, SnakeAI: { POOL: [] }, Records: { undeal() {}, seats: () => [] },
    Online: { newCode: () => 'K7QXM', round: (_, humans) => ({ t: 'round', humans }), apply() {} },
  });
  for (const name of ['boardEl', 'overlay', 'startBtn', 'watchBtn', 'pauseBtn', 'muteBtn', 'musicBtn', 'voicesBtn',
    'speedEl', 'chatterBtn', 'nameInput', 'recordsEl', 'pickerEl', 'friendsBtn', 'lobbyCopy', 'lobbyLink', 'lobbyCode',
    'lobbyJoin', 'lobbyName']) page[name] = element();
  scripts ??= ['game/round.js', 'game/input.js', 'game/friends.js'].map(file =>
    new vm.Script(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), { filename: file }));
  for (const script of scripts) script.runInContext(page);
  page.newGame = ({ aiOnly = false } = {}) => { page.theGame = { withPlayer: !aiOnly, snakes: [], holes: new Set() }; };
  page.newGame();
  page.showBeat = () => {};
  page.key = (key, code = key, repeat = false) => page.document.keydown({ key, code, repeat, target: page.document, preventDefault() {} });
  page.left = () => JSON.parse(localStorage['snake-news']).left;
  return page;
}

function checkStarts() {
  const saved = returning(), counts = [];
  for (const [key, code] of [['ArrowUp'], ['w', 'KeyW'], ['ArrowRight']]) {
    const page = load(saved), before = page.left();
    page.key(key, code, true);
    ok(page.state === 'ready' && page.left() === before && page.window.SnakeUpdate.news() === 'New: Second', key + ' held on Ready leaves the notice alone');
    page.key(key, code);
    const running = page.state === 'running', left = page.left();
    counts.push(left);
    page.sample();
    ok(running && page.state === 'running' && page.left() === left, key + ' starts straight away');
  }
  ok(counts.join() === '2,1,0' && load(saved).window.SnakeUpdate.news() === '', 'three immediate starts with reloads finish the notice', counts.join());

  const solo = load();
  solo.sample();
  solo.key('Enter');
  ok(solo.state === 'countdown' && solo.left() === 2, 'Play counts when the countdown begins');
  solo.sample();
  solo.key('Enter');
  solo.state = 'paused';
  solo.key('ArrowUp');
  ok(solo.state === 'running' && solo.left() === 2, 'skipping the countdown and steering out of a nap spend nothing');
  solo.state = 'paused';
  solo.start();
  ok(solo.state === 'countdown' && solo.left() === 2, 'Start over during a nap spends nothing');
  solo.state = 'over';
  solo.watchBtn.click({ detail: 0 });
  ok(solo.state === 'countdown' && solo.left() === 1, 'Watch from the round-over card counts');

  const host = load(), guest = load();
  host.online = { role: 'host', players: [{ id: 'host' }, { id: 'friend' }], room: { broadcast(msg) { if (msg.t === 'round') guest.guestRound(msg); } } };
  guest.online = { role: 'guest', room: { id: 'friend' } };
  for (const state of ['lobby', 'over']) {
    host.state = guest.state = state;
    guest.key('Enter');
    ok(guest.state === state && guest.left() === 3, 'a guest cannot start a round from ' + state);
    host.online.lineup = { keys: ['mason', 'ghost'], fresh: [] };
    host.startOnlineRound();
    const left = state === 'lobby' ? 3 : 2;
    ok([host, guest].every(p => p.state === 'countdown' && p.left() === left), 'both players count a rematch only, from ' + state);
  }
}

module.exports = { checkNotices, checkStarts };
if (require.main === module) checkStarts();
