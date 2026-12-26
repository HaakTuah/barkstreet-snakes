// The newest version, by itself between rounds (docs/design/36-updating.md).
// The page looks whether a newer version is out (version.js's build, asked
// for afresh) when it is shown again after being hidden and every 30 minutes,
// and when one is, it reloads into it on the start card or the round-over
// card, never during a round, with no question (records and settings are
// kept, as on any reload). Online, the host looks before opening a room, and
// a friend turned away for running another version looks then (hooks in
// game/friends.js). After an update the start card shows what is new for a
// few rounds (version.js's news). Loaded before game/: the game's names
// (state, online, the elements) are read only when it looks, never as it loads.
window.SnakeUpdate = (() => {
  const V = window.SnakeVersion;
  const AGAIN = 30 * 60 * 1000, ROUNDS = 3, ASK = 2500;
  const TRIED = 'snake-update', NEWS = 'snake-news'; // (sessionStorage: the build reloaded for, and what to do then; localStorage: the news seen, rounds left)
  // With cookies blocked even reading window.localStorage can throw.
  const box = name => { try { return window[name]; } catch { return null; } };
  const read = (s, k) => { try { return JSON.parse(box(s).getItem(k)); } catch { return null; } };
  const keep = (s, k, v) => { try { if (v == null) box(s).removeItem(k); else box(s).setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
  const tried = read('sessionStorage', TRIED);
  keep('sessionStorage', TRIED, tried && { to: tried.to }); // (what to do then is done once)
  let waiting = null, looking = null, going = false, notBefore = 0;

  const api = {
    // The build that is out now, or null (offline, or not served).
    latest: async () => {
      const res = await fetch('version.js', { cache: 'no-store' }); // (sw.js keeps no copy of this one: the offline copy's stays with its files)
      return res.ok ? /build: '([^']+)'/.exec(await res.text())?.[1] ?? null : null;
    },
    look, beforeRoom, news, started, waiting: () => waiting,
  };

  // Skip a half-published build this visit already tried to reload.
  function look() {
    if (going || !/^https?:$/.test(location.protocol)) return Promise.resolve(waiting);
    return (looking ??= api.latest()
      .then(b => { if (b && b !== V.build && b !== tried?.to) waiting = b; return waiting; })
      .catch(() => waiting)
      .finally(() => { looking = null; }));
  }

  // Only the solo start or round-over card, with no panel open or name being typed.
  function between() {
    if (online || (state !== 'ready' && state !== 'over')) return false;
    if (!recordsEl.hidden || !pickerEl.hidden) return false;
    return !document.activeElement?.matches('input, textarea, select');
  }

  // Fetch every file afresh (Pages caches for 10 minutes). Check still()
  // again in case a round started or a room was given up during the fetch.
  // A missing or slow file postpones the update for a minute.
  async function update(still, then = null) {
    going = true;
    const own = [...document.querySelectorAll('script[src], link[rel=stylesheet][href]')].map(e => e.getAttribute('src') || e.getAttribute('href')).filter(f => !/^https?:/.test(f));
    const files = [location.href.split('#')[0], './', ...own];
    navigator.serviceWorker?.getRegistration().then(r => r?.update()).catch(() => {});
    const fresh = await Promise.race([
      Promise.all(files.map(f => fetch(f, { cache: 'reload' }).then(r => r.ok, () => false))).then(all => all.every(Boolean)),
      new Promise(r => setTimeout(() => r(false), 5000)),
    ]);
    if (!fresh) notBefore = Date.now() + 60000;
    if (!fresh || !still()) { going = false; return false; }
    keep('sessionStorage', TRIED, { to: waiting, then });
    location.reload();
    return true;
  }

  // Before hosting or joining, or after a version mismatch, update only
  // while the same attempt is wanted. Return true if the page is updating.
  async function beforeRoom(code = null, still = () => true) {
    await Promise.race([look(), new Promise(r => setTimeout(r, ASK))]);
    if (!waiting || going) return false;
    const ok = () => still() && state === 'lobby' && !online;
    if (!ok()) return false;
    const there = () => {
      if (!ok()) return false;
      if (code) {
        const u = new URL(location.href);
        u.searchParams.set('join', code); // (the new version joins straight, as a friend's link does)
        try { history.replaceState(null, '', u.pathname + u.search); } catch { /* file:// */ }
      }
      return true;
    };
    return update(there, code ? null : 'host');
  }

  function lastNotice() {
    const v = read('localStorage', NEWS);
    if (typeof v?.on !== 'string' || v.on.length !== 10) return null;
    const day = new Date(v.on);
    if (!Number.isFinite(day.getTime()) || day.toISOString().slice(0, 10) !== v.on) return null;
    if (!Number.isInteger(v.left) || v.left < 0 || v.left > ROUNDS) return null;
    if (v.line !== undefined && (typeof v.line !== 'string' || v.line.length > 50 || !v.line.trim())) return null;
    return v;
  }
  const top = V.news[0], old = top && lastNotice();
  const same = old && (old.line === undefined ? old.on === top.on : old.line === top.line); // (older records have only the date)
  let returning = !!old;
  try { returning ||= top && Object.keys(box('localStorage')).some(k => /^snake-(best|highscores|name|stats)$/.test(k)); } catch { /* none */ } // (records or a name: what any load writes, such as the deck, doesn't count)
  let left = same ? old.left : returning ? ROUNDS : 0;
  if (top && (old?.line !== top.line || old?.on !== top.on)) keep('localStorage', NEWS, { on: top.on, line: top.line, left });
  function news() { return left > 0 ? `New: ${top.line}` : ''; }

  // A higher count than we last read means these words came back with fresh starts.
  let unsaved = 0;
  function started() {
    if (!left) return;
    const saved = lastNotice(), shared = saved?.line === top.line;
    if (shared && saved.left > left + unsaved) unsaved = 0;
    left = shared ? Math.max(0, saved.left - unsaved - 1) : left - 1;
    const failed = shared && saved.left > 0 && !keep('localStorage', NEWS, { on: saved.on, line: top.line, left });
    unsaved = !saved || failed ? unsaved + 1 : 0;
  }

  setInterval(() => {
    if (typeof state !== 'undefined' && waiting && !going && Date.now() >= notBefore && between()) update(between);
  }, 250);
  setInterval(look, AGAIN);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') look(); });

  // The host's room, opened as asked, now in the new version.
  if (tried?.then === 'host') addEventListener('load', () => setTimeout(() => { if (state === 'ready' && !online) { openFriends(); hostRoom(); } }, 0));

  return api;
})();
