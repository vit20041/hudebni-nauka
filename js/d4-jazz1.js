/* Díl IV – Jazz a populární hudba: kapitoly 1–8 */
'use strict';
const JX = (() => {
  const inst = (ps, o = {}) => { const w = h('div', { class: 'qstaff' }); w.append(Staff.draw({ staves: [{ clef: 'g' }], fit: true, minWidth: 240, scale: 1.4, items: ps.map(p => ({ t: 'n', d: 'w', ps: p.ps || [p], lab: p.lab, color: p.color })), ...o })); return w; };
  /* přehrávač postupu s kapelou */
  function band(title, opts, o = {}) {
    // opts = [{n, bars, style, bpm, note}]
    let cur = 0, tonic = o.tonic || T.P(0, 0, 4), ch = [], style = opts[0].style || 'swing', bpm = opts[0].bpm || 120;
    const grid = h('div', { class: 'jchart' }), info = h('p', { class: 'mut' });
    const draw = () => { ch = J.chart(opts[cur].bars, tonic); grid.innerHTML = ''; let k = 0; ch.forEach(bar => { const b = h('div', { class: 'jbar' }); bar.forEach(c => b.append(h('span', { 'data-i': k++ }, h('b', {}, c.sym), h('small', {}, c.lab)))); grid.append(b); }); info.innerHTML = opts[cur].note || ''; };
    const kSel = h('select', { onchange: e => { const [s, a] = e.target.value.split(',').map(Number); tonic = T.P(s, a, 4); Snd.stopAll(); draw(); } }, ...J.TON.map(([s, a]) => h('option', { value: `${s},${a}` }, J.n(T.P(s, a, 4)))));
    const sSel = h('select', { onchange: e => { style = e.target.value; } }, ...[['swing', 'swing'], ['bossa', 'bossa nova'], ['ballad', 'balada'], ['rock', 'rock / pop']].map(([v, l]) => h('option', { value: v }, l)));
    const bo = h('b', {}, bpm); const sl = h('input', { type: 'range', min: 50, max: 240, value: bpm, oninput: e => { bpm = +e.target.value; bo.textContent = bpm; } });
    const pSel = opts.length > 1 ? h('label', {}, 'Postup', h('select', { onchange: e => { cur = +e.target.value; Snd.stopAll(); set(); } }, ...opts.map((x, i) => h('option', { value: i }, x.n)))) : null;
    const set = () => { style = opts[cur].style || 'swing'; sSel.value = style; bpm = opts[cur].bpm || 120; sl.value = bpm; bo.textContent = bpm; draw(); };
    const mute = {}; const mk = (k, l) => h('label', { class: 'chk' }, h('input', { type: 'checkbox', checked: true, onchange: e => { mute[k] = !e.target.checked; } }), l);
    const btn = h('button', { class: 'btn primary', onclick: () => {
      if (btn.dataset.on) { Snd.stopAll(); return; }
      Band.start(ch, { host: grid, style: () => style, bpm: () => bpm, mute: () => mute, count: true, onChord: i => { $$('[data-i]', grid).forEach(x => x.classList.toggle('now', +x.dataset.i === i)); if (o.onChord) o.onChord(ch.flat()[i]); }, onStop: () => { delete btn.dataset.on; btn.textContent = '▶ Hrát s kapelou'; $$('.now', grid).forEach(x => x.classList.remove('now')); } });
      btn.dataset.on = 1; btn.textContent = '■ Stop';
    } }, '▶ Hrát s kapelou');
    kSel.value = `${tonic.step},${tonic.alt}`;
    set();
    return Wid(title, h('div', { class: 'wctl' }, pSel, h('label', {}, 'Tónina', kSel), h('label', {}, 'Styl', sSel), h('label', {}, h('span', {}, 'Tempo ', bo), sl)), h('div', { class: 'wctl' }, btn, mk('bass', 'basa'), mk('chord', 'akordy'), mk('drums', 'bicí')), grid, info, o.extra || null);
  }
  /* krátké přehrání postupu jen akordy a basou */
  function playProg(ch, bpm = 110) { Band.start(ch, { style: () => 'ballad', bpm: () => bpm, rounds: 1, mute: () => ({ drums: true }) }); }
  const chText = (root, q) => J.spelled(J.tones(root, q));
  /* cvičení: pojmy oběma směry */
  const terms = (id, title, list, desc) => ({ id, title, desc, options: [{ key: 'dir', label: 'Směr', values: [['q', 'pojem → význam'], ['a', 'význam → pojem']] }], gen: o => { const [a, c] = pick(list); return o.dir === 'a' ? { html: `Co to je? <b>${c}</b>`, choices: makeChoices(a, list.map(x => x[0]), 4), answer: a, explain: `${a} – ${c}` } : { html: `<b>${a}</b>`, choices: makeChoices(c, list.map(x => x[1]), 4), answer: c, explain: `${a} – ${c}` }; } });
  const qa = (id, title, list) => ({ id, title, gen: () => { const [q, a, w] = pick(list); return { html: q, choices: shuffle([a, ...w]), answer: a, explain: a }; } });
  /* postupy k rozboru: [název, takty] */
  const BANK = {
    dia: [['Imaj7', 'VImi7', 'IImi7', 'V7'], ['Imaj7', 'IVmaj7', 'IIImi7', 'VImi7'], ['IIImi7', 'VImi7', 'IImi7', 'V7'], ['Imaj7', 'IIImi7', 'IVmaj7', 'V7'], ['VImi7', 'IImi7', 'V7', 'Imaj7'], ['Imaj7', 'IImi7', 'IIImi7', 'IVmaj7']],
    sec: [['Imaj7', 'V7/II', 'IImi7', 'V7'], ['Imaj7', 'V7/VI', 'VImi7', 'V7/V', 'V7', 'Imaj7'], ['Imaj7', 'V7/IV', 'IVmaj7', 'V7'], ['Imaj7', 'IImi7/IV', 'V7/IV', 'IVmaj7'], ['Imaj7', 'IIhd/II', 'V7/II', 'IImi7', 'V7'], ['IIImi7', 'V7/II', 'V7/V', 'V7', 'Imaj7'], ['Imaj7', 'V7/III', 'IIImi7', 'V7/II', 'IImi7', 'V7']],
    sub: [['IImi7', 'subV7', 'Imaj7'], ['Imaj7', 'subV7/II', 'IImi7', 'subV7', 'Imaj7'], ['Imaj7', '#Idim7', 'IImi7', 'V7'], ['Imaj7', 'bIIIdim7', 'IImi7', 'V7'], ['IVmaj7', '#IVdim7', 'Imaj7', 'V7/II', 'IImi7', 'V7'], ['Imaj7', 'subV7/IV', 'IVmaj7', 'V7'], ['IIImi7', 'subV7/II', 'IImi7', 'subV7', 'Imaj7']],
    mix: [['Imaj7', 'IVmaj7', 'IVmi7', 'Imaj7'], ['Imaj7', 'IVmi6', 'bVII7', 'Imaj7'], ['Imaj7', 'IIhd', 'V7b9', 'Imaj7'], ['Imaj7', 'bVImaj7', 'bIImaj7', 'Imaj7'], ['Imaj7', 'bIIImaj7', 'bVImaj7', 'V7'], ['IVmaj7', 'bVII7', 'Imaj7', 'VImi7'], ['Imaj7', 'bVII7', 'IVmi7', 'Imaj7']],
  };
  const VIS = t => J.realize(t, T.P(0, 0, 4)).lab;
  function rozbor(id, title, sets) {
    return {
      id, title, desc: 'Určete funkci akordu s otazníkem.', options: [{ key: 'set', label: 'Látka', values: sets }],
      gen: o => {
        const prog = pick(BANK[o.set]), t = J.tonic(), ch = J.chart(prog, t).flat(); const i = rnd(prog.length); const right = ch[i].lab;
        const pool = uniq(Object.values(BANK).flat().flat().map(VIS)).filter(x => x !== right);
        // možnosti, které v téže tónině znamenají tentýž akord, by byly nejednoznačné
        const symOf = l => { for (const p of Object.values(BANK).flat().flat()) if (VIS(p) === l) return J.realize(p, t).sym; };
        return {
          html: `<b>${J.n(t)} dur:</b> ${ch.map((c, k) => k === i ? `<b>[ ${c.sym} ]</b>` : c.sym).join(' &nbsp;|&nbsp; ')}<br>Jakou funkci má označený akord?`,
          choices: makeChoices(right, pool.filter(x => symOf(x) !== ch[i].sym), 6), answer: right, solutionPlay: () => playProg([ch]), explain: ch.map(c => c.lab).join(' – '),
        };
      }
    };
  }
  function sluchProg(id, title, sets, desc) {
    return {
      id, title, desc: desc || 'Zazní postup. Vyberte, který to byl.', options: [{ key: 'set', label: 'Látka', values: sets }],
      gen: o => {
        const L = (Array.isArray(BANK[o.set]) ? BANK[o.set] : []); const prog = pick(L), t = J.tonic(); const lab = p => p.map(VIS).join(' – ');
        const ch = J.chart(prog, t);
        return { html: 'Který postup zazněl?', play: () => playProg(ch), choices: makeChoices(lab(prog), L.map(lab), 4), answer: lab(prog), explain: `${lab(prog)} v tónině ${J.n(t)}: ${ch.flat().map(c => c.sym).join(' – ')}` };
      }
    };
  }
  return { inst, band, playProg, chText, terms, qa, BANK, VIS, rozbor, sluchProg };
})();
const BBOX = () => Box('pozor', '<p>V jazzu a popu se píše mezinárodně: <b>B</b> = české h, <b>Bb</b> = české b. Stejně značí i školní skripta KJJ. V Žánrové harmonii jsou proto akordy a tóny mezinárodně, mollovou část značky (mi / m / –) přepnete v <a href="#/nastaveni">Nastavení</a>.</p>');

