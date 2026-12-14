/* Díl V – jádro: takty, generátor rytmů a melodií, zápis diktátu, vyhodnocení, vyťukávání */
'use strict';
const D5 = (() => {
  /* délky v jednotkách: čtvrťová = 48 */
  const U = { 192: ['w', 0], 144: ['h', 1], 96: ['h', 0], 72: ['q', 1], 48: ['q', 0], 36: ['8', 1], 24: ['8', 0], 16: ['8', 0], 12: ['16', 0] };
  const UN = { 192: 'celá', 144: 'půlová s tečkou', 96: 'půlová', 72: 'čtvrťová s tečkou', 48: 'čtvrťová', 36: 'osminová s tečkou', 24: 'osminová', 16: 'triolová osmina', 12: 'šestnáctinová' };
  const MET = { '2/4': [2, 4, [48, 48]], '3/4': [3, 4, [48, 48, 48]], '4/4': [4, 4, [48, 48, 48, 48]], '5/4': [5, 4, [48, 48, 48, 48, 48]], '6/8': [6, 8, [72, 72]], '5/8': [5, 8, [48, 72]], '7/8': [7, 8, [48, 48, 72]] };
  const sum = a => a.reduce((x, y) => x + y, 0);
  const met = k => { const [n, d, g] = MET[k]; return { k, n, d, g, bar: sum(g), beat: d === 8 && g.every(x => x === 72) ? 72 : 48 }; };
  /* ---------- rytmus ---------- */
  const P48 = { 1: [[48], [48], [48], [24, 24], [24, 24]], 2: [[48], [24, 24], [24, 24], [24, 12, 12], [12, 12, 24], [12, 12, 12, 12], [-24, 24], [-48]], 3: [[48], [24, 24], [24, 12, 12], [12, 12, 24], [36, 12], [36, 12], [16, 16, 16], [12, 24, 12], [-24, 24], [-12, 12, 24]] };
  const P72 = { 1: [[72], [48, 24], [24, 24, 24], [24, 24, 24]], 2: [[72], [48, 24], [24, 24, 24], [24, 48], [24, 24, 12, 12], [-24, 24, 24]], 3: [[48, 24], [24, 24, 24], [24, 48], [36, 12, 24], [12, 12, 24, 24], [-24, 24, 24]] };
  const PP = { 1: [[96], [96]], 2: [[96], [72, 24], [72, 24]], 3: [[72, 24], [24, 48, 24], [24, 48, 24], [24, 72]] };
  function rhythmBar(m, lv, last) {
    const out = []; const g = m.g; let i = 0;
    const tailN = last ? (m.k === '6/8' || m.k === '5/8' || m.k === '7/8' ? 1 : g.length >= 3 ? 2 : 1) : 0;
    const N = g.length - tailN;
    while (i < N) {
      if (g[i] === 48 && g[i + 1] === 48 && i + 1 < N && i % 2 === 0 && Math.random() < 0.28) { out.push(...pick(PP[lv])); i += 2; } else { out.push(...pick((g[i] === 72 ? P72 : P48)[lv])); i++; }
    }
    if (tailN) out.push(sum(g.slice(N)));
    return out;
  }
  function rhythm(m, bars, lv, o = {}) {
    for (let k = 0; k < 60; k++) {
      const ev = []; for (let b = 0; b < bars; b++) rhythmBar(m, lv, b === bars - 1).forEach(u => ev.push({ u: Math.abs(u), r: u < 0 }));
      if (ev[0].r || ev.filter(e => !e.r).length < bars * 2 - 1) continue;
      if (o.noTrip && ev.some(e => e.u === 16)) continue;
      return ev;
    }
    return Array.from({ length: bars * m.g.length }, (_, i) => ({ u: m.g[i % m.g.length], r: false }));
  }
  const onsets = ev => { let t = 0; return ev.map(e => { const o = { ...e, t }; t += e.u; return o; }); };

  /* ---------- melodie ---------- */
  const KIND = {
    dur: { n: 'dur', iv: 'dur', acc: 'dur' }, moll: { n: 'moll', iv: null, acc: 'moll' }, pent: { n: 'pentatonika', iv: 'pent', acc: 'dur' }, pentm: { n: 'mollová pentatonika', iv: 'pentm', acc: 'moll' },
    dor: { n: 'dórská', iv: 'dor' }, fryg: { n: 'frygická', iv: 'fryg' }, lyd: { n: 'lydická', iv: 'lyd' }, mix: { n: 'mixolydická', iv: 'mix' },
    blues: { n: 'bluesová', iv: 'blues', acc: 'moll' }, celo: { n: 'celotónová', iv: 'celo', acc: 0 }, chrom: { n: 'dur s chromatikou', iv: 'dur', acc: 'dur' },
  };
  function keyFor(kind, tonic) {
    const K = KIND[kind];
    if (K.acc === 0) return 0;
    if (K.acc) { const k = T.KEYS.find(x => x.mode === K.acc && x.tonic.step === tonic.step && x.tonic.alt === tonic.alt); return k ? k.acc : null; }
    // modus: předznamenání tóniny se stejnými tóny
    const set = T.scale(tonic, K.iv).slice(0, 7); for (let a = -5; a <= 5; a++) if (set.every(p => T.keyAlt(a, p.step) === p.alt)) return a;
    return null;
  }
  const TON = [[0, 0], [4, 0], [3, 0], [1, 0], [6, -1], [5, 0], [2, -1], [2, 0], [5, -1]];
  /* žebřík tónů stupnice přes dvě oktávy kolem tóniky */
  function ladder(kind, tonic) {
    const ks = kind === 'moll' ? pick(['aiol', 'harm', 'mel']) : KIND[kind].iv;
    const s = T.scale(tonic, ks).slice(0, -1); if (!s.every(Boolean)) return null;
    const out = []; for (let o = -1; o <= 1; o++) s.forEach(p => out.push(T.P(p.step, p.alt, p.oct + o)));
    return { L: out, n: s.length, ks };
  }
  const MOV = { 1: [1, 1, 1, -1, -1, -1, 2, -2, 0], 2: [1, 1, -1, -1, 2, -2, 3, -3, 4, 0], 3: [1, -1, 1, -1, 2, -2, 3, -3, 4, -4, 5] };
  function melody(o) {
    const m = met(o.meter || '4/4'), lv = o.lv || 1;
    for (let k = 0; k < 400; k++) {
      const kind = o.kind === 'mix' ? pick(Object.keys(KIND)) : o.kind || 'dur';
      const [s, a] = pick(o.easy ? TON.slice(0, 4) : TON); const lo = o.clef === 'f' ? 3 : 4;
      const tonic = T.P(s, a, s >= 3 ? lo - 1 : lo); if (tonic.step === 3 && lo === 4) tonic.oct = 4;
      const key = keyFor(kind, tonic); if (key == null || Math.abs(key) > (o.maxAcc ?? 4)) continue;
      const lad = ladder(kind, tonic); if (!lad) continue;
      const { L, n } = lad; const ton = n; // index tóniky v žebříku (prostřední oktáva)
      const ev = rhythm(m, o.bars || 2, o.rlv || lv, { noTrip: o.noTrip }); const idx = ev.map((e, i) => e.r ? -1 : i).filter(i => i >= 0); const cnt = idx.length;
      const p = [ton + pick(lv === 1 ? [0, 0, 2, 4] : [0, 2, 4])]; let leap = 0, ok = true;
      for (let i = 1; i < cnt - 1; i++) { let mv = leap ? -Math.sign(leap) : pick(MOV[lv]); p.push(p[i - 1] + mv); leap = Math.abs(mv) >= 3 ? mv : 0; if (p[i] < ton - 3 || p[i] > ton + n + 2) { ok = false; break; } }
      if (!ok) continue;
      if (cnt > 1) { const end = Math.abs(p[cnt - 2] - ton) <= Math.abs(p[cnt - 2] - ton - n) ? ton : ton + n; if (Math.abs(p[cnt - 2] - end) !== 1) continue; p.push(end); }
      const ps = p.map(i => L[i]); if (ps.some(x => !x)) continue;
      if (kind === 'chrom') { // chromatické střídavé tóny
        for (let i = 1; i < cnt - 3; i++) if (Math.random() < 0.5) { const low = T.build(ps[i], 2, 'm', -1); if (low && Math.abs(low.alt) < 2) { ps[i + 1] = low; ps[i + 2] = ps[i]; i += 3; } }
        if (!ps.some(x => x.alt !== T.keyAlt(key, x.step))) continue;
      }
      let bad = false;
      for (let i = 1; i < ps.length; i++) { const iv = T.interval(ps[i - 1], ps[i]); if (T.eq(ps[i - 1], ps[i])) continue; if (!['celo', 'blues'].includes(kind) && (iv.q === 'zv' || iv.q === 'dzv' || !iv.q) && iv.num > 1) { bad = true; break; } if (lv < 3 && kind !== 'blues' && iv.q === 'zm') { bad = true; break; } if (iv.num > 8) { bad = true; break; } }
      if (bad) continue;
      const rng = o.clef === 'f' ? [40, 64] : [57, 81]; if (ps.some(x => T.midi(x) < rng[0] || T.midi(x) > rng[1])) continue;
      if (new Set(ps.map(T.midi)).size < Math.min(4, cnt)) continue;
      const evs = ev.map(e => ({ ...e })); idx.forEach((i, j) => { evs[i].p = ps[j]; });
      return { m, key, kind, ks: lad.ks, tonic, ev: evs, clef: o.clef || 'g', bars: o.bars || 2, name: `${T.base(tonic.step, tonic.alt)} ${kind === 'moll' ? 'moll' : KIND[kind].n}` };
    }
    return null;
  }
  /* jazzová melodie z akordických tónů nad postupem */
  function jazzMel(o) {
    for (let k = 0; k < 200; k++) {
      const [s, a] = pick([[0, 0], [3, 0], [6, -1], [2, -1], [4, 0]]); const tonic = T.P(s, a, 4); const key = T.KEYS.find(x => x.mode === 'dur' && x.tonic.step === s && x.tonic.alt === a).acc;
      const prog = pick(o.set === 'tri' ? [['I', 'IV', 'V', 'I'], ['I', 'VImi', 'IV', 'V'], ['I', 'IImi', 'V', 'I']] : o.set === 'sec' ? [['Imaj7', 'V7/II', 'IImi7', 'V7'], ['IIImi7', 'V7/II', 'IImi7', 'V7'], ['Imaj7', 'V7/IV', 'IVmaj7', 'V7']] : [['IImi7', 'V7', 'Imaj7', 'VImi7'], ['Imaj7', 'VImi7', 'IImi7', 'V7'], ['IIImi7', 'VImi7', 'IImi7', 'V7']]).slice(0, o.bars || 2);
      const m = met('4/4'); const ev = [], chs = prog.map(t => J.realize(t, tonic)); let prev = 67, ok = true;
      for (const c of chs) {
        let tn = J.tones(c.root, c.q); if (!tn.every(Boolean) || !tn.every(p => Math.abs(p.alt) < 2)) { ok = false; break; }
        if (o.ten && c.q !== 'maj' && c.q !== 'mi') tn = [...tn, T.up(c.root, 'v2')];
        const pool = []; for (let oc = 3; oc <= 5; oc++) tn.forEach(p => { const x = T.P(p.step, p.alt, oc); if (T.midi(x) >= 59 && T.midi(x) <= 79) pool.push(x); });
        pool.sort((x, y) => T.midi(x) - T.midi(y));
        const r = pick(o.lv >= 2 ? [[24, 24, 24, 24, 24, 24, 48], [48, 24, 24, 24, 24, 48], [-24, 24, 24, 24, 48, 48], [72, 24, 24, 24, 48], [24, 24, 48, 24, 24, -48]] : [[48, 48, 96], [48, 48, 48, 48], [96, 48, 48], [48, 24, 24, 96]]);
        let i = pool.reduce((b, x, j) => Math.abs(T.midi(x) - prev) < Math.abs(T.midi(pool[b]) - prev) ? j : b, 0); let dir = pick([1, -1]);
        r.forEach(u => { if (u < 0) { ev.push({ u: -u, r: true }); return; } ev.push({ u, r: false, p: pool[i] }); prev = T.midi(pool[i]); if (i + dir < 0 || i + dir >= pool.length || Math.random() < 0.25) dir = -dir; i = Math.max(0, Math.min(pool.length - 1, i + dir)); });
      }
      if (!ok || ev.filter(e => !e.r).some((e, i, A) => i && T.midi(e.p) === T.midi(A[i - 1].p) && false)) continue;
      return { m, key, kind: 'jazz', tonic, ev, clef: 'g', bars: prog.length, chs, swing: o.swing !== 0, name: `${J.n(tonic)} dur` };
    }
    return null;
  }

  /* ---------- kreslení ---------- */
  const MID = { g: 34, f: 22, perc: 34 };
  /* události → položky osnovy (trámce podle dob, trioly, taktové čáry) */
  function items(ev, m, clef, o = {}) {
    const out = []; const E = onsets(ev); const rec = [];
    E.forEach((e, i) => {
      const [d, dots] = U[e.u] || ['q', 0]; const bar = Math.floor(e.t / m.bar), inb = e.t % m.bar; let gi = 0, acc = 0; while (gi < m.g.length - 1 && inb >= acc + m.g[gi]) { acc += m.g[gi]; gi++; }
      const it = e.r ? { t: 'r', d, dots, st: 0 } : { t: 'n', d, dots, ps: [{ ...(e.p || T.P(6, 0, 4)) }] };
      if (o.color && o.color(i)) it.color = o.color(i);
      rec.push({ it, e, i, bar, g: bar * 100 + gi, beamable: !e.r && (d === '8' || d === '16') });
    });
    for (let i = 0; i < rec.length;) {
      let j = i; while (j + 1 < rec.length && rec[j + 1].g === rec[i].g && rec[j].beamable && rec[j + 1].beamable) j++;
      if (j > i && rec[i].beamable) {
        for (let k = i; k <= j; k++) rec[k].it.beam = k === i ? 'start' : k === j ? 'end' : 'cont';
        if (clef !== 'perc') { const avg = rec.slice(i, j + 1).reduce((s, x) => s + T.dia(x.it.ps[0]), 0) / (j - i + 1); for (let k = i; k <= j; k++) rec[k].it.stem = avg < MID[clef] ? 'up' : 'down'; }
      }
      i = j + 1;
    }
    for (let i = 0; i + 2 < rec.length; i++) if (rec[i].e.u === 16 && rec[i].e.t % 48 === 0 && rec[i + 1].e.u === 16 && rec[i + 2].e.u === 16) { rec[i].it.tup = 'start'; rec[i + 2].it.tup = 'end'; i += 2; }
    let end = 0; const total = sum(ev.map(e => e.u));
    rec.forEach((r, i) => { out.push(r.it); end = r.e.t + r.e.u; if (end % m.bar === 0 && !(o.noBar && end >= total)) out.push({ t: 'b', s: o.bars && end >= o.bars * m.bar ? '|.' : '|', bar: end / m.bar }); });
    return out;
  }
  /* notový zápis po systémech (dva takty na řádek) */
  function draw(x, o = {}) {
    const w = h('div', { class: 'dsys' }); const per = o.per || (x.m.bar > 200 ? 1 : 2); const E = onsets(x.ev); const clef = o.clef || x.clef || 'g';
    const barsN = Math.max(1, Math.ceil(sum(x.ev.map(e => e.u)) / x.m.bar));
    for (let b = 0; b < barsN; b += per) {
      const part = E.filter(e => Math.floor(e.t / x.m.bar) >= b && Math.floor(e.t / x.m.bar) < b + per);
      const it = items(part.map(e => ({ ...e })), x.m, clef, { color: o.color ? i => o.color(E.indexOf(part[i])) : null });
      if (b + per >= barsN && it.length && it[it.length - 1].t === 'b') it[it.length - 1].s = '|.';
      if (x.chs) { let bi = b, first = true; it.forEach(z => { if (z.t === 'b') { bi++; first = true; } else if (first) { if (x.chs[bi]) z.lab = x.chs[bi].sym; first = false; } }); }
      const s = h('div', { class: 'qstaff' }); s.append(Staff.draw({ staves: [{ clef }], key: clef === 'perc' ? 0 : x.key || 0, time: b === 0 ? [x.m.n, x.m.d] : null, indep: false, items: it, fit: true, minWidth: 420, scale: 1.3 })); w.append(s);
    }
    return w;
  }

  /* ---------- přehrání ---------- */
  const sw = t => { const f = t % 48; return t - f + (f <= 24 ? f * 4 / 3 : 32 + (f - 24) * 2 / 3); };
  function play(x, bpm, o = {}) {
    Snd.stopAll(); const sec = 60 / bpm / (x.m.beat || 48); const E = onsets(x.ev), from = (o.from || 0) * x.m.bar, to = o.to ? o.to * x.m.bar : 1e9; let t0 = 0.1;
    if (o.count !== false) { let c = 0; const step = x.m.beat === 72 ? 72 : x.m.d === 8 ? 24 : 48; while (c < x.m.bar) { Snd.click(t0 + c * sec, c === 0); c += step; } t0 += x.m.bar * sec; }
    const f = x.swing ? sw : t => t;
    E.filter(e => !e.r && e.t >= from && e.t < to).forEach(e => { const a = f(e.t) - f(from), b = f(e.t + e.u) - f(from); Snd.note(e.p ? T.midi(e.p) : 69, t0 + a * sec, (b - a) * sec * 0.92, 0.8); });
    if (x.chs) x.chs.forEach((c, i) => { if (i * x.m.bar >= from && i * x.m.bar < to) { const t = t0 + (i * x.m.bar - from) * sec; Snd.note(T.midi(c.root) % 12 + 36, t, x.m.bar * sec * 0.9, 0.5); J.comp(c).forEach(n => Snd.note(n, t, x.m.bar * sec * 0.9, 0.22)); } });
    if (x.low) onsets(x.low).filter(e => !e.r && e.t >= from && e.t < to).forEach(e => Snd.note(T.midi(e.p), t0 + (e.t - from) * sec, e.u * sec * 0.92, 0.6));
    return t0;
  }
  function cadence(x) {
    Snd.stopAll(); const t = T.midi(x.tonic) % 12 + 48; const minor = ['moll', 'pentm', 'blues', 'dor', 'fryg'].includes(x.kind);
    if (['dur', 'moll', 'chrom', 'jazz'].includes(x.kind)) { const th = minor ? 3 : 4; [[0, th, 7, 12], [0, 5, minor ? 8 : 9, 12], [-1, 2, 7, 11], [0, th, 7, 12]].forEach((c, i) => Snd.chord(c.map(n => n + t), i * 0.7, 0.65)); } else Snd.note(t + 12, 0, 1.6);
  }

  /* ---------- editor diktátu ----------
     x = cíl {m, key, clef, ev, bars}; o = {rhythm: jen rytmus, unit: pevná délka, onDone} */
  let focus = null;
  function editor(host, x, o = {}) {
    let ev = [], cur = 0, u = o.unit || 48, rest = false, acc = null, colors = null, done = false; const clef = o.rhythm ? 'perc' : x.clef || 'g'; const total = x.bars * x.m.bar;
    const sw2 = h('div', { class: 'dedit' }), msg = h('div', { class: 'satberr', 'aria-live': 'polite' });
    const US = [192, 144, 96, 72, 48, 36, 24, 12, 16].filter(z => z <= x.m.bar);
    const uRow = h('div', { class: 'altrow' }), aRow = h('div', { class: 'altrow' });
    const glyph = { 192: '', 144: '', 96: '', 72: '', 48: '', 36: '', 24: '', 12: '', 16: '' };
    if (!o.unit) { US.forEach(z => uRow.append(h('button', { class: 'chip ng', type: 'button', title: UN[z], 'aria-label': UN[z], onclick: () => { u = z; sync(); } }, h('span', {}, glyph[z]), z === 16 ? h('small', {}, '3') : null))); uRow.append(h('button', { class: 'chip rs', type: 'button', onclick: () => { if (o.rhythm) ins(null, true); else { rest = false; ins(null, true); } } }, 'vložit pomlku')); if (o.rhythm) uRow.append(h('button', { class: 'chip nt', type: 'button', onclick: () => ins(T.P(6, 0, 4)) }, 'vložit notu')); }
    const ACC = [[null, 'dle předznamenání'], [-1, '♭'], [0, '♮'], [1, '♯']]; if (!o.rhythm) ACC.forEach(([a, l]) => aRow.append(h('button', { class: 'chip', type: 'button', onclick: () => { acc = a; sync(); } }, l)));
    const sync = () => { $$('.ng', uRow).forEach((b, i) => b.classList.toggle('on', US[i] === u)); $$('.chip', aRow).forEach((b, i) => b.classList.toggle('on', ACC[i][0] === acc)); };
    function ins(p, isRest) {
      if (done) return; const used = sum(ev.map(e => e.u)); if (used + u > total) { msg.textContent = 'Do zbývajícího místa se tato hodnota nevejde.'; return; }
      ev.splice(cur, 0, { u, r: !!isRest, p: isRest ? undefined : p }); cur++; colors = null; msg.textContent = ''; if (!isRest && !o.rhythm) Snd.note(T.midi(p), 0, 0.5); acc = null; sync(); render();
    }
    const edit = f => { const e = ev[cur - 1]; if (done || !e || e.r || o.rhythm) return; e.p = f(e.p); colors = null; Snd.note(T.midi(e.p), 0, 0.4); render(); };
    function render() {
      sw2.innerHTML = ''; const per = x.m.bar > 200 ? 1 : 2; const E = onsets(ev); const barOf = e => Math.floor(e.t / x.m.bar);
      const pos = cur < E.length ? E[cur].t : sum(ev.map(e => e.u)); const curSys = Math.min(Math.floor(Math.floor(Math.min(pos, total - 1) / x.m.bar) / per), Math.ceil(x.bars / per) - 1);
      for (let s = 0; s * per < x.bars; s++) {
        const part = E.filter(e => Math.floor(barOf(e) / per) === s); const base = part.length ? E.indexOf(part[0]) : 0;
        const it = items(part.map(z => ({ ...z })), x.m, clef, { noBar: false, color: i => colors ? colors[base + i] : base + i === cur - 1 && !done ? 'var(--accent2)' : null });
        if (it.length && it[it.length - 1].t === 'b' && it[it.length - 1].bar === x.bars - s * per) it[it.length - 1].s = '|.';
        const active = s === curSys && !done;
        const w = h('div', { class: 'qstaff' + (active ? ' act' : '') });
        // když je systém prázdný nebo neúplný, nech místo na další noty
        const room = sum(part.map(e => e.u)) < Math.min(per, x.bars - s * per) * x.m.bar ? [{ t: 'sp', w: 8 }] : [];
        const svg = Staff.draw({ staves: [{ clef }], key: clef === 'perc' ? 0 : x.key || 0, time: s === 0 ? [x.m.n, x.m.d] : null, indep: false, items: [...it, ...room], fit: true, minWidth: 420, scale: 1.4, interactive: active && !o.rhythm ? { hint: !!o.hint, alt: st => acc == null ? T.keyAlt(x.key || 0, st) : acc, onClick: p => ins(p) } : null });
        w.append(svg); sw2.append(w); if (active) w.scrollLeft = w.scrollWidth;
        // značka kurzoru
        if (active && svg._xs) { const NS = 'http://www.w3.org/2000/svg'; const ii = it.map((z, k) => z.t === 'b' ? -1 : k).filter(k => k >= 0); const k = cur - base; const xc = k > 0 && ii[k - 1] != null ? svg._xs[ii[k - 1]] + 13 : (svg._xs[0] || 70) - 16; const ln = document.createElementNS(NS, 'line'); const vb = svg.viewBox.baseVal; ln.setAttribute('x1', xc); ln.setAttribute('x2', xc); ln.setAttribute('y1', 8); ln.setAttribute('y2', vb.height - 8); ln.setAttribute('class', 'caret'); svg.insertBefore(ln, svg.firstChild); }
      }
      prog.textContent = `zapsáno ${Math.round(sum(ev.map(e => e.u)) / x.m.bar * 100) / 100} z ${x.bars} taktů`;
    }
    const prog = h('span', { class: 'hint' });
    const B = (l, f, al) => h('button', { class: 'btn ghost sm', type: 'button', 'aria-label': al || l, onclick: f }, l);
    const pad = h('div', { class: 'row2 dpad' }, B('◀', () => { cur = Math.max(0, cur - 1); render(); }, 'kurzor vlevo'), B('▶', () => { cur = Math.min(ev.length, cur + 1); render(); }, 'kurzor vpravo'), ...(o.rhythm ? [] : [B('▲', () => edit(p => { const q = T.fromDia(T.dia(p) + 1); q.alt = T.keyAlt(x.key || 0, q.step); return q; }), 'o stupeň výš'), B('▼', () => edit(p => { const q = T.fromDia(T.dia(p) - 1); q.alt = T.keyAlt(x.key || 0, q.step); return q; }), 'o stupeň níž'), B('½ výš', () => edit(p => p.alt < 1 ? { ...p, alt: p.alt + 1 } : p)), B('½ níž', () => edit(p => p.alt > -1 ? { ...p, alt: p.alt - 1 } : p))]), B('⌫ Smazat', () => { if (done || !cur) return; ev.splice(cur - 1, 1); cur--; colors = null; render(); }), B('Vymazat vše', () => { if (done) return; ev = []; cur = 0; colors = null; render(); }));
    const chk = h('button', { class: 'btn primary', type: 'button', onclick: () => {
      if (done) return; const r = compare(x, ev, o); colors = r.colors; msg.innerHTML = '';
      if (r.ok) { done = true; render(); msg.append(h('div', { class: 'okmsg' }, 'Bez chyby ✓')); if (o.onDone) o.onDone(true); return; }
      render(); msg.append(h('div', {}, `Správně ${r.good} z ${r.n} not (${r.rh} rytmicky${o.rhythm ? '' : `, ${r.pi} výškou`}). Červené opravte a zkontrolujte znovu.`)); if (r.miss) msg.append(h('div', { class: 'hint' }, `V zápisu ${r.miss} not chybí nebo jsou na jiném místě.`));
    } }, 'Zkontrolovat');
    const off = Bus.on('on', ({ m: mm, src }) => { if (done || focus !== host || !host.isConnected || src === 'click') return; if (o.rhythm) { ins(T.P(6, 0, 4)); return; } const same = []; for (let s = 0; s < 7; s++) for (let a = -1; a <= 1; a++) for (let oc = 1; oc < 8; oc++) { const p = T.P(s, a, oc); if (T.midi(p) === mm) same.push(p); } same.sort((p, q) => Math.abs(p.alt - T.keyAlt(x.key || 0, p.step)) - Math.abs(q.alt - T.keyAlt(x.key || 0, q.step)) || Math.abs(p.alt) - Math.abs(q.alt)); if (same[0]) ins(same[0]); });
    focus = host; host.addEventListener('pointerdown', () => { focus = host; });
    host.append(h('p', { class: 'hint' }, o.rhythm ? 'Vyberte délku a vkládejte noty a pomlky (nebo hrajte libovolnou klávesu MIDI).' : 'Vyberte délku a klikněte do osnovy na výšku. Kurzor ◀ ▶ umožní vkládat i doprostřed, ▲ ▼ posune notu před kurzorem.'), uRow, aRow, sw2, pad, h('div', { class: 'row2' }, chk, prog, B('▶ Přehrát můj zápis', () => play({ ...x, ev, low: null }, o.bpm || 80, { count: false }))), msg);
    sync(); render();
    return { destroy: off, get ev() { return ev; }, set ev(v) { ev = v; cur = v.length; render(); } };
  }
  /* porovnání: podle začátku noty; výška enharmonicky, délka přesně */
  function compare(x, ev, o = {}) {
    const A = onsets(x.ev).filter(e => !e.r), E = onsets(ev); const colors = ev.map(() => null); let good = 0, rh = 0, pi = 0; const hit = new Set();
    E.forEach((e, i) => { if (e.r) return; const t = A.find(z => z.t === e.t); if (!t) { colors[i] = 'var(--bad)'; return; } hit.add(t.t); const d = t.u === e.u, p = o.rhythm || T.midi(t.p) === T.midi(e.p); if (d) rh++; if (p) pi++; if (d && p) { good++; colors[i] = 'var(--good)'; } else colors[i] = p ? 'var(--warn)' : 'var(--bad)'; });
    const n = A.length, miss = A.filter(z => !hit.has(z.t)).length; const extra = E.filter(e => !e.r && !A.some(z => z.t === e.t)).length;
    return { ok: good === n && !extra, good, rh, pi, n, miss, colors };
  }

  /* ---------- vyťukávání jednoho nebo dvou hlasů ----------
     lines = [ev…]; echo = rytmus zazní a v dalším průchodu ho žák zopakuje */
  function tapper(host, lines, m, bpm, finish, onClean, o = {}) {
    const sec = 60 / bpm / m.beat, total = sum(lines[0].map(e => e.u)), step = m.beat === 72 ? 72 : m.d === 8 ? 24 : 48, nb = m.bar / step, pre = o.pre || 1, bars = Math.round(total / m.bar);
    let taps = null, t0 = 0, timers = [], cur = null;
    const cnt = (n, a, b, c) => `${n} ${n === 1 ? a : n < 5 ? b : c}`, tw = n => cnt(n, 'takt', 'takty', 'taktů');
    const unit = m.beat === 72 ? cnt(nb, 'doba', 'doby', 'dob') + ' po čtvrťové s tečkou' : m.d === 8 ? cnt(nb, 'osmina', 'osminy', 'osmin') : cnt(nb, 'doba', 'doby', 'dob');
    const idle = i => lines.length > 1 ? (i ? 'spodní hlas (←)' : 'horní hlas (→)') : 'Stiskněte Start';
    const zones = lines.map((_, i) => h('div', { class: 'tapzone', tabindex: 0 }, idle(i))); const res = h('div', {});
    /* průběh: předehra → (rytmus zazní) → ťukání; svítí aktuální fáze a doba */
    const PH = [['pre', 'Předehra', `${tw(pre)} metronomu`], ...(o.echo ? [['echo', 'Rytmus zazní', `${tw(bars)}, metronom hraje s ním`]] : []), ['tap', lines.length > 1 ? 'Ťukáte oba hlasy' : 'Ťukáte vy', `${tw(bars)}, metronom hraje dál`]];
    const chips = PH.map(([, a, b], k) => h('div', { class: 'tapph' }, h('b', {}, `${k + 1}. ${a}`), h('span', {}, b)));
    /* časová osnova: předehra + takty k ťukání, délka odpovídá času; čára jede po dobách, ťuky se zapisují jako noty */
    const NB = pre + bars, bpr = m.bar > 200 || innerWidth < 560 ? 1 : 2, VW = innerWidth < 560 ? 380 : 600, LW = VW - 16, BW = LW / bpr, VH = 30 + lines.length * 30, ly = v => 46 + v * 30;
    const SV = 'http://www.w3.org/2000/svg', el = (n, a, p) => { const e = document.createElementNS(SV, n); for (const k in a) e.setAttribute(k, a[k]); if (p) p.append(e); if (n === 'text' && a.txt) { e.removeAttribute('txt'); e.textContent = a.txt; } return e; };
    const TG = lines.map(ev => onsets(ev).filter(e => !e.r).map(e => e.t));
    const TOL = TG.map(ex => { const g = ex.slice(1).map((x, k) => (x - ex[k]) * sec * 1000); return Math.min(120, 0.45 * Math.min(...g, 1000)); });
    const rows = [], lane = h('div', { class: 'tlanes' });
    for (let r = 0; r * bpr < NB; r++) {
      const svg = el('svg', { viewBox: `0 0 ${VW} ${VH}`, class: 'tlane', role: 'img', 'aria-label': 'Časová osnova' }); const nIn = Math.min(bpr, NB - r * bpr);
      for (let j = 0; j < nIn; j++) {
        const L = r * bpr + j, x0 = 8 + j * BW;
        if (L < pre) el('rect', { x: x0, y: 4, width: BW, height: VH - 8, class: 'pre', rx: 4 }, svg);
        el('text', { x: x0 + 4, y: 14, class: 'lab', txt: L < pre ? 'předehra' : `takt ${L - pre + 1}` }, svg);
        for (let c = 0; c < m.bar; c += step) { const x = x0 + c / m.bar * BW; el('text', { x: x + 2, y: 28, class: c ? 'bn' : 'bn b1', txt: String(c / step + 1) }, svg); el('line', { x1: x, x2: x, y1: 32, y2: VH - 6, class: 'tick' }, svg); }
        el('line', { x1: x0 + BW, x2: x0 + BW, y1: 32, y2: VH - 6, class: 'bar' }, svg);
      }
      lines.forEach((_, v) => el('line', { x1: 8, x2: 8 + nIn * BW, y1: ly(v), y2: ly(v), class: 'stf' }, svg));
      const notes = el('g', {}, svg), head = el('line', { x1: 0, x2: 0, y1: 4, y2: VH - 4, class: 'head', visibility: 'hidden' }, svg);
      rows.push({ svg, notes, head }); lane.append(svg);
    }
    const at = (L, tick) => ({ r: rows[Math.floor(L / bpr)], x: 8 + (L % bpr) * BW + tick / m.bar * BW });
    const noteAt = (T, v, cls) => { const L = pre + Math.min(bars - 1, Math.floor(T / m.bar)), p = at(L, T - (L - pre) * m.bar), y = ly(v), g = el('g', { class: 'tn ' + cls }, p.r.notes); el('ellipse', { cx: p.x, cy: y, rx: 6, ry: 4.3, transform: `rotate(-20 ${p.x} ${y})` }, g); el('line', { x1: p.x + 5.5, x2: p.x + 5.5, y1: y - 1, y2: y - 24 }, g); return g; };
    const ghosts = cls => TG.forEach((ts, v) => ts.forEach(t => noteAt(t, v, cls)));
    if (!o.echo) ghosts('ghost');
    let raf = 0;
    const hideHead = () => { cancelAnimationFrame(raf); rows.forEach(r => r.head.setAttribute('visibility', 'hidden')); };
    const runHead = (base, upto) => {
      const preT = pre * m.bar, echoT = o.echo ? total : 0;
      const f = () => {
        const tk = (performance.now() - base) / 1000 / sec; let L = -1, tick = 0;
        if (tk >= 0 && tk < preT) { L = Math.floor(tk / m.bar); tick = tk - L * m.bar; }
        else if (tk >= preT + echoT && tk < preT + echoT + total && upto) { const T = tk - preT - echoT; L = pre + Math.floor(T / m.bar); tick = T % m.bar; }
        rows.forEach(r => r.head.setAttribute('visibility', 'hidden'));
        if (L >= 0) { const p = at(L, tick); p.r.head.setAttribute('x1', p.x); p.r.head.setAttribute('x2', p.x); p.r.head.setAttribute('visibility', 'visible'); }
        if (tk < preT + (upto ? echoT + total : 0) + 2) raf = requestAnimationFrame(f); else hideHead();
      };
      cancelAnimationFrame(raf); raf = requestAnimationFrame(f);
    };
    let liveUsed = lines.map(() => new Set());
    const show = (p, i) => {
      if (p === 'pre') zones.forEach(z => { z.textContent = String(i + 1); });
      if (p === cur) return; cur = p;
      chips.forEach((c, k) => c.classList.toggle('on', PH[k][0] === p));
      zones.forEach((z, k) => { z.classList.toggle('cnt', p === 'pre'); if (p === 'echo') z.textContent = 'Poslouchejte…'; if (p === 'tap') z.textContent = lines.length > 1 ? idle(k) + ': ťukejte' : 'Ťukejte!'; });
    };
    const lag = ctx => ((ctx.outputLatency || 0) + (ctx.baseLatency || 0)) * 1000;
    const clicks = (from, len, p, lat) => { for (let c = 0; c < len; c += step) { const i = (c % m.bar) / step; Snd.click(from + c * sec, i === 0); timers.push(setTimeout(() => show(p, i), (from + c * sec) * 1000 + lat)); } };
    const reset = () => { timers.forEach(clearTimeout); timers = []; Snd.stopAll(); };
    const demo = h('button', { class: 'btn', type: 'button', onclick: () => {
      const ctx = Snd.ensure(); reset(); cur = null; const lat = lag(ctx); clicks(0.15, pre * m.bar, 'pre', lat); runHead(performance.now() + 150 + lat, false);
      timers.push(setTimeout(() => { show(null, -1); zones.forEach((z, k) => { z.textContent = idle(k); }); }, (0.15 + pre * m.bar * sec) * 1000 + lat + 200));
    } }, '▶ Poslechnout předehru');
    const start = h('button', { class: 'btn primary', type: 'button', onclick: () => {
      const ctx = Snd.ensure(); reset(); cur = null; start.disabled = demo.disabled = true; let s0 = 0.15; const lat = lag(ctx);
      runHead(performance.now() + s0 * 1000 + lat, true);
      clicks(s0, pre * m.bar, 'pre', lat); s0 += pre * m.bar * sec;
      if (o.echo) { lines.forEach((ev, i) => onsets(ev).filter(e => !e.r).forEach(e => Snd.note(i ? 57 : 69, s0 + e.t * sec, e.u * sec * 0.9, 0.7))); clicks(s0, total, 'echo', lat); s0 += total * sec; }
      clicks(s0, total, 'tap', lat); t0 = performance.now() + s0 * 1000 + lat; taps = lines.map(() => []); liveUsed = lines.map(() => new Set()); res.innerHTML = '';
      timers.push(setTimeout(evalT, (s0 + total * sec) * 1000 + lat + 400));
    } }, 'Start');
    const info = h('p', { class: 'hint' }, `Po stisku Start zazní ${pre === 1 ? 'jeden takt' : 'dva takty'} metronomu na počítání (${unit}, první doba je zdůrazněná vyšším tónem). ` + (o.echo ? 'Potom zazní rytmus i s metronomem a hned po něm, bez přestávky, ho zopakujte.' : lines.length > 1 ? 'Hned po předehře ťukejte oba hlasy, metronom hraje dál.' : 'Hned po předehře začněte ťukat, metronom hraje dál.'));
    const tap = i => { if (!taps) return; const t = performance.now() - t0; if (t < -300) return; taps[i].push(t);
      /* zápis ťuku: k nejbližší cílové notě (zelená včas, oranžová mírně vedle), jinak na mřížku šestnáctin (červená) */
      const T = t / 1000 / sec; if (T < total) { let bj = -1, bd = 1e9; TG[i].forEach((g, j) => { const d = Math.abs(T - g) * sec * 1000; if (!liveUsed[i].has(j) && d < bd) { bd = d; bj = j; } });
        const cls = bd <= TOL[i] ? 'g' : bd <= TOL[i] * 2 ? 'o' : 'b'; if (cls !== 'b') liveUsed[i].add(bj); noteAt(cls === 'b' ? Math.max(0, Math.round(T / 12) * 12) : TG[i][bj], i, cls); }
      zones[i].classList.add('hit'); setTimeout(() => zones[i].classList.remove('hit'), 80); };
    function evalT() {
      show(null, -1); let all = true; lines.forEach((ev, i) => {
        const ex = onsets(ev).filter(e => !e.r).map(e => e.t * sec * 1000), gaps = ex.slice(1).map((x, k) => x - ex[k]), tol = Math.min(120, 0.45 * Math.min(...gaps, 1000)); const used = new Set(); let good = 0; const row = h('div', { class: 'tapres' });
        ex.forEach(e => { let bi = -1, bd = 1e9; taps[i].forEach((t, k) => { if (!used.has(k) && Math.abs(t - e) < bd) { bd = Math.abs(t - e); bi = k; } }); const ok = bi >= 0 && bd <= tol; if (ok) { used.add(bi); good++; } row.append(h('span', { class: ok ? 'g' : 'b' }, bi < 0 ? 'chybí' : (taps[i][bi] - e > 0 ? '+' : '') + Math.round(taps[i][bi] - e) + ' ms')); });
        const extra = taps[i].length - used.size; if (extra > 0) row.append(h('span', { class: 'b' }, `${extra}× navíc`)); zones[i].textContent = `${good}/${ex.length} úderů (tolerance ±${Math.round(tol)} ms)`; if (good !== ex.length || extra) all = false; res.append(row);
      }); hideHead(); TG.forEach((ts, v) => ts.forEach((tt, j) => { if (!liveUsed[v].has(j)) noteAt(tt, v, 'miss'); }));
      taps = null; if (o.reveal) res.append(o.reveal()); finish(all);
    }
    const key = e => { if (!taps) return; if (lines.length > 1) { if (e.code === 'ArrowRight' || e.code === 'ArrowLeft') { e.preventDefault(); if (!e.repeat) tap(e.code === 'ArrowLeft' ? 1 : 0); } } else if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) tap(0); } };
    zones.forEach((z, i) => z.addEventListener('pointerdown', e => { e.preventDefault(); tap(i); })); addEventListener('keydown', key); const off = Bus.on('on', ({ m: mm }) => tap(lines.length > 1 && mm < 60 ? 1 : 0));
    onClean(() => { removeEventListener('keydown', key); off(); timers.forEach(clearTimeout); cancelAnimationFrame(raf); });
    host.append(info, h('div', { class: 'tapplan' }, ...chips), lane,h('div', { class: 'row2' }, start, demo, h('span', { class: 'hint' }, lines.length > 1 ? 'Šipka → horní, ← spodní hlas, nebo klepnutí do polí. MIDI: od c¹ výš horní.' : 'Mezerník, klepnutí nebo libovolná klávesa.')), h('div', { class: lines.length > 1 ? 'tap2' : '' }, ...zones), res);
  }
  return { U, UN, MET, met, rhythm, melody, jazzMel, KIND, onsets, items, draw, play, cadence, editor, compare, tapper, sum };
})();
