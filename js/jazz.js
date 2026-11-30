/* Díl IV – jádro: akordové značky, akordické stupnice, postupy, voicingy, doprovodná kapela */
'use strict';
const J = (() => {
  /* ---------- názvy a značky (mezinárodní: B = české h, Bb = české b) ---------- */
  const L = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  const n = p => L[p.step] + (p.alt > 0 ? '#'.repeat(p.alt) : 'b'.repeat(-p.alt));
  const style = () => store.get('jsym', 'mi'); // mi | m | -
  // s = značka (~ = mollová část), iv = intervaly od základu
  const Q = {
    maj: { s: '', iv: ['č1', 'v3', 'č5'], cz: 'durový kvintakord' }, mi: { s: '~', iv: ['č1', 'm3', 'č5'], cz: 'mollový kvintakord' },
    dim: { s: 'dim', iv: ['č1', 'm3', 'zm5'], cz: 'zmenšený kvintakord' }, aug: { s: 'aug', iv: ['č1', 'v3', 'zv5'], cz: 'zvětšený kvintakord' },
    sus4: { s: 'sus4', iv: ['č1', 'č4', 'č5'], cz: 'průtažný akord (kvarta místo tercie)' }, add9: { s: 'add9', iv: ['č1', 'v3', 'č5', 'v9'], cz: 'durový s přidanou nonou (bez septimy)' },
    6: { s: '6', iv: ['č1', 'v3', 'č5', 'v6'], cz: 'durový s velkou sextou' }, mi6: { s: '~6', iv: ['č1', 'm3', 'č5', 'v6'], cz: 'mollový s velkou sextou' },
    maj7: { s: 'maj7', iv: ['č1', 'v3', 'č5', 'v7'], cz: 'durový s velkou septimou' }, 7: { s: '7', iv: ['č1', 'v3', 'č5', 'm7'], cz: 'dominantní (durový s malou septimou)' },
    mi7: { s: '~7', iv: ['č1', 'm3', 'č5', 'm7'], cz: 'mollový s malou septimou' }, hd: { s: '~7(b5)', iv: ['č1', 'm3', 'zm5', 'm7'], cz: 'polozmenšený (ø)' },
    dim7: { s: 'dim7', iv: ['č1', 'm3', 'zm5', 'zm7'], cz: 'zmenšený septakord' }, mimaj7: { s: '~(maj7)', iv: ['č1', 'm3', 'č5', 'v7'], cz: 'mollový s velkou septimou' },
    maj7s5: { s: 'maj7(#5)', iv: ['č1', 'v3', 'zv5', 'v7'], cz: 'velká septima, zvětšená kvinta' }, sus7: { s: '7sus4', iv: ['č1', 'č4', 'č5', 'm7'], cz: 'dominantní průtažný' },
    maj9: { s: 'maj9', iv: ['č1', 'v3', 'č5', 'v7', 'v9'], cz: 'maj7 s nonou' }, 9: { s: '9', iv: ['č1', 'v3', 'č5', 'm7', 'v9'], cz: 'dominantní nónový' }, mi9: { s: '~9', iv: ['č1', 'm3', 'č5', 'm7', 'v9'], cz: 'mollový nónový' },
    '7b9': { s: '7(b9)', iv: ['č1', 'v3', 'č5', 'm7', 'm9'], cz: 'dominantní se sníženou nonou' }, '7s9': { s: '7(#9)', iv: ['č1', 'v3', 'č5', 'm7', 'zv9'], cz: 'dominantní se zvýšenou nonou' },
    '7s11': { s: '7(#11)', iv: ['č1', 'v3', 'č5', 'm7', 'zv11'], cz: 'dominantní se zvýšenou undecimou' }, '7b13': { s: '7(b13)', iv: ['č1', 'v3', 'č5', 'm7', 'm13'], cz: 'dominantní se sníženou tercdecimou' },
    13: { s: '13', iv: ['č1', 'v3', 'č5', 'm7', 'v9', 'v13'], cz: 'dominantní tercdecimový (bez 11)' }, mi11: { s: '~11', iv: ['č1', 'm3', 'č5', 'm7', 'v9', 'č11'], cz: 'mollový undecimový' },
    '7alt': { s: '7alt', iv: ['č1', 'v3', 'm7', 'zv9', 'm13'], cz: 'alterovaná dominanta' },
  };
  const suf = q => Q[q].s.replace('~', style());
  const sym = (root, q) => n(root) + suf(q);
  const tones = (root, q) => Q[q].iv.map(iv => T.up(root, iv));
  const okT = ps => ps.every(p => p && Math.abs(p.alt) <= 1);
  const ROOTS = [[0, 0], [1, -1], [1, 0], [2, -1], [2, 0], [3, 0], [3, 1], [4, 0], [5, -1], [5, 0], [6, -1], [6, 0]];
  const root = (oct = 4, simple) => { const [s, a] = pick(simple ? ROOTS.filter(r => r[1] === 0 || [2, 5, 6].includes(r[0])) : ROOTS); return T.P(s, a, oct); };
  const spelled = ps => ps.map(n).join(' ');

  /* ---------- akordické stupnice ---------- */
  const SC = {
    ion: ['jónská', ['č1', 'v2', 'v3', 'č4', 'č5', 'v6', 'v7']], dor: ['dórská', ['č1', 'v2', 'm3', 'č4', 'č5', 'v6', 'm7']], fry: ['frygická', ['č1', 'm2', 'm3', 'č4', 'č5', 'm6', 'm7']],
    lyd: ['lydická', ['č1', 'v2', 'v3', 'zv4', 'č5', 'v6', 'v7']], mix: ['mixolydická', ['č1', 'v2', 'v3', 'č4', 'č5', 'v6', 'm7']], aio: ['aiolská', ['č1', 'v2', 'm3', 'č4', 'č5', 'm6', 'm7']], lok: ['lokrická', ['č1', 'm2', 'm3', 'č4', 'zm5', 'm6', 'm7']],
    mel: ['melodická moll', ['č1', 'v2', 'm3', 'č4', 'č5', 'v6', 'v7']], dorb2: ['dórská b2', ['č1', 'm2', 'm3', 'č4', 'č5', 'v6', 'm7']], lydaug: ['lydická zvětšená (lydická #5)', ['č1', 'v2', 'v3', 'zv4', 'zv5', 'v6', 'v7']],
    lydb7: ['lydická b7', ['č1', 'v2', 'v3', 'zv4', 'č5', 'v6', 'm7']], mixb13: ['mixolydická b13', ['č1', 'v2', 'v3', 'č4', 'č5', 'm6', 'm7']], lok2: ['lokrická 9 (s velkou nonou)', ['č1', 'v2', 'm3', 'č4', 'zm5', 'm6', 'm7']], alt: ['alterovaná', ['č1', 'm2', 'zv2', 'v3', 'zv4', 'm6', 'm7']],
    mixb9b13: ['mixolydická b9 b13 (frygická dominantní)', ['č1', 'm2', 'v3', 'č4', 'č5', 'm6', 'm7']], hw: ['zmenšená půltón–celotón', ['č1', 'm2', 'zv2', 'v3', 'zv4', 'č5', 'v6', 'm7']], cel: ['celotónová', ['č1', 'v2', 'v3', 'zv4', 'zv5', 'm7']], dimsc: ['zmenšená celotón–půltón', ['č1', 'v2', 'm3', 'č4', 'zm5', 'm6', 'zm7', 'v7']],
    blues: ['bluesová', ['č1', 'm3', 'č4', 'zm5', 'č5', 'm7']], pent: ['durová pentatonika', ['č1', 'v2', 'v3', 'č5', 'v6']], pentm: ['mollová pentatonika', ['č1', 'm3', 'č4', 'č5', 'm7']], bebop: ['bebopová dominantní', ['č1', 'v2', 'v3', 'č4', 'č5', 'v6', 'm7', 'v7']],
  };
  const semi = iv => T.midi(T.up(T.P(0, 0, 4), iv)) - 60;
  const TN = { m2: 'b9', v2: '9', zv2: '#9', č4: '11', zv4: '#11', zm5: 'b5', zv5: '#5', m6: 'b13', v6: '13', m3: '#9', v7: '7' };
  /* rozdělení stupnice nad akordem: akordický tón / tenze / avoid (o půltón nad akordickým tónem; u dominanty jen čistá kvarta) */
  function classify(sc, q) {
    const ch = Q[q].iv.map(iv => semi(iv) % 12), dom = ['7', '9', '7b9', '7s9', '7alt', '13', '7s11', '7b13'].includes(String(q));
    return SC[sc][1].map(iv => {
      const s = semi(iv);
      if (ch.includes(s)) return { iv, k: 'akord' };
      const half = ch.includes((s + 11) % 12);
      const avoid = dom ? iv === 'č4' : half;
      return { iv, k: avoid ? 'avoid' : 'tenze', t: TN[iv] || iv };
    });
  }

  /* ---------- diatonika ---------- */
  const DIA = {
    dur: [['I', 'maj7', 'ion', 'T'], ['II', 'mi7', 'dor', 'SD'], ['III', 'mi7', 'fry', 'T'], ['IV', 'maj7', 'lyd', 'SD'], ['V', '7', 'mix', 'D'], ['VI', 'mi7', 'aio', 'T'], ['VII', 'hd', 'lok', 'D']],
    moll: [['I', 'mi7', 'aio', 'T'], ['II', 'hd', 'lok', 'SD'], ['bIII', 'maj7', 'ion', 'T'], ['IV', 'mi7', 'dor', 'SD'], ['V', '7b9', 'mixb9b13', 'D'], ['bVI', 'maj7', 'lyd', 'SD'], ['VII', 'dim7', 'dimsc', 'D']],
    mel: [['I', 'mimaj7', 'mel', 'T'], ['II', 'mi7', 'dorb2', ''], ['bIII', 'maj7s5', 'lydaug', 'T'], ['IV', '7', 'lydb7', ''], ['V', '7', 'mixb13', 'D'], ['VI', 'hd', 'lok2', ''], ['VII', '7alt', 'alt', 'D']],
  };
  const DEG = { I: 'č1', II: 'v2', III: 'v3', IV: 'č4', V: 'č5', VI: 'v6', VII: 'v7' };
  /* stupeň (i s b/#) → základní tón; dvojité posuvky se zjednoduší */
  function degRoot(tonic, d) {
    const m = /^([b#]?)(I{1,3}|IV|VI{0,2}|V)$/.exec(d); let p = T.up(tonic, DEG[m[2]]);
    if (m[1]) p = { ...p, alt: p.alt + (m[1] === 'b' ? -1 : 1) };
    return simp(p);
  }
  const simp = p => Math.abs(p.alt) > 1 || (p.alt === 1 && (p.step === 2 || p.step === 6)) || (p.alt === -1 && (p.step === 3)) ? T.spellMidi(T.midi(p)) : p;
  /* token postupu: 'IImi7', 'V7/II', 'subV7/V', 'IImi7/IV' (dominantní jádro), '#IVdim7' */
  const QK = Object.keys(Q).sort((a, b) => b.length - a.length);
  function parse(tok) {
    const [a, tgt] = tok.split('/');
    const m = /^(sub)?([b#]?)(VII|VI|IV|V|III|II|I)(.*)$/.exec(a);
    const q = m[4] === '' ? 'maj' : m[4]; if (!Q[q]) throw Error('neznámý akord ' + tok);
    return { sub: !!m[1], deg: m[2] + m[3], q, tgt };
  }
  function realize(tok, tonic) {
    const p = parse(tok); let r;
    if (p.sub) r = simp(T.up(degRoot(tonic, p.tgt || 'I'), 'm2'));
    else if (p.tgt) { const t = degRoot(tonic, p.tgt); r = simp(T.up(t, DEG[p.deg])); }
    else r = degRoot(tonic, p.deg);
    if (!tones(T.P(r.step, r.alt, 4), p.q).every(Boolean)) r = T.spellMidi(T.midi(r)); // příliš mnoho posuvek: enharmonicky
    r = T.P(r.step, r.alt, 4);
    const lab = (p.sub ? 'subV' : p.deg) + suf(p.q) + (p.tgt ? '/' + p.tgt : '');
    return { root: r, q: p.q, lab, sym: sym(r, p.q) };
  }
  /* postup: pole taktů, takt = tokeny oddělené mezerou */
  function chart(bars, tonic) {
    return bars.map(b => { const t = b.split(' '); return t.map(x => ({ ...realize(x, tonic), beats: 4 / t.length })); });
  }
  const TON = [[0, 0], [3, 0], [6, -1], [2, -1], [5, -1], [4, 0], [1, 0], [5, 0], [1, -1]];
  const tonic = () => { const [s, a] = pick(TON); return T.P(s, a, 4); };

  /* ---------- voicingy ---------- */
  const COMP = { maj: ['č1', 'v3', 'č5'], mi: ['č1', 'm3', 'č5'], dim: ['č1', 'm3', 'zm5'], aug: ['č1', 'v3', 'zv5'], sus4: ['č1', 'č4', 'č5'], add9: ['v3', 'č5', 'v2'], 6: ['v3', 'č5', 'v6', 'v2'], mi6: ['m3', 'č5', 'v6', 'v2'], maj7: ['v3', 'č5', 'v7', 'v2'], 7: ['v3', 'v6', 'm7', 'v2'], mi7: ['m3', 'č5', 'm7', 'v2'], hd: ['č1', 'm3', 'zm5', 'm7'], dim7: ['č1', 'm3', 'zm5', 'zm7'], mimaj7: ['m3', 'č5', 'v7', 'v2'], maj7s5: ['v3', 'zv5', 'v7', 'v2'], sus7: ['č4', 'č5', 'm7', 'v2'], '7b9': ['v3', 'č5', 'm7', 'm2'], '7s9': ['v3', 'č5', 'm7', 'zv2'], '7s11': ['v3', 'zv4', 'm7', 'v2'], '7b13': ['v3', 'm6', 'm7', 'v2'], '7alt': ['v3', 'm6', 'm7', 'zv2'] };
  /* doprovod: tóny (MIDI) bez základu, nejblíž předchozímu akordu */
  function comp(ch, prev) {
    const key = COMP[ch.q] ? ch.q : { maj9: 'maj7', 9: '7', 13: '7', mi9: 'mi7', mi11: 'mi7' }[ch.q] || '7';
    const r = T.midi(ch.root) % 12; const pcs = COMP[key].map(iv => (r + semi(iv)) % 12);
    let best = null, bc = 1e9;
    for (let lo = 50; lo < 64; lo++) {
      if (!pcs.includes(lo % 12)) continue;
      const v = []; let m = lo; const ord = pcs.slice().sort((a, b) => ((a - lo % 12 + 12) % 12) - ((b - lo % 12 + 12) % 12));
      for (const pc of ord) { while (m % 12 !== pc) m++; v.push(m); m++; }
      const c = prev ? v.reduce((s, x, i) => s + Math.abs(x - (prev[i] ?? x)), 0) : Math.abs(v[0] - 54);
      if (c < bc) { bc = c; best = v; }
    }
    return best;
  }
  /* těsná poloha s obratem, dropy (počítáno shora) */
  function close(rootP, q, inv = 0) { let ps = tones(rootP, q); for (let i = 0; i < inv; i++) { const x = ps.shift(); ps.push(T.P(x.step, x.alt, x.oct + 1)); } return ps; }
  function drop(ps, which) { const v = ps.slice(); const idx = which.map(k => v.length - k); const out = v.map((p, i) => idx.includes(i) ? T.P(p.step, p.alt, p.oct - 1) : p); return out.sort((a, b) => T.midi(a) - T.midi(b)); }
  const DROPS = { 'těsná poloha': [], 'drop 2': [2], 'drop 3': [3], 'drop 2+4': [2, 4] };

  /* ---------- bicí: mřížky (kroky v taktu / dvoutaktu) ---------- */
  const GROOVE = {
    swing: { n: 'swing', st: 12, len: 4, bpm: 150, p: { ride: [0, 3, 5, 6, 9, 11], hat: [3, 9] }, txt: 'čtyřdobý, triolové osminy, ride „ding – ding-a“, hi-hat nohou na 2 a 4' },
    shuffle: { n: 'shuffle', st: 12, len: 4, bpm: 120, p: { ride: [0, 2, 3, 5, 6, 8, 9, 11], snare: [3, 9], kick: [0, 6] }, txt: 'triolové osminy na všech dobách, snare na 2 a 4; blues, rhythm and blues' },
    rock: { n: 'rock', st: 16, len: 4, bpm: 112, p: { hat: [0, 2, 4, 6, 8, 10, 12, 14], snare: [4, 12], kick: [0, 8, 10] }, txt: 'rovné osminy, backbeat (snare na 2 a 4)' },
    bossa: { n: 'bossa nova', st: 16, len: 8, bpm: 130, p: { hat: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], kick: [0, 3, 4, 7, 8, 11, 12, 15], rim: [0, 3, 6, 10, 13] }, txt: 'rovné osminy, dvoutaktový rytmus na rim, basový buben 1 – 2a – 3 – 4a' },
    son: { n: 'son clave 3–2', st: 16, len: 8, bpm: 150, p: { clave: [0, 3, 6, 10, 12] }, txt: 'tři údery v prvním, dva ve druhém taktu; základ salsy a afrokubánské hudby' },
    funk: { n: 'funk', st: 16, len: 4, bpm: 100, p: { hat: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], snare: [4, 12], ghost: [7, 9], kick: [0, 6, 10] }, txt: 'šestnáctinový, synkopovaný basový buben, ghost noty' },
    reggae: { n: 'reggae (one drop)', st: 12, len: 4, bpm: 132, p: { hat: [0, 2, 3, 5, 6, 8, 9, 11], kick: [6], rim: [6] }, txt: 'přízvuk na 3. době (basový buben a rim spolu), první doba bez bubnu' },
    disco: { n: 'disco', st: 16, len: 4, bpm: 118, p: { kick: [0, 4, 8, 12], snare: [4, 12], open: [2, 6, 10, 14] }, txt: 'basový buben na každou dobu, otevřená hi-hat mezi dobami' },
  };
  return { n, Q, suf, sym, tones, okT, root, ROOTS, spelled, SC, semi, TN, classify, DIA, DEG, degRoot, parse, realize, chart, tonic, TON, comp, close, drop, DROPS, GROOVE };
})();

/* ---------- doprovodná kapela: basa, akordy, bicí ---------- */
const Band = (() => {
  let timer = 0, on = null, hl = [];
  const VOL = { ride: 0.35, hat: 0.3, open: 0.4, snare: 0.6, ghost: 0.18, kick: 0.9, rim: 0.5, clave: 0.7 };
  function stop() { clearInterval(timer); timer = 0; hl.forEach(clearTimeout); hl = []; const f = on; on = null; if (f && f.onStop) f.onStop(); }
  const bassNote = r => { let m = T.midi(r) % 12 + 36; return m < 40 ? m + 12 : m; };
  /* události jednoho akordu: [druh, doba od začátku akordu, …] */
  function events(ch, next, style, prev, beatInBar) {
    const ev = [], r = bassNote(ch.root), nx = next ? bassNote(next.root) : r, b = ch.beats;
    const iv = J.Q[ch.q].iv, third = r + J.semi(iv[1]), fif = r + J.semi(iv.find(x => /5$/.test(x)) || 'č5');
    const v = J.comp(ch, prev);
    const near = m => { while (m - r > 9) m -= 12; return m; };
    if (style === 'swing') {
      const app = nx + (nx > r ? -1 : 1);
      const line = b >= 4 ? [r, near(third), near(fif), app] : b === 2 ? [r, app] : b === 1 ? [r] : [r, near(third), app];
      line.forEach((m, i) => ev.push(['bass', i, m, 0.9, 0.85]));
      [[0, 0.5], [1.66, 0.35]].filter(x => x[0] < b).forEach(([t, d]) => ev.push(['chord', t, v, d, 0.38]));
      if (b >= 4) ev.push(['chord', 2.66, v, 0.6, 0.34]);
    } else if (style === 'bossa') {
      [[0, r], [1.5, fif], [2, fif], [3.5, r]].filter(x => x[0] < b).forEach(([t, m]) => ev.push(['bass', t, near(m), 0.8, 0.8]));
      [0, 1.5, 3].filter(t => t < b).forEach(t => ev.push(['chord', t, v, 0.8, 0.36]));
    } else if (style === 'ballad') {
      for (let t = 0; t < b; t += 2) ev.push(['bass', t, t ? near(fif) : r, 1.8, 0.75]);
      ev.push(['chord', 0, v, b * 0.95, 0.4]);
    } else {
      for (let t = 0; t < b; t += 0.5) ev.push(['bass', t, r, 0.45, t % 1 ? 0.55 : 0.8]);
      for (let t = 0; t < b; t++) ev.push(['chord', t, v, 0.9, 0.36]);
    }
    return { ev, v };
  }
  const DR = { swing: 'swing', bossa: 'bossa', rock: 'rock', ballad: null };
  /* basa z nahrávek: kontrabas, v rocku baskytara; co není načtené, zahraje klavír */
  const BS = new Map(), BI = st => st === 'rock' ? 'electric_bass_finger' : 'acoustic_bass', BG = { acoustic_bass: 0.9, electric_bass_finger: 0.8 };
  const bassFit = (st, m) => st !== 'rock' && m > 55 ? m - 12 : m; // kontrabasové nahrávky výš nesahají
  const bassLoad = (st, m) => { const s = BI(st), k = s + m; if (!BS.has(k)) { BS.set(k, null); return NZ.take(s, m).then(x => { if (x) BS.set(k, x); else BS.delete(k); }); } return Promise.resolve(); };
  function bass(st, m, t, d, vel) {
    m = bassFit(st, m); const x = BS.get(BI(st) + m);
    if (x) Snd.buf(x.b, x.t, x.rate, t + 0.01, d, vel * BG[BI(st)]); else { bassLoad(st, m); Snd.note(m, t, d, vel); }
  }
  const drumKinds = st => { const g = DR[st] && J.GROOVE[DR[st]]; return g ? Object.keys(g.p).map(k => dk(st, k)) : []; };
  const dk = (st, k) => st === 'swing' && k === 'hat' ? 'pedal' : k; // ve swingu hraje hi-hat nohou
  function prep(flat, st, mute) {
    const ms = new Set(); let prev = null;
    if (!mute.bass) flat.forEach((ch, i) => { const { ev, v } = events(ch, flat[(i + 1) % flat.length], st, prev, 0); prev = v; ev.forEach(e => { if (e[0] === 'bass') ms.add(bassFit(st, e[2])); }); });
    return Promise.all([mute.chord && BS.size ? null : Snd.ready(), mute.drums ? null : Snd.kit(drumKinds(st)), Promise.race([Promise.all([...ms].map(m => bassLoad(st, m))), new Promise(r => setTimeout(r, 2500))])]);
  }
  function start(chart, o) {
    Snd.stopAll(); stop();
    const flat = chart.flat(); if (!flat.length) return;
    Snd.ensure(); on = o;
    prep(flat, o.style(), o.mute ? o.mute() : {}).then(() => { if (on === o && !(o.host && !o.host.isConnected)) go(flat, o); }); // mezitím zastaveno → nehraje
  }
  function go(flat, o) {
    const ctx = Snd.ensure(); let i = 0, t = ctx.currentTime + 0.15, prev = null, pos = 0, rounds = 0;
    const beat = () => 60 / (o.bpm ? o.bpm() : 120);
    if (o.count) for (let k = 0; k < 4; k++) { Snd.click(t - ctx.currentTime, k === 0); t += beat(); }
    const tick = () => {
      if (o.host && !o.host.isConnected) { Snd.stopAll(); return; }
      while (t < ctx.currentTime + 0.3) {
        const ch = flat[i], nx = flat[(i + 1) % flat.length], bt = beat(), rel = t - ctx.currentTime;
        const mute = o.mute ? o.mute() : {};
        const { ev, v } = events(ch, nx, o.style(), prev, pos % 4); prev = v;
        ev.forEach(([k, tb, m, d, vel]) => {
          if (k === 'bass' && !mute.bass) bass(o.style(), m, rel + tb * bt, d * bt, vel);
          if (k === 'chord' && !mute.chord) m.forEach(x => Snd.note(x, rel + tb * bt, d * bt, vel));
        });
        const g = DR[o.style()] && J.GROOVE[DR[o.style()]];
        if (g && !mute.drums) Object.entries(g.p).forEach(([k, arr]) => arr.forEach(s => { const at = s * g.len / g.st - pos % g.len; if (at >= -1e-6 && at < ch.beats - 1e-6) Snd.drum(dk(o.style(), k), rel + at * bt + 0.01, VOL[k] * 0.8); }));
        const idx = i; hl.push(setTimeout(() => o.onChord && o.onChord(idx), Math.max(0, rel * 1000)));
        t += ch.beats * bt; pos += ch.beats; i++;
        if (i >= flat.length) { i = 0; rounds++; if (o.rounds && rounds >= o.rounds) { hl.push(setTimeout(stop, (t - ctx.currentTime) * 1000)); clearInterval(timer); return; } }
      }
    };
    timer = setInterval(tick, 60); tick();
  }
  /* samotný groove */
  function groove(k, reps = 2) {
    Snd.stopAll(); const g = J.GROOVE[k], bt = 60 / g.bpm;
    const n = reps * (g.len === 8 ? 1 : 2), my = ++gid;
    Snd.kit(Object.keys(g.p).map(d => dk(k, d))).then(() => { if (my === gid) hits(k, g, n, bt); });
  }
  let gid = 0; document.addEventListener('snd-stop', () => { gid++; });
  function hits(k, g, n, bt) {
    for (let r = 0; r < n; r++) Object.entries(g.p).forEach(([d, arr]) => arr.forEach(s => Snd.drum(dk(k, d), 0.1 + (r * g.len + s * g.len / g.st) * bt, VOL[d])));
  }
  document.addEventListener('snd-stop', stop);
  return { start, stop, groove, get playing() { return !!on; } };
})();