/* ============ IV.1 Akordové značky ============ */
const QL = { tri: ['maj', 'mi', 'dim', 'aug', 'sus4'], sept: ['maj7', '7', 'mi7', 'hd', 'dim7', 'mimaj7'], six: ['6', 'mi6', 'add9', 'sus7', 'maj7s5'], ten: ['maj9', '9', 'mi9', '7b9', '7s9', '7s11', '7b13', '13', 'mi11'] };
QL.all = [...QL.tri, ...QL.sept, ...QL.six, ...QL.ten];
const QOPT = { key: 'set', label: 'Akordy', values: [['tri', 'trojzvuky a sus'], ['sept', 'septakordy'], ['six', '6, add9, sus7, maj7(#5)'], ['ten', 'nónové a alterované'], ['all', 'vše']], def: 'sept' };
const rndChord = set => { let r, q, ps; do { r = J.root(4); q = pick(QL[set]); ps = J.tones(r, q); } while (!J.okT(ps)); return { r, q, ps }; };
const J_SLUCH = {
  id: 'j-sluch', title: 'Poznejte druh akordu sluchem', desc: 'Zazní akord rozloženě a pak současně.', options: [{ key: 'set', label: 'Akordy', values: [['tri', 'trojzvuky a sus'], ['sept', 'septakordy'], ['six', '6, add9, sus7, maj7(#5)']], def: 'sept' }],
  gen: o => { const q = pick(QL[o.set]), r = T.P(rnd(7), 0, 3), ms = J.tones(r, q).map(T.midi); return { html: 'Jaký akord zazněl?', play: () => { Snd.melody(ms, 0.35, 0.5); Snd.chord(ms, ms.length * 0.35 + 0.2, 1.8); }, choices: QL[o.set].map(x => ({ label: `C${J.suf(x)}`, value: x })), answer: q, explain: `${J.sym(r, q)} – ${J.Q[q].cz} (možnosti jsou napsané od C, zněl od ${J.n(r)})` }; }
};
Chapters.push({
  id: 'j-znacky', part: 4, n: 1, title: 'Akordové značky', short: 'čtení a zápis, tenze, sus, add, lomené akordy',
  lead: 'Značka je zkratka harmonie: písmeno je základní tón („křestní jméno“), přípona říká, jaký akord to je („příjmení“).',
  quizzes: ['j-cti', 'j-zapis', 'j-hraj', 'j-sluch', 'j-lomene'],
  render(b) {
    const w = (() => {
      let r = T.P(0, 0, 4), q = 'maj7'; const sw = h('div', {}), out = h('div', { class: 'wout' });
      const upd = () => { const ps = J.tones(r, q); sw.innerHTML = ''; if (!ps.every(Boolean)) { out.textContent = 'Příliš mnoho posuvek, zvolte jiný základní tón.'; return; } sw.append(JX.inst([{ ps }, ...ps.map((p, i) => ({ ps: [p], lab: `${J.n(p)} (${i ? T.ivName(J.Q[q].iv[i]) : 'základ'})` }))], { spacing: 9 })); out.innerHTML = `<b>${J.sym(r, q)}</b> – ${J.Q[q].cz}: ${J.spelled(ps)}`; };
      const rs = h('select', { onchange: e => { const [s, a] = e.target.value.split(',').map(Number); r = T.P(s, a, 4); upd(); } }, ...J.ROOTS.map(([s, a]) => h('option', { value: `${s},${a}` }, J.n(T.P(s, a, 4)))));
      const qs = h('select', { onchange: e => { q = e.target.value; upd(); } }, ...Object.keys(J.Q).map(k => h('option', { value: k, selected: k === q }, 'C' + J.suf(k))));
      upd(); return Wid('Značka → tóny', h('div', { class: 'wctl' }, h('label', {}, 'Základní tón', rs), h('label', {}, 'Druh', qs), PlayBtn('Přehrát', () => Snd.chord(J.tones(r, q).map(T.midi)))), sw, out);
    })();
    b.append(Sec('system', 'Jak se značka čte', BBOX(),
      Tbl(['Značka', 'Znamená', 'Jiné zápisy'], [
        ['C', 'durový kvintakord (velká tercie a čistá kvinta se neoznačují)', ''], ['Cmi', 'malá tercie', 'Cm, C–, Cmin'], ['C7', 'malá septima', ''], ['Cmaj7', 'velká septima', 'CΔ, CMA7'], ['Cmi7(b5)', 'polozmenšený', 'Cø, Cmi7/5b'], ['Cdim7', 'zmenšený septakord', 'C°7, někdy jen Cdim nebo C°'], ['Caug', 'zvětšená kvinta', 'C+, C(#5)'], ['Csus4', 'kvarta místo tercie', 'Csus, C4'], ['C6', 'přidaná velká sexta', ''], ['Cadd9', 'přidaná nona <b>bez</b> septimy', 'C2, Cadd2'], ['C9, C11, C13', 'obsahují i nižší liché členy (C13 = 7, 9, 13; jedenáctka se u durové tercie vynechává)', ''], ['C7(b9), C7(#11)', 'dominanta s alterovanou tenzí, v závorce', 'C7/9b'], ['C7alt', 'alterovaná 9 i 5 (13)', ''], ['N.C.', 'bez harmonie (no chord)', '']]),
      Box('tip', '<p>Samotné <b>7</b> je vždy <b>malá</b> septima, velkou značí <b>maj</b>. <b>9, 11, 13</b> bez znaménka jsou velká nona, čistá undecima a velká tercdecima, i v mollových akordech.</p>'), w));
    b.append(Sec('lomene', 'Lomené akordy (dvojznačky)',
      h('ul', {}, h('li', { html: '<b>obrat</b>: bas patří do akordu (C/E, C7/Bb),' }), h('li', { html: '<b>hybrid</b>: bas do horního akordu nepatří (F/G zní jako G9sus4, D/C jako lydické C),' }), h('li', { html: '<b>polychord</b>: dva celé akordy nad sebou, píše se vodorovnou čarou.' })),
      h('div', { class: 'row2' }, PlayBtn('C/E', () => Snd.chord([52, 60, 64, 67])), PlayBtn('F/G', () => Snd.chord([43, 60, 65, 69])), PlayBtn('D/C', () => Snd.chord([48, 62, 66, 69])), PlayBtn('polychord D nad C7', () => Snd.chord([48, 52, 58, 62, 66, 69])))));
    b.append(Sec('cviceni', 'Cvičení',
      Ex({ id: 'j-cti', title: 'Přečtěte značku', desc: 'Které tóny akord obsahuje?', options: [QOPT], gen: o => {
        const { r, q, ps } = rndChord(o.set); const right = J.spelled(ps); const pool = QL[o.set].concat(QL.all).filter(x => x !== q && J.Q[x].iv.length === J.Q[q].iv.length).map(x => J.tones(r, x)).filter(J.okT).map(J.spelled);
        return { html: `<b style="font-size:26px">${J.sym(r, q)}</b>`, choices: makeChoices(right, pool.length >= 3 ? pool : pool.concat(QL.all.map(x => J.tones(r, x)).filter(J.okT).map(J.spelled)), 4), answer: right, expect: { notes: ps.map(T.midi), pc: true, range: [48, 84] }, solutionPlay: () => Snd.chord(ps.map(T.midi)), explain: `${J.sym(r, q)} – ${J.Q[q].cz}: ${right}` };
      } }),
      Ex({ id: 'j-zapis', title: 'Zapište značku', desc: 'Jakou značku má zapsaný akord (v základním tvaru)?', options: [QOPT], gen: o => {
        const { r, q, ps } = rndChord(o.set); const right = J.sym(r, q);
        return { html: 'Která značka odpovídá?', staff: { staves: [{ clef: 'g' }], items: [{ t: 'sp', w: 1 }, { t: 'n', d: 'w', ps }], minWidth: 200 }, choices: makeChoices(right, QL[o.set].map(x => J.sym(r, x)).concat(QL.all.map(x => J.sym(r, x))).slice(0, QL[o.set].length + 4), 6), answer: right, solutionPlay: () => Snd.chord(ps.map(T.midi)), explain: `${J.spelled(ps)} = ${right}` };
      } }),
      Ex({ id: 'j-hraj', title: 'Zahrajte podle značky', desc: 'Klaviatura nebo MIDI, oktáva ani pořadí nerozhoduje.', options: [QOPT], gen: o => { const { r, q, ps } = rndChord(o.set); return { html: `Zahrajte <b style="font-size:26px">${J.sym(r, q)}</b>`, expect: { notes: ps.map(T.midi), pc: true, range: [48, 84] }, solutionStaff: { staves: [{ clef: 'g' }], items: [{ t: 'n', d: 'w', ps }], minWidth: 160 }, explain: J.spelled(ps) }; } }),
      Ex(J_SLUCH),
      Ex({ id: 'j-lomene', title: 'Lomený akord: obrat, nebo hybrid?', gen: () => {
        let r, q, ps; do { r = J.root(4, true); q = pick(['maj', 'mi', '7', 'maj7']); ps = J.tones(r, q); } while (!J.okT(ps));
        const inv = Math.random() < 0.5; let bass; if (inv) bass = pick(ps.slice(1)); else do { bass = J.root(4, true); } while (ps.some(p => T.midi(p) % 12 === T.midi(bass) % 12));
        return { html: `<b style="font-size:26px">${J.sym(r, q)}/${J.n(bass)}</b>`, choices: ['obrat', 'hybridní akord'], answer: inv ? 'obrat' : 'hybridní akord', solutionPlay: () => Snd.chord([T.midi(bass) % 12 + 36, ...ps.map(T.midi)]), explain: `${J.sym(r, q)} = ${J.spelled(ps)}; basový tón ${J.n(bass)} do akordu ${inv ? 'patří' : 'nepatří'}` };
      } })));
  }
});

