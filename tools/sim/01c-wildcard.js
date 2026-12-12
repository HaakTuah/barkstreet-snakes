// --signatures: what each of Wildcard's habits looks like in play.
// A trait lasts all round, so split up finished rounds, with their actual
// minutes alive. A copy with no mix (--versus) belongs to neither group.
const roundSigns = {
  mix: {
    hungry: ['share of the food', 'foodShare', 'rounds', 'Gobbler'],
    reckless: ['within two of another head', 'close', 'ticks', 'Desperado'],
    hunter: ['pursuing a head within four', 'chasing', 'ticks', 'Sniper'],
    coward: ['cells from the nearest head', 'apart', 'ticks', 'Ghost'],
    wallHugger: ['skimming danger', 'skims', 'ticks', 'Desperado'],
    territorial: ['at home', 'atHome', 'homeTicks', 'Sovereign'],
    tailRider: ['riding a tail', 'riding', 'ticks', 'Creeper'],
    showOff: ['flashes a minute', 'flashes', 'minutes', 'Star'],
  },
  nearby(g, s, alive, w, p) {
    const h = s.body[0];
    let nearest = 14, ride = false, chasing = false;
    const chasers = w.chasers ||= {}, last = w.last ||= [], near = [];
    for (const o of alive) {
      if (o === s) continue;
      const oh = o.body[0], d = Math.abs(oh.x - h.x) + Math.abs(oh.y - h.y), t = o.body[o.body.length - 1];
      nearest = Math.min(nearest, d);
      if (d <= CIRCLE) near.push(o.id);
      if (d <= 4 && o.dir.x * (h.x - oh.x) + o.dir.y * (h.y - oh.y) > 0) chasers[o.id] = g.tick;
      if (d <= 4 && s.dir.x * (oh.x - h.x) + s.dir.y * (oh.y - h.y) > 0) chasing = true;
      if (o.body.length >= 8 && Math.abs(t.x - h.x) + Math.abs(t.y - h.y) <= 2) ride = true;
    }
    last.push([g.tick, s.memory.mood || null, near]); if (last.length > CIRCLE_TICKS) last.shift();
    p.apart += nearest;
    if (ride) p.riding++;
    p.chasing += Number(chasing);
    p.close += Number(nearest <= 2);
    return nearest;
  },
  value(p, k) {
    return k === 'rounds' ? p.rounds : k === 'minutes' ? p.aliveMs / 60000 : p.sig[k];
  },
  finish(p, s, food, beads) {
    p.sig.foodShare += s.eaten / Math.max(1, food);
    p.sig.beadShare += s.pellets / Math.max(1, beads);
    if (s.personaKey !== 'wildcard' || !s.memory.mix) return;
    for (const [trait, [, a, b]] of Object.entries(this.mix)) {
      const key = 'mix.' + trait + (s.memory.mix.includes(trait) ? '.with' : '.without');
      p.sig[key] = 1;
      p.sig[key + '.num'] = this.value(p, a);
      p.sig[key + '.den'] = this.value(p, b);
    }
  },
  report(per) {
    const sig = per.Wildcard?.sig;
    if (!sig || !Object.keys(sig).some(k => k.startsWith('mix.'))) return;
    console.log("Wildcard’s habits (rounds with · without · the rival it resembles)");
    for (const [trait, [what, a, b, who]] of Object.entries(this.mix)) {
      const pct = a !== 'apart' && b !== 'minutes';
      const fmt = (n, d) => !(d > 0) ? 'n/a' : pct ? (100 * n / d).toFixed(1) + '%' : (n / d).toFixed(2);
      const group = k => `${fmt(sig[k + '.num'], sig[k + '.den'])} (${sig[k] || 0})`;
      const base = per[who] ? fmt(this.value(per[who], a), this.value(per[who], b)) : 'not played';
      const pre = 'mix.' + trait;
      console.log(`  ${trait}, ${what}: ${group(pre + '.with')} · without ${group(pre + '.without')} · ${who} ${base}`);
    }
  },
};
