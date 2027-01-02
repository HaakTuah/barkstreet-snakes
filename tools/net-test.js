#!/usr/bin/env node
// Checks the online connections, each way in, without a network.
// First net.js runs in Node with stand-ins for PeerJS and for the relays (net-relays.js), each playing a way a room
// can be reached or not: a friend tries the broker first and the relays once it can't find the room or has had its
// head start; a room opens on both and is hosted on whichever answers; and the card's words name the part that
// failed, finding each other (no service answered, no room behind the code, or a room that never answered) or the
// route between the browsers. Its clock runs a hundred times fast.
// Then net-relays.js runs for real in headless Chrome (tools/browser.js): its signing against BIP-340's own test
// vectors, and the online round trip through the relays, a host and a friend in two windows of the game
// (?way=relays) with a stand-in for the relays between them: the friend joins by the code, the round starts, the
// friend's board follows the host's ticks and the host times the friend's pongs, a code sharing the room's topic
// can't get in, and the friend leaves; and the handshake's keys (the same code agrees, another doesn't).
// That the real relays, PeerJS's file and its broker work is shown on the PR's preview (?way=relays and ?way=broker),
// not here: no suite reaches the network.
//
//   node tools/net-test.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const report = require('./ok.js');
const { launch, serve, checkedFixture } = require('./browser');
const fixture = checkedFixture(process), isolated = !!fixture;
// Stop at the first failure. In isolation throw so the socket closes before exit.
function ok(cond, what, detail) {
  if (isolated && !cond) throw new Error(what);
  report(cond, what, detail);
}

const FAST = 100;
const root = path.join(__dirname, '..');
const code = fs.readFileSync(path.join(root, 'net.js'), 'utf8');
// (a relay note's and a relayed message's own limits, as net-relays.js holds them: each "too long" case is one past)
const relaysCode = fs.readFileSync(path.join(root, 'net-relays.js'), 'utf8');
const MAX_NOTE = Number(/\bMAX_NOTE = (\d+)/.exec(relaysCode)?.[1]), MAX_DATA = Number(/\bMAX_DATA = (\d+)/.exec(relaysCode)?.[1]);

const emitter = () => {
  const on = new Map();
  return {
    on(e, f) { (on.get(e) || on.set(e, []).get(e)).push(f); },
    once(e, f) { const g = (...a) => { this.off(e, g); f(...a); }; g.f = f; this.on(e, g); },
    off(e, f) { on.set(e, (on.get(e) || []).filter(g => g !== f && g.f !== f)); },
    emit(e, ...a) { for (const f of [...(on.get(e) || [])]) f(...a); },
  };
};
const later = (f, ms) => setTimeout(f, ms / FAST);
// A channel as both ways give one (PeerJS's DataConnection, net-relays.js's channel).
const channel = peer => {
  const conn = Object.assign(emitter(), { peer, open: false, closed: false, sent: [] });
  conn.send = m => conn.sent.push(m);
  conn.close = () => { if (conn.closed) return; conn.closed = true; conn.open = false; conn.emit('close'); };
  conn.opens = () => { conn.open = true; conn.emit('open'); };
  return conn;
};

// What each way does is set by the plan of the case at hand: plan.open(peer) and plan.connect(peer, conn) for the
// broker; plan.relays, the relays' answer to a friend (a channel that opens, or a failure's type) after plan.relaysMs,
// and plan.listen, theirs to a host. calls counts what was asked of each.
let plan = {}, calls = {};
function Peer(id) {
  const peer = Object.assign(emitter(), { id: typeof id === 'string' ? id : 'guest1', destroyed: false });
  calls.broker = [...(calls.broker || []), peer.id];
  peer.destroy = () => { peer.destroyed = true; };
  peer.reconnect = () => {};
  peer.connect = () => {
    const conn = channel('host');
    later(() => plan.connect?.(peer, conn), 10);
    return conn;
  };
  later(() => plan.open ? plan.open(peer) : peer.emit('open'), 10);
  return peer;
}
const Relays = {
  connect(name, _ice, _ms, stop) {
    calls.relays = [...(calls.relays || []), name];
    stop?.addEventListener('abort', () => { calls.relaysStopped = true; });
    return new Promise((resolve, reject) => later(() => {
      const r = plan.relays || 'unreachable';
      if (typeof r === 'string') return reject({ type: r });
      resolve({ id: 'relay-0123456789abcdef', conn: r });
      later(() => r.opens(), 10);
    }, plan.relaysMs ?? 100));
  },
  listen(name, _ice, onConnection) {
    calls.listen = [...(calls.listen || []), name];
    return new Promise((resolve, reject) => later(() => {
      if (plan.listen !== 'ok') return reject({ type: 'unreachable' });
      calls.onConnection = onConnection;
      resolve({ close() { calls.listenClosed = (calls.listenClosed || 0) + 1; } });
    }, 1000)); // (the relays open the room slower than the broker: a second for the keys and the sockets)
  },
};
const window = { Peer, SnakeRelays: Relays };
vm.runInNewContext(code, {
  window, console, performance, AbortController,
  setTimeout: later, clearTimeout, setInterval: (f, ms) => setInterval(f, ms / FAST), clearInterval,
});
const Net = window.SnakeNet;