/* ============ IV.2 Akordické stupnice, tenze, avoid ============ */
Chapters.push({
  id: 'j-stupnice', part: 4, n: 2, title: 'Akordické stupnice a tenze', short: 'akordický tón, tenze, alterace, avoid',
  lead: 'Každým akordem lze proložit stupnici. Skládá se z akordických tónů, tenzí, které akord obohacují, a tónů „avoid“, na kterých se melodie nezastavuje.',
  quizzes: ['j-ktera', 'j-avoid', 'j-tenze', 'j-stup-sluch'],
  render(b) {
    const PAIRS = [['ion', 'maj7'], ['dor', 'mi7'], ['fry', 'mi7'], ['lyd', 'maj7'], ['mix', '7'], ['aio', 'mi7'], ['lok', 'hd'], ['mel', 'mimaj7'], ['dorb2', 'mi7'], ['lydaug', 'maj7s5'], ['lydb7', '7'], ['mixb13', '7'], ['lok2', 'hd'], ['alt', '7alt'], ['mixb9b13', '7'], ['hw', '7'], ['cel', '7'], ['dimsc', 'dim7']];
    const w = (() => {
      let i = 0, r = T.P(0, 0, 4); const sw = h('div', {}), out = h('div', { class: 'wout' });
      const upd = () => { const [sc, q] = PAIRS[i]; const cl = J.classify(sc, q); const ps = cl.map(c => T.up(r, c.iv)); sw.innerHTML = ''; if (!ps.every(Boolean)) { out.textContent = 'Příliš mnoho posuvek, zvolte jiný základní tón.'; return; } sw.append(JX.inst(ps.map((p, k) => ({ ps: [p], lab: `${J.n(p)}${cl[k].t ? ' ' + cl[k].t : ''}`, color: { akord: null, tenze: 'var(--good)', avoid: 'var(--bad)' }[cl[k].k] })), { spacing: 5 })); out.innerHTML = `<b>${J.sym(r, q)}</b> – ${J.SC[sc][0]}: tenze <b>${cl.filter(c => c.k === 'tenze').map(c => c.t).join(', ') || '–'}</b>, avoid <b>${cl.filter(c => c.k === 'avoid').map(c => c.t).join(', ') || 'žádný'}</b>`; };
      const s = h('select', { onchange: e => { i = +e.target.value; upd(); } }, ...PAIRS.map(([sc, q], k) => h('option', { value: k }, `C${J.suf(q)} – ${J.SC[sc][0]}`)));
      const rs = h('select', { onchange: e => { const [a, c] = e.target.value.split(',').map(Number); r = T.P(a, c, 4); upd(); } }, ...J.ROOTS.map(([a, c]) => h('option', { value: `${a},${c}` }, J.n(T.P(a, c, 4)))));
      upd(); return Wid('Stupnice k akordu (zelené = tenze, červené = avoid)', h('div', { class: 'wctl' }, h('label', {}, 'Akord a stupnice', s), h('label', {}, 'Základní tón', rs), PlayBtn('Akord a stupnice', () => { Snd.stopAll(); const [sc, q] = PAIRS[i]; Snd.chord(J.tones(T.P(r.step, r.alt, 3), q).map(T.midi), 0, 3.4); Snd.melody([...J.SC[sc][1].map(iv => T.midi(T.up(r, iv))), T.midi(r) + 12], 0.35, 0.33, 0.5); })), sw, out);
    })();
    b.append(Sec('pojmy', 'Pojmy', h('ul', {}, h('li', { html: '<b>tenze</b> (9, 11, 13): tón přidaný nad septakord, obvykle o <b>celý tón</b> nad akordickým tónem,' }), h('li', { html: '<b>alterovaná tenze</b> (b9, #9, #11, b13): typická pro dominantu,' }), h('li', { html: '<b>avoid</b> („vyhýbaný“ tón): o <b>půltón</b> nad akordickým tónem, v akordu ruší jeho funkci. V melodii je možný jako průchod. Na dominantě půltónové tenze b9 a b13 vadit nemusí, vadí čistá kvarta proti tercii.' })), w,
      Box('def', '<p>Stránka určuje avoid podle půltónového pravidla. Některé školy se navíc vyhýbají 13 na IImi7 (tvoří s tercií tritón a prozrazuje dominantu).</p>')));
    const DQ = PAIRS.filter(([s]) => !['cel', 'hw', 'mixb13', 'mixb9b13', 'lydb7'].includes(s));
    b.append(Sec('cviceni', 'Cvičení',
      Ex({ id: 'j-ktera', title: 'Která stupnice k akordu na stupni?', options: [{ key: 'k', label: 'Tónina', values: [['dur', 'dur'], ['moll', 'moll'], ['mel', 'melodická moll']] }], gen: o => { const [d, q, sc, f] = pick(J.DIA[o.k]); const ton = T.P(0, 0, 4); const t = J.tonic(); const r = J.degRoot(t, d); return { html: `<b>${J.n(t)} ${o.k === 'dur' ? 'dur' : o.k === 'moll' ? 'moll' : 'melodická moll'}</b>, ${d} stupeň: <b>${J.sym(r, q)}</b>. Jaká akordická stupnice?`, choices: makeChoices(J.SC[sc][0], J.DIA[o.k].map(x => J.SC[x[2]][0]), 5), answer: J.SC[sc][0], explain: `${d}${J.suf(q)} – ${J.SC[sc][0]}` }; } }),
      Ex({ id: 'j-avoid', title: 'Najděte avoid', desc: 'Který tón je na akordu avoid?', gen: () => { let sc, q, cl, av, r; do { [sc, q] = pick(DQ); cl = J.classify(sc, q); av = cl.filter(c => c.k === 'avoid'); r = J.root(4, true); } while (av.length !== 1 || !J.okT(cl.map(c => T.up(r, c.iv)))); const nm = c => J.n(T.up(r, c.iv)); return { html: `<b>${J.sym(r, q)}</b> – ${J.SC[sc][0]}. Který tón je avoid?`, choices: shuffle(cl.slice(1)).map(nm).filter((x, i, a) => a.indexOf(x) === i), answer: nm(av[0]), explain: `${nm(av[0])} (${av[0].t}) je o půltón nad akordickým tónem` }; } }),
      Ex({ id: 'j-tenze', title: 'Který tón je tenze?', gen: () => { const TT = { 9: 'v9', b9: 'm9', '#9': 'zv9', 11: 'č11', '#11': 'zv11', b13: 'm13', 13: 'v13' }; let r, t, p; do { r = J.root(4); t = pick(Object.keys(TT)); p = T.up(r, TT[t]); } while (!p || Math.abs(p.alt) > 1); const pool = Object.values(TT).map(iv => T.up(r, iv)).filter(x => x && Math.abs(x.alt) < 2).map(J.n); return { html: `<b>${t}</b> od základního tónu <b>${J.n(r)}</b>?`, choices: makeChoices(J.n(p), pool, 4), answer: J.n(p), solutionPlay: () => Snd.melody([T.midi(r), T.midi(p)], 0.5), explain: `${t} = ${T.ivName(TT[t])}: ${J.n(p)}` }; } }),
      Ex({ id: 'j-stup-sluch', title: 'Poznejte akordickou stupnici', desc: 'Zní akord a nad ním stupnice.', options: [{ key: 's', label: 'Výběr', values: [['dom', 'na dominantě'], ['mod', 'církevní mody'], ['mel', 'z melodické moll']] }], gen: o => { const set = { dom: [['mix', '7'], ['lydb7', '7'], ['mixb9b13', '7'], ['alt', '7'], ['hw', '7'], ['cel', '7']], mod: PAIRS.slice(0, 7), mel: PAIRS.slice(7, 14) }[o.s]; const [sc, q] = pick(set); const r = T.P(0, 0, 4); const base = 55 + rnd(7); const ms = J.SC[sc][1].map(iv => base + J.semi(iv)).concat(base + 12); return { html: 'Která stupnice zazněla?', play: () => { Snd.chord(J.Q[q].iv.map(iv => base - 12 + J.semi(iv)), 0, 4); Snd.melody(ms, 0.4, 0.38, 0.6); }, choices: set.map(([s]) => ({ label: J.SC[s][0], value: s })), answer: sc, explain: J.SC[sc][0] }; } })));
  }
});

