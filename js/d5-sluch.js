/* Díl V – Intonace, rytmus a sluchová analýza */
'use strict';
const S5 = (() => {
  const METO = { key: 'm', label: 'Takt', values: [['2/4', '2/4'], ['3/4', '3/4'], ['4/4', '4/4'], ['6/8', '6/8'], ['5/4', '5/4'], ['5/8', '5/8'], ['7/8', '7/8'], ['mix', 'náhodně']], def: '4/4' };
  const LV = { key: 'lv', label: 'Obtížnost', values: [[1, 'lehká'], [2, 'střední'], [3, 'těžká']] };
  const BARS = { key: 'b', label: 'Taktů', values: [[1, '1'], [2, '2'], [4, '4']], def: 2 };
  const BPM = { key: 'bpm', label: 'Tempo', values: [[56, '56'], [66, '66'], [76, '76'], [92, '92']], def: 66 };
  const PRE = { key: 'pre', label: 'Předehra', values: [[1, '1 takt'], [2, '2 takty']], def: 1 };
  const mk = k => D5.met(k === 'mix' ? pick(Object.keys(D5.MET)) : k);
  /* ovládání poslechu */
  function listen(x, bpm) {
    const r = h('div', { class: 'row2' }, PlayBtn('Přehrát celé', () => D5.play(x, bpm)));
    if (x.bars > 1) for (let i = 0; i < x.bars; i += x.bars > 2 ? 2 : 1) { const to = Math.min(x.bars, i + (x.bars > 2 ? 2 : 1)); r.append(PlayBtn(to - i > 1 ? `takty ${i + 1}–${to}` : `takt ${i + 1}`, () => D5.play(x, bpm, { from: i, to, count: false }))); }
    if (x.tonic) r.append(PlayBtn(['dur', 'moll', 'chrom', 'jazz'].includes(x.kind) ? 'kadence' : 'základní tón', () => D5.cadence(x)));
    return r;
  }
  /* diktát: zápis do editoru, vyhodnocení a řešení */
  function dict(x, html, bpm, o = {}) {
    const q = { html, explain: '', node: h('div', {}, listen(x, bpm), o.node || null), solutionPlay: () => D5.play(x, bpm),
      custom: (host, finish, onClean) => { const e = D5.editor(host, x, { ...o, bpm, onDone: ok => { q.explain = 'zápis je správně'; finish(ok); } }); onClean(e.destroy); q._ed = e; },
      after: fb => { fb.append(D5.draw(x, { clef: o.rhythm ? 'perc' : x.clef })); } };
    return q;
  }
  const rhythmTarget = (m, bars, lv) => ({ m, bars, ev: D5.rhythm(m, bars, lv), key: 0, clef: 'perc' });
  const until = f => { for (let i = 0; i < 30; i++) { const x = f(); if (x) return x; } return null; };
  return { METO, LV, BARS, BPM, PRE, mk, listen, dict, rhythmTarget, until };
})();