/** Joining under a plan: { said: the card's words, or 'joined'; id; took: game time, ms }. */
async function join(p) {
  plan = p; calls = {};
  const t0 = performance.now();
  try {
    const room = await Net.join('MOSSY', { onMessage() {}, onLost() {} });
    const took = (performance.now() - t0) * FAST;
    room.close();
    return { said: 'joined', id: room.id, took };
  } catch (err) { return { said: err.message, took: (performance.now() - t0) * FAST }; }
}
/** Hosting under a plan: { said: the card's words, or 'hosted'; room }. */
async function host(p, codes = ['MOSSY']) {
  plan = p; calls = { joins: [], messages: [] };
  let n = 0;
  try {
    const room = await Net.host({ newCode: () => codes[Math.min(n++, codes.length - 1)], onJoin: id => calls.joins.push(id), onLeave() {}, onMessage: (id, m) => calls.messages.push([id, m]) });
    return { said: 'hosted', room };
  } catch (err) { return { said: Net.explain(err) }; }
}
const opens = (_, c) => c.opens();
const services = /^Couldn’t find each other: none of the services that introduce players answered/;
const noRoom = /^There’s no room with that code/, silent = /^Couldn’t find each other: the room didn’t answer/;
const route = /^Found the room, but couldn’t connect/;
const fails = (peer, type) => peer.emit('error', { type });

async function inNode() {
  let r = await join({ connect: opens });
  ok(r.said === 'joined' && !calls.relays, 'a room the broker reaches is joined through it, the relays left alone');

  r = await join({ open: peer => fails(peer, 'network') });
  ok(services.test(r.said) && calls.relays?.[0] === 'barkbite-mossy', 'the broker and the relays out of reach: finding each other failed, both tried', r.said);
  r = await join({ open: () => {} });
  ok(services.test(r.said) && calls.relays, 'the broker never answering and the relays out of reach: finding each other failed', r.said);
  r = await join({ connect: peer => fails(peer, 'peer-unavailable'), relays: 'unanswered' });
  ok(noRoom.test(r.said) && r.took < 3000, 'no room on the broker, none answering on the relays: no room with that code, said at once', `${r.said} (${Math.round(r.took)} ms)`);
  r = await join({ connect: () => {}, relays: 'unanswered' });
  ok(silent.test(r.said), 'a room silent on both ways: finding each other failed', r.said);

  r = await join({ connect: (_, c) => { c.emit('iceStateChanged', 'checking'); later(() => c.emit('iceStateChanged', 'failed'), 100); } });
  ok(route.test(r.said) && r.took < 3000 && !calls.relays, 'a room that answered, but no route through: the route failed, said at once, the relays not tried (their route is the same)', `${r.said} (${Math.round(r.took)} ms)`);
  r = await join({ connect: (_, c) => c.emit('iceStateChanged', 'checking'), relays: 'unanswered' });
  ok(route.test(r.said), 'a room that answered, with routes tried till time ran out: the route failed', r.said);

  r = await join({ connect: peer => fails(peer, 'peer-unavailable'), relays: channel('host') });
  ok(r.said === 'joined' && r.id.startsWith('relay-') && r.took < 3000, 'no room on the broker, but on the relays: joined through them, at once', `${r.said} ${r.id} (${Math.round(r.took)} ms)`);
  r = await join({ open: peer => fails(peer, 'server-error'), relays: channel('host') });
  ok(r.said === 'joined' && r.id.startsWith('relay-'), 'the broker out of reach: joined through the relays', r.said);
  r = await join({ open: () => {}, relays: channel('host') });
  ok(r.said === 'joined' && r.id.startsWith('relay-') && r.took >= 4000 && r.took < 8000, 'the broker hanging: joined through the relays after the broker’s head start', `${r.said} (${Math.round(r.took)} ms)`);
  r = await join({ open: peer => later(() => peer.emit('open'), 4500), connect: opens, relays: channel('host'), relaysMs: 3000 });
  ok(r.said === 'joined' && !r.id.startsWith('relay-') && calls.relaysStopped, 'the broker connecting after its head start: joined through it, the relays’ try stopped', `${r.said} ${r.id}`);
  const late = channel('host');
  r = await join({ connect: (_, c) => later(() => c.opens(), 6000), relays: late, relaysMs: 200 });
  ok(r.said === 'joined' && r.id.startsWith('relay-'), 'both ways under way: the first open wins', r.said);

  let h = await host({ open: peer => fails(peer, 'server-error') });
  ok(services.test(h.said) && calls.listen?.length === 1, 'hosting with the broker and the relays out of reach: finding each other failed', h.said);
  h = await host({ listen: 'ok' });
  ok(h.said === 'hosted' && h.room.code === 'MOSSY' && calls.broker[0] === 'barkbite-mossy' && calls.listen[0] === 'barkbite-mossy', 'a room opens on the broker and the relays at once, under one name');
  h.room.close();
  await new Promise(r => later(r, 2000));
  ok(calls.listenClosed === 1, 'closing the room closes it on the relays too, even while they were still opening it');
  h = await host({ open: peer => fails(peer, 'network'), listen: 'ok' });
  ok(h.said === 'hosted', 'the broker out of reach: the room opens on the relays', h.said);
  const friend = channel('relay-fedcba9876543210');
  calls.onConnection(friend);
  friend.opens();
  for (const junk of [null, undefined, '', 'hello', 42]) friend.emit('data', junk); // (nothing at all, and not an object: an array or {} goes on to the game, which reads no kind in it)
  friend.emit('data', { t: 'hello' });
  ok(calls.joins[0] === 'relay-fedcba9876543210' && calls.messages.length === 1 && calls.messages[0]?.[1]?.t === 'hello', 'a friend who came by the relays joins the room and is heard, as one by the broker, and nothing that isn’t a message reaches the game', JSON.stringify(calls.messages));
  // (a ninth connection at once, past MAX_CONNECTIONS in net.js, is closed unheard)
  const more = Array.from({ length: 8 }, (_, i) => channel('relay-' + String(i).padStart(16, '0')));
  for (const c of more) { calls.onConnection(c); c.opens(); }
  ok(more.slice(0, 7).every(c => !c.closed) && more[7].closed && calls.joins.length === 8, 'eight friends at once, and a ninth is closed unheard', `${calls.joins.length} joined`);
  h.room.close();
  h = await host({ open: peer => peer.id === 'barkbite-mossy' ? fails(peer, 'unavailable-id') : peer.emit('open'), listen: 'ok' }, ['MOSSY', 'K7QXM']);
  await new Promise(r => later(r, 2000));
  ok(h.said === 'hosted' && h.room.code === 'K7QXM' && calls.listen.join() === 'barkbite-mossy,barkbite-k7qxm' && calls.listenClosed === 1, 'a code the broker says is taken: a new one, on both ways', `${h.said} ${h.room?.code} ${calls.listen}`);
  h.room.close();
  h = await host({ open: peer => later(() => peer.id === 'barkbite-mossy' ? fails(peer, 'unavailable-id') : peer.emit('open'), 2500), listen: 'ok' }, ['MOSSY', 'K7QXM']);
  ok(h.said === 'hosted' && h.room.code === 'K7QXM', 'a code the broker says is taken after the relays opened it: still replaced, never shown', `${h.said} ${h.room?.code}`);
  h.room.close();
  h = await host({ open: () => {}, listen: 'ok' });
  ok(h.said === 'hosted' && h.room.code === 'MOSSY', 'the broker hanging: the room opens on the relays once the broker has had its time');
  h.room.close();
  h = await host({});
  ok(h.said === 'hosted', 'the relays out of reach: the room opens on the broker');
  h.room.close();
}