/* ============ IV.3 Diatonika ============ */
Chapters.push({
  id: 'j-diatonika', part: 4, n: 3, title: 'Diatonika dur a moll', short: 'doškální septakordy, funkce, římské číslice',
  lead: 'Septakordy na stupních, jejich funkce a akordické stupnice. V jazzu se značí římskými číslicemi s typem akordu.',
  quizzes: ['j-stupen', 'j-stupen2', 'j-fce', 'j-rozbor-dia'],
  render(b) {
    const w = (() => {
      let t = T.P(0, 0, 4), k = 'dur'; const box = h('div', {});
      const upd = () => { box.innerHTML = ''; box.append(Tbl(['Stupeň', 'Akord', 'Tóny', 'Funkce', 'Stupnice', 'Tenze', 'Avoid'], J.DIA[k].map(([d, q, sc, f]) => { const r = J.degRoot(t, d); const ps = J.tones(T.P(r.step, r.alt, 4), q); const cl = J.classify(sc, q); return [d + J.suf(q), `<b>${J.sym(r, q)}</b>`, ps.every(Boolean) ? J.spelled(ps) : '', f || '–', J.SC[sc][0], cl.filter(c => c.k === 'tenze').map(c => c.t).join(', '), cl.filter(c => c.k === 'avoid').map(c => c.t).join(', ') || '–']; }))); };
      upd(); return Wid('Tabulka diatoniky', h('div', { class: 'wctl' }, h('label', {}, 'Tónika', h('select', { onchange: e => { const [s, a] = e.target.value.split(',').map(Number); t = T.P(s, a, 4); upd(); } }, ...J.TON.map(([s, a]) => h('option', { value: `${s},${a}` }, J.n(T.P(s, a, 4)))))), h('label', {}, 'Druh', h('select', { onchange: e => { k = e.target.value; upd(); } }, h('option', { value: 'dur' }, 'dur'), h('option', { value: 'moll' }, 'moll (aiolská + harmonická)'), h('option', { value: 'mel' }, 'melodická moll')))), box);
    })();
    b.append(Sec('funkce', 'Funkce a substituce', P_('Akordy se společnými tóny se zastupují: <b>tónika</b> I, III, VI · <b>subdominanta</b> IV, II · <b>dominanta</b> V, VII. Hlavní akord a jeho zástupce mají společné vodicí tóny.'), w,
      Box('def', '<p>Funkční mollová tónina kombinuje aiolskou a harmonickou moll: Imi7, IImi7(b5), bIIImaj7, IVmi7, V7(b9), bVImaj7, VIIdim7. <b>Melodická moll</b> vlastní funkční systém netvoří, její akordy se používají v jiných souvislostech (IV7(#11), VII7alt…).</p>')));
    const dg = k => { let x, t, r; do { x = pick(J.DIA[k]); t = J.tonic(); r = J.degRoot(t, x[0]); } while (!J.okT(J.tones(T.P(r.step, r.alt, 4), x[1]).map(p => p || { alt: 9 }))); return { x, t, r }; };
    const kOpt = { key: 'k', label: 'Tónina', values: [['dur', 'dur'], ['moll', 'moll']] };
    b.append(Sec('cviceni', 'Cvičení',
      Ex({ id: 'j-stupen', title: 'Stupeň → akord', options: [kOpt], gen: o => { const { x, t, r } = dg(o.k); const right = J.sym(r, x[1]); const pool = J.DIA[o.k].map(y => J.sym(J.degRoot(t, y[0]), y[1])).concat(['maj7', 'mi7', '7', 'hd'].map(q => J.sym(r, q))); return { html: `<b>${x[0]}${J.suf(x[1])}</b> v tónině <b>${J.n(t)} ${o.k}</b>?`, choices: makeChoices(right, pool, 4), answer: right, explain: `${x[0]}${J.suf(x[1])} = ${right}` }; } }),
      Ex({ id: 'j-stupen2', title: 'Akord → stupeň', options: [kOpt], gen: o => { const { x, t, r } = dg(o.k); const L2 = y => y[0] + J.suf(y[1]); return { html: `Kterým stupněm je <b>${J.sym(r, x[1])}</b> v <b>${J.n(t)} ${o.k}</b>?`, choices: J.DIA[o.k].map(L2), answer: L2(x), explain: L2(x) }; } }),
      Ex({ id: 'j-fce', title: 'Jakou má akord funkci?', options: [kOpt], gen: o => { const { x, t, r } = dg(o.k); const F = { T: 'tónika', SD: 'subdominanta', D: 'dominanta' }; return { html: `<b>${J.sym(r, x[1])}</b> v <b>${J.n(t)} ${o.k}</b> patří do skupiny…`, choices: Object.values(F), answer: F[x[3]], explain: `${x[0]}${J.suf(x[1])} – ${F[x[3]]}` }; } }),
      Ex(JX.rozbor('j-rozbor-dia', 'Rozbor diatonického postupu', [['dia', 'diatonika']]))));
  }
});

