// The controller must act on a beat or a death in the frame it happens, and only paint visible changes.
// Run by scope-test.js. Give the page one scripted tick at a time and record what reaches the screen.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function checkFrames() {
  const events = [], record = (...args) => events.push(...args);
  const me = { isPlayer: true, alive: true };
  const element = { querySelectorAll: () => [], classList: { contains: key => key === 'hidden' } };
  let clock = 100, words = true;
  const page = vm.createContext({
    document: { getElementById: () => element, querySelector: () => element, querySelectorAll: () => [] },
    location: {}, URLSearchParams, matchMedia: () => ({}), performance: { now: () => clock },
    window: {
      SnakeRecords: { getBest: () => 0 }, SnakeEngine: { actOf: () => 0 },
      SnakeAudio: { music: stage => record(stage) },
      SnakeRender: { setLead: lead => record('lead', lead), frame: (a, time) => record('board', a, time), holding: () => false },
      SnakeChatter: {
        layout: (a, width, player) => record('layout', a, width, player === me),
        lastWordsUp: () => words, clearBubbles: () => record('clear'),
      },
    },
    TUNE: { OPENING_TICK: 32, RAMP_MS: 1000, MAX_FRAME_MS: 96, SOLO_CATCHUP: 2, MAX_CATCHUP: 3, DRAW_LEAD_MS: 16, DRAW_LEAD_MAX: 0.5 },
    me, beat: () => { record('go'); run("state = 'running'"); }, showCard: card => record(card),
    planSent: false, sendPlan: () => record('plan'), markYou: on => record('you', on),
    birdSounds: () => record('bird'), steerHintOn: true, placeSteerHint: () => record('hint'),
    toastFade: () => record('fade'), perf: { record: (total, ticks) => record('cost', total, ticks) },
  });
  const run = source => vm.runInContext(source, page);
  run(fs.readFileSync(path.join(__dirname, '../game/core.js'), 'utf8'));
  page.think = (dt, ticked) => record('think', dt, ticked);
  page.tick = () => {
    record('tick');
    clock += 3;
    if (me.alive) { me.alive = false; run("freezeUntil = 196; pendingCard = 'death'"); }
  };
  function frame(now, ...expected) {
    page.onFrame(now);
    assert.deepEqual(events.splice(0), expected, `frame at ${now} ms`);
  }
  const paint = (lead, alpha, time, hasPlayer = true) =>
    ['lead', lead, 'board', alpha, time, 'bird', 'layout', alpha, 320, hasPlayer, 'hint', 'fade'];

  // Two ticks due on Go. Death on the first holds the other until the card, which leaves no time for thinking.
  run("theGame = { snakes: [me], time: 0 }; state = 'countdown'; beatTimer = 64; lastFrame = 100");
  run('boardPx = 320; youHideAt = 900; speed = 2');
  frame(164, 'go', 'tick', 'think', 64, true, 'duel', 'you', false, ...paint(0.5, 1, 164), 'cost', 3, 3);
  frame(180, 'duel', ...paint(0.5, 1, 196), 'cost', 0, 0);
  frame(196, 'death', 'tick', 'duel', ...paint(0.25, 0.5, 228), 'cost', 3, 3);

  // A hidden host continues through a freeze. A guest draws between received ticks without simulating.
  run("online = { role: 'host', seat: 0 }; document.hidden = true; freezeUntil = 1000");
  frame(212, 'tick', 'think', 16, true, 'plan', 'duel', 'cost', 3, 3);
  run("online = { role: 'guest', seat: 0, lastTickAt: 101 }; document.hidden = false");
  frame(228, 'duel', ...paint(0.5, 0.25, 260), 'cost', 0, 0);

  // The last words stay up through the final glide. Once the card is shown, the board rests.
  run("state = 'over'; pendingCard = 'winner'; cardAt = 244; online.lastTickAt = 93");
  frame(244, 'title', ...paint(0.5, 0.5, 276, false), 'cost', 0, 0);
  words = false;
  run('online.lastTickAt = 77');
  frame(260, 'winner', 'clear', 'title', ...paint(0.5, 1, 292, false), 'cost', 0, 0);
  frame(276, 'title', 'cost', 0, 0);

  // If a tick ends the round, no more ticks or plans. Its due card belongs to the next frame.
  run("state = 'running'; online = { role: 'host', seat: 0 }; acc = 48");
  page.tick = () => { record('tick'); run("state = 'over'; pendingCard = 'end'; cardAt = 292"); };
  frame(292, 'tick', 'think', 16, true, 'title', ...paint(0.5, 1, 324, false), 'cost', 0, 0);
  frame(308, 'end', 'clear', 'title', 'cost', 0, 0);
  console.log('ok   frame order through Go, death, online play and the last card');
}

module.exports = checkFrames;
if (require.main === module) checkFrames();
