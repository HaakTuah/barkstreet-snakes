// The game controller (see game/core.js): the Hall of Fame and the Field guide.

// ------------------------------------------------------ Hall of Fame

// One book, two doors: the trophy (or H) opens it on the Hall of Fame (or
// Your story, if that's where you were), the Field guide's book (or G) on
// the guide. In the book, a door's key goes to its tab, or closes it from there.
let recordsTab = 'scores', storyTab = 'scores', scoresFilter = 'all', recordsOpener = null;
const TAB_NAMES = { scores: 'Hall of Fame', stats: 'Your story', guide: 'Field guide' };

// (row: a guide row's kind, to open the guide at it, lit for a moment: your death card's "what got you")
function openRecords(tab = 'scores', row = null) {
  if (online && playerAlive() && (state === 'countdown' || state === 'running')) {
    toast(`The ${tab === 'guide' ? 'Field guide' : 'Hall of Fame'} can wait. Eyes on the bark.`, 1800, '', 'round'); // the round wouldn't (and over the countdown's card)
    return;
  }
  recordsTab = tab === 'guide' ? 'guide' : storyTab;
  // Napping, if you're playing alone (online, or only watching, the round goes on behind the dialog, and its card stays).
  if (!online && (state === 'countdown' || (state === 'running' && playerAlive() && !pendingCard))) napNow();
  recordsOpener = document.activeElement;
  recordsEl.hidden = false;
  keepAwake();
  mainEl.inert = true;
  renderRecordsSafely();
  const page = recordsEl.querySelector('.records-card'), spot = row && recordsTab === 'guide' && recordsBody.querySelector(`li[data-kind="${row}"]`);
  page.scrollTop = 0; // (a door opens its page at the top)
  if (spot) {
    page.scrollTop = Math.max(0, spot.getBoundingClientRect().top - page.getBoundingClientRect().top - page.clientHeight / 3);
    spot.classList.add('spot');
  }
  $('records-close').focus({ preventScroll: true }); // (a plain focus scrolls the page back up to its Close: the lit row would be out of sight)
}

function closeRecords() {
  recordsEl.hidden = true;
  keepAwake();
  mainEl.inert = false;
  const card = !overlay.classList.contains('hidden');
  const back = card && recordsOpener && overlay.contains(recordsOpener) ? recordsOpener : card ? (startBtn.hidden ? watchBtn : startBtn) : recordsOpener;
  back?.focus?.({ preventScroll: true });
}

function renderRecordsSafely() {
  recordsBody.textContent = '';
  try { renderRecords(); } catch { recordsBody.textContent = 'The Hall of Fame got scrambled. Clear it below to start afresh.'; }
}

function renderRecords() {
  if (recordsTab !== 'guide') storyTab = recordsTab;
  recordsEl.setAttribute('aria-label', TAB_NAMES[recordsTab]); // (the dialog is named for what it shows)
  recordsTabs.forEach(t => t.setAttribute('aria-pressed', String(t.dataset.tab === recordsTab)));
  filterTabs.forEach(t => t.setAttribute('aria-pressed', String(t.dataset.filter === scoresFilter)));
  filterEl.hidden = recordsTab !== 'scores';
  resetBtn.hidden = recordsTab === 'guide' || Records.isEmpty(); // (nothing there, or nothing yet, to clear)
  recordsBody.textContent = '';
  if (recordsTab === 'scores') {
    Records.renderScores(recordsBody, theGame.entryId, scoresFilter, PLAYER_COLOR, dotByName);
  } else if (recordsTab === 'guide') {
    renderGuide();
  } else {
    // Every persona's color, not just this round's, plus old names (Viper, Warden).
    const colors = { self: PLAYER_COLOR, Viper: '#c084fc', Warden: '#3b82f6', hunger: '#dc2626', wall: '#7a4a24', fire: '#f97316', woodpecker: '#27272a' }; // (hunger in Berry, the edge in Heartwood, fire in flame, the woodpecker in its black)
    for (const p of Object.values(CAST)) colors[p.name] = p.ink || p.color;
    Records.renderStats(recordsBody, colors, dotByName);
  }
}