/* ============ V.1 Rytmus ============ */
const S_RD = { id: 's-ryt-dikt', title: 'Rytmický diktát – zápis', desc: 'Poslechněte si rytmus (před ním zazní jeden takt metronomu) a zapište ho do not. Přehrávat můžete libovolně, i po taktech.', options: [S5.METO, S5.LV, S5.BARS, S5.BPM], gen: o => { const m = S5.mk(o.m), x = S5.rhythmTarget(m, o.b, o.lv); return S5.dict(x, `Takt <b>${m.k}</b>, ${o.b} ${o.b === 1 ? 'takt' : o.b < 5 ? 'takty' : 'taktů'}. Zapište rytmus.`, o.bpm, { rhythm: true }); } };
const S_CTI = { id: 's-ryt-cti', title: 'Čtení rytmu ze zápisu', desc: 'Po předehře metronomu vyťukejte zapsaný rytmus.', options: [S5.METO, S5.LV, S5.BARS, S5.BPM, S5.PRE], gen: o => { const m = S5.mk(o.m), x = S5.rhythmTarget(m, o.b, o.lv); return { html: 'Vyťukejte:', node: D5.draw(x, { clef: 'perc' }), solutionPlay: () => D5.play(x, o.bpm), custom: (host, fin, oc) => D5.tapper(host, [x.ev], m, o.bpm, fin, oc, { pre: o.pre }), explain: 'kladná odchylka = pozdě' }; } };
const S_ECHO = { id: 's-ryt-echo', title: 'Rytmická paměť', desc: 'Po předehře zazní rytmus, hned po něm ho zopakujte.', options: [S5.METO, S5.LV, S5.BARS, S5.BPM, S5.PRE], gen: o => { const m = S5.mk(o.m), x = S5.rhythmTarget(m, o.b, o.lv); return { html: `Takt <b>${m.k}</b>: zopakujte rytmus.`, solutionPlay: () => D5.play(x, o.bpm), custom: (host, fin, oc) => D5.tapper(host, [x.ev], m, o.bpm, fin, oc, { echo: true, pre: o.pre, reveal: () => D5.draw(x, { clef: 'perc' }) }), explain: 'kladná odchylka = pozdě' }; } };
const S_DVA = { id: 's-ryt-dva', title: 'Rytmický dvojhlas', desc: 'Vyťukejte oba hlasy současně: pravá ruka horní, levá spodní.', options: [{ ...S5.METO, values: S5.METO.values.filter(v => ['2/4', '3/4', '4/4', '6/8'].includes(v[0])) }, S5.LV, S5.BPM, S5.PRE], gen: o => { const m = S5.mk(o.m), a = S5.rhythmTarget(m, 2, o.lv), b = S5.rhythmTarget(m, 2, Math.max(1, o.lv - 1)); return { html: 'Vyťukejte oba hlasy:', node: h('div', {}, D5.draw(a, { clef: 'perc' }), D5.draw(b, { clef: 'perc' })), solutionPlay: () => { D5.play({ ...a, low: b.ev.map(e => ({ ...e, p: T.P(5, 0, 3) })) }, o.bpm); }, custom: (host, fin, oc) => D5.tapper(host, [a.ev, b.ev], m, o.bpm, fin, oc, { pre: o.pre }), explain: '' }; } };
Chapters.push({
  id: 's-rytmus', part: 5, n: 1, title: 'Rytmus: diktát, čtení, paměť', short: 'i 5/4, 5/8, 7/8 a rytmický dvojhlas', lead: 'Rytmus zapisujte, čtěte ze zápisu a opakujte zpaměti. I v nepravidelných taktech.',
  quizzes: ['s-ryt-dikt', 's-ryt-cti', 's-ryt-echo', 's-ryt-dva'],
  render(b) {
    b.append(Sec('postup', 'Jak na rytmický diktát', h('ol', {}, h('li', {}, 'Při prvním poslechu jen počítejte doby a určete, kolik taktů zaznělo.'), h('li', {}, 'Při druhém si označte, co začíná na dobu a co mezi dobami.'), h('li', {}, 'Doplňte dělení dob: dvě osminy, čtyři šestnáctiny, triola, tečkovaný rytmus.'), h('li', {}, 'Zkontrolujte, že součet každého taktu vychází.')),
      Box('tip', '<p>Nepravidelné takty si děl na dvojky a trojky: 5/8 = 2 + 3, 7/8 = 2 + 2 + 3. Tak jsou rozdělené i zde. Jiná seskupení (třeba 3 + 2) zatím nejsou.</p>')));
    b.append(Sec('cviceni', 'Cvičení', Ex(S_RD), Ex(S_CTI), Ex(S_ECHO), Ex(S_DVA)));
  }
});

