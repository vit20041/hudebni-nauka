/* Díl II – Harmonie: kapitola 1 (úvod, vývoj, akordické systémy, značení) a rozbor celé věty */
'use strict';
const HU = (() => {
  const X = '̸';
  const SK = { // školní značky doškálných kvintakordů
    dur: ['T', `S${X}`, `T${X}D${X}`, 'S', 'D', `S${X}T${X}`, `D${X}`],
    aiol: ['°T', `°S${X}`, `°T${X}D${X}°`, '°S', '°D', `°S${X}T${X}°`, `°D${X}`],
    harm: ['°T', `°S${X}`, `°T${X}D${X}`, '°S', 'D', `°S${X}T${X}°`, `D${X}`],
  };
  const SCN = { dur: 'dur', aiol: 'moll aiolská (přirozená)', harm: 'moll harmonická' };
  const ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
  /* kvintakordy na stupních: noty, stupeň, akordová značka, funkce */
  function triads(acc, kind) {
    const k = T.keyByAcc(acc, kind === 'dur' ? 'dur' : 'moll');
    const sc = T.scale(T.P(k.tonic.step, k.tonic.alt, 4), kind).slice(0, 7);
    const rows = sc.map((r, i) => {
      const ps = [0, 2, 4].map(o => { const p = { ...sc[(i + o) % 7] }; while (T.dia(p) < T.dia(r) + o) p.oct++; return p; });
      const a = T.midi(ps[1]) - T.midi(ps[0]), b = T.midi(ps[2]) - T.midi(ps[0]);
      const q = a === 3 ? (b === 6 ? 'zm' : 'moll') : b === 8 ? 'zv' : 'dur';
      const nm = T.base(r.step, r.alt); const N = nm[0].toUpperCase() + nm.slice(1);
      return { ps, q, deg: q === 'moll' ? ROM[i].toLowerCase() : q === 'zm' ? ROM[i].toLowerCase() + '°' : q === 'zv' ? ROM[i] + '+' : ROM[i], sym: N + { dur: '', moll: 'm', zm: 'm⁵⁻', zv: '⁵⁺' }[q], fn: SK[kind][i] };
    });
    return { name: k.name, acc, rows };
  }
  function widget() {
    let acc = 0, kind = 'dur'; const sw = h('div', { class: 'qstaff' }); let cur;
    const kSel = h('select', { onchange: e => { acc = +e.target.value; upd(); } });
    const sSel = h('select', { onchange: e => { kind = e.target.value; fill(); upd(); } }, ...Object.entries(SCN).map(([v, l]) => h('option', { value: v }, l)));
    const fill = () => { kSel.innerHTML = ''; T.KEYS.filter(k => k.mode === (kind === 'dur' ? 'dur' : 'moll') && Math.abs(k.acc) <= 4).forEach(k => kSel.append(h('option', { value: k.acc, selected: k.acc === acc }, k.name))); };
    const upd = () => { cur = triads(acc, kind); sw.innerHTML = ''; sw.append(Staff.draw({ staves: [{ clef: 'g' }], key: acc, fit: true, minWidth: 620, scale: 1.3, spacing: 5, items: cur.rows.map(r => ({ t: 'n', d: 'w', ps: r.ps, lab: `${r.sym}\n${r.deg}\n${r.fn}` })) })); };
    fill(); upd();
    return Wid('Doškálné kvintakordy: akordová značka, stupeň, funkce', h('div', { class: 'wctl' }, h('label', {}, 'Stupnice', sSel), h('label', {}, 'Tónina', kSel), PlayBtn('Přehrát', () => { Snd.stopAll(); cur.rows.forEach((r, i) => Snd.chord(r.ps.map(T.midi), i * 0.8, 0.75)); })), sw);
  }
  /* cvičení: doškálný kvintakord → značka */
  const znacky = {
    id: 'h-znacky', title: 'Označte doškálný kvintakord', desc: 'Určete značku akordu v dané tónině.',
    options: [{ key: 'w', label: 'Značka', values: [['fn', 'funkční'], ['deg', 'stupeň'], ['sym', 'akordová']] }, { key: 's', label: 'Stupnice', values: [['dur', 'dur'], ['aiol', 'aiolská moll'], ['harm', 'harmonická moll']] }],
    gen: o => {
      const t = triads(pick([-4, -3, -2, -1, 0, 1, 2, 3, 4]), o.s), i = rnd(7), r = t.rows[i];
      return { html: `<b>${t.name}</b> (${SCN[o.s]})`, staff: { staves: [{ clef: 'g' }], key: t.acc, items: [{ t: 'n', d: 'w', ps: r.ps }], minWidth: 200 }, choices: makeChoices(r[o.w], t.rows.map(x => x[o.w]), 7), answer: r[o.w], solutionPlay: () => Snd.chord(r.ps.map(T.midi)), explain: `${r.sym} = ${r.deg} = ${r.fn}` };
    },
  };
  /* ---------- rozbor celé věty ---------- */
  const veta = (id, title, level = 9) => ({
    id, title, desc: 'Určete funkci a obrat všech akordů. Počítá se, jen když jsou správně všechny.',
    options: [{ key: 'm', label: 'Tónina', values: [['dur', 'durová'], ['moll', 'mollová'], ['mix', 'náhodně']] }, { key: 'n', label: 'Počet akordů', values: [[5, '5'], [7, '7'], [9, '9']], def: 7 }],
    gen: o => {
      const tk = H.task({ level, n: o.n, mode: o.m, accs: [-4, -3, -2, -1, 0, 1, 2, 3, 4] });
      const labs = tk.specs.map(s => H.label(s));
      const ban = tk.K.mode === 'dur' ? ['IIm6'] : ['Sp', 'Sp6', 'Dp'];
      const pool = [...new Set([...H.LEVEL[level].filter(t => !ban.includes(t)).map(t => H.label(H.spec(t, tk.K))), ...labs])];
      const q = {
        html: `<b>${tk.K.name}</b>: rozeberte celou větu.`, explain: labs.join(' – '),
        play: () => Satb.play(tk.sol), solutionPlay: () => Satb.play(tk.sol),
        custom: (host, finish) => {
          const w = h('div', { class: 'qstaff' }); let done = false;
          const put = (open, bad) => { w.innerHTML = ''; w.append(Satb.draw(tk.sol, { K: tk.K, specs: tk.specs, hideLab: open ? null : () => true, colors: bad ? tk.sol.map((_, c) => bad[c] ? Array(4).fill('var(--bad)') : null) : null, spacing: 6.4 })); };
          put(false);
          const sels = labs.map((_, c) => h('select', { 'aria-label': `${c + 1}. akord` }, h('option', { value: '' }, '–'), ...pool.map(p => h('option', { value: p }, p))));
          const btn = h('button', { class: 'btn primary', onclick: () => {
            if (done || sels.some(s => !s.value)) return;
            done = true; const bad = labs.map((l, c) => sels[c].value !== l);
            sels.forEach((s, c) => { s.disabled = true; s.style.borderColor = bad[c] ? 'var(--bad)' : 'var(--good)'; });
            put(true, bad); finish(!bad.some(Boolean));
          } }, 'Zkontrolovat');
          host.append(w, h('div', { class: 'qopts' }, ...sels.map((s, c) => h('label', { class: 'qopt' }, h('span', {}, `${c + 1}. akord`), s))), h('div', { class: 'row2' }, btn));
        },
      };
      return q;
    },
  });
  return { widget, znacky, veta, SK, triads };
})();

