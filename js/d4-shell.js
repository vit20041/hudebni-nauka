/* Díl IV – shell voicings: realizace akordových značek (1–3–7, 1–7–3) */
'use strict';
const SH = (() => {
  // druhy akordů: tercie a septima (u X6 sexta)
  const G = { maj7: ['v3', 'v7'], 7: ['v3', 'm7'], mi7: ['m3', 'm7'], hd: ['m3', 'm7'], dim7: ['m3', 'zm7'], 6: ['v3', 'v6'], mi6: ['m3', 'v6'] };
  const TOP = 71; // h¹ v sopránu
  /* spodní hranice: 1–3–7 od A–c–g, 1–7–3 od E–d–g; bas nejvýš d¹ */
  const forms = (root, q) => {
    const out = [];
    for (let o = 2; o <= 4; o++) {
      const b = { step: root.step, alt: root.alt, oct: o }; if (T.midi(b) > 62) continue;
      const t = T.up(b, G[q][0]), s = T.up(b, G[q][1]), t10 = T.up(b, G[q][0].replace('3', '10')) || { ...t, oct: t.oct + 1 };
      if (T.midi(b) >= 45 && T.midi(s) <= TOP) out.push({ f: '1–3–7', b, lo: t, hi: s, r: ['3', '7'] });
      if (T.midi(b) >= 40 && T.midi(t10) <= TOP) out.push({ f: '1–7–3', b, lo: s, hi: t10, r: ['7', '3'] });
    }
    return out;
  };
  const M = T.midi;
  /* nejplynulejší řada: společný tón leží, druhý hlas nejkratším krokem; skok polohy jen na začátku čtyřtaktí */
  function realize(ch, first) {
    const L = ch.map(c => forms(c.root, c.q));
    if (L.some(l => !l.length)) return null;
    let tab = [L[0].map(x => ({ c: first ? (first(x) ? 0 : 1e6) : Math.abs(M(x.hi) - 62) * 0.1, p: -1 }))];
    for (let i = 1; i < L.length; i++) tab.push(L[i].map(y => {
      let best = { c: Infinity, p: -1 };
      L[i - 1].forEach((x, k) => {
        const mv = Math.abs(M(x.lo) - M(y.lo)) + Math.abs(M(x.hi) - M(y.hi));
        const c = tab[i - 1][k].c + mv * (mv > 6 ? (i % 4 === 0 ? 1 : 3) : 1) + Math.abs(M(x.b) - M(y.b)) * 0.05;
        if (c < best.c) best = { c, p: k };
      });
      return best;
    }));
    let j = tab[tab.length - 1].reduce((a, x, i, A) => x.c < A[a].c ? i : a, 0); const res = [];
    for (let i = L.length - 1; i >= 0; i--) { res.unshift(L[i][j]); j = tab[i][j].p; }
    return res;
  }
  const PR = [
    ['II–V–I v dur', [['II', 'mi7'], ['V', '7'], ['I', 'maj7'], ['I', '6']]],
    ['II–V–I v moll', [['II', 'hd'], ['V', '7'], ['I', 'mi6'], ['I', 'mi6']]],
    ['I–VI–II–V', [['I', 'maj7'], ['VI', 'mi7'], ['II', 'mi7'], ['V', '7']]],
    ['kvintová sekvence (dur)', [['I', 'maj7'], ['IV', 'maj7'], ['VII', 'hd'], ['III', 'mi7'], ['VI', 'mi7'], ['II', 'mi7'], ['V', '7'], ['I', '6']]],
    ['sled dominant', [['III', '7'], ['VI', '7'], ['II', '7'], ['V', '7'], ['I', '6']]],
  ];
  const chords = (pr, tonic) => pr.map(([d, q]) => ({ root: J.degRoot(tonic, d), q }));
  const item = (c, v, o = {}) => ({ t: 'n', d: 'w', ps: [v.b, ...(o.bass ? [] : [v.lo, v.hi])], lab: o.lab ?? `${J.sym(c.root, c.q)}\n${v.f.replace('7', c.q === '6' || c.q === 'mi6' ? '6' : '7')}`, color: o.color });
  const STAVES = [{ clef: 'g' }, { clef: 'f' }];
  const ok = r => r && r.every(v => [v.b, v.lo, v.hi].every(p => p && Math.abs(p.alt) <= 1));
  const play = (r, d = 0.9) => { Snd.stopAll(); r.forEach((v, i) => Snd.chord([v.b, v.lo, v.hi].map(M), i * d, d * 0.95)); };
  function section() {
    let pi = 0, t = T.P(0, 0, 4), start = 'auto', res, ch; const sw = h('div', { class: 'qstaff' }), out = h('div', { class: 'wout' });
    const upd = () => {
      ch = chords(PR[pi][1], t); res = realize(ch, start === 'auto' ? null : x => x.f === start); sw.innerHTML = '';
      if (!ok(res)) { out.textContent = 'V této tónině vychází dvojité posuvky, zvolte jinou.'; res = null; return; }
      sw.append(Staff.draw({ staves: STAVES, fit: true, minWidth: 420, scale: 1.3, spacing: 6.5, items: ch.map((c, i) => item(c, res[i])) }));
      out.textContent = 'Horní dva hlasy: ' + res.map(v => `${J.n(v.lo)}–${J.n(v.hi)}`).join(', ');
    };
    const S = (l, arr, f) => h('label', {}, l, h('select', { onchange: e => { f(e.target.value); upd(); } }, ...arr.map(([v, x]) => h('option', { value: v }, x))));
    upd();
    return Sec('shell', 'Shell voicings: postup',
      P_('<b>Shell voicing</b> (skořápka) má tři hlasy: základní tón v basu a nad ním <b>tercii</b> a <b>septimu</b>. Má dvě podoby: <b>1–3–7</b> (septima nahoře) a <b>1–7–3</b> (tercie nahoře jako decima). Při postupu basu o kvartu nebo kvintu se podoby střídají.'),
      h('ol', {},
        h('li', { html: '<b>Bas:</b> napište základní tóny. Bas smí skákat, v klesající sekvenci střídá směr nahoru a dolů.' }),
        h('li', { html: '<b>První akord:</b> zvolte soprán (decimu, nebo septimu) a doplňte zbývající tón doprostřed.' }),
        h('li', { html: '<b>Další akordy:</b> společný tón zůstane ležet, druhý hlas jde nejkratší cestou. Septima klesá do tercie, tercie se stává septimou.' }),
        h('li', { html: '<b>Rozsah:</b> soprán nejvýš <b>h¹</b>; dole nejníž <b>A – c – g</b> pro 1–3–7 a <b>E – d – g</b> pro 1–7–3.' }),
        h('li', { html: '<b>Na hranici rozsahu</b> změň podobu, nebo přesuňte všechny hlasy. Nejlépe na konci fráze, obvykle po čtyřech taktech.' }),
        h('li', { html: '<b>Akord bez septimy</b> (X6): místo septimy napište sextu.' })),
      Wid('Realizace značek', h('div', { class: 'wctl' }, S('Postup', PR.map(([n], i) => [i, n]), v => { pi = +v; }), S('Tónina', J.ROOTS.map(([s, a]) => [`${s},${a}`, J.n(T.P(s, a, 4))]), v => { const [s, a] = v.split(',').map(Number); t = T.P(s, a, 4); }), S('Začít', [['auto', 'podle rozsahu'], ['1–3–7', '1–3–7'], ['1–7–3', '1–7–3']], v => { start = v; }), PlayBtn('Přehrát', () => res && play(res))), sw, out),
      Box('tip', '<p>V jazzovém zápisu je B české h. Hranice „h¹“ je tedy tón B v jednočárkované oktávě.</p>'));
  }
  /* cvičení: pokračujte v řadě */
  const pair = () => {
    for (;;) {
      const t = J.tonic(), full = chords(pick(PR.filter(p => p[1].length >= 4))[1], t), r = realize(full, null);
      if (!ok(r)) continue;
      const i = rnd(full.length - 1), x = r[i], y = r[i + 1];
      const mv = Math.abs(M(x.lo) - M(y.lo)) + Math.abs(M(x.hi) - M(y.hi));
      if (mv > 0 && mv <= 4) return { a: full[i], c: full[i + 1], x, y };
    }
  };
  const dal = {
    id: 'j-shell-dal', title: 'Pokračujte v shell voicingu', desc: 'Je zadaný celý první akord a bas druhého. Doplňte jeho dva horní tóny nejkratším pohybem.',
    gen: () => {
      const { a, c, x, y } = pair();
      const its = [item(a, x, { lab: J.sym(a.root, a.q) }), item(c, y, { bass: true, lab: J.sym(c.root, c.q) })];
      return {
        html: `<b>${J.sym(a.root, a.q)} → ${J.sym(c.root, c.q)}</b>`,
        write: { staves: STAVES, items: its, target: [y.lo, y.hi], chord: true, hint: 'Zapište dva horní tóny druhého akordu (v libovolném pořadí). Posuvku vyberte předem.' },
        expect: { notes: [M(y.lo), M(y.hi)], range: [40, 76], hint: 'Zahrajte dva horní tóny druhého akordu (bas už zní).' },
        solutionStaff: { staves: STAVES, items: [item(a, x), item(c, y)], spacing: 8 }, solutionPlay: () => play([x, y]),
        explain: `${J.n(y.lo)} (${c.q === '6' || c.q === 'mi6' ? y.r[0].replace('7', '6') : y.r[0]}) a ${J.n(y.hi)} (${c.q === '6' || c.q === 'mi6' ? y.r[1].replace('7', '6') : y.r[1]})`,
      };
    },
  };
  const podoba = {
    id: 'j-shell-tvar', title: 'Která podoba to je?', desc: 'Určete akord i rozložení.',
    gen: () => {
      let r, q, v; do { r = J.root(3); q = pick(['maj7', '7', 'mi7', '6']); v = pick(forms(r, q)); } while (!v || !ok([v]));
      const six = q === '6', nm = (k, f) => `${J.sym(r, k)}: ${k === '6' ? f.replace('7', '6') : f}`;
      const all = ['maj7', '7', 'mi7', '6'].flatMap(k => ['1–3–7', '1–7–3'].map(f => nm(k, f)));
      return { html: 'Jaký je to shell voicing?', staff: { staves: STAVES, items: [{ t: 'n', d: 'w', ps: [v.b, v.lo, v.hi] }], minWidth: 200 }, choices: makeChoices(nm(q, v.f), all, 6), answer: nm(q, v.f), solutionPlay: () => play([v], 1.6), explain: `${J.spelled([v.b, v.lo, v.hi])}${six ? ' (sexta místo septimy)' : ''}` };
    },
  };
  return { section, dal, podoba, realize, forms, chords, PR };
})();
