/* Díl II – melodické tóny: přehled všech druhů v malých ukázkách (melodie nahoře, držený akord dole) */
'use strict';
const MT2 = (() => {
  /* zápis: [akord dole] tón … | taktová čára; + současné tóny, * melodický tón, _ ligatura do dalšího tónu */
  const D = [
    ['Průchod', [
      ['stoupající', '[c3 e3 g3] c5 d5* e5', 'pruchod'], ['klesající', '[f3 a3 c4] c5 h4* a4', 'pruchod'],
      ['dvojitý', '[c3 e3 g3] c5+e5 d5+f5* e5+g5', 'pruchod'], ['trojitý', '[c3 c4] g4+c5+e5 f4+d5+f5* e4+e5+g5', 'pruchod'],
      ['diatonický', '[g3 h3 d4] h4 c5* d5', 'pruchod'], ['chromatický', '[c3 e3 g3] c5 cis5* d5* dis5* e5', 'pruchod'],
      ['pravidelný (lehká doba)', '[d3 f3 a3] f5 e5* d5', 'pruchod'], ['nepravidelný (těžká doba)', '[f3 a3 c4] f5 | [g3 h3 d4] e5* d5', 'pruchod'],
    ]],
    ['Střídavý tón', [
      ['vrchní', '[c3 e3 g3] e5 f5* e5', 'stridavy'], ['spodní', '[g3 h3 d4] d5 c5* d5', 'stridavy'],
      ['dvojitý', '[c3 e3 g3] c5+e5 d5+f5* c5+e5', 'stridavy'], ['trojitý', '[c3 c4] g4+c5+e5 a4+d5+f5* g4+c5+e5', 'stridavy'],
      ['diatonický', '[c3 e3 g3] g4 f4* g4', 'stridavy'], ['chromatický', '[c3 e3 g3] g4 fis4* g4', 'stridavy'],
      ['pravidelný (lehká doba)', '[c3 e3 g3] g4 a4* g4', 'stridavy'], ['nepravidelný (těžká doba)', '[g3 h3 d4] g4 | [c3 e3 g3] a4* g4', 'stridavy'],
      ['volně nastupující (skokem)', '[c3 e3 g3] e5 a4* g4', 'stridavyV'], ['opuštěný (skokem)', '[c3 e3 g3] g4 a4* c5', 'stridavyO'],
    ]],
    ['Průtah', [
      ['shora', '[c3 e3 g3] c5_ | [g3 d4] c5* h4', 'prutah'], ['zdola', '[g3 d4] h4_ | [c3 e3 g3] h4* c5', 'prutah'],
      ['dvojitý', '[g2 g3] d5+f5_ | [c3 g3] d5+f5* c5+e5', 'prutah'], ['trojitý', '[f3] a4+d5+f5_ | [c3] a4+d5+f5* g4+c5+e5', 'prutah'],
      ['diatonický', '[g3 h3] d5_ | [c3 g3] d5* e5', 'prutah'], ['chromatický', '[g3 h3] dis5_ | [c3 g3] dis5* e5', 'prutah'],
      ['pravidelný (těžká doba)', '[f3 c4] f5_ | [c3 g3] f5* e5', 'prutah'], ['nepravidelný (lehká doba)', '[f3 c4] f5_ [c3 g3] f5* e5', 'prutah'],
      ['připravený', '[g3 h3] f5_ | [c3 g3] f5* e5', 'prutah'], ['volně nastupující (volný)', '[g3 h3] d5 | [c3 g3] f5* e5', 'prutahV'], ['opuštěný', '[d3 f3 a3] f5 | [g3 h3 f4] e5* c5', 'prutahO'],
    ]],
    ['Anticipace (předjímka)', [
      ['jednoduchá', '[g3 d4] h4 c5* | [c3 e3 g3] c5', 'ant'], ['vícehlasá', '[g2 g3] h4+d5 c5+e5* | [c3 g3] c5+e5', 'ant'], ['opuštěná', '[g3 d4] h4 e5* | [c3 e3 g3] c5', 'antO'],
    ]],
    ['Následný tón', [
      ['v melodii', '[c3 e3 g3] g4 c5*', 'nasl'], ['rozklad akordu', '[f3 a3 c4] c5 a4* f5*', 'nasl'],
    ]],
  ];
  const NAME = { pruchod: 'průchod', stridavy: 'střídavý tón', stridavyV: 'střídavý tón volně nastupující', stridavyO: 'střídavý tón opuštěný', prutah: 'průtah připravený', prutahV: 'průtah volný', prutahO: 'průtah opuštěný', ant: 'anticipace', antO: 'anticipace opuštěná', nasl: 'následný tón' };
  const WHY = {
    pruchod: 'krokem přijde a krokem pokračuje stejným směrem', stridavy: 'krokem se odchýlí a vrátí se', stridavyV: 'přijde skokem, rozvede se krokem', stridavyO: 'přijde krokem, odejde skokem',
    prutah: 'je připravený v předchozím akordu a rozvede se krokem', prutahV: 'nastoupí na těžké době bez přípravy a rozvede se krokem', prutahO: 'zní na těžké době, ale do rozvodu odejde skokem', ant: 'patří až do následujícího akordu, kde se zopakuje', antO: 'patří až do následujícího akordu, ale hlas z ní odskočí jinam', nasl: 'jiný tón téhož akordu, dosažený skokem',
  };
  const IX = { c: 0, d: 1, e: 2, f: 3, g: 4, a: 5, h: 6 };
  const note = s => { const m = /^([a-h])(is|es)?(\d)$/.exec(s); return T.P(IX[m[1]], m[2] === 'is' ? 1 : m[2] === 'es' ? -1 : 0, +m[3]); };
  const TR = { 0: p => p, 2: p => T.up(p, 'v2'), '-1': p => { const q = T.up(p, 'č4'); return { ...q, oct: q.oct - 1 }; }, '-3': p => T.up(p, 'm3') };
  /* text → sloupce k sazbě a události k přehrání */
  function parse(src, acc = 0) {
    const tr = TR[acc], out = []; let chord = null, tied = false; // po ligatuře se posuvka neopakuje
    src.match(/\[[^\]]*\]|\S+/g).forEach(tok => {
      if (tok[0] === '[') { chord = tok.slice(1, -1).split(' ').map(x => tr(note(x))); return; }
      if (tok === '|') { out.push({ t: 'b', s: '|' }); return; }
      const red = tok.includes('*'), tie = tok.includes('_');
      const ps = tok.replace(/[*_]/g, '').split('+').map(x => ({ ...tr(note(x)), st: 0, color: red ? 'var(--bad)' : null, ...(tied ? { acc: false } : {}) })); tied = tie;
      out.push({ t: 'n', d: 'q', ps: [...ps, ...(chord || []).map(p => ({ ...p, st: 1, hd: 'w' }))], tie, mel: ps, ch: chord }); chord = null;
    });
    return out;
  }
  const draw = (src, acc = 0, o = {}) => Staff.draw({ staves: [{ clef: 'g' }, { clef: 'f' }], key: acc, items: parse(src, acc), spacing: 3.6, fit: true, scale: 1.1, ...o });
  function play(src, acc = 0, d = 0.62) {
    Snd.stopAll(); const ns = parse(src, acc).filter(x => x.t === 'n');
    ns.forEach((x, i) => {
      if (x.ch) { let k = i + 1; while (k < ns.length && !ns[k].ch) k++; x.ch.forEach(p => Snd.note(T.midi(p), i * d, (k - i) * d + (k === ns.length ? 0.6 : 0), 0.4)); }
      if (!(i && ns[i - 1].tie)) { const len = x.tie ? 2 : 1; x.mel.forEach(p => Snd.note(T.midi(p), i * d, len * d, 0.75)); }
    });
  }
  const fig = ([nm, src]) => { const w = h('div', { class: 'qstaff' }); w.append(draw(src)); return Fig(h('div', {}, w, h('div', { class: 'row2' }, PlayBtn('Přehrát', () => play(src)))), nm); };
  function section() {
    return Sec('druhy', 'Všechny druhy podle školních příkladů',
      P_('Každý druh se dál dělí podle <b>směru</b>, <b>počtu hlasů</b> (jednoduchý, dvojitý, trojitý), <b>tónů</b> (diatonický, chromatický), <b>polohy v taktu</b> a <b>nástupu</b>. Melodický tón je červený, akord dole se drží.'),
      Tbl(['Vlastnost', 'Význam'], [
        ['<b>pravidelný</b> × <b>nepravidelný</b>', 'stojí na obvyklé × na neobvyklé době. Pro průchod a střídavý tón je obvyklá <b>lehká</b> doba, pro průtah <b>těžká</b>.'],
        ['<b>volně nastupující</b> (volný)', 'bez přípravy, střídavý tón přichází skokem'],
        ['<b>opuštěný</b>', 'místo rozvodu krokem hlas odejde skokem'],
      ]),
      ...D.flatMap(([g, list]) => [h('h3', {}, g), ...(g === 'Následný tón' ? [P_('<b>Následný tón</b> je další tón téhož akordu, na který hlas skočí, zatímco akord dál zní. Není to disonance, proto se od ostatních druhů liší.')] : g.startsWith('Anticipace') ? [P_('Předjatý tón se v následujícím akordu obvykle zopakuje ve stejném hlase. U <b>opuštěné</b> anticipace z něj hlas odskočí na jiný tón nového akordu.')] : []), h('div', { class: 'rgrid' }, ...list.map(fig))]),
      Box('def', '<p>Rozdělení na pravidelné a nepravidelné podle doby je odvozené ze školních příkladů. Ukázky jsou bez taktového označení: první nota je těžká doba, pokud za ní není taktová čára, jinak těžká doba následuje po čáře.</p>'));
  }
  const quiz = {
    id: 'h-mel-druh', title: 'Určete druh melodického tónu podrobně', desc: 'Sledujte příchod, odchod a taktovou čáru (za ní je těžká doba).',
    gen: () => {
      const k = pick(Object.keys(NAME)); const [, src] = pick(D.flatMap(([, l]) => l).filter(x => x[2] === k));
      const acc = pick([0, 2, -1]);
      return {
        html: 'Jaký druh melodického tónu je červeně?', node: (() => { const w = h('div', { class: 'qstaff' }); w.append(draw(src, acc, { scale: 1.4 })); return w; })(),
        play: () => play(src, acc), choices: makeChoices(NAME[k], Object.values(NAME), 5), answer: NAME[k], explain: `${NAME[k]}: ${WHY[k]}`,
      };
    },
  };
  return { section, quiz, D, parse, play };
})();