/* ============ II.1 Úvod do harmonie ============ */
Chapters.push({
  id: 'h-uvod', part: 2, n: 1, title: 'Úvod: co je harmonie a jak se značí', short: 'vývoj, žánry, akordické systémy, tři druhy značek',
  lead: 'Harmonie zkoumá, jak se tóny skládají do akordů a jak akordy vedou jeden k druhému.',
  quizzes: ['h-znacky', 'h-uvod-pojmy', 'h-uvod-qa'],
  render(b) {
    b.append(Sec('pojem', 'Co je harmonie',
      P_('<b>Harmonie</b> je nauka o akordech, tedy souzvucích tří a více tónů, a o zákonitostech jejich spojování. Má dva rozměry: <b>vertikálu</b> (z čeho je akord složen) a <b>horizontálu</b> (kam se hlasy pohybují, jak vzniká a uvolňuje se napětí).'),
      Tbl(['Období', 'Co se děje'], [
        ['do 9. století', '<b>jednohlas</b>, melodie v církevních modech'],
        ['9.–16. století', '<b>vícehlas a kontrapunkt</b>: souzvuky vznikají setkáním samostatných melodií'],
        ['baroko (17. – polovina 18. stol.)', '<b>generálbas</b>, dur-mollový systém a tonalita; akord se chápe jako samostatný celek'],
        ['klasicismus', 'ustálená <b>funkční harmonie</b> T – S – D'],
        ['romantismus', 'postupná <b>chromatizace</b>: do diatoniky vstupují tóny z jiných stupnic'],
        ['20. století a současnost', 'oslabení a rozpad tonality, atonalita, nová modalita; jazzová a populární harmonie'],
      ])));
    b.append(Sec('zanry', 'Harmonie podle žánrů',
      Tbl(['Oblast', 'Typické znaky'], [
        ['klasicko-romantická', 'terciová stavba, dur-moll, hierarchie funkcí, pravidla čtyřhlasu'],
        ['jazzová', 'základem je septakord; tenze 9, 11, 13, alterace, reharmonizace, akordové značky (<a href="#/j-znacky">Žánrová harmonie</a>)'],
        ['populární a rocková', 'diatonika, mody, blues; opakované postupy bez nutného rozvodu, power akordy, paralelní kvinty'],
        ['vážná hudba 20. a 21. století', 'kvartová a sekundová stavba, polytonalita (Stravinskij), atonalita a dodekafonie (Schönberg), spektralismus (Haas)'],
      ])));
    b.append(Sec('systemy', 'Akordické systémy',
      Tbl(['Systém', 'Stavba', 'Kde'], [['terciový', 'tercie nad sebou', 'klasika, jazz'], ['kvartový', 'kvarty nad sebou', 'hudba 20. století, modální jazz'], ['kvintový', 'kvinty nad sebou', 'hudba 20. století, barevné plochy'], ['sekund-septimový (klastry)', 'sousední tóny', 'disonantní plochy, barva']]),
      JX.inst([{ ps: [T.P(0, 0, 4), T.P(2, 0, 4), T.P(4, 0, 4), T.P(6, 0, 4)], lab: 'tercie' }, { ps: [T.P(1, 0, 4), T.P(4, 0, 4), T.P(0, 0, 5), T.P(3, 0, 5)], lab: 'kvarty' }, { ps: [T.P(0, 0, 4), T.P(1, 0, 4), T.P(2, 0, 4), T.P(3, 0, 4)], lab: 'klastr' }], { spacing: 10 }),
      h('div', { class: 'row2' }, PlayBtn('tercie', () => Snd.chord([60, 64, 67, 71])), PlayBtn('kvarty', () => Snd.chord([62, 67, 72, 77])), PlayBtn('klastr', () => Snd.chord([60, 62, 64, 65])))));
    b.append(Sec('znaceni', 'Tři způsoby značení',
      P_('Stejný akord se dá zapsat třemi způsoby: <b>akordovou značkou</b> (základní tón a druh), <b>římskou číslicí</b> (velká = dur, malá = moll, ° = zmenšený, + = zvětšený) a <b>funkční značkou</b> (úloha v tónině).'),
      HU.widget(),
      h('ul', { class: 'rie' },
        h('li', { html: 'Názvy funkcí jsou v dur i moll stejné. Kolečko ukazuje <b>mollovou</b> funkci: °T, °S, °D.' }),
        h('li', { html: 'U dvojitých značek patří kolečko vlevo k první a vpravo ke druhé funkci. VI. stupeň moll (°S̸T̸°) leží mezi mollovou subdominantou a mollovou tónikou.' }),
        h('li', { html: 'V <b>harmonické</b> moll je dominanta durová, proto se D a D̸ píšou bez kolečka. Citlivý tón v ní má náhodnou posuvku.' })),
      Box('def', '<p class="rie">Výklad koleček u dvojitých značek a v harmonické moll je odvozený ze školního diagramu pro aiolskou moll. Riemannovy značky (Sp, Dp, Tp, t, s) zapnete v <a href="#/nastaveni">Nastavení</a>.</p>'),
      Box('pozor', '<p>Rozlišujte <b>basový tón</b> (nejníže znějící) a <b>základní tón</b> (prima akordu, určuje jeho funkci). V akordu e – g – c je basový tón e, ale základní tón c.</p>')));
    b.append(Sec('cviceni', 'Cvičení', Ex(HU.znacky),
      Ex(JX.terms('h-uvod-pojmy', 'Pojmy', [['základní tón', 'prima akordu, určuje jeho funkci'], ['basový tón', 'nejníže znějící tón'], ['doškálný akord', 'akord jen z tónů dané stupnice'], ['neúplná subdominanta', 'kvintakord II. stupně'], ['tónikodominanta', 'kvintakord III. stupně'], ['subtónika', 'kvintakord VI. stupně'], ['neúplná dominanta', 'kvintakord VII. stupně'], ['klastr', 'souzvuk sousedních tónů']])),
      Ex(JX.qa('h-uvod-qa', 'Vývoj a druhy harmonie', [['Ve kterém období vznikl generálbas?', 'v baroku', ['v gotice', 've vrcholném romantismu', 've 20. století']], ['Co je pro romantickou harmonii typické?', 'postupná chromatizace', ['jednohlas', 'dodekafonie', 'organum']], ['Základní akord jazzové harmonie?', 'septakord', ['power akord', 'kvintakord bez tercie', 'klastr']], ['S kým se spojuje dodekafonie?', 'Arnold Schönberg', ['Georg Friedrich Haas', 'Claude Debussy', 'Scott Joplin']], ['S kým se spojuje spektralismus?', 'Georg Friedrich Haas', ['Johann Sebastian Bach', 'Arnold Schönberg', 'Charlie Parker']], ['Jak vznikaly souzvuky v rané polyfonii?', 'setkáním samostatných melodií', ['vrstvením kvart', 'podle akordových značek', 'z číslovaného basu']], ['Co v římských číslicích znamená malé písmo?', 'mollový akord', ['obrat', 'durový akord', 'septakord']]]))));
  }
});