// In the host window during the first real join only. Repeated posts are
// normal. A missed observation is unknown, never evidence of absence.
function observeJoin(form, friend, host) {
  let submitted = false, offered = false, answered = false, guest = false, two = false, ordered = true;
  form.addEventListener('submit', e => { submitted = e.isTrusted === true; }, { once: true, passive: true });
  return {
    offer() { if (!submitted) ordered = false; offered = true; },
    answer() { if (!offered) ordered = false; answered = true; },
    sample() {
      try { guest ||= friend.SnakeDebug.online()?.role === 'guest'; } catch {}
      try { two ||= host.SnakeDebug.online()?.players.length === 2; } catch {}
      if (!answered && (guest || two)) ordered = false;
      if (!ordered || !submitted) return '';
      return [submitted, offered, answered, guest, two].map(seen => seen ? '1' : '?').join('');
    },
  };
}

// A stand-in for every relay at once, in the host's window: sockets that speak Nostr's REQ and EVENT, passing each
// event to every subscription of its kind and topic (the relays' own checks of a signature are left to the preview).
const HUB = `(() => {
  const subs = [];
  return () => {
    const ws = { readyState: 0, onopen: null, onmessage: null, onclose: null,
      send(text) {
        const m = JSON.parse(text);
        if (m[0] === 'REQ') subs.push({ ws, sub: m[1], f: m[2] });
        if (m[0] !== 'EVENT') return;
        (window.relayed ||= new Set()).add(m[1].id); // (each note once, however many relays it went to)
        (window.posted ||= new Map()).set(m[1].id, m[1].content);
        ${isolated ? `try {
          if (hub.join && m[1].content.startsWith('{"k":"offer",')) hub.join.offer();
          if (hub.join && m[1].content.startsWith('{"k":"answer",')) hub.join.answer();
        } catch {}` : ''}
        for (const s of subs) if (s.ws.readyState === 1 && s.f.kinds.includes(m[1].kind) && m[1].tags.some(t => t[0] === 'x' && s.f['#x'].includes(t[1])))
          setTimeout(() => s.ws.onmessage?.({ data: JSON.stringify(['EVENT', s.sub, m[1]]) }), 5);
      },
      close() { ws.readyState = 3; setTimeout(() => ws.onclose?.({}), 0); } };
    setTimeout(() => { ws.readyState = 1; ws.onopen?.({}); }, 10);
    return ws;
  };
})()`;

