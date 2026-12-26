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
    page.scrollTop = Math.max(0, guideOffset());
    spot.classList.add('spot');
  }
  $('records-close').focus({ preventScroll: true }); // (a plain focus scrolls the page back up to its Close: the lit row would be out of sight)

  function guideOffset() {
    const card = page.getBoundingClientRect(), target = spot.getBoundingClientRect();
    const usual = target.top - card.top - page.clientHeight / 3;
    if (row !== 'basic-crash') return usual;
    // Keep Steering with Crashes when both fit under the sticky tabs.
    // The card scales as it opens, but scrollTop is in unscaled pixels.
    const head = page.querySelector('.records-head').getBoundingClientRect().bottom;
    const steer = spot.previousElementSibling.getBoundingClientRect().top, scale = page.clientHeight / card.height;
    const first = (target.bottom - card.bottom) * scale, last = Math.round((steer - head) * scale);
    if (Math.round(first) > last) return Math.floor((target.top - head) * scale);
    return Math.min(last, Math.max(Math.ceil(first), usual));
  }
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
    Records.renderScores(recordsBody, newGame.rounds.get(theGame).entryId, scoresFilter, PLAYER_COLOR, dotByName);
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
// (Until the renderer can draw a picture, a stand-in: it draws a kind it
// doesn't know as an apple. Every kind has one, in case its picture fails.)
const GUIDE_STAND_IN = { capricious: '🎭', copycat: '🐱', 'basic-win': '👑', 'basic-steer': '🐍', 'basic-crash': '💥', 'basic-hunger': '🍽️', apple: '🍎', lean: '🍂', plentiful: '🧺', golden: '🌟', beetle: '🪲', goldbeetle: '🪲', dig: '🪲', pellet: '🟢', squash: '💦', baked: '🍎', roast: '🍖', mushroom: '🍄', goldcap: '🍄', leaf: '🍂', spill: '🪙', jump: '⤴️', flash: '⚡', cut: '✂️', failflash: '💫', wrap: '🔁', held: '✨', rests: '⏳', weather: '🌦️', rainbow: '🌈', away: '💤', fire: '🔥', knock: '🍎', island: '🏝️', hole: '🕳️', bridge: '🌉', land: '🚩', lostflag: '🚩' };
const GUIDE_UNDRAWN = new Set();
function renderGuide() {
  const px = Math.round(36 * (window.devicePixelRatio || 1));
  for (const [title, rows] of Lessons.rows) {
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