/* ============ IV.4 Dominanta ============ */
Chapters.push({
  id: 'j-dominanta', part: 4, n: 4, title: 'Dominanta a tritónová substituce', short: 'stupnice na dominantě, alterace, subV',
  lead: 'Dominanta snese nejvíc napětí. Tritón mezi tercií a septimou se dá rozvést dvěma způsoby, odtud tritónová substituce.',
  quizzes: ['j-dom-stup', 'j-subv', 'j-vodici'],
  render(b) {
    const DS = ['mix', 'lydb7', 'mixb13', 'mixb9b13', 'alt', 'hw', 'cel', 'dorb2'];
    b.append(Sec('stupnice', 'Osm stupnic na dominantě',
      Tbl(['Stupnice', 'Tenze', 'Typicky'], DS.map(s => [J.SC[s][0], J.SC[s][1].map(iv => J.TN[iv]).filter((x, i) => x && i > 0 && !['7'].includes(x) && J.SC[s][1][i] !== 'm7' && J.SC[s][1][i] !== 'v3' && !(s === 'dorb2' && J.SC[s][1][i] === 'm3') && !(J.SC[s][1][i] === 'č4' && s !== 'dorb2')).join(', '), { mix: 'V7 v dur', lydb7: 'subV7, nedominantní dominanty (bVII7, IV7)', mixb13: 'V7 s 9 a b13', mixb9b13: 'V7 v moll', alt: 'V7alt, největší napětí', hw: 'V13(b9), symetrická po malých terciích', cel: 'V7(#5), symetrická po celých tónech', dorb2: 'V7sus4(b9)' }[s]])),
      Box('def', '<p>Osnova školy uvádí osm možností, ale nevypisuje je. Toto je obvyklý výběr, váš pedagog může mít jiný.</p>'),
      h('div', { class: 'row2' }, ...DS.map(s => PlayBtn(J.SC[s][0], () => { Snd.stopAll(); Snd.chord([43, 53, 59], 0, 4); Snd.melody([...J.SC[s][1].map(iv => 55 + J.semi(iv)), 67], 0.35, 0.33, 0.4); })))));
    b.append(Sec('subv', 'Tritónová substituce (subV7)',
      P_('G7 a Db7 mají stejný tritón: h–f (v G7) = ces–f (v Db7). Proto se <b>V7 dá nahradit dominantou o tritón vzdálenou</b>, která se rozvádí o <b>půltón dolů</b>: IImi7 – subV7 – Imaj7. Hraje se na ní lydická b7 (tenze 9, #11, 13).'),
      JX.band('Porovnejte: V7 a subV7', [{ n: 'II – V – I', bars: ['IImi7', 'V7', 'Imaj7', 'Imaj7'], bpm: 130 }, { n: 'II – subV – I', bars: ['IImi7', 'subV7', 'Imaj7', 'Imaj7'], bpm: 130 }, { n: 'I – subV/II – II – subV', bars: ['Imaj7', 'subV7/II', 'IImi7', 'subV7'], bpm: 130 }])));
    b.append(Sec('cviceni', 'Cvičení',
      Ex({ id: 'j-dom-stup', title: 'Stupnice podle tenzí', gen: () => { const D = { mix: '9, 13', lydb7: '9, #11, 13', mixb13: '9, b13', mixb9b13: 'b9, b13', alt: 'b9, #9, #11 (b5), b13', hw: 'b9, #9, #11, 13', cel: '9, #11, #5' }; const k = pick(Object.keys(D)); return { html: `Dominanta s tenzemi <b>${D[k]}</b>. Která stupnice?`, choices: makeChoices(J.SC[k][0], Object.keys(D).map(x => J.SC[x][0]), 5), answer: J.SC[k][0], explain: `${J.SC[k][0]}: ${D[k]}` }; } }),
      Ex({ id: 'j-subv', title: 'Najděte tritónovou substituci', gen: () => { const t = J.tonic(), v = J.realize('V7', t), s = J.realize('subV7', t); const pool = J.ROOTS.map(([a, c]) => T.P(a, c, 4)).filter(p => T.midi(p) % 12 !== T.midi(s.root) % 12).map(p => J.sym(p, '7')); return { html: `Kterou dominantou nahradíte <b>${v.sym}</b> před ${J.n(t)}maj7?`, choices: makeChoices(s.sym, pool, 4), answer: s.sym, solutionPlay: () => JX.playProg([[{ ...J.realize('IImi7', t), beats: 2 }, { ...s, beats: 2 }], [{ ...J.realize('Imaj7', t), beats: 4 }]]), explain: `${v.sym} → ${s.sym} (o tritón), rozvod půltónem do ${J.n(t)}` }; } }),
      Ex({ id: 'j-vodici', title: 'Vodicí tóny', desc: 'Tercie a septima akordu (guide tones).', gen: () => { let r, q, ps; do { r = J.root(4); q = pick(['maj7', '7', 'mi7', 'hd']); ps = J.tones(r, q); } while (!J.okT(ps)); const pr = x => `${J.n(x[1])} – ${J.n(x[3])}`; return { html: `Vodicí tóny akordu <b>${J.sym(r, q)}</b>?`, choices: makeChoices(pr(ps), ['maj7', '7', 'mi7', 'mimaj7'].map(k => J.tones(r, k)).filter(J.okT).map(pr).concat([`${J.n(ps[0])} – ${J.n(ps[2])}`, `${J.n(ps[2])} – ${J.n(ps[3])}`]), 4), answer: pr(ps), expect: { notes: [T.midi(ps[1]), T.midi(ps[3])], pc: true, range: [48, 84] }, explain: pr(ps) }; } })));
  }
});

