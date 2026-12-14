/* Harmonie – rozšíření kapitol: další oddíly, ukázky a cvičení.
   Oddíly se vkládají do hotových kapitol před oddíl Cvičení, nová cvičení na jeho konec.
   Texty Základ / Do hloubky jsou v v2b.js (klíčem je id oddílu). */
'use strict';
const HR = (() => {
  /* --- pomůcky --- */
  const STEP = { c: 0, d: 1, e: 2, f: 3, g: 4, a: 5, h: 6, b: 6 };
  // 'fis4' = fis¹, 'c3' = malé c, 'G2' = velké G (číslo = oktáva jako v T.P)
  const N = s => { const m = /^([a-hA-H])(is|es|s)?(\d)$/.exec(s); const l = m[1].toLowerCase(); let alt = m[2] === 'is' ? 1 : m[2] ? -1 : 0; if (l === 'b') alt = -1; return T.P(STEP[l], alt, +m[3]); };
  const V = s => s.split(' ').map(N); // 'S A T B'
  /* ukázka s pevně zapsanými hlasy; specs = značky (popisky lze přepsat) */
  function fixed(cols, toks, acc, mode, cap, o = {}) {
    const K = H.key(acc, mode);
    const specs = toks.map((t, i) => H.spec(t, K, o.lab && o.lab[i] ? { lab: o.lab[i] } : {}));
    const sol = cols.map(V);
    const w = h('div', { class: 'qstaff' }); w.append(Satb.draw(sol, { K, specs, scale: 1.2, minWidth: o.minWidth || 240, colors: o.colors }));
    let note = null;
    if (o.check) {
      const res = H.check(sol, specs, K).filter(r => r.pair);
      note = h('p', { class: 'hint spojy' }, res.length ? 'Kontrola: ' + [...new Set(res.map(r => r.msg))].join('; ') : 'Kontrola: bez chyb');
    }
    return Fig(h('div', {}, w, note, h('div', { class: 'row2' }, PlayBtn('Přehrát', () => Satb.play(sol, 1.0)))), cap);
  }
  const red = ['var(--bad)', 'var(--bad)', 'var(--bad)', 'var(--bad)'];
  const keyPool = HX.keyPool;
  const semi = (a, b) => ((T.midi(T.P(b.step, b.alt, 4)) - T.midi(T.P(a.step, a.alt, 4))) % 12 + 12) % 12;
  const nm = t => T.base(t.step, t.alt);
  /* druh kvintakordu na stupni d tóniny K */
  function triad(K, d) {
    const r = K.sc[d], t = K.sc[(d + 2) % 7], q = K.sc[(d + 4) % 7];
    const a = semi(r, t), b = semi(r, q);
    const kind = a === 4 && b === 7 ? 'durový' : a === 3 && b === 7 ? 'mollový' : a === 3 && b === 6 ? 'zmenšený' : a === 4 && b === 8 ? 'zvětšený' : '?';
    return { tones: [r, t, q], kind };
  }
  const ROM = ['I.', 'II.', 'III.', 'IV.', 'V.', 'VI.', 'VII.'];

  /* --- cvičení --- */
  const Q = {};
  Q.stupen = {
    id: 'h-stupen-druh', title: 'Kvintakord na stupni', desc: 'Jaký kvintakord stojí na daném stupni tóniny? V moll se počítá s harmonickou moll.',
    options: [{ key: 'mode', label: 'Tónina', values: [['dur', 'durová'], ['moll', 'mollová (harmonická)'], ['mix', 'náhodně']] }],
    gen: o => {
      const mode = o.mode === 'mix' ? pick(['dur', 'moll']) : (o.mode || 'dur');
      const K = H.key(pick(keyPool(mode, 4)), mode), d = rnd(7), tr = triad(K, d);
      return { html: `<b>${K.name}</b>: jaký kvintakord je na <b>${ROM[d]} stupni</b>?`, choices: ['durový', 'mollový', 'zmenšený', 'zvětšený'], answer: tr.kind,
        play: () => { let last = -1; Snd.chord(tr.tones.map(x => { let m = T.midi(T.P(x.step, x.alt, 4)); while (m <= last) m += 12; last = m; return m; }), 0, 1.4); },
        explain: `${tr.tones.map(nm).join(' – ')}: ${tr.kind}` };
    }
  };
  /* druh pohybu dvou hlasů */
  const POH = ['přímý', 'paralelní', 'protipohyb', 'boční'];
  Q.pohyb = {
    id: 'h-pohyb', title: 'Určete druh pohybu', desc: 'Dva hlasy jsou zvýrazněné. Jak se k sobě pohybují?',
    gen: () => {
      for (let k = 0; k < 300; k++) {
        const K = H.key(pick(keyPool('dur', 3)), 'dur');
        const pr = pick([['T', 'S'], ['T', 'D'], ['S', 'D'], ['D', 'T'], ['S', 'T'], ['T', 'Tp'], ['Sp', 'D']]);
        const sa = H.spec(pr[0], K), sb = H.spec(pr[1], K);
        const va = pick(H.voicings(sa, K)), vb = pick(H.voicings(sb, K, {}, sa)); if (!va || !vb) continue;
        const i = rnd(3), j = i + 1 + rnd(3 - i);
        const X = va.v, Y = vb.v, di = T.midi(Y[i]) - T.midi(X[i]), dj = T.midi(Y[j]) - T.midi(X[j]);
        if (!di && !dj) continue;
        let ans;
        if (!di || !dj) ans = 'boční';
        else if (Math.sign(di) !== Math.sign(dj)) ans = 'protipohyb';
        else ans = T.interval(X[j], X[i]).abbr === T.interval(Y[j], Y[i]).abbr ? 'paralelní' : 'přímý';
        const want = pick(POH); if (ans !== want && Math.random() < 0.7) continue;
        const cols = [X, Y], colors = cols.map(() => [0, 1, 2, 3].map(v => v === i || v === j ? 'var(--accent)' : null));
        const w = h('div', { class: 'qstaff' }); w.append(Satb.draw(cols, { K, specs: [sa, sb], scale: 1.3, minWidth: 260, colors }));
        return { html: `<b>${K.name}</b>: jaký je pohyb mezi hlasy <b>${H.VNAME[i]}</b> a <b>${H.VNAME[j]}</b>?`, node: w, choices: POH, answer: ans, solutionPlay: () => Satb.play(cols),
          explain: `${H.VNAME[i]} ${di ? (di > 0 ? 'stoupá' : 'klesá') : 'stojí'}, ${H.VNAME[j]} ${dj ? (dj > 0 ? 'stoupá' : 'klesá') : 'stojí'}${ans === 'paralelní' ? ' a interval mezi nimi zůstal stejný' : ''}` };
      }
    }
  };
  /* zdvojený tón */
  Q.zdvoj = {
    id: 'h-zdvoj', title: 'Který tón je zdvojený?', desc: 'Určete, který tón akordu zní ve dvou hlasech.',
    options: [{ key: 'tv', label: 'Akordy', values: [['zak', 'kvintakordy v základním tvaru'], ['obr', 'i obraty']] }],
    gen: o => {
      for (let k = 0; k < 300; k++) {
        const K = H.key(pick(keyPool('dur', 3)), 'dur');
        const s = H.spec(pick(o.tv === 'obr' ? ['T', 'S', 'D', 'Tp', 'Sp', 'T6', 'S6', 'D6', 'K64'] : ['T', 'S', 'D', 'Tp', 'Sp']), K);
        const all = H.voicings(s, K); const vs = all.filter(x => x.cost > 0).concat(all.filter(x => !x.cost).slice(0, 20));
        const v = pick(vs); if (!v) continue;
        const roles = v.v.map(p => s.tn.find(t => H.same(t, p)).role);
        const dbl = ['1', '3', '5'].find(r => roles.filter(x => x === r).length > 1); if (!dbl) continue;
        const ans = { 1: 'základní tón', 3: 'tercie', 5: 'kvinta' }[dbl];
        const w = h('div', { class: 'qstaff' }); w.append(Satb.draw([v.v], { K, specs: [s], scale: 1.4, minWidth: 200 }));
        return { html: `<b>${K.name}</b>, akord ${H.label(s)}: který tón je zdvojený?`, node: w, choices: ['základní tón', 'tercie', 'kvinta'], answer: ans, solutionPlay: () => Satb.play([v.v]),
          explain: `${v.v.map(p => T.name(p)).join(' – ')}: dvakrát zní ${nm(s.tn.find(t => t.role === dbl))} (${ans})` };
      }
    }
  };
  /* které hlavní funkce obsahují tón */
  Q.tonFn = {
    id: 'h-ton-fn', title: 'Které funkce obsahují tón?', desc: 'Než podložíte melodii akordem, musíte vědět, ve kterých hlavních funkcích tón je.',
    options: [{ key: 'mode', label: 'Tónina', values: [['dur', 'durová'], ['moll', 'mollová'], ['mix', 'náhodně']] }],
    gen: o => {
      const mode = o.mode === 'mix' ? pick(['dur', 'moll']) : (o.mode || 'dur');
      const K = H.key(pick(keyPool(mode, 4)), mode), d = rnd(7), t = K.sc[d];
      const fns = ['T', 'S', 'D'].filter(f => H.spec(f, K).tn.some(x => H.same(x, t))).map(f => H.label(H.spec(f, K)));
      const ans = fns.join(' a ');
      const pool = ['T', 'S', 'D'].map(f => H.label(H.spec(f, K))); const [a, b, c] = pool;
      return { html: `<b>${K.name}</b>: které hlavní funkce obsahují tón <b>${nm(t)}</b> (${ROM[d]} stupeň)?`, choices: [a, b, c, `${a} a ${b}`, `${a} a ${c}`, `${b} a ${c}`].filter((x, i, s) => s.indexOf(x) === i), answer: ans,
        play: () => Snd.note(T.midi(T.P(t.step, t.alt, 4)), 0, 1), explain: `${nm(t)} je v ${fns.join(' a ')}` };
    }
  };
  /* druh závěru */
  const ZAV = [['autentický', ['S', 'D', 'T']], ['plagální', ['D', 'T', 'S', 'T']], ['poloviční', ['T', 'S', 'D']], ['klamný', ['S', 'D', 'Tp']]];
  Q.zaver = {
    id: 'h-zaver', title: 'Určete druh závěru', desc: 'Poslechněte si krátký průběh a určete, jakým závěrem končí.',
    options: [{ key: 'mode', label: 'Tónina', values: [['dur', 'durová'], ['moll', 'mollová'], ['mix', 'náhodně']] }],
    gen: o => {
      const mode = o.mode === 'mix' ? pick(['dur', 'moll']) : (o.mode || 'dur');
      const [ans, tail] = pick(ZAV);
      const toks = ['T', ...tail];
      const tk = H.task({ toks, mode, accs: keyPool(mode, 3) });
      return { html: `Jaký závěr zazněl? <span class="mut">(${tk.K.name})</span>`, play: () => Satb.play(tk.sol, 1.0), choices: ZAV.map(z => z[0]), answer: ans,
        explain: `${ans} závěr: ${tk.specs.map(s => H.label(s)).join(' – ')}` };
    }
  };
  /* příbuznost tónin */
  Q.pribuz = {
    id: 'h-pribuz', title: 'Příbuznost tónin', desc: 'V kolikátém stupni jsou tóniny příbuzné? (Počítá se podle předznamenání, 1. stupeň = liší se nejvýš o jedno.)',
    gen: () => {
      const A = pick(T.KEYS.filter(k => Math.abs(k.acc) <= 3));
      const d = pick([0, 1, 1, 2, 3]);
      const B = pick(T.KEYS.filter(k => Math.abs(k.acc - A.acc) === d && Math.abs(k.acc) <= 6 && k.name !== A.name)); if (!B) return Q.pribuz.gen();
      const ans = d <= 1 ? '1. stupeň' : d + '. stupeň';
      return { html: `<b>${A.name}</b> a <b>${B.name}</b>: v kolikátém stupni jsou příbuzné?`, choices: ['1. stupeň', '2. stupeň', '3. stupeň'], answer: ans,
        explain: `předznamenání ${A.acc} a ${B.acc}: liší se o ${d}${d === 0 ? ' (paralelní tóniny)' : ''}` };
    }
  };

  /* --- oddíly --- */
  const S = {};
  S['h-uvod'] = () => {
    const rows = mode => { const K = H.key(0, mode === 'dur' ? 'dur' : 'moll'); return [0, 1, 2, 3, 4, 5, 6].map(d => { const t = triad(K, d); return [ROM[d], t.tones.map(nm).join(' – '), t.kind]; }); };
    const KD = H.key(0, 'dur'), KM = H.key(0, 'moll');
    const playAll = K => () => [0, 1, 2, 3, 4, 5, 6].forEach(d => { const t = triad(K, d); let last = -1; Snd.chord(t.tones.map(x => { let m = T.midi(T.P(x.step, x.alt, 4)); while (m <= last) m += 12; last = m; return m; }), d * 0.8, 0.75); });
    return [Sec('stupne', 'Kvintakordy na stupních dur a moll',
      P_('Na každém stupni stupnice stojí kvintakord z tónů téže stupnice.'),
      h('div', { class: 'rgrid' },
        h('div', {}, Tbl(['Stupeň', 'C dur', 'Druh'], rows('dur')), h('div', { class: 'row2' }, PlayBtn('Přehrát C dur', playAll(KD)))),
        h('div', {}, Tbl(['Stupeň', 'a moll (harmonická)', 'Druh'], rows('moll')), h('div', { class: 'row2' }, PlayBtn('Přehrát a moll', playAll(KM))))))];
  };
  S['h-sazba'] = () => [
    Sec('pohyb', 'Druhy pohybu hlasů',
      P_('Dva hlasy se mohou pohybovat stejným směrem, opačným směrem, nebo jeden stojí.'),
      Tbl(['Pohyb', 'Co dělají hlasy', 'Hodnocení'], [
        ['<b>přímý</b>', 'oba stejným směrem, interval mezi nimi se mění', 'běžný; do čisté kvinty nebo oktávy pozor na skryté paralely'],
        ['<b>paralelní (souběžný)</b>', 'oba stejným směrem a interval zůstává stejný', 'v terciích a sextách výborný, v čistých kvintách, oktávách a primách chyba'],
        ['<b>protipohyb</b>', 'opačnými směry', 'nejlepší, hlasy jsou nejsamostatnější'],
        ['<b>boční</b>', 'jeden hlas stojí, druhý se hýbe', 'dobrý, typický pro ležící společný tón'],
      ]),
      h('div', { class: 'rgrid' },
        fixed(['e5 g4 c4 c3', 'f5 a4 c4 f3'], ['T', 'S'], 0, 'dur', 'soprán a bas: přímý pohyb (oba stoupají); tenor leží na společném tónu c'),
        fixed(['c5 g4 e4 c3', 'h4 g4 d4 G2'], ['T', 'D'], 0, 'dur', 'soprán a bas: přímý pohyb dolů; alt stojí, s basem tvoří boční pohyb'),
        fixed(['c5 a4 f4 f3', 'h4 g4 d4 g3'], ['S', 'D'], 0, 'dur', 'protipohyb: bas stoupá, všechny horní hlasy klesají'))),
    Sec('paralely', 'Paralelní a skryté kvinty a oktávy',
      P_('Dva hlasy nesmějí jít z čisté kvinty do čisté kvinty ani z oktávy do oktávy.'),
      h('div', { class: 'rgrid' },
        fixed(['a4 f4 c4 f3', 'h4 g4 d4 g3'], ['S', 'D'], 0, 'dur', 'chyba: všechny hlasy stoupají s basem, tenor a bas jdou v paralelních kvintách, alt a bas v oktávách', { check: true, colors: [red, red] }),
        fixed(['c5 a4 f4 f3', 'h4 g4 d4 g3'], ['S', 'D'], 0, 'dur', 'správně: horní hlasy jdou proti basu', { check: true }),
        fixed(['e5 g4 c4 c3', 'g5 h4 d4 g3'], ['T', 'D'], 0, 'dur', 'skrytá oktáva: soprán a bas jdou přímým pohybem do oktávy a soprán skáče; kontrola dá upozornění', { check: true })),
      Tbl(['Případ', 'Hodnocení'], [
        ['paralelní čisté kvinty, oktávy a primy (i mezi středními hlasy)', '<span class="e">chyba</span>'],
        ['protipohybem z kvinty do kvinty nebo z oktávy do oktávy (antiparalely)', '<span class="e">chyba</span> ve cvičeních'],
        ['skryté kvinty a oktávy mezi sopránem a basem, soprán jde skokem', '<span class="w">upozornění</span>, ve cvičeních se jim vyhněte'],
        ['skryté kvinty a oktávy, soprán jde krokem (zvlášť D → T, S → T)', 'dovoleno'],
        ['skryté paralely mezi středními hlasy', 'dovoleno'],
        ['zmenšená kvinta → čistá kvinta', 'jen ve středních hlasech, jinak nevhodné'],
        ['čistá kvinta → zmenšená kvinta', 'dovoleno, pokud se zmenšená kvinta správně rozvede'],
        ['tytéž dvě kvinty na opakovaném akordu (hlasy si vymění tóny)', 'dovoleno, nejde o paralelu'],
      ])),
    Sec('zdvojeni', 'Zdvojování: přehled',
      Tbl(['Akord', 'Zdvojuje se', 'Nezdvojuje se'], [
        ['kvintakord v základním tvaru', 'základní tón; méně často kvinta', 'tercie (výjimky: Tp po dominantě, VII. stupeň, mollové kvintakordy)'],
        ['durový sextakord', 'základní tón nebo kvinta', 'tercie, tedy tón v basu'],
        ['mollový sextakord', 'tercie (tón v basu) i ostatní', '–'],
        ['sextakord VII. stupně', 'tercie (tón v basu)', 'základní tón, protože je to citlivý tón'],
        ['kvartsextakord', 'kvinta (tón v basu)', 'ostatní tóny'],
        ['dominantní septakord', 'úplný bez zdvojení; neúplný: základní tón, kvinta se vynechá', 'citlivý tón, septima'],
        ['neapolský sextakord', 'tercie (tón v basu)', 'snížený základní tón'],
        ['akordy s alterovaným tónem', 'jiný než alterovaný tón', 'alterovaný tón'],
      ]),
      Box('tip', '<p>Obecné pravidlo: <b>nezdvojujte tón, který má předepsaný směr</b> (citlivý tón, septimu, alterovaný tón). Oba hlasy by musely jít stejně a vznikly by paralelní oktávy.</p>')),
  ];
  S['h-funkce'] = () => {
    const KD = H.key(0, 'dur');
    const rows = KD.sc.map((t, d) => [ROM[d], nm(t), ['T', 'S', 'D'].filter(f => H.spec(f, KD).tn.some(x => H.same(x, t))).join(', ')]);
    return [
      Sec('tonfn', 'Tón melodie a jeho funkce',
        P_('Každý tón stupnice obsahuje aspoň jedna hlavní funkce, některé dvě.'),
        Tbl(['Stupeň', 'Tón v C dur', 'Hlavní funkce, které ho obsahují'], rows),
        Box('tip', '<p>I. a V. stupeň mají na výběr ze dvou funkcí, ostatní jen z jedné. Tóny II. a VII. stupně vedou k dominantě, IV. a VI. k subdominantě.</p>')),
      Sec('okruh', 'Funkční okruh: proč T – S – D – T',
        HX.demo(['T', 'S', 'D', 'T'], 0, 'dur', 'Funkční okruh: klid – odklon – napětí – návrat', { spoj: 'prisny' }),
        HX.demo(['T', 'D', 'S', 'T'], 0, 'dur', 'Retrogrese D → S: zní neukončeně, ve cvičeních se jí vyhněte', {})),
      Sec('zavery', 'Závěry ve stavbě hudební věty',
        Tbl(['Závěr', 'Podmínky', 'Kde stojí'], [
          ['autentický dokonalý', 'D – T v základních tvarech, v sopránu tónika, T na těžké době', 'konec věty a skladby'],
          ['autentický nedokonalý', 'D – T, ale v sopránu tercie nebo kvinta tóniky, nebo obrat', 'konec předvětí, uvnitř věty'],
          ['poloviční', 'věta končí na dominantě (popřípadě na subdominantě)', 'konec předvětí periody'],
          ['plagální', 'S – T, často jako „amen“ po autentickém závěru', 'konec chorálu, doplněk závěru'],
          ['klamný', 'D – Tp místo D – T', 'před konečnou kadencí, prodlouží větu'],
        ]),
        h('div', { class: 'rgrid' },
          HX.demo(['T', 'S', 'D', 'T'], 0, 'dur', 'dokonalý autentický závěr: v sopránu tónika', { fix: [{}, {}, {}, { 0: T.P(0, 0, 5) }], minWidth: 260 }),
          HX.demo(['T', 'S', 'D', 'T'], 0, 'dur', 'nedokonalý autentický závěr: v sopránu tercie tóniky', { fix: [{}, {}, {}, { 0: T.P(2, 0, 5) }], minWidth: 260 }),
          HX.demo(['T', 'S', 'D', 'T', 'S', 'T'], 0, 'dur', 'autentický závěr a za ním plagální „amen“', { minWidth: 300 }))),
    ];
  };
  S['h-obraty'] = () => [
    Sec('sextspoj', 'Sextakordy ve spojích',
      h('div', { class: 'rgrid' },
        HX.demo(['T', 'S6', 'D', 'T'], 0, 'dur', 'S⁶ před dominantou: bas c – a – g – c jde krokem', { minWidth: 260 }),
        HX.demo(['T', 'D6', 'T'], 0, 'dur', 'D⁶: citlivý tón v basu stoupá do tóniky', { minWidth: 220 }),
        HX.demo(['T', 'T6', 'S', 'D', 'T'], 0, 'dur', 'T – T⁶: na téže funkci se změní poloha a bas se rozhýbe', { minWidth: 280 })),
      Tbl(['Spoj', 'Na co dát pozor'], [
        ['T – T⁶, S – S⁶', 'opakovaná funkce: hlasy se mohou přeskupit, vhodná změna polohy'],
        ['S⁶ – D', 'bas krokem dolů, horní hlasy protipohybem; ve sextakordu nezdvojovat basovou tercii'],
        ['D⁶ – T', 'bas (citlivý tón) jde o půltón nahoru, citlivý tón se nezdvojuje'],
        ['T⁶ – S, T⁶ – D', 'bas skáče nebo jde krokem; hlídat skryté oktávy s basem'],
      ])),
    Sec('k64prehled', 'Čtyři druhy kvartsextakordu',
      Tbl(['Druh', 'Doba', 'Bas', 'Příklad v C dur'], [
        ['kadenční', 'těžká', 'V. stupeň, dál leží v dominantě', 'K⁶₄ – D: g – g'],
        ['průchodný', 'lehká', 'krokem mezi dvěma tvary téže funkce', 'T – D⁶₄ – T⁶: c – d – e'],
        ['střídavý (prodlevový)', 'lehká', 'leží', 'T – S⁶₄ – T: c – c – c'],
        ['následný', 'lehká', 'skočí ze základního tónu na kvintu, akord trvá', 'T – T⁶₄: c – g'],
      ]),
      h('div', { class: 'rgrid' },
        HX.demo(['S', 'K64', 'D', 'T'], 0, 'dur', 'kadenční: sexta a kvarta nad basem klesají do kvinty a tercie dominanty', { minWidth: 260 }),
        HX.demo(['T', 'pD64', 'T6'], 0, 'dur', 'průchodný: bas c – d – e', { minWidth: 220 }),
        HX.demo(['T', 'nS64', 'T'], 0, 'dur', 'střídavý: bas leží, dva hlasy se nadzvednou', { minWidth: 220 }))),
  ];
  S['h-d7'] = () => [
    Sec('zavedeni', 'Zavedení septimy',
      h('div', { class: 'rgrid' },
        HX.demo(['S', 'D7', 'T'], 0, 'dur', 'septima f leží ze subdominanty (připravená septima)', { spoj: 'prisny', minWidth: 240 }),
        HX.demo(['T', 'D7', 'T'], 0, 'dur', 'septima přichází krokem', { minWidth: 240 }),
        fixed(['c5 g4 e4 c3', 'h4 g4 d4 G2', 'h4 f4 d4 G2', 'c5 e4 c4 C3'], ['T', 'D', 'D7', 'T'], 0, 'dur', 'průchodná septima: alt jde g – f – e nad ležící dominantou', { minWidth: 280 }))),
    Sec('rozvody7', 'Rozvody dominantního septakordu: přehled',
      Tbl(['Akord', 'V basu', 'Rozvod', 'Tónika'], [
        ['D⁷ úplný', 'základní tón', 'bas skáče na tóniku', 'neúplná: ztrojený základní tón, bez kvinty'],
        ['D⁷ neúplný (bez kvinty)', 'základní tón', 'bas skáče na tóniku', 'úplná'],
        ['D⁶₅', 'citlivý tón', 'bas o půltón nahoru', 'T úplná'],
        ['D⁴₃', 'kvinta', 'bas krokem dolů, nebo nahoru', 'T, popřípadě T⁶ (septima smí stoupnout)'],
        ['D²', 'septima', 'bas o stupeň dolů', 'T⁶'],
        ['D⁷ → Tp', 'základní tón', 'klamný spoj: bas stoupá o sekundu', 'Tp se zdvojenou tercií'],
      ]),
      h('div', { class: 'rgrid' },
        HX.demo(['D7', 'Tp'], 0, 'dur', 'D⁷ → Tp: citlivý tón nahoru, septima dolů, tercie a se zdvojí', { minWidth: 220 }),
        HX.demo(['D7', 'T'], 0, 'moll', 'v moll: citlivý tón gis je psaný náhodnou posuvkou', { minWidth: 220 }))),
    Sec('vedl7', 'Další septakordy',
      Tbl(['Septakord', 'V C dur', 'Druh', 'Užití'], [
        ['II. stupně (Sp⁷)', 'd – f – a – c', 'malý mollový', 'nejčastější vedlejší septakord, před dominantou nebo K⁶₄, hlavně jako Sp⁶₅ s basem f'],
        ['VII. stupně', 'h – d – f – a', 'malý zmenšený (polozmenšený)', 'dominanta bez základního tónu, vede do tóniky'],
        ['IV. stupně', 'f – a – c – e', 'velký', 've sekvencích, septima se rozvádí dolů'],
        ['zvýšeného VII. stupně moll', 'gis – h – d – f (a moll)', 'zmenšený', 'viz kapitola Alterace'],
      ])),
  ];
  S['h-vedlejsi'] = () => [
    Sec('pouziti', 'Kde se vedlejší funkce používají',
      h('div', { class: 'rgrid' },
        HX.demo(['T', 'Sp', 'D', 'T'], 0, 'dur', 'Sp místo S: nejběžnější akord před dominantou', { minWidth: 260 }),
        HX.demo(['T', 'Tp', 'S', 'D', 'T'], 0, 'dur', 'Tp jako most mezi T a S (bas c – a – f jde po terciích dolů)', { minWidth: 280 }),
        HX.demo(['T', 'Sp6', 'D7', 'T'], 0, 'dur', 'Sp⁶ (bas f) před D⁷', { minWidth: 260 })),
      Tbl(['Akord', 'Zastupuje', 'Typický spoj', 'Zdvojení'], [
        ['Tp (VI.)', 'T, nebo S', 'D → Tp (klamný), T → Tp → S', 'základní tón; po D tercie'],
        ['Sp (II.)', 'S', 'Sp → D, Sp → K⁶₄', 'základní tón, v Sp⁶ basová tercie'],
        ['Dp (III.)', 'D, nebo T', 'T → Dp → Tp, ve sekvencích', 'základní tón'],
        ['VII. stupeň', 'D bez základního tónu', 'VII⁶ → T', 'tercie, nikdy citlivý tón'],
      ])),
  ];
  S['h-moll'] = () => {
    const pic = fixed(['h4 e4 gis3 E3', 'cis5 e4 a3 A2'], ['D', 'T'], 0, 'moll', 'Pikardská tercie: skladba v a moll končí durovou tónikou A dur', { lab: [null, 'T (dur)'] });
    return [
      Sec('stupnice', 'Tři mollové stupnice v harmonii',
        Tbl(['Stupnice', 'VI. a VII. stupeň v a moll', 'Co z ní harmonie bere'], [
          ['aiolská (přirozená)', 'f, g', 'mollová dominanta °D (e – g – h) bez citlivého tónu; modální a lidová hudba'],
          ['harmonická', 'f, gis', 'durová dominanta a D⁷ s citlivým tónem gis; zmenšený septakord gis – h – d – f'],
          ['melodická (vzestupná)', 'fis, gis', 'vzestupné melodické postupy bez zvětšené sekundy; durová subdominanta d – fis – a'],
        ]),
        h('div', { class: 'rgrid' },
          HX.demo(['T', 'S', 'D7', 'T'], 0, 'moll', 'a moll: °T – °S – D⁷ – °T', { minWidth: 260 }),
          HX.demo(['T', 'Tp', 'S', 'D', 'T'], 0, 'moll', 'a moll s VI. stupněm (F dur)', { minWidth: 280 }),
          HX.demo(['T', 'IIm6', 'K64', 'D7', 'T'], 0, 'moll', 'zmenšený sextakord II. stupně před kadencí', { minWidth: 280 }))),
      Sec('pikardska', 'Pikardská tercie', pic),
    ];
  };
  S['h-modulace'] = () => [
    Sec('pribuznost', 'Příbuznost tónin',
      Tbl(['Stupeň příbuznosti', 'Pro C dur', 'Jak se pozná'], [
        ['paralelní', 'a moll', 'stejné předznamenání'],
        ['1. stupeň', 'G dur, F dur, e moll, d moll', 'předznamenání se liší o jedno; do 1. stupně se počítá i paralelní tónina'],
        ['2. stupeň', 'D dur, B dur, h moll, g moll', 'o dvě posuvky'],
        ['3. stupeň a vzdálenější', 'A dur, Es dur, fis moll, c moll…', 'o tři a více; stejnojmenná c moll je vzdálená, i když zní příbuzně'],
      ]),
      Box('tip', '<p>Tóniky všech tónin příbuzných v 1. stupni jsou kvintakordy výchozí tóniny (v C dur: F, G, a, e, d). Proto se do nich dá modulovat přes společný akord.</p>')),
    Sec('vyboceni', 'Vybočení a modulace',
      Tbl(['', 'Vybočení', 'Modulace'], [
        ['co se stane', 'krátké zdůraznění jiného stupně vedlejší dominantou', 'nová tónina se ustálí'],
        ['potvrzení kadencí', 'ne, hned se pokračuje ve výchozí tónině', 'ano, úplnou kadencí v nové tónině'],
        ['příklad v C dur', 'T – (D⁷) – S – D – T', 'T – S – D – T = S v G dur – D⁷ – T (G dur)'],
      ])),
  ];
  S['h-alterace'] = () => [
    Sec('prehledalt', 'Alterované akordy: přehled',
      Tbl(['Akord', 'Tóny (C dur / c moll)', 'Funkce', 'Rozvod'], [
        ['mollová subdominanta °S v dur', 'f – as – c', 'S', 'as klesá do g'],
        ['neapolský sextakord N⁶', 'f – as – des', 'S', 'des klesá k h (nebo přes c)'],
        ['zmenšený septakord', 'h – d – f – as', 'D (D̸⁹)', 'h nahoru, as a f dolů'],
        ['italský sextakord', 'as – c – fis', 'S → D', 'as dolů, fis nahoru do g'],
        ['francouzský sextakord', 'as – c – d – fis', 'S → D', 'jako italský, d leží'],
        ['německý sextakord', 'as – c – es – fis', 'S → D', 'přes K⁶₄, jinak paralelní kvinty'],
        ['D se zvýšenou kvintou', 'g – h – dis (– f)', 'D', 'dis nahoru do e'],
        ['D⁷ se sníženou kvintou', 'g – h – des – f', 'D', 'des dolů do c'],
        ['dvojitá dominanta se sníženou kvintou', 'd – fis – as – c', 'DD', 'as dolů, fis nahoru do g'],
      ])),
  ];
  S['h-melodicke'] = () => [
    Sec('vsazbe', 'Melodické tóny ve čtyřhlasu',
      Tbl(['Pravidlo', 'Proč'], [
        ['paralelní kvinty a oktávy se nesmějí zakrýt melodickým tónem', 'po odstranění ozdob musí být sazba správná'],
        ['tón, do kterého se průtah rozvádí, nemá současně znít v jiném horním hlase (kromě basu)', 'rozvod by se ztratil a vznikly by oktávy'],
        ['průtah se připravuje ve stejném hlase a rozvádí krokem, většinou dolů', 'tři fáze: příprava, průtah, rozvod'],
        ['průchody ve dvou hlasech současně jdou v terciích nebo sextách', 'paralelní tercie a sexty nevadí'],
        ['citlivý tón a septima se i přes melodické tóny rozvádějí správně', 'ozdoba rozvod jen oddálí'],
      ])),
  ];
  S['h-melodie'] = () => {
    const sop = ['e5', 'd5', 'c5', 'f5', 'e5', 'd5', 'c5'].map(N);
    return [Sec('priklad', 'Řešený příklad',
      Tbl(['Tón', 'e²', 'd²', 'c²', 'f²', 'e²', 'd²', 'c²'], [
        ['funkce, které ho obsahují', 'T', 'D', 'T, S', 'S', 'T', 'D', 'T, S'],
        ['zvolená funkce', 'T', 'D', 'T', 'S', 'T', 'D', 'T'],
      ]),
      HX.demo(['T', 'D', 'T', 'S', 'T', 'D', 'T'], 0, 'dur', 'Melodie e – d – c – f – e – d – c harmonizovaná hlavními funkcemi.', { fix: sop.map(p => ({ 0: p })), minWidth: 380 }),
      HX.demo(['T', 'D', 'Tp', 'Sp', 'T', 'D7', 'T'], 0, 'dur', 'Tatáž melodie s vedlejšími funkcemi a D⁷: pestřejší a s klamným spojem uprostřed.', { fix: sop.map(p => ({ 0: p })), minWidth: 380 }))];
  };
  S['h-sekvence'] = () => [
    Sec('kvintsled', 'Kvintový sled v dur i moll',
      Tbl(['Tónina', 'Akordy kvintového sledu'], [
        ['C dur', 'C – F – h° – e – a – d – G – C (I – IV – VII – III – VI – II – V – I)'],
        ['a moll', 'a – d – G – C – F – h° – E – a (s přirozeným VII. stupněm g, na konci durová dominanta)'],
      ]),
      HX.demo(['T', 'S', 'VII5', 'Dp', 'Tp', 'Sp', 'D', 'T'], 0, 'dur', 'Diatonický kvintový sled v C dur', { minWidth: 420 })),
  ];

  const ADDQ = {
    'h-uvod': [Q.stupen], 'h-sazba': [Q.pohyb, Q.zdvoj], 'h-funkce': [Q.tonFn, Q.zaver], 'h-modulace': [Q.pribuz],
  };
  /* zapojení do kapitol */
  function wire() {
    Object.keys(S).forEach(id => {
      const c = Chapters.find(x => x.id === id); if (!c) return;
      const qs = ADDQ[id] || [];
      c.quizzes.push(...qs.map(q => q.id).filter(q => !c.quizzes.includes(q)));
      const r = c.render;
      c.render = function (b) {
        const o = r.call(this, b);
        const cv = [...b.children].find(x => x.id === 'cviceni');
        S[id]().forEach(s => cv ? b.insertBefore(s, cv) : b.append(s));
        if (qs.length) { const box = cv || b.appendChild(Sec('cviceni', 'Cvičení')); qs.forEach(q => box.append(Ex(q))); }
        return o;
      };
    });
  }
  wire();
  return { N, V, fixed, triad, Q };
})();