/* ============ V.2 Melodický diktát ============ */
const KINDO = { key: 'k', label: 'Materiál', values: [['dur', 'dur'], ['moll', 'moll'], ['pent', 'durová pentatonika'], ['pentm', 'mollová pentatonika'], ['dor', 'dórská'], ['fryg', 'frygická'], ['lyd', 'lydická'], ['mix', 'mixolydická'], ['blues', 'bluesová'], ['celo', 'celotónová'], ['chrom', 'dur s chromatikou']] };
const melQ = (o, html, oo) => { const x = S5.until(() => D5.melody({ kind: o.k, lv: o.lv, rlv: o.r ?? Math.min(2, o.lv), bars: o.b, meter: o.m || '4/4', clef: o.c || 'g', noTrip: true })); return S5.dict(x, html(x), o.bpm, oo); };
const startTxt = x => `<b>${x.name}</b>, takt ${x.m.k}. První tón je <b>${nameH(x.ev.find(e => !e.r).p)}</b>.`;
const S_MD = { id: 's-mel-dikt', title: 'Melodický diktát', desc: 'Zapište melodii i s rytmem. Před poslechem si můžete přehrát kadenci.', options: [KINDO, { key: 'm', label: 'Takt', values: ['2/4', '3/4', '4/4', '6/8', '5/4', '7/8'].map(x => [x, x]), def: '4/4' }, S5.LV, S5.BARS, { key: 'c', label: 'Klíč', values: [['g', 'houslový'], ['f', 'basový']] }, S5.BPM], gen: o => melQ(o, startTxt) };
const S_JZ = { id: 's-jazz-dikt', title: 'Jazzový melodický diktát', desc: 'Melodie z akordických tónů nad postupem, swing. Akordy jsou zadané (nad notami v řešení).', options: [{ key: 's', label: 'Akordy', values: [['tri', 'kvintakordy'], ['sept', 'septakordy'], ['sec', 'mimotonální postupy']] }, { key: 't', label: 'Tenze', values: [[0, 'bez tenzí'], [1, 's nonami']] }, S5.LV, { key: 'b', label: 'Taktů', values: [[1, '1'], [2, '2'], [4, '4']], def: 2 }, { key: 'sw', label: 'Osminy', values: [[1, 'swing'], [0, 'rovné']] }, S5.BPM], gen: o => { const x = S5.until(() => D5.jazzMel({ set: o.s, ten: o.t, lv: o.lv, bars: o.b, swing: o.sw })); return S5.dict(x, `<b>${x.name}</b>: ${x.chs.map(c => c.sym).join(' | ')}. První nota je <b>${J.n(x.ev.find(e => !e.r).p)}</b>. Swing zapisujte jako rovné osminy.`, o.bpm); } };
const S_DV = { id: 's-dvoj-dikt', title: 'Dvojhlasý diktát', desc: 'Jeden hlas je zapsaný, druhý dopište. Zní oba současně.', options: [{ key: 'w', label: 'Zapisujete', values: [['h', 'horní hlas'], ['d', 'spodní hlas']] }, { key: 'k', label: 'Tónina', values: [['dur', 'dur'], ['moll', 'moll']] }, S5.BARS, S5.BPM], gen: o => {
  const R = S5.until(() => {
    const x = D5.melody({ kind: o.k, lv: 1, rlv: 1, bars: o.b, meter: '4/4', noTrip: true }); if (!x) return null;
    // spodní hlas: půlové noty v konsonanci, bez paralelních kvint a oktáv
    const E = D5.onsets(x.ev); const low = []; let prev = null; const at = t => { let r = null; E.forEach(e => { if (e.t <= t && !e.r) r = e; }); return r; };
    for (let t = 0; t < x.bars * 192; t += 96) {
      const up = at(t); if (!up) return null; const last = t + 96 >= x.bars * 192, first = t === 0; const c = [];
      for (let d = T.dia(up.p) - 12; d <= T.dia(up.p) - 2; d++) { const st = ((d % 7) + 7) % 7; const s = T.scale(x.tonic, o.k === 'dur' ? 'dur' : 'harm').find(p => p.step === st); const p = T.P(st, s.alt, Math.floor(d / 7)); if (T.midi(p) < 45) continue; const iv = T.interval(p, up.p); const n = ((iv.num - 1) % 7) + 1; if (!['č1', 'č5', 'v3', 'm3', 'v6', 'm6'].includes(iv.q + n)) continue; if ((first || last) && st !== x.tonic.step) continue; if (prev) { const a = H.isP(prev.up, prev.p), b2 = H.isP(up.p, p); if (a && a === b2 && !T.eq(prev.p, p)) continue; const mv = T.interval(prev.p, p); if (mv.q === 'zv' || mv.q === 'dzv' || mv.num > 6) continue; } c.push(p); }
      if (!c.length) return null; c.sort((p, q) => prev ? Math.abs(T.dia(p) - T.dia(prev.p)) - Math.abs(T.dia(q) - T.dia(prev.p)) : 0); const p = c[rnd(Math.min(2, c.length))]; low.push({ u: 96, r: false, p }); prev = { p, up: up.p };
    }
    return { x, low };
  });
  const { x, low } = R; const L = { ...x, ev: low, clef: 'f' }; const cel = { ...x, low };
  const tgt = o.w === 'h' ? x : { ...L, chs: null }; const given = o.w === 'h' ? L : x;
  const q = S5.dict(tgt, `<b>${x.name}</b>: dopište ${o.w === 'h' ? 'horní' : 'spodní (půlové noty)'} hlas.`, o.bpm, { node: h('div', {}, PlayBtn('Oba hlasy', () => D5.play(cel, o.bpm)), D5.draw(given)) });
  q.solutionPlay = () => D5.play(cel, o.bpm); return q;
} };
Chapters.push({
  id: 's-diktat', part: 5, n: 2, title: 'Melodické diktáty', short: 'jednohlas, dvojhlas, jazzová melodie', lead: 'Diktát zapíšete do skutečných not, stránka vyhodnotí každou notu zvlášť: výšku i délku.',
  quizzes: ['s-mel-dikt', 's-dvoj-dikt', 's-jazz-dikt'],
  render(b) {
    b.append(Sec('postup', 'Postup', h('ol', {}, h('li', {}, 'Přehrajte si kadenci a zazpívejte tóniku.'), h('li', {}, 'Nejdřív zapište rytmus (hlavičky bez jisté výšky), potom začátek a konec.'), h('li', {}, 'Hledejte opěrné tóny na těžkých dobách, často jsou to tóny tónického kvintakordu.'), h('li', {}, 'Kroky a skoky mezi nimi doplňte sluchem, kontrolujte zpěvem.')),
      Box('def', '<p>V zápisu: <b>zelená</b> = správně, <b>žlutá</b> = správná výška, jiná délka, <b>červená</b> = chybná výška nebo místo. Opravit a zkontrolovat můžete, kolikrát potřebujete. Enharmonicky stejný tón se uzná.</p>')));
    b.append(Sec('cviceni', 'Cvičení', Ex(S_MD), Ex(S_DV), Ex(S_JZ)));
  }
});