async function inChrome() {
  const site = await serve();
  let b, closed;
  try {
    b = await launch();
    if (isolated) closed = await fixture(play);
    else await play();
  } finally { try { await b?.close(); } finally { site.close(); } }
  if (isolated) ok(closed, 'loopback STUN replied to two ports and closed');

  async function play(join) {
    // Only additional connections that need a working channel use this.
    // The original windows still use the game's unmodified ICE configuration.
    const routes = isolated ? '[{ urls: "stun:127.0.0.1:19302" }]' : '[]';
    await b.go(site.url + 'index.html?debug&way=relays', { settle: 0 });
    await b.ev(`new Promise(r => { const t = setInterval(() => { if (window.SnakeDebug && window.SnakeRelays) { clearInterval(t); r(); } }, 20); })`);
    // BIP-340's test vectors 0 to 3: secret key, public key's x, aux, message, signature.
    const vectors = `[
      ["0000000000000000000000000000000000000000000000000000000000000003", "F9308A019258C31049344F85F89D5229B531C845836F99B08601F113BCE036F9", "0000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000", "E907831F80848D1069A5371B402410364BDF1C5F8307B0084C55F1CE2DCA821525F66A4A85EA8B71E482A74F382D2CE5EBEEE8FDB2172F477DF4900D310536C0"],
      ["B7E151628AED2A6ABF7158809CF4F3C762E7160F38B4DA56A784D9045190CFEF", "DFF1D77F2A671C5F36183726DB2341BE58FEAE1DA2DECED843240F7B502BA659", "0000000000000000000000000000000000000000000000000000000000000001", "243F6A8885A308D313198A2E03707344A4093822299F31D0082EFA98EC4E6C89", "6896BD60EEAE296DB48A229FF71DFE071BDE413E6D43F917DC8DCF8C78DE33418906D11AC976ABCCB20B091292BFF4EA897EFCB639EA871CFA95F6DE339E4B0A"],
      ["C90FDAA22168C234C4C6628B80DC1CD129024E088A67CC74020BBEA63B14E5C9", "DD308AFEC5777E13121FA72B9CC1B7CC0139715309B086C960E18FD969774EB8", "C87AA53824B4D7AE2EB035A2B5BBBCCC080E76CDC6D1692C4B0B62D798E6D906", "7E2D58D8B3BCDF1ABADEC7829054F90DDA9805AAB56C77333024B9D0A508B75C", "5831AAEED7B44BB74E5EAB94BA9D4294C49BCF2A60728D8B4C200F50DD313C1BAB745879A5AD954A72C45A91C3A51D3C7ADEA98D82F8481E0E1E03674A6F3FB7"],
      ["0B432B2677937381AEF05BB02A66ECD012773062CF3FA2549E44F58ED2401710", "25D1DFF95105F5253C4022F628A996AD3A0D95FBF21D468A1B33F8C160D8F517", "FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF", "FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF", "7EB0509757E246F19449885651611CB965ECC1A187DD51B64FDA1EDC9637D5EC97582B9CB13DB3933705B32BA982AF5AF25FD78881EBB32771FC5922EFC66EA3"]
    ]`; // (written into the page's code as it stands: this file's own text)
    const signed = await b.ev(`(async () => {
      const bytes = h => Uint8Array.from(h.match(/../g), x => parseInt(x, 16));
      const out = [];
      for (const [sk, pk, aux, msg, sig] of ${vectors}) {
        const s = await SnakeRelays.sign(bytes(msg), BigInt('0x' + sk), bytes(aux));
        out.push(s.toUpperCase() === sig && SnakeRelays.times(BigInt('0x' + sk))[0].toString(16).padStart(64, '0').toUpperCase() === pk);
      }
      return out;
    })()`);
    ok(signed.length === 4 && signed.every(Boolean), 'the relays’ signatures match BIP-340’s own test vectors', JSON.stringify(signed));

    // The round trip: the host here, the friend in a window of its own, both on the stand-in.
    // (cond: this file's own code, waited for in the page; nothing from the page is ever built into code here)
    const until = (cond, ms = 30000, observe = '') => b.ev(`new Promise((res, rej) => {
      const t0 = performance.now();
      (function check() {
        let v, hint = '';
        try { v = ${cond}; } catch {}
        ${observe}
        if (v) return res(v);
        if (performance.now() - t0 > ${ms}) return rej(new Error('timed out' + hint));
        setTimeout(check, 50);
      })();
    })`)
      .catch(err => { throw new Error(`${err.message}, waiting for ${cond}`); });
    await b.ev(`window.hub = ${HUB}; SnakeRelays.useSockets(hub); window.friendWin = window.open('index.html?debug&way=relays'); 'ok'`);
    await until(`friendWin.SnakeDebug && friendWin.SnakeRelays && friendWin.document.readyState === 'complete'`);
    await b.ev(`friendWin.SnakeRelays.useSockets(hub); document.getElementById('friends').click(); document.getElementById('start').click(); 'ok'`);
    const roomCode = await until(`SnakeDebug.online()?.code`);
    ok(/^[A-Z0-9]{5}$/.test(roomCode), 'a room opens on the relays alone (?way=relays), with a code', roomCode);
    const listen = isolated ? `try { hub.join = (${observeJoin})(friendWin.document.getElementById('lobby-join'), friendWin, window); } catch {}` : '';
    const observe = isolated ? `try {
      if (v) delete hub.join;
      else {
        const bits = hub.join?.sample();
        if (typeof bits === 'string' && /^[1?]{5}$/.test(bits)) hint = ' [join ' + bits + ']';
      }
    } catch {}` : '';
    join?.begin();
    await b.ev(`friendWin.document.getElementById('friends').click(); friendWin.document.getElementById('lobby-code').value = SnakeDebug.online().code; ${listen} friendWin.document.getElementById('lobby-join').requestSubmit(); 'ok'`);
    const joined = await until(`friendWin.SnakeDebug.online()?.role === 'guest' && SnakeDebug.online().players.length === 2 && SnakeDebug.online()`, undefined, observe);
    ok(joined.players.length === 2, 'the friend joins by the code, through the relays, and the host’s lobby shows them', JSON.stringify(joined.players.map(p => p.name)));
    join?.confirm();
    await b.ev(`document.getElementById('start').click(); 'ok'`);
    const ticks = await until(`friendWin.SnakeDebug.state() === 'running' && friendWin.SnakeDebug.game().tick >= 30 && SnakeDebug.online().rtt > 0 && [friendWin.SnakeDebug.game().tick, SnakeDebug.game().tick, SnakeDebug.online().rtt]`, 60000);
    ok(ticks[0] <= ticks[1], 'the round runs on the friend’s screen from the host’s ticks, and the host times the friend’s pongs', `friend at tick ${ticks[0]}, host at ${ticks[1]}, round trip ${Math.round(ticks[2])} ms`);
    const relayed = await b.ev(`window.relayed.size`);
    // A code in the same bucket as the room's (so its handshake reaches the room) but not the room's own: the room
    // shakes hands, but the friend's offer can't be opened, and the room never answers it.
    const wrong = await b.ev(`(async () => {
      const name = 'barkbite-' + SnakeDebug.online().code.toLowerCase(), { topic } = await SnakeRelays.roomOf(name);
      const C = 'abcdefghjkmnpqrstuvwxyz23456789';
      for (let i = 0; i < 200000; i++) {
        let code = ''; for (let n = i, k = 0; k < 5; k++, n = Math.floor(n / C.length)) code += C[n % C.length];
        if ('barkbite-' + code !== name && (await SnakeRelays.roomOf('barkbite-' + code)).topic === topic) return 'barkbite-' + code;
      }
    })()`);
    const refused = await b.ev(`friendWin.SnakeRelays.connect(${JSON.stringify(wrong)}, [], 8000).then(r => (r.conn.close(), 'joined'), e => e.type)`);
    ok(refused === 'unanswered', 'a code that shares the room’s topic but isn’t its code can’t join: its offer is never answered', `${wrong}: ${refused}`);
    // A modified friend's hellos, each on a connection of its own into the room as it plays: a newer version is
    // refused, as are nothing at all and a message past MAX_DATA (dropped unread), and a hello of markup, a name too
    // long and a path for an owner gets in only as cleaned text.
    const hellos = await b.ev(`(async () => {
      const name = 'barkbite-' + SnakeDebug.online().code.toLowerCase(), sleep = ms => new Promise(r => setTimeout(r, ms));
      const people = () => SnakeDebug.online().players.length, V = SnakeOnline.VERSION;
      const ask = async sent => {
        const { conn } = await friendWin.SnakeRelays.connect(name, ${routes}, 15000), heard = [];
        conn.on('data', m => { if (m?.t !== 'ping' && m?.t !== 'k') heard.push(m?.t + (m?.why ? ' ' + m.why : '')); });
        for (const m of sent) conn.send(m);
        await sleep(1500);
        const out = { heard: heard.slice(0, 3).join(), people: people(), last: SnakeDebug.online().players.at(-1) };
        conn.close();
        for (let i = 0; i < 100 && people() > 2; i++) await sleep(50);
        return out;
      };
      const hello = { t: 'hello', v: V, name: 'Probe', owner: 'probe1', scores: [] };
      const newer = await ask([{ ...hello, v: V + 1 }]);
      const nothing = await ask([null, '', 7, [], {}]);
      const long = await ask([{ ...hello, pad: 'x'.repeat(${MAX_DATA}) }]);
      const markup = await ask([{ ...hello, name: '<img src=x onerror=alert(1)>' + 'x'.repeat(40), owner: '../../etc/passwd', scores: 'not a list' }]);
      return { newer, nothing, long, markup: { ...markup, img: !!document.querySelector('img[src="x"]') }, after: people() };
    })()`);
    ok(hellos.newer.heard === 'reject version' && hellos.newer.people === 2, 'a hello of a newer version than the room’s is refused, its friend never seated', JSON.stringify(hellos.newer));
    ok(!hellos.nothing.heard && hellos.nothing.people === 2 && !hellos.long.heard && hellos.long.people === 2, `nothing at all, the wrong type and a hello past ${MAX_DATA} characters get no answer and no seat`, JSON.stringify([hellos.nothing, hellos.long]));
    const probe = hellos.markup.last;
    ok(hellos.markup.heard.startsWith('welcome') && probe.name === '<img src=x onerr' && probe.owner === 'etcpasswd' && !hellos.markup.img && hellos.after === 2,
      'a hello of markup, a name too long and a path for an owner is seated only as cleaned text (16 characters), nothing of it built as markup', JSON.stringify(hellos.markup));
    // Notes the room must drop, sent under its own topic: none gets a handshake back; a fresh, well-made one does.
    const dropped = await b.ev(`(async () => {
      const name = 'barkbite-' + SnakeDebug.online().code.toLowerCase(), R = SnakeRelays, { w, topic } = await R.roomOf(name);
      const ws = hub(); await new Promise(r => setTimeout(r, 30));
      const say = (content, t = topic, kind = 26517) => ws.send(JSON.stringify(['EVENT', { id: Math.random().toString(36), kind, tags: [['x', t]], content, pubkey: '00', sig: '00', created_at: 0 }]));
      const heys = to => [...posted.values()].filter(c => c.includes('"hey"') && c.includes(to)).length;
      const { X } = await R.half(w, 'M'), off = '02' + 'f'.repeat(64);
      const padded = (note, n) => JSON.stringify({ ...note, pad: 'x'.repeat(n - JSON.stringify({ ...note, pad: '' }).length) }); // (a note of exactly n characters)
      const cases = {
        'not JSON': ['{nope', 'aaaaaaaaaaaaaaa1'], 'stale': [JSON.stringify({ k: 'hi', from: 'aaaaaaaaaaaaaaa2', X, at: Date.now() - 120000 }), 'aaaaaaaaaaaaaaa2'],
        'a bad id': [JSON.stringify({ k: 'hi', from: 'AAAA', X, at: Date.now() }), 'AAAA'], 'a point off the curve': [JSON.stringify({ k: 'hi', from: 'aaaaaaaaaaaaaaa3', X: off, at: Date.now() }), 'aaaaaaaaaaaaaaa3'],
        'too long': [padded({ k: 'hi', from: 'aaaaaaaaaaaaaaa4', X, at: Date.now() }, ${MAX_NOTE} + 1), 'aaaaaaaaaaaaaaa4'],
        'markup': [JSON.stringify({ k: 'hi', from: '<img src=x onerror=alert(1)>', X, at: Date.now() }), '<img src=x'],
        'a file path': [JSON.stringify({ k: 'hi', from: '../../../etc/pass', X, at: Date.now() }), '../../../etc/pass'],
        'the wrong type': [JSON.stringify({ k: 'hi', from: 'aaaaaaaaaaaaaaa8', X, at: String(Date.now()) }), 'aaaaaaaaaaaaaaa8'],
        'from the future': [JSON.stringify({ k: 'hi', from: 'aaaaaaaaaaaaaaa9', X, at: Date.now() + 120000 }), 'aaaaaaaaaaaaaaa9'],
        'no point': [JSON.stringify({ k: 'hi', from: 'aaaaaaaaaaaaaab1', at: Date.now() }), 'aaaaaaaaaaaaaab1'],
        'nothing at all': ['', 'aaaaaaaaaaaaaab2'],
        'another topic': [JSON.stringify({ k: 'hi', from: 'aaaaaaaaaaaaaaa5', X, at: Date.now() }), 'aaaaaaaaaaaaaaa5', 'barkbite-zzz'],
        'another kind': [JSON.stringify({ k: 'hi', from: 'aaaaaaaaaaaaaaa6', X, at: Date.now() }), 'aaaaaaaaaaaaaaa6', topic, 1],
      };
      const out = {};
      for (const [what, [content, from, t, kind]] of Object.entries(cases)) { say(content, t, kind); await new Promise(r => setTimeout(r, 1200)); out[what] = heys(from); }
      say(padded({ k: 'hi', from: 'aaaaaaaaaaaaaaa7', X, at: Date.now() }, ${MAX_NOTE})); await new Promise(r => setTimeout(r, 1200)); // (as long as a note may be)
      out.fresh = heys('aaaaaaaaaaaaaaa7');
      ws.close();
      return out;
    })()`);
    const { fresh, ...junk } = dropped;
    ok(fresh >= 1 && Object.values(junk).every(n => n === 0), `the room drops notes that aren’t JSON, stale or from the future, badly made, markup or a path for an id, a time that isn’t a number, a point off the curve or none, too long (${MAX_NOTE + 1} characters), empty, or of another topic or kind, and answers a well-made one of ${MAX_NOTE}`, JSON.stringify(dropped));
    const keys = await b.ev(`(async () => {
      const R = SnakeRelays, a = await R.roomOf('barkbite-mossy'), b = await R.roomOf('barkbite-k7qxm');
      const guest = await R.half(a.w, 'M'), room = await R.half(a.w, 'N'), stranger = await R.half(b.w, 'M');
      const t = ['g', 'h', guest.X, room.X], u = ['g', 'h', stranger.X, room.X];
      const kGuest = await R.agree(a.w, guest.x, 'N', room.X, t), kRoom = await R.agree(a.w, room.x, 'M', guest.X, t);
      const kStranger = await R.agree(b.w, stranger.x, 'N', room.X, u), kRoom2 = await R.agree(a.w, room.x, 'M', stranger.X, u);
      const iv = new Uint8Array(12), box = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, kGuest, new Uint8Array([1, 2, 3]));
      const opens = async (k, bx) => crypto.subtle.decrypt({ name: 'AES-GCM', iv }, k, bx).then(() => true, () => false);
      const sbox = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, kStranger, new Uint8Array([1, 2, 3]));
      const { M, N } = await R.spake();
      return { same: await opens(kRoom, box), stranger: await opens(kRoom2, sbox), junk: await R.agree(a.w, room.x, 'M', '02' + 'f'.repeat(64), t), blinds: M[0] !== N[0], topic: a.topic };
    })()`);
    ok(keys.same && !keys.stranger && keys.junk === null && keys.blinds, 'the handshake: the same code reaches the same key, another code doesn’t, and a point off the curve is refused', JSON.stringify(keys));
    // The limits, on a room of the relays alone with one friend in: guesses through the room's own blind or with a
    // point off the curve count, as offers that don't open do; at MAX_FAILS (50) the room leaves the relays, and the
    // friend already in stays.
    const limits = await b.ev(`(async () => {
      const R = SnakeRelays, F = friendWin.SnakeRelays, name = 'barkbite-limit', sleep = ms => new Promise(r => setTimeout(r, ms));
      let inRoom = null, heard = 0;
      const room = await R.listen(name, ${routes}, c => c.on('open', () => { inRoom = c; c.on('data', () => heard++); }));
      const { conn } = await F.connect(name, ${routes}, 15000);
      for (let i = 0; i < 100 && !inRoom; i++) await sleep(50);
      const { w, topic } = await R.roomOf(name), { M } = await R.spake(), ws = hub();
      await sleep(30);
      const say = note => ws.send(JSON.stringify(['EVENT', { id: Math.random().toString(36), kind: 26517, tags: [['x', topic]], content: JSON.stringify({ ...note, at: Date.now() }), pubkey: '00', sig: '00', created_at: 0 }]));
      const hex = ([x, y]) => (y & 1n ? '03' : '02') + x.toString(16).padStart(64, '0');
      const notes = () => [...posted.values()].map(c => { try { return JSON.parse(c); } catch { return {}; } });
      const heyTo = id => notes().find(n => n.k === 'hey' && n.to === id);
      // (a point that unblinds to nothing, made from the right code, is answered like any other, and its offer spent)
      await sleep(1100); say({ k: 'hi', from: 'bbbbbbbbbbbbbbb1', X: hex(R.times(w, M)) }); await sleep(300);
      const identityHey = !!heyTo('bbbbbbbbbbbbbbb1');
      if (identityHey) say({ k: 'offer', from: 'bbbbbbbbbbbbbbb1', to: heyTo('bbbbbbbbbbbbbbb1').from, box: btoa('through the blind') });
      await sleep(300);
      const identity = room.fails();
      const wrongBlind = hex(R.times((await R.roomOf('barkbite-yyyyy')).w, M));
      await sleep(1100); say({ k: 'hi', from: 'bbbbbbbbbbbbbbb5', X: wrongBlind }); await sleep(300);
      const wrongHey = !!heyTo('bbbbbbbbbbbbbbb5');
      let x = 1n; while (await R.agree(w, 1n, 'M', '02' + x.toString(16).padStart(64, '0'), []) !== null) x++;
      await sleep(1100); say({ k: 'hi', from: 'bbbbbbbbbbbbbbb2', X: '02' + x.toString(16).padStart(64, '0') }); await sleep(300);
      const offCurve = room.fails(), offCurveHey = !!heyTo('bbbbbbbbbbbbbbb2');
      const guess = await R.half((await R.roomOf('barkbite-zzzzz')).w, 'M');
      await sleep(1100); say({ k: 'hi', from: 'bbbbbbbbbbbbbbb3', X: guess.X });
      let hey = null;
      for (let i = 0; i < 40 && !hey; i++) { await sleep(50); hey = [...posted.values()].map(c => { try { return JSON.parse(c); } catch { return {}; } }).find(n => n.k === 'hey' && n.to === 'bbbbbbbbbbbbbbb3'); }
      for (let i = 0; i < 49; i++) say({ k: 'offer', from: 'bbbbbbbbbbbbbbb3', to: hey.from, box: btoa('a box sealed with another code, ' + i) });
      await sleep(500);
      const left = room.left(), fails = room.fails();
      await sleep(1100); say({ k: 'hi', from: 'bbbbbbbbbbbbbbb4', X: (await R.half(w, 'M')).X }); await sleep(500);
      const answeredAfter = [...posted.values()].some(c => c.includes('"hey"') && c.includes('bbbbbbbbbbbbbbb4'));
      conn.send({ t: 'k' }); await sleep(200);
      const out = { identityHey, identity, wrongHey, offCurve, offCurveHey, fails, left, answeredAfter, friendStays: !!inRoom?.open && conn.open && heard > 0 };
      conn.close(); room.close(); ws.close();
      return out;
    })()`);
    ok(limits.identityHey && limits.wrongHey && limits.identity === 1, 'a guess through the room’s own blind is answered as one through another code’s, and spent like any', JSON.stringify(limits));
    ok(!limits.offCurveHey && limits.offCurve === 1, 'a point off the curve (it says nothing of the code) is dropped unanswered', JSON.stringify(limits));
    ok(limits.fails === 50 && limits.left && !limits.answeredAfter, 'fifty failed guesses and the room leaves the relays: no handshake answered after', JSON.stringify(limits));
    ok(limits.friendStays, 'a friend already in stays when the room leaves the relays', JSON.stringify(limits));
    // A friend flooded with handshakes from twenty rooms at once shakes hands with four at most (MAX_HOSTS).
    const flood = await b.ev(`(async () => {
      const R = SnakeRelays, name = 'barkbite-flood', sleep = ms => new Promise(r => setTimeout(r, ms));
      const { w, topic } = await R.roomOf(name), ws = hub();
      const before = new Set(posted.keys()), joining = friendWin.SnakeRelays.connect(name, [], 6000).catch(e => e.type);
      let hi = null;
      for (let i = 0; i < 100 && !hi; i++) { await sleep(50); hi = [...posted].filter(([id]) => !before.has(id)).map(([, c]) => JSON.parse(c)).find(n => n.k === 'hi'); }
      const ids = Array.from({ length: 20 }, (_, i) => 'c'.repeat(14) + String(i).padStart(2, '0'));
      const heys = await Promise.all(ids.map(async () => (await R.half(w, 'N')).X));
      ids.forEach((id, i) => ws.send(JSON.stringify(['EVENT', { id: 'h' + i, kind: 26517, tags: [['x', topic]], content: JSON.stringify({ k: 'hey', from: id, to: hi.from, Y: heys[i], at: Date.now() }), pubkey: '00', sig: '00', created_at: 0 }])));
      await sleep(3500); // (the friend's offer waits for its routes: GATHER_MS at most)
      const parse = () => [...posted.values()].map(c => { try { return JSON.parse(c); } catch { return {}; } });
      const offeredTo = new Set(parse().filter(n => n.k === 'offer' && n.from === hi.from).map(n => n.to));
      // One room shaking hands anew twenty times: the friend agrees again once at most.
      const before2 = new Set(posted.keys()), joining2 = friendWin.SnakeRelays.connect('barkbite-flood', [], 6000).catch(e => e.type);
      let hi2 = null;
      for (let i = 0; i < 100 && !hi2; i++) { await sleep(50); hi2 = [...posted].filter(([id]) => !before2.has(id)).map(([, c]) => JSON.parse(c)).find(n => n.k === 'hi'); }
      const shake = async i => ws.send(JSON.stringify(['EVENT', { id: 'r' + i, kind: 26517, tags: [['x', topic]], content: JSON.stringify({ k: 'hey', from: 'dddddddddddddddd', to: hi2.from, Y: (await R.half(w, 'N')).X, at: Date.now() }), pubkey: '00', sig: '00', created_at: 0 }]));
      await shake(0);
      for (let i = 0; i < 100 && !parse().some(n => n.k === 'offer' && n.from === hi2.from); i++) await sleep(50);
      for (let i = 1; i < 20; i++) { await shake(i); await sleep(60); } // (one at a time, each after the last was worked)
      await sleep(500);
      const boxes = new Set(parse().filter(n => n.k === 'offer' && n.from === hi2.from).map(n => n.box));
      // Rooms that never answer, dropped and replaced: the friend agrees eight keys in all (MAX_AGREED), then no more.
      const before3 = new Set(posted.keys()), joining3 = friendWin.SnakeRelays.connect('barkbite-flood', [], 20000).catch(e => e.type);
      let hi3 = null;
      for (let i = 0; i < 100 && !hi3; i++) { await sleep(50); hi3 = [...posted].filter(([id]) => !before3.has(id)).map(([, c]) => JSON.parse(c)).find(n => n.k === 'hi'); }
      const room3 = async (id, n) => ws.send(JSON.stringify(['EVENT', { id: id + n, kind: 26517, tags: [['x', topic]], content: JSON.stringify({ k: 'hey', from: id, to: hi3.from, Y: (await R.half(w, 'N')).X, at: Date.now() }), pubkey: '00', sig: '00', created_at: 0 }]));
      const keysTo = () => new Set(parse().filter(n => n.k === 'offer' && n.from === hi3.from).map(n => n.box)).size;
      for (let r = 0; r < 4; r++) await room3('e'.repeat(15) + r, 'a');
      for (let i = 0; i < 100 && keysTo() < 4; i++) await sleep(50);
      for (let r = 0; r < 4; r++) { await room3('e'.repeat(15) + r, 'b'); await sleep(60); } // (each room once anew: eight keys)
      await sleep(11000); // (the friend gives up on rooms that never answer after four more tries of 2 s)
      for (let r = 4; r < 8; r++) { await room3('e'.repeat(15) + r, 'a'); await sleep(60); }
      await sleep(500);
      const allKeys = keysTo();
      ws.close();
      return { rooms: offeredTo.size, ended: await joining, oneRoomKeys: boxes.size, ended2: await joining2, allKeys, ended3: await joining3 };
    })()`);
    ok(flood.rooms >= 1 && flood.rooms <= 4, 'a friend flooded with handshakes from twenty rooms shakes hands with four at most', JSON.stringify(flood));
    ok(flood.allKeys === 8, 'rooms that never answer, dropped and replaced: the friend agrees eight keys in all, then no more', JSON.stringify(flood));
    ok(flood.oneRoomKeys >= 1 && flood.oneRoomKeys <= 2, 'a room shaking hands anew twenty times gets two keys at most from the friend (each a guess for a room that isn’t one)', JSON.stringify(flood));
    ok(/^barkbite-[0-9a-f]{1,3}$/.test(keys.topic), 'a room’s topic is one of 4,096, so what a relay sees says little of the code', keys.topic);
    await b.ev(`friendWin.close(); 'ok'`);
    await until(`SnakeDebug.online().players.length === 1`);
    ok(relayed >= 4 && relayed < 20, 'the friend leaving frees their seat; the relays carried only the handshake, the offer and the answer (and their repeats), the game went straight between the windows', `${relayed} notes relayed`);
    ok(!b.errors.length, 'no errors in the page', b.errors.join('; '));
  }
}

(async () => {
  await inNode();
  await inChrome();
  process.exit(0);
})().catch(err => { console.error('FAIL:', err.message); process.exit(1); });