/* ============ IV.5 II–V–I a mimotonální funkce ============ */
const J_PROG = JX.sluchProg('j-prog-sluch', 'Poznejte postup sluchem', [['dia', 'diatonické'], ['sec', 'mimotonální dominanty'], ['sub', 'subV a zmenšené'], ['mix', 'výpůjčky z moll']]);
Chapters.push({
  id: 'j-251', part: 4, n: 5, title: 'II–V–I a mimotonální funkce', short: 'dominantní jádro, V7/x, sled dominant, subV/x, zmenšené septakordy',
  lead: 'Spojení II–V–I je základní buňka jazzové harmonie. Stejné „dominantní jádro“ může mířit i do jiných stupňů.',
  quizzes: ['j-251q', 'j-mimo', 'j-rozbor', 'j-prog-sluch'],
  render(b) {
    b.append(Sec('jadro', 'Dominantní jádro', P_('<b>IImi7 – V7</b> míří do dur, <b>IImi7(b5) – V7(b9)</b> do moll. Vodicí tóny: septima IImi7 klesne o půltón do tercie V7, tercie IImi7 zůstane ležet a stane se septimou V7.'),
      JX.band('II–V–I s kapelou', [{ n: 'dur', bars: ['IImi7', 'V7', 'Imaj7', 'Imaj7'], bpm: 140 }, { n: 'moll', bars: ['IIhd', 'V7b9', 'Imi6', 'Imi6'], bpm: 130 }, { n: 'krátká II–V', bars: ['IImi7 V7', 'Imaj7', 'IImi7 V7', 'Imaj7'], bpm: 140 }, { n: 'turnaround I–VI–II–V', bars: ['Imaj7 VImi7', 'IImi7 V7', 'IIImi7 V7/II', 'IImi7 V7'], bpm: 140 }])));
    b.append(Sec('mimo', 'Mimotonální dominanty', P_('Pět mimotonálních dominant míří do dočasných tónik: <b>V7/II, V7/III, V7/IV, V7/V, V7/VI</b>. Před každou může stát její střídavá dominanta (IImi7 nebo IImi7(b5)) a každou může nahradit tritónová substituce <b>subV7/x</b>. Dominanty se mohou i řetězit (V7/III – V7/VI – V7/II – V7/V…).'),
      JX.band('Příklady', [{ n: 'V7/II', bars: ['Imaj7', 'V7/II', 'IImi7', 'V7'], bpm: 130 }, { n: 'II–V do IV', bars: ['Imaj7', 'IImi7/IV V7/IV', 'IVmaj7', 'V7'], bpm: 130 }, { n: 'sled dominant', bars: ['V7/VI', 'V7/II', 'V7/V', 'V7'], bpm: 150 }, { n: 'subV7/IV', bars: ['Imaj7', 'subV7/IV', 'IVmaj7', 'V7'], bpm: 130 }])));
    b.append(Sec('zm', 'Zmenšený septakord', h('ul', {}, h('li', { html: '<b>průchodný</b> spojuje sousední stupně: I – #Idim7 – IImi7 (zastupuje V7(b9)/II), IIImi7 – bIIIdim7 – IImi7,' }), h('li', { html: '<b>střídavý (pomocný)</b> se vrací na tentýž akord: Imaj7 – Idim7 – Imaj7,' }), h('li', { html: '<b>#IVdim7</b> vede z IV do I (nad kvintou v basu).' })),
      JX.band('Zmenšené septakordy', [{ n: '#Idim7', bars: ['Imaj7 #Idim7', 'IImi7 V7'], bpm: 110 }, { n: 'bIIIdim7', bars: ['IIImi7 bIIIdim7', 'IImi7 V7'], bpm: 110 }, { n: '#IVdim7', bars: ['IVmaj7 #IVdim7', 'Imaj7 V7/II', 'IImi7 V7', 'Imaj7'], bpm: 120 }, { n: 'Idim7 (střídavý)', bars: ['Imaj7 Idim7', 'Imaj7'], bpm: 100 }])));
    b.append(Sec('cviceni', 'Cvičení',
      Ex({ id: 'j-251q', title: 'II–V–I do tóniny', options: [{ key: 'k', label: 'Tónina', values: [['dur', 'dur'], ['moll', 'moll']] }], gen: o => { const f = t => (o.k === 'dur' ? ['IImi7', 'V7', 'Imaj7'] : ['IIhd', 'V7b9', 'Imi7']).map(x => J.realize(x, t).sym).join(' – '); const t = J.tonic(); return { html: `II–V–I do <b>${J.n(t)} ${o.k}</b>?`, choices: makeChoices(f(t), J.TON.map(([s, a]) => f(T.P(s, a, 4))), 4), answer: f(t), explain: f(t) }; } }),
      Ex({ id: 'j-mimo', title: 'Mimotonální dominanta', options: [{ key: 's', label: 'Druh', values: [['V7', 'V7/x'], ['subV7', 'subV7/x']] }], gen: o => { const t = J.tonic(), d = pick(['II', 'III', 'IV', 'V', 'VI']); const x = J.realize(`${o.s}/${d}`, t); const pool = ['II', 'III', 'IV', 'V', 'VI'].flatMap(y => ['V7', 'subV7'].map(z => J.realize(`${z}/${y}`, t))).filter(y => T.midi(y.root) % 12 !== T.midi(x.root) % 12).map(y => y.sym); return { html: `<b>${o.s}/${d}</b> v <b>${J.n(t)} dur</b>?`, choices: makeChoices(x.sym, pool, 4), answer: x.sym, explain: `${d}. stupeň je ${J.n(J.degRoot(t, d))}, ${o.s}/${d} = ${x.sym}` }; } }),
      Ex(JX.rozbor('j-rozbor', 'Funkční rozbor postupu', [['sec', 'mimotonální dominanty'], ['sub', 'subV a zmenšené']])), Ex(J_PROG)));
  }
});