/* ============ V.3 Harmonický diktát ============ */
/* výběr pro každý akord z nabídky */
function S5pick(labels, pool, finish, q) {
  return (host) => {
    const ch = labels.map(() => ''); const msg = h('div', { class: 'satberr', 'aria-live': 'polite' }); const g = h('div', { class: 'fngrid' }); const ss = labels.map((_, i) => h('select', { onchange: e => { ch[i] = e.target.value; e.target.style.borderColor = ''; } }, h('option', { value: '' }, '–'), ...pool.map(p => h('option', { value: p }, p))));
    ss.forEach((s, i) => g.append(h('label', {}, `${i + 1}.`, s)));
    const btn = h('button', { class: 'btn primary', type: 'button', onclick: () => { let ok = 0; ss.forEach((s, i) => { const good = ch[i] === labels[i]; if (good) ok++; s.style.borderColor = good ? 'var(--good)' : 'var(--bad)'; }); if (ok === labels.length) { q.explain = labels.join(' – '); finish(true); ss.forEach(s => { s.disabled = true; }); } else msg.textContent = `Správně ${ok} z ${labels.length}. Červené opravte a zkontrolujte znovu.`; } }, 'Zkontrolovat');
    host.append(g, h('div', { class: 'row2' }, btn), msg);
  };
}
const S_HD = { id: 's-harm-dikt', title: 'Harmonický diktát', desc: 'Zazní čtyřhlas. Určete funkce, nebo zapište bas či soprán.', options: [{ key: 'w', label: 'Úkol', values: [['f', 'funkce'], ['b', 'zápis basu'], ['s', 'zápis sopránu']] }, { key: 'l', label: 'Akordy', values: [[1, 'T, S, D'], [2, '+ obraty a K⁶₄'], [3, '+ D⁷'], [4, '+ Sp, Tp'], [5, '+ vedlejší dominanty']] }, { key: 'n', label: 'Akordů', values: [[4, '4'], [6, '6'], [8, '8']] }, { key: 'm', label: 'Tónina', values: [['dur', 'dur'], ['moll', 'moll']] }, { key: 'd', label: 'Rychlost', values: [[1.8, 'pomalu'], [1.2, 'středně']], def: 1.8 }], gen: o => {
  const tk = H.task({ level: o.l, n: o.n, mode: o.m, accs: [-3, -2, -1, 0, 1, 2, 3] }); const K = tk.K; const tn = T.P(K.tonic.step, K.tonic.alt, 4);
  const ctl = h('div', { class: 'row2' }, PlayBtn('Přehrát', () => { Snd.stopAll(); Satb.play(tk.sol, o.d); }), PlayBtn('zvýrazněný bas', () => { Snd.stopAll(); tk.sol.forEach((v, c) => v.forEach((p, i) => Snd.note(T.midi(p), c * o.d, o.d * 0.95, i === 3 ? 0.95 : 0.2))); }), PlayBtn('zvýrazněný soprán', () => { Snd.stopAll(); tk.sol.forEach((v, c) => v.forEach((p, i) => Snd.note(T.midi(p), c * o.d, o.d * 0.95, i === 0 ? 0.95 : 0.2))); }), PlayBtn('tónika', () => { Snd.stopAll(); Snd.chord(T.chord(tn, K.mode).map(T.midi), 0, 1.5); }));
  const after = fb => { const w = h('div', { class: 'qstaff' }); w.append(Satb.draw(tk.sol, { K, specs: tk.specs, scale: 1.1 })); fb.append(w); };
  if (o.w === 'f') {
    const labs = tk.specs.map(s => H.label(s)); const pool = uniq(H.LEVEL[o.l].filter(t => o.m === 'dur' || !['Sp', 'Sp6', 'Dp', 'DSp', 'D7Sp'].includes(t)).map(t => H.label(H.spec(t, K))));
    const q = { html: `<b>${K.name}</b>, ${o.n} akordů. Určete funkce.`, node: ctl, explain: labs.join(' – '), after, solutionPlay: () => Satb.play(tk.sol, o.d) };
    q.custom = (host, fin) => S5pick(labs, pool, fin, q)(host); return q;
  }
  const v = o.w === 'b' ? 3 : 0; const x = { m: D5.met('4/4'), key: K.acc, kind: K.mode, tonic: tn, clef: v ? 'f' : 'g', bars: o.n / 2, ev: tk.sol.map(c => ({ u: 96, r: false, p: c[v] })) };
  const q = { html: `<b>${K.name}</b>: zapište ${v ? 'bas' : 'soprán'} (půlové noty). První tón je <b>${nameH(x.ev[0].p)}</b>.`, node: ctl, explain: '', after, solutionPlay: () => Satb.play(tk.sol, o.d) };
  q.custom = (host, fin, oc) => { const e = D5.editor(host, x, { unit: 96, bpm: 60, onDone: ok => { q.explain = 'zápis je správně'; fin(ok); } }); oc(e.destroy); }; return q;
} };
const S_JH = { id: 's-jazz-harm', title: 'Jazzový harmonický diktát', desc: 'Zazní postup. Určete akordy římskými číslicemi.', options: [{ key: 's', label: 'Látka', values: [['dia', 'doškální'], ['sec', 'mimotonální dominanty'], ['sub', 'subV a zmenšené'], ['mix', 'výpůjčky z moll']] }, { key: 'bp', label: 'Tempo', values: [[70, 'pomalu'], [110, 'středně']] }], gen: o => {
  const prog = pick(JX.BANK[o.s]), t = J.tonic(), ch = J.chart(prog, t), labs = ch.flat().map(c => c.lab); const pool = uniq([...JX.BANK[o.s].flat(), ...JX.BANK.dia.flat()].map(JX.VIS)).sort();
  const q = { html: `<b>${J.n(t)} dur</b>, ${labs.length} akordů.`, node: h('div', { class: 'row2' }, PlayBtn('Přehrát', () => JX.playProg(ch, o.bp * 2)), PlayBtn('tónika', () => { Snd.stopAll(); Snd.chord([0, 4, 7, 11].map(i => T.midi(t) % 12 + 48 + i), 0, 1.6); })), explain: `${labs.join(' – ')} (${ch.flat().map(c => c.sym).join(' – ')})`, solutionPlay: () => JX.playProg(ch, o.bp * 2) };
  q.custom = (host, fin) => S5pick(labs, pool, fin, q)(host); return q;
} };
Chapters.push({
  id: 's-harmonie', part: 5, n: 3, title: 'Harmonické diktáty', short: 'funkce, bas, soprán, jazzové postupy', lead: 'Poslouchejte nejdřív krajní hlasy, potom charakter akordů.',
  quizzes: ['s-harm-dikt', 's-jazz-harm'],
  render(b) {
    b.append(Sec('postup', 'Postup', h('ol', {}, h('li', {}, 'Určete tóninu a tónorod, zazpívejte tóniku.'), h('li', {}, 'Sledujte bas: kroky, kvinty, opakování. Pomůže zvýrazněný bas.'), h('li', {}, 'Určete závěr (D – T, S – T, klamný) a pak postupujte od konce.'), h('li', {}, 'Poslouchejte druh akordu: dur, moll, septimu, zmenšený.'))));
    b.append(Sec('cviceni', 'Cvičení', Ex(S_HD), Ex(S_JH)));
  }
});

