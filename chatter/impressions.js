// Capricious opens each mood with an impression: one of that rival's own
// opening lines, marked as one ("*does its best Sovereign*: “Kneel.”"; a
// mime's is all stage direction: "*does its best Mute: waves silently*"), and
// Copycat echoes it as the rival's line in its Chinese. (Loaded after every
// voice in chatter/voices/, since it reads their opening lines.)
for (const key in VOICES) {
  if (key === 'capricious' || key === 'drab') continue;
  const name = window.SnakeAI.PERSONAS[key].name;
  VOICES.capricious.mood[key] = VOICES[key].start.filter(l => !l.includes('{who}')).map(l => {
    const mime = /^\*(.+)\*$/.exec(l), text = mime ? `*does its best ${name}: ${mime[1]}*` : `*does its best ${name}*: “${l}”`;
    const zh = ZH[l] ?? l, zhMime = /^\*(.+)\*$/.exec(zh);
    ZH[text] = zhMime ? `*模仿${name}：${zhMime[1]}*` : `*模仿${name}*: “${zh}”`;
    return text;
  });
}

// Wildcard gets the first word as soon as it draws its mix, before the
// first bite or flash could give it a different opening. Capricious in
// costume keeps its own impression, even when it draws those habits too.
function greetRound(alive, anyone) {
  const wild = alive.find(s => s.personaKey === 'wildcard');
  if (wild?.memory.mix && lastSaid[wild.id] == null) chatSay(wild, `mix.${wild.memory.mix[0]}`, null, true);
  if (chatGame.tick === 6 || chatGame.tick === 20) {
    const s = chatPick(alive.filter(a => lastSaid[a.id] == null));
    if (s) chatSay(s, 'start', anyone(s));
  }
}