/* ============ IV.6 Výpůjčky z moll ============ */
Chapters.push({
  id: 'j-vypujcky', part: 4, n: 6, title: 'Výpůjčky z moll a reharmonizace', short: 'mollová subdominanta, mollová tónika, plagální závěr',
  lead: 'Do dur si vypůjčujeme akordy ze stejnojmenné moll. Nejčastější je mollová subdominanta a její zástupci.',
  quizzes: ['j-vyp', 'j-rozbor-mix', 'j-reharm'],
  render(b) {
    b.append(Sec('sd', 'Mollová subdominanta', Tbl(['Akord', 'V C dur', 'Poznámka'], [['IVmi6 / IVmi7', 'Fmi6, Fmi7', 'základní podoba, obsahuje b6 (as)'], ['bVII7', 'Bb7', '„zadní dveře“ (backdoor): IVmi7 – bVII7 – I'], ['IImi7(b5)', 'Dmi7(b5)', 'před V7(b9)'], ['bVImaj7', 'Abmaj7', ''], ['bIImaj7', 'Dbmaj7', 'neapolský zvuk'], ['bVI7', 'Ab7', 'často míří do V7 (je to i subV7/V)']]),
      JX.band('Plagální závěr a jeho obměny', [{ n: 'IV – IVmi – I', bars: ['Imaj7', 'IVmaj7', 'IVmi6', 'Imaj7'], style: 'ballad', bpm: 80 }, { n: 'backdoor', bars: ['Imaj7', 'IVmi7 bVII7', 'Imaj7', 'Imaj7'], bpm: 130 }, { n: 'bVI – bII – I', bars: ['Imaj7', 'bVImaj7', 'bIImaj7', 'Imaj7'], style: 'ballad', bpm: 80 }, { n: 'rockové výpůjčky', bars: ['I', 'bVII', 'IV', 'I'], style: 'rock', bpm: 110 }])));
    b.append(Sec('t', 'Mollová tónika a modální záměna', P_('Z mollové tóniky se používají Imi6, Imi7, Imi(maj7), bIIImaj7 a bIIImaj7(#5). <b>Modální záměna</b> je obecně výpůjčka akordu z jiného modu se stejnou tónikou.')));
    b.append(Sec('reharm', 'Reharmonizace', Tbl(['Postup', 'Příklad v C dur'], [['zástupce stejné funkce', 'Cmaj7 → Emi7, Ami7'], ['doplnění II–V', 'G7 → Dmi7 – G7'], ['mimotonální dominanta', '… – Dmi7 → A7 – Dmi7'], ['tritónová substituce', 'G7 → Db7'], ['průchodný zmenšený', 'Cmaj7 – Dmi7 → Cmaj7 – C#dim7 – Dmi7'], ['výpůjčka z moll', 'Fmaj7 – Cmaj7 → Fmi6 – Cmaj7']]), Box('tip', '<p>Nový akord musí snést tón melodie: ideálně jako akordický tón nebo tenzi, ne jako avoid.</p>')));
    b.append(Sec('cviceni', 'Cvičení',
      Ex({ id: 'j-vyp', title: 'Najděte vypůjčený akord', gen: () => { const t = J.tonic(), k = pick(['IVmi7', 'bVII7', 'IIhd', 'bVImaj7', 'bIImaj7', 'bIIImaj7']); const x = J.realize(k, t); const pool = ['IVmaj7', 'IVmi7', 'bVII7', 'IIhd', 'IImi7', 'bVImaj7', 'bIImaj7', 'bIIImaj7', 'VIImi7', 'VImi7'].map(y => J.realize(y, t).sym).filter(y => y !== x.sym); return { html: `<b>${x.lab}</b> v <b>${J.n(t)} dur</b>?`, choices: makeChoices(x.sym, pool, 4), answer: x.sym, explain: `${x.lab} = ${x.sym}` }; } }),
      Ex(JX.rozbor('j-rozbor-mix', 'Rozbor postupů s výpůjčkami', [['mix', 'výpůjčky z moll']])),
      Ex({ id: 'j-reharm', title: 'Snese akord tón melodie?', desc: 'Určete, čím je tón melodie nad akordem.', gen: () => { const [sc, q] = pick([['ion', 'maj7'], ['dor', 'mi7'], ['mix', '7'], ['lyd', 'maj7'], ['lok', 'hd'], ['lydb7', '7']]); let r, c, p; do { r = J.root(4, true); c = pick(J.classify(sc, q)); p = T.up(r, c.iv); } while (!p || Math.abs(p.alt) > 1); const N = { akord: 'akordický tón', tenze: 'tenze', avoid: 'avoid' }; return { html: `Melodie <b>${J.n(p)}</b> nad <b>${J.sym(r, q)}</b> (${J.SC[sc][0]})`, choices: Object.values(N), answer: N[c.k], solutionPlay: () => { Snd.chord(J.tones(T.P(r.step, r.alt, 3), q).map(T.midi), 0, 2); Snd.note(T.midi(p) + 12, 0.3, 1.6); }, explain: `${N[c.k]}${c.t ? ' ' + c.t : ''}` }; } })));
  }
});

/* ============ IV.7 Blues a formy ============ */
const BLUES = { zaklad: ['I7', 'I7', 'I7', 'I7', 'IV7', 'IV7', 'I7', 'I7', 'V7', 'IV7', 'I7', 'V7'], jazz: ['I7', 'IV7', 'I7', 'IImi7/IV V7/IV', 'IV7', '#IVdim7', 'I7', 'IIImi7 V7/II', 'IImi7', 'V7', 'I7 V7/II', 'IImi7 V7'], moll: ['Imi7', 'Imi7', 'Imi7', 'Imi7', 'IVmi7', 'IVmi7', 'Imi7', 'Imi7', 'bVI7', 'V7', 'Imi7', 'V7'] };
const POP = [['I – V – VImi – IV', ['I', 'V', 'VImi', 'IV']], ['VImi – IV – I – V', ['VImi', 'IV', 'I', 'V']], ['I – VImi – IV – V', ['I', 'VImi', 'IV', 'V']], ['I – IV – V – IV', ['I', 'IV', 'V', 'IV']], ['I – bVII – IV – I', ['I', 'bVII', 'IV', 'I']], ['VImi – V – IV – V', ['VImi', 'V', 'IV', 'V']], ['IV – V – IIImi – VImi', ['IV', 'V', 'IIImi', 'VImi']], ['I – IIImi – IV – IVmi', ['I', 'IIImi', 'IV', 'IVmi']]];
const J_POP = { id: 'j-pop-sluch', title: 'Poznejte popový postup', desc: 'Čtyři akordy, dvakrát dokola.', gen: () => { const [nm, bars] = pick(POP), t = J.tonic(); const ch = J.chart([...bars, ...bars], t); return { html: 'Který postup zazněl?', play: () => Band.start(ch, { style: () => 'rock', bpm: () => 120, rounds: 1 }), choices: makeChoices(nm, POP.map(x => x[0]), 4), answer: nm, explain: `${nm} v ${J.n(t)}: ${ch.slice(0, 4).flat().map(c => c.sym).join(' – ')}` }; } };
Chapters.push({
  id: 'j-blues', part: 4, n: 7, title: 'Blues, jazzové a popové formy', short: 'dvanáctka, rhythm changes, AABA, sloka–refrén',
  lead: 'Formy, které musí znát každý, kdo hraje jazz, blues, rock nebo pop.',
  quizzes: ['j-blues-q', 'j-pop-sluch', 'j-formy'],
  render(b) {
    b.append(Sec('blues', 'Blues', P_('Dvanáctitaktové blues má tři čtyřtaktí (text obvykle a – a – b). Dominantní septakordy na I a IV zde <b>nemají dominantní funkci</b>, jsou to barvy.'),
      JX.band('Blues s kapelou', [{ n: 'základní', bars: BLUES.zaklad, style: 'swing', bpm: 120 }, { n: 'jazzové', bars: BLUES.jazz, bpm: 150 }, { n: 'mollové', bars: BLUES.moll, bpm: 120 }], { tonic: T.P(0, 0, 4) })));
    b.append(Sec('jazz', 'Jazzové formy', Tbl(['Forma', 'Stavba'], [['AABA (32 taktů)', 'čtyři osmitaktí, B je „bridge“; typické pro standardy z Broadwaye'], ['ABAC (32 taktů)', 'dvě šestnáctitaktí s odlišným závěrem'], ['rhythm changes', 'AABA na harmonii Gershwinovy písně I Got Rhythm; bridge je sled dominant III7 – VI7 – II7 – V7'], ['blues', '12 taktů'], ['modální', 'dlouhé plochy jednoho modu']]),
      JX.band('Rhythm changes', [{ n: 'A (8 taktů)', bars: ['I6 VImi7', 'IImi7 V7', 'I6 VImi7', 'IImi7 V7', 'I7', 'IV6 IVmi6', 'I6 VImi7', 'IImi7 V7'], bpm: 180 }, { n: 'bridge', bars: ['V7/VI', 'V7/VI', 'V7/II', 'V7/II', 'V7/V', 'V7/V', 'V7', 'V7'], bpm: 180 }], { tonic: T.P(6, -1, 4) })));
    b.append(Sec('pop', 'Popové postupy a formy', Tbl(['Část písně', 'Úloha'], [['intro', 'předehra, často riff'], ['sloka (verse)', 'vypráví příběh, text se mění'], ['pre-chorus', 'stupňuje napětí před refrénem'], ['refrén (chorus)', 'hlavní myšlenka a „hook“, text se opakuje'], ['bridge', 'kontrast, obvykle jednou před posledním refrénem'], ['outro (coda)', 'závěr nebo fade-out']]),
      JX.band('Čtyřakordové smyčky', POP.map(([n2, bars]) => ({ n: n2, bars, style: 'rock', bpm: 110 })))));
    b.append(Sec('cviceni', 'Cvičení',
      Ex({ id: 'j-blues-q', title: 'Doplňte akord v blues', options: [{ key: 'f', label: 'Druh', values: [['zaklad', 'základní'], ['jazz', 'jazzové'], ['moll', 'mollové']] }], gen: o => { const t = J.tonic(), ch = J.chart(BLUES[o.f], t); const bars = ch.map((b2, i) => ({ i, b: b2 })).filter(x => x.b.length === 1); const x = pick(bars); const right = x.b[0].sym; return { html: `Blues v <b>${J.n(t)}</b>: který akord patří do <b>${x.i + 1}. taktu</b>?`, node: (() => { const g = h('div', { class: 'jchart' }); ch.forEach((b2, i) => g.append(h('div', { class: 'jbar' }, ...(i === x.i ? [h('span', {}, h('b', {}, '?'))] : b2.map(c => h('span', {}, h('b', {}, c.sym))))))); return g; })(), choices: makeChoices(right, uniq(ch.flat().map(c => c.sym).concat(['IImi7', 'bVII7', 'VImi7'].map(y => J.realize(y, t).sym))), 4), answer: right, explain: `${x.b[0].lab} = ${right}` }; } }),
      Ex(J_POP), Ex(JX.qa('j-formy', 'Formy – otázky', [['Kolik taktů má základní bluesová forma?', '12', ['8', '16', '32']], ['Jaká je stavba formy AABA u jazzového standardu?', '4 × 8 taktů, třetí díl je bridge', ['12 taktů', '2 × 16 taktů bez opakování', 'sloka a refrén']], ['Z které písně pocházejí rhythm changes?', 'I Got Rhythm (G. Gershwin)', ['Take the A Train (B. Strayhorn)', 'So What (M. Davis)', 'Maple Leaf Rag (S. Joplin)']], ['Jaký sled má bridge rhythm changes?', 'III7 – VI7 – II7 – V7', ['IV – V – I – I', 'I – VI – II – V', 'bVII – IV – I – I']], ['Jak se nazývá část písně, která stupňuje napětí před refrénem?', 'pre-chorus', ['outro', 'intro', 'hook']], ['Jakou funkci má IV7 v blues?', 'nedominantní (barva subdominanty)', ['mimotonální dominanta do bVII', 'tritónová substituce', 'mollová tónika']]]))));
  }
});