/* ============ V.4 Akordy a stupnice sluchem ============ */
const S_OBR = { id: 's-obraty', title: 'Kvintakordy a obraty sluchem', options: [{ key: 's', label: 'Druhy', values: [['dm', 'dur a moll'], ['all', 'i zmenšený a zvětšený']] }, { key: 'h', label: 'Zahrát', values: [['a', 'rozloženě a současně'], ['s', 'jen současně']] }], gen: o => { const L = []; (o.s === 'dm' ? ['dur', 'moll'] : ['dur', 'moll', 'zm']).forEach(k => [0, 1, 2].forEach(i => L.push([k, i]))); if (o.s === 'all') L.push(['zv', 0]); const nm = ([k, i]) => k === 'zv' ? 'zvětšený' : `${{ dur: 'durový', moll: 'mollový', zm: 'zmenšený' }[k]} ${['kvintakord', 'sextakord', 'kvartsextakord'][i]}`; const x = pick(L); const ms = T.chord(T.spellMidi(50 + rnd(12)), x[0], x[1]).map(T.midi); return { html: 'Co zaznělo?', play: () => { if (o.h === 'a') { Snd.melody(ms, 0.4, 0.5); Snd.chord(ms, 1.4, 1.6); } else Snd.chord(ms, 0, 2); }, choices: L.map(nm), answer: nm(x), expect: { notes: ms, range: [48, 84], hint: 'Zahrajte přesně zaznělé tóny (i oktáva).' }, explain: `${nm(x)}${x[0] === 'zv' ? ' (obraty znějí stejně)' : ''}` }; } };
const S_SOB = { id: 's-sept-obr', title: 'Obraty dominantního septakordu', gen: () => { const i = rnd(4); const ms = T.chord(T.spellMidi(48 + rnd(10)), 'd7', i).map(T.midi); return { html: 'Který obrat D⁷ zazněl?', play: () => { Snd.melody(ms, 0.4, 0.5); Snd.chord(ms, 1.8, 1.8); }, choices: T.INV4, answer: T.INV4[i], explain: T.INV4[i] }; } };
const S_TEN = { id: 's-tenze', title: 'Septakordy s tenzemi sluchem', desc: 'Možnosti jsou napsané od C, zní od různých tónů.', options: [{ key: 's', label: 'Výběr', values: [['z', 'maj9, 9, mi9'], ['d', 'dominanta: 9, b9, #9, #11, b13, 13'], ['v', 'vše']] }], gen: o => { const L = { z: ['maj9', '9', 'mi9'], d: ['9', '7b9', '7s9', '7s11', '7b13', '13'], v: ['maj9', '9', 'mi9', 'mi11', '7b9', '7s9', '7s11', '7b13', '13'] }[o.s]; const q = pick(L), b = 45 + rnd(9), iv = J.Q[q].iv.map(J.semi); const v = [b, ...iv.slice(1).map(s => b + s)]; return { html: 'Který akord zazněl?', play: () => { Snd.chord(v, 0, 2.4); Snd.melody(v, 0.35, 0.4, 2.8); }, choices: L.map(x => ({ label: 'C' + J.suf(x), value: x })), answer: q, explain: `C${J.suf(q)} – ${J.Q[q].cz}` }; } };
const S_STUP = { id: 's-stupnice', title: 'Stupnice a mody sluchem', options: [{ key: 's', label: 'Výběr', values: [['2', 'pentatonika, bluesová, celotónová, chromatická'], ['c', 'církevní stupnice'], ['j', 'jazzové mody a alterovaná']] }], gen: o => { const X = { 2: [['pent', 'durová pentatonika'], ['pentm', 'mollová pentatonika'], ['blues', 'bluesová'], ['cel', 'celotónová'], ['chrom', 'chromatická']], c: ['ion', 'dor', 'fry', 'lyd', 'mix', 'aio', 'lok'].map(k => [k, J.SC[k][0]]), j: ['mel', 'lydb7', 'mixb13', 'mixb9b13', 'alt', 'hw', 'lydaug'].map(k => [k, J.SC[k][0]]) }[o.s]; const x = pick(X), b = 55 + rnd(8); const ms = x[0] === 'chrom' ? Array.from({ length: 13 }, (_, i) => b + i) : [...J.SC[x[0]][1].map(iv => b + J.semi(iv)), b + 12]; return { html: 'Která stupnice zazněla?', play: () => Snd.melody(ms, 0.36, 0.34), choices: X.map(y => y[1]), answer: x[1], explain: x[1] }; } };
Chapters.push({
  id: 's-akordy', part: 5, n: 4, title: 'Akordy a stupnice sluchem', short: 'obraty, septakordy, tenze, mody', lead: 'Rozpoznávání souzvuků a tónových řad podle osnovy 1.–4. ročníku.',
  quizzes: ['s-obraty', 's-sept-obr', 's-tenze', 's-stupnice'],
  render(b) {
    b.append(Sec('rady', 'Na co se zaměřit', Tbl(['Co', 'Pomůcka'], [['sextakord', 'mezi dvěma spodními tóny zní tercie, nahoře kvarta'], ['kvartsextakord', 'dole kvarta, působí nestabilně'], ['zmenšený / zvětšený', 'tritón mezi krajními tóny / samé velké tercie'], ['maj7 × 7', 'ostrá velká septima × měkká malá, která táhne'], ['b9 × 9', 'napjatý půltón × otevřená barva'], ['#11', 'lydická, „zářivá“ barva'], ['dórská × aiolská', 'velká × malá sexta'], ['bluesová', 'zmenšená kvinta jako průchod mezi kvartou a kvintou']])));
    b.append(Sec('cviceni', 'Cvičení', Ex(S_OBR), Ex(S_SOB), Ex(S_TEN), Ex(S_STUP)));
  }
});