// The Field guide: every food, power and danger, with its picture (drawn by
// the renderer, as it is on the log) and its rule in a line or two.
const secs = ms => Math.round(ms / 1000);
// A power's share of the stamina, in words, near enough: 'two fifths', 'three quarters'.
const SHARES = [[1 / 4, 'a quarter'], [1 / 3, 'a third'], [2 / 5, 'two fifths'], [1 / 2, 'half'], [2 / 3, 'two thirds'], [3 / 4, 'three quarters'], [4 / 5, 'four fifths'], [1, 'all']];
const share = ms => SHARES.find(([f]) => Math.abs(ms / TUNE.STAMINA_MS - f) < 0.04)?.[1] ?? `${Math.round(100 * ms / TUNE.STAMINA_MS)}%`;
const GUIDE_ROWS = [
  // (How to play opens here: the round in four lines, before the things on the log.)
  ['The basics', [
    ['basic-win', 'Winning', 'Last snake wriggling wins. Score counts what you eat.'],
    ['basic-steer', 'Steering', `${touchFirst ? 'Swipe the way to go' : 'The arrow keys (or WASD)'}. You never stop, so look ahead.`],
    ['basic-crash', 'Crashes', `An edge, a snake or your own tail costs you tail. At ${TUNE.MIN_LENGTH}, or boxed in, a crash ends you.`],
    ['basic-hunger', 'Hunger', `A hungry snake grows thin, then growls; one gone pale is shrinking. At ${TUNE.MIN_LENGTH} it starves. Your bar is under your name.`],
  ]],
  ['Food', [
    ['apple', 'Apple', `Worth 1, and a full tummy. ${inWords(TUNE.APPLES).replace(/^./, c => c.toUpperCase())} on the log at a time (a season can change that); leave one too long and it rots.`],
    [['lean', 'plentiful'], 'Seasons', `Each round has its food season. A lean or plentiful one is named after Go, then marked under the board: a bitten apple for a lean one, a basket for plenty. Lean: ${inWords(Engine.seasonApples('lean'))} apple at a time after the first ${secs(TUNE.BEETLE_FIRST_MS)} s, fewer beetles, and shorter meals, so some snakes starve. Plenty: ${inWords(Engine.seasonApples('plentiful'))} apples and more beetles, so snakes grow long and the log crowds. A normal round has no mark.`],
    ['golden', 'Golden apple', `Worth ${TUNE.GOLDEN_GROWTH}, a full bar of stamina, and a shield round your head for ${secs(TUNE.GOLDEN_SHIELD_MS)} s: it takes your next bump (no tail lost). Boxed in, it can’t save you. Everyone saw it land.`],
    ['beetle', 'Beetles', `Worth ${TUNE.BEETLE_GROWTH}, up to ${inWords(TUNE.BEETLE_MAX ?? 2)} out at once, even in sudden death. They scurry from heads at half your speed. A cornered one digs in: come straight at it and it’s gone, so be nearer, or cut it off from its burrow. They flee the woodpecker’s mark too, and it eats any still on it when it strikes.`],
    ['dig', 'Burrows', `${TUNE.BURROW_FROM_DIG ? 'A beetle that digs in leaves a burrow, and any burrow near it grows shut, so burrows keep apart. ' : ''}Only ${inWords(TUNE.BURROW_MAX)} stay open: a new one shuts the one unused longest. Beetles can still dive into a shutting burrow, but none come out.`],
    [['pellet', 'squash'], 'Beads', `What a crash knocks off, and what a dead snake leaves (${TUNE.CORPSE_EVERY === 2 ? 'every other segment' : TUNE.CORPSE_EVERY === 1 ? 'all of it' : `one segment in ${TUNE.CORPSE_EVERY}`}). Worth 1 each, and they rot. Your own beads you squash flat as you pass, so they feed nobody: run them over to keep them from the others.`],
    [['baked', 'roast'], 'Baked and roast', `Food left in a fire bakes: worth ${TUNE.COOKED_GROWTH}, if you can take the heat. Then it’s ash.`],
    ['mushroom', 'Mushroom', `Poison: ${TUNE.SHRINK} off your tail (never below ${TUNE.MIN_LENGTH}). A second later it comes back up and flies straight ahead of you, up to ${inWords(TUNE.SPIT_REACH)}: steer to aim it at a head; a body in the way stops it. You slide over your own while it’s wet. Each time it comes back up it takes one more, up to ${TUNE.SHRINK_MAX}, a shade darker. Step out of a dotted green line.`],
  ]],
  ['Golden things', [
    ['goldbeetle', 'Golden beetle', `${TUNE.LEAP_CHARGES} golden jumps that cost no stamina. Tap for a plain jump; hold it down and you fly all ${TUNE.GOLD_FLY} cells, steering in the air to land where it’s safe. You can carry up to ${TUNE.LEAP_MAX}.`],
    ['leaf', 'Golden leaf', `${TUNE.DASH_CHARGES} golden dashes: three cells at once, cutting through a body up to ${TUNE.DASH_THICK} thick and putting out every fire. Never at an edge or a hole: you blow up.`],
    ['goldcap', 'Golden mushroom', `Up in the rain. The edges wrap round for you, ${secs(TUNE.WRAP_MS)} s a mushroom (up to ${secs(TUNE.WRAP_MAX_MS)}). Going off one opens a blue portal and an orange one: anyone may follow you through, for a moment.`],
    ['spill', 'Spilled powers', `Knocked out (never just bumped), a snake drops the golden jumps and dashes it held where its head fell: a gold coin with its pips round it. Grab it before it fades and they’re yours, up to ${TUNE.LEAP_MAX} of each.`],
  ]],
  ['Your powers', [
    ['jump', 'Jump', `${touchFirst ? 'A tap' : 'Space or a click on the log'}: jump over snakes, holes or fire, up to ${TUNE.LEAP_REACH} cells, and land on the first free cell beyond. ${touchFirst ? 'Tap twice' : 'Press twice'} to jump now, even over open ground. ${touchFirst ? 'A tap' : 'A press'} made too early waits ${inWords(TUNE.LEAP_WINDOW)} moves for something to jump over, then gives up. A ring shows where you’ll land. Each jump takes ${share(TUNE.JUMP_STAMINA_MS)} of your stamina. Bump a flier in the air and you drop: onto a body or into a hole, you’re out. Lie on a flier’s ring before it lands and it’s out. Rivals will try that on you.`],
    ['flash', 'Dash', `${touchFirst ? 'A swipe the way you’re going' : 'E, Shift, a right-click on the log or the key you’re going'}: two cells in a blink, for ${share(TUNE.DASH_STAMINA_MS)} of your stamina.`],
    ['cut', 'Cuts', 'A dash cuts through a body one thick when there’s free log beyond it, and the part behind falls to beads. Leave fewer than 3 in front and that snake is out. You can cut your own body, to drop your tail and fit a pocket. A body along the edge, or against a hole or another body, can’t be cut from that side.'],
    ['failflash', 'Failed dash', `Dash into a head, a body too thick, the edge or a hole and it fails: ${TUNE.FAIL_LOSS} off your tail and a longer stun.`],
    ['held', 'Golden powers', 'Gold round a snake: it holds golden powers. Sky dots are golden jumps, ember diamonds golden dashes.'],
    ['rests', 'Stamina', `The stamina ring round your head: one stamina for jump and dash, full again ${secs(TUNE.STAMINA_MS)} s after it runs dry, sooner the more you eat. The sky notch is a jump’s worth, the ember one a dash’s. Spend it on one and it’s not there for the other. Eat past full and it banks, up to ${TUNE.STAMINA_BANK} bars. Every snake wears its own: grayer and heavy-eyed when it can’t afford either, bright-eyed when it’s full, glowing warm with some banked.`],
  ]],
  ['The log', [
    [['weather', 'rainbow'], 'Weather', `Weather comes in spells, the first about ${secs(TUNE.WEATHER_FIRST_MS)} s in. Sun: golden apples ${TUNE.SUN_GOLDEN} times as likely. Wind: a gust every ${TUNE.GUST_EVERY_MS / 1000} s drops an apple, up to ${inWords(TUNE.WINDFALL_MAX)} more than usual. Rain: ${inWords(TUNE.RAIN_MUSHROOMS)} more mushrooms come up. Storm, from ${secs(TUNE.STORM_FROM_MS)} s in: lightning every ${TUNE.STRIKE_MIN_MS / 1000} to ${TUNE.STRIKE_MAX_MS / 1000} s, never within ${inWords(TUNE.STRIKE_CLEARANCE)} cells of a head. The spot crackles for a second before it strikes. Snow, from ${secs(TUNE.SNOW_FROM_MS)} s in: ${inWords(Engine.seasonApples('normal', true))} apple at a time (${inWords(Engine.seasonApples('plentiful', true))} in a plentiful season), rotting twice as fast, and no new mushrooms or golden apples. Hunger comes ${TUNE.SNOW_HUNGER} times as fast. Rain and snow put fires out. Rain often follows a storm, and a rainbow sometimes follows rain, with a golden apple at its foot. In sudden death the sky clears for good.`],
    ['fire', 'Fire', 'Lightning lights it, and rain or snow puts it out. Crawl in and it takes 3 bites of tail.'],
    ['knock', 'Woodpecker', 'It comes in three acts. From about 1:00 it watches the log, a pale pool where it looks: where it looks last, it starts cutting. Then it cuts a piece out a few cells a peck, along a nicked line; the piece inside is faintly shaded while it cuts (whether it falls or stays: Islands). In its frenzy (sudden death) it cuts faster, down to the room the snakes need, then pecks at you: a head in its red strike ring crashes. It won’t shut you in if it can help it. Food in its mark flies to the ring it shows; a beetle still in it gets eaten.'],
    ['island', 'Islands', `What a strike cuts off stays only while it touches the edge and lies a jump away (${TUNE.LEAP_REACH} cells or fewer) from the rest of the log: an island, ringed pale. Anything else cut off falls with the strike, dark and streaked in its mark, so get off it. Before the frenzy, the piece the woodpecker cuts out at the edge stays; in the frenzy, its pieces fall, and an island falls once the log is out of a jump’s reach.`],
    ['hole', 'Holes', 'The woodpecker’s, once it starts pecking. Bumping one is a crash, like the edge; a peck right under your head is the end (in its fight, a crash).'],
    ['bridge', 'Bridges', 'A snake lying across a hole is a bridge: crawl onto its back there, or land on it from a jump. Get off onto bark before its tail passes, or you fall in.'],
    ['land', 'Borders', 'Sovereign’s realm and Colonist’s colonies. Cross one and its owner notices, and says so.'],
    ['lostflag', 'Lost flags', 'A flag the woodpecker pecks out is lost: the colony goes, and a capital moves.'],
  ]],
  ['Rivals who change', [
    ['capricious', 'Capricious', 'Does impressions of the others, every one before any again: their mark on its pink head, their line, their play.'],
    ['wildcard', 'Wildcard', 'Draws two or three habits each round. Its first boast gives one away. While napping or watching, tap its name for the rest.'],
    ['copycat', 'Copycat', 'Shadows whoever leads, in a pale copy of their colours, and plays as it has watched them play.'],
  ]],
  ['Online', [
    ['away', 'Gone quiet', `A friend whose connection goes quiet for ${TUNE.AWAY_MS / 1000} s, or who switches tabs, has an AI steer their snake until they’re back. It does the same for you. Any move of theirs takes the wheel straight back. A banner says they went quiet: after ${secs(TUNE.AWAY_TOAST_MS)} s for a connection, at once for a tab. A friend who leaves is steered by the AI for the rest of the round.`],
  ]],
];
// (Until the renderer can draw a picture, a stand-in: it draws a kind it
// doesn't know as an apple. Every kind has one, in case its picture fails.)
const GUIDE_STAND_IN = { wildcard: '🃏', capricious: '🎭', copycat: '🐱', 'basic-win': '👑', 'basic-steer': '🐍', 'basic-crash': '💥', 'basic-hunger': '🍽️', apple: '🍎', lean: '🍂', plentiful: '🧺', golden: '🌟', beetle: '🪲', goldbeetle: '🪲', dig: '🪲', pellet: '🟢', squash: '💦', baked: '🍎', roast: '🍖', mushroom: '🍄', goldcap: '🍄', leaf: '🍂', spill: '🪙', jump: '⤴️', flash: '⚡', cut: '✂️', failflash: '💫', wrap: '🔁', held: '✨', rests: '⏳', weather: '🌦️', rainbow: '🌈', away: '💤', fire: '🔥', knock: '🍎', island: '🏝️', hole: '🕳️', bridge: '🌉', land: '🚩', lostflag: '🚩' };
const GUIDE_UNDRAWN = new Set();
function renderGuide() {
  const px = Math.round(36 * (window.devicePixelRatio || 1));
  for (const [title, rows] of GUIDE_ROWS) {
    const head = document.createElement('h3');
    head.className = 'guide-head';
    head.textContent = title;
    const list = document.createElement('ul');
    list.className = 'guide';
    for (const [kinds, name, rule] of rows) {
      const li = document.createElement('li');
      li.dataset.kind = [].concat(kinds)[0]; // (your death's card opens the guide at its row)
      const pics = document.createElement('span');
      pics.className = 'guide-pics';
      pics.setAttribute('aria-hidden', 'true');
      for (const kind of [].concat(kinds)) pics.append(guidePic(kind, px));
      const text = document.createElement('p');
      const strong = document.createElement('strong');
      strong.textContent = name;
      const pause = document.createElement('span'); // (a screen reader hears the name, then the rule: not "Golden beetle 2 golden jumps")
      pause.className = 'sr-only';
      pause.textContent = '.';
      text.append(strong, pause, ' ', rule);
      li.append(pics, text);
      list.append(li);
    }
    recordsBody.append(head, list);
  }
}
// One thing's picture, a copy of the renderer's own (36 px, sharp at any density).
function guidePic(kind, px) {
  let art = null;
  try { if (!GUIDE_UNDRAWN.has(kind)) art = Render.guideSprite?.(kind, px); } catch { /* the stand-in, below */ }
  if (art?.width) {
    const c = document.createElement('canvas');
    c.width = art.width;
    c.height = art.height;
    c.getContext('2d').drawImage(art, 0, 0);
    c.className = 'guide-art';
    return c;
  }
  const span = document.createElement('span');
  span.className = 'guide-art stand-in';
  span.textContent = GUIDE_STAND_IN[kind] || '•';
  return span;
}

recordsTabs.forEach(t => click(t, () => { recordsTab = t.dataset.tab; renderRecordsSafely(); }));
filterTabs.forEach(t => click(t, () => { scoresFilter = t.dataset.filter; renderRecordsSafely(); }));
click($('records-open'), () => openRecords('scores'));
click($('guide-open'), () => openRecords('guide'));
click(howBtn, () => openRecords('guide', howRow));
// A door's key in the book: its tab, or out again from there.
function recordsKey(tab) {
  if ((tab === 'guide') === (recordsTab === 'guide')) return closeRecords();
  recordsTab = tab === 'guide' ? 'guide' : storyTab;
  renderRecordsSafely();
}
click($('records-close'), closeRecords);
recordsEl.addEventListener('click', e => { if (e.target === recordsEl) closeRecords(); });
click($('records-reset'), () => {
  if (!confirm('Clear every Hall of Fame row, your story and your Best? There’s no undo.')) return;
  Records.reset();
  best = 0;
  bestEl.textContent = 0;
  nameRow.hidden = true;
  renderRecords();
});