/* ============ IV.8 Modální harmonie ============ */
const J_MOD = { id: 'j-modus', title: 'Poznejte modus sluchem', desc: 'Zní držený základní tón a nad ním melodie v modu.', gen: () => { const S = ['ion', 'dor', 'fry', 'lyd', 'mix', 'aio']; const s = pick(S), b = 48 + rnd(6), iv = J.SC[s][1].map(J.semi); const run = [0, 1, 2, 3, 4, 5, 6, 7, 6, 5, 4, 3, 2, 1, 0].map(i => b + 12 + (i === 7 ? 12 : iv[i])); return { html: 'Který modus zní?', play: () => { Snd.chord([b - 12, b, b + 7], 0, 5.5); Snd.melody(run, 0.36, 0.34, 0.5); }, choices: S.map(x => ({ label: J.SC[x][0], value: x })), answer: s, explain: J.SC[s][0] }; } };
Chapters.push({
  id: 'j-modalni', part: 4, n: 8, title: 'Modální a nefunkční harmonie', short: 'charakteristický tón, kadenční akordy, Coltrane changes',
  lead: 'V modální harmonii nemíří dominanta do tóniky. Modus udržuje tónické centrum, charakteristický tón a kadenční akordy.',
  quizzes: ['j-modus', 'j-mod-char'],
  render(b) {
    const M = [['lydický', 'zv4', 'II, VIImi7', ['Imaj7', 'II', 'Imaj7', 'II']], ['mixolydický', 'm7', 'bVII, Vmi7', ['I', 'bVII', 'IV', 'I']], ['dórský', 'v6', 'IV7, IImi7', ['Imi7', 'IV7', 'Imi7', 'IV7']], ['aiolský', 'm6', 'bVI, bVII7', ['Imi', 'bVI', 'bVII', 'Imi']], ['frygický', 'm2', 'bIImaj7, bVIImi7', ['Imi7', 'bIImaj7', 'Imi7', 'bIImaj7']]];
    b.append(Sec('mody', 'Mody, charakteristické tóny a kadenční akordy', P_('Mody od nejjasnějšího po nejtemnější: lydický – (jónský) – mixolydický – dórský – aiolský – frygický. <b>Kadenční akord</b> obsahuje charakteristický tón a nahrazuje dominantu.'),
      Tbl(['Modus', 'Charakteristický tón', 'Kadenční akordy'], M.map(m => [m[0], T.ivName(m[1]), m[2]])), JX.band('Modální plochy', M.map(m => ({ n: m[0], bars: m[3], style: m[0] === 'mixolydický' || m[0] === 'aiolský' ? 'rock' : 'swing', bpm: 120 })))));
    b.append(Sec('nefunkcni', 'Postupné dominanty, Coltrane changes, nefunkční harmonie', P_('<b>Coltrane changes</b> dělí oktávu po velkých terciích: tonální centra C – Ab – E (o velkou tercii níž) spojují jejich dominanty. <b>Nefunkční harmonie</b> řadí akordy podle basu, melodie nebo symetrie, ne podle funkcí.'),
      JX.band('Dělení oktávy po velkých terciích', [{ n: 'Coltrane changes', bars: ['IImi7 bIII7', 'bVImaj7 VII7', 'IIImaj7 V7', 'Imaj7'], bpm: 160, note: 'V C: Dmi7 – Eb7 | Abmaj7 – B7 | Emaj7 – G7 | Cmaj7' }, { n: 'chromatický sled dominant', bars: ['I7', 'VII7', 'bVII7', 'VI7'], bpm: 140 }])));
    b.append(Sec('cviceni', 'Cvičení', Ex(J_MOD), Ex(JX.qa('j-mod-char', 'Modální harmonie – otázky', [['Charakteristický tón dórského modu?', 'velká sexta', ['malá sexta', 'zvětšená kvarta', 'malá sekunda']], ['Charakteristický tón lydického modu?', 'zvětšená kvarta', ['velká sexta', 'malá septima', 'malá sekunda']], ['Charakteristický tón mixolydického modu (proti dur)?', 'malá septima', ['malá tercie', 'zvětšená kvarta', 'malá sexta']], ['Charakteristický tón frygického modu?', 'malá sekunda', ['velká sexta', 'velká septima', 'zvětšená kvarta']], ['Který akord je kadenční v dórském modu?', 'IV7', ['bIImaj7', 'bVI', 'II (durový)']], ['Který akord je kadenční ve frygickém modu?', 'bIImaj7', ['IV7', 'bVII7 jako dominanta', 'V7']], ['Po jakém intervalu dělí oktávu Coltrane changes?', 'po velkých terciích', ['po kvartách', 'po malých terciích', 'po celých tónech']], ['Který modus je nejtemnější (kromě lokrického)?', 'frygický', ['lydický', 'mixolydický', 'dórský']]]))));
  }
});
App.EarSets.push(['Jazz a populární hudba', [J_SLUCH, J_PROG, J_POP, J_MOD]]);