/* ============ V.5 Paměť a intonace ============ */
const pcsLab = ps => ps.map(p => T.name(p, { oct: false }));
const S_PAM = { id: 's-pamet', title: 'Melodická paměť', desc: 'Motiv zazní jednou nebo víckrát. Zahrajte ho na klaviaturu / MIDI, nebo zazpívejte.', options: [KINDO, { key: 'n', label: 'Tónů', values: [[3, '3'], [4, '4'], [5, '5'], [6, '6'], [8, '8']], def: 4 }, S5.LV], gen: o => { let ps; const x = S5.until(() => { const m = D5.melody({ kind: o.k, lv: o.lv, rlv: 1, bars: 4, meter: '4/4', noTrip: true }); if (!m) return null; ps = m.ev.filter(e => !e.r).map(e => e.p).slice(-o.n); return ps.length === o.n ? m : null; }); const ms = ps.map(T.midi); return { html: `<b>${x.name}</b>: zopakujte motiv. První tón je <b>${nameH(ps[0])}</b>.`, play: () => Snd.melody(ms, 0.55, 0.5), expect: { notes: ms, seq: true, pc: true, range: [53, 84], hint: 'Zahrajte motiv (oktáva nerozhoduje).' }, sing: { notes: ms, labels: ms.map((_, i) => `${i + 1}`) }, solutionPlay: () => Snd.melody(ms, 0.55, 0.5), explain: pcsLab(ps).join(' – ') }; } };
const S_LIST = { id: 's-zpev', title: 'Zpěv z listu', desc: 'Zazpívejte zapsané tóny po jednom, každý chvíli podržte. Rytmus se nehodnotí. Oktáva nezáleží.', options: [KINDO, S5.LV, { key: 'b', label: 'Délka', values: [[1, 'krátká'], [2, 'delší']] }], gen: o => { const x = S5.until(() => D5.melody({ kind: o.k, lv: o.lv, rlv: 1, bars: o.b + (o.b === 1 ? 0 : 0), meter: '4/4', noTrip: true })); const ps = x.ev.filter(e => !e.r).map(e => e.p), ms = ps.map(T.midi); return { html: `<b>${x.name}</b>: zazpívejte z not.`, node: h('div', {}, D5.draw(x), h('div', { class: 'row2' }, PlayBtn(['dur', 'moll', 'chrom'].includes(x.kind) ? 'kadence' : 'základní tón', () => D5.cadence(x)), PlayBtn('první tón', () => Snd.note(ms[0])))), sing: { notes: ms, labels: pcsLab(ps) }, solutionPlay: () => D5.play(x, 66), explain: pcsLab(ps).join(' – ') }; } };
const S_AT = { id: 's-atonal', title: 'Intervalová intonace mimo tóninu', desc: 'Soudobá hudba: tóny bez opory v tónině. Zpívejte interval po intervalu, nebo řadu zahrajte.', options: [{ key: 'n', label: 'Tónů', values: [[3, '3'], [4, '4'], [6, '6']] }, { key: 'w', label: 'Úkol', values: [['c', 'z not'], ['p', 'zpaměti po poslechu']] }], gen: o => { let ms; do { ms = [58 + rnd(8)]; while (ms.length < o.n) ms.push(ms[ms.length - 1] + pick([1, -1, 2, -2, 3, -3, 4, -4, 6, -6, 5, -5, 7])); } while (ms.some(m => m < 55 || m > 76) || new Set(ms.map(m => m % 12)).size < o.n); const ps = ms.map(T.spellMidi); const iv = ms.slice(1).map((m, i) => { const s = Math.abs(m - ms[i]); return ['', 'm2', 'v2', 'm3', 'v3', 'č4', 'tritón', 'č5'][s] + (m > ms[i] ? '↑' : '↓'); }); return { html: o.w === 'c' ? 'Zazpívejte nebo zahrajte řadu:' : 'Poslechněte si řadu a zopakujte ji:', node: o.w === 'c' ? h('div', {}, (() => { const w = h('div', { class: 'qstaff' }); w.append(Staff.draw({ staves: [{ clef: 'g' }], items: ps.map(p => ({ t: 'n', d: 'w', ps: [p] })), fit: true, minWidth: 320, scale: 1.4 })); return w; })(), PlayBtn('první tón', () => Snd.note(ms[0]))) : null, play: o.w === 'p' ? () => Snd.melody(ms, 0.7, 0.65) : null, sing: { notes: ms, labels: ms.map((_, i) => i ? iv[i - 1] : 'první') }, expect: { notes: ms, seq: true, pc: true, range: [53, 84] }, solutionPlay: () => Snd.melody(ms, 0.7, 0.65), explain: iv.join(', ') }; } };
const S_AKZ = { id: 's-akord-zpev', title: 'Zazpívejte akord', desc: 'Zazní základní tón, zazpívejte akord rozloženě zdola nahoru.', options: [{ key: 's', label: 'Akordy', values: [['t', 'kvintakordy'], ['s', 'septakordy'], ['n', 'septakordy s nonou']] }], gen: o => { const L = { t: ['maj', 'mi', 'dim', 'aug'], s: ['maj7', '7', 'mi7', 'hd', 'dim7', 'mimaj7'], n: ['maj9', '9', 'mi9', '7b9'] }[o.s]; const q = pick(L), b = 48 + rnd(9), ms = J.Q[q].iv.map(iv => b + J.semi(iv)); return { html: `Zazpívejte <b>${J.Q[q].cz}</b> (C${J.suf(q)} od zahraného tónu).`, play: () => Snd.note(b, 0, 1.5), sing: { notes: ms, labels: J.Q[q].iv.map((iv, i) => i ? T.ivName(iv) : 'základ') }, solutionPlay: () => { Snd.melody(ms, 0.5, 0.5); Snd.chord(ms, ms.length * 0.5 + 0.2, 1.5); }, explain: J.Q[q].iv.slice(1).map(T.ivName).join(', ') }; } };
Chapters.push({
  id: 's-intonace', part: 5, n: 5, title: 'Paměť a intonace', short: 'opakování motivů, zpěv z listu, akordy, atonální řady', lead: 'Zpěv hodnotí mikrofon. Paměť můžete cvičit i na klaviatuře nebo MIDI.',
  quizzes: ['s-pamet', 's-zpev', 's-akord-zpev', 's-atonal'],
  render(b) {
    b.append(Sec('postup', 'Jak cvičit', h('ul', {}, h('li', {}, 'Nejdřív slyšte tón v duchu, teprve potom ho zazpívejte.'), h('li', {}, 'V tónině zpívejte podle stupňů, mimo tóninu podle intervalů.'), h('li', {}, 'Motivy prodlužujte postupně, až když kratší jdou napoprvé.')), Box('pozor', '<p>Mikrofon pozná výšku jednoho tónu. Použijte sluchátka. Tón je uznán, když je do 40 centů od cíle a držíte ho asi půl vteřiny.</p>')));
    b.append(Sec('cviceni', 'Cvičení', Ex(S_PAM), Ex(S_LIST), Ex(S_AKZ), Ex(S_AT)));
  }
});
/* ============ V.6 Plán podle ročníků ============ */
Chapters.push({
  id: 's-plan', part: 5, n: 6, title: 'Plán podle ročníků KJJ', short: 'co cvičit v 1.–4. ročníku', lead: 'Učivo předmětu Intonace, rytmus a sluchová analýza a kde ho v učebnici procvičíte.',
  render(b) {
    const a = (id, t) => `<a href="#/${id}">${t}</a>`;
    b.append(Sec('rocniky', 'Ročníky', Tbl(['Ročník', 'Učivo (zkráceně podle ŠVP)', 'Cvičení'], [
      ['1.', 'dur a moll, intervaly, kvintakordy a obraty, rytmus v 2–7dobých taktech, jednohlas, dvojhlas', [a('s-rytmus', 'rytmus'), a('s-diktat', 'melodický a dvojhlasý diktát'), a('intervaly', 'intervaly'), a('s-akordy', 'obraty kvintakordů')].join(', ')],
      ['2.', 'pentatonika, církevní, celotónová, bluesová, chromatická stupnice; složitější rytmy', [a('s-akordy', 'stupnice sluchem'), a('s-diktat', 'diktát: zvolte materiál'), a('s-intonace', 'zpěv z listu')].join(', ')],
      ['3.', 'zápis melodie s doprovodem ve značkách, paměť, soudobá hudba, dvojhlasý rytmus', [a('s-harmonie', 'harmonické diktáty'), a('s-intonace', 'paměť, atonální řady'), a('s-rytmus', 'rytmický dvojhlas')].join(', ')],
      ['4.', 'jazzové melodie, septakordy a tenze, mody a alterovaná stupnice, doškální a mimotonální postupy', [a('s-diktat', 'jazzový diktát'), a('s-akordy', 'tenze a jazzové mody'), a('s-harmonie', 'jazzový harmonický diktát'), a('j-groove-kap', 'groove')].join(', ')],
    ]), Box('def', '<p>Zdroj: ŠVP Hudba 2022 Konzervatoře Jaroslava Ježka, osnova předmětu IRSA. Rozdělení cvičení je vlastní návrh učebnice, konkrétní náplň určuje pedagog.</p>')));
  }
});
App.EarSets.push(['Diktáty a paměť', [S_RD, S_MD, S_HD, S_JH, S_PAM]], ['Akordy a stupnice', [S_OBR, S_SOB, S_TEN, S_STUP]]);
