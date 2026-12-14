/* Žánrová harmonie – rozšíření kapitol: další oddíly, tabulky, ukázky a cvičení.
   Oddíly se vkládají před oddíl Cvičení, nová cvičení na jeho konec. Texty Základ / Do hloubky jsou ve v4b.js.
   Značky mezinárodně jako v celé části (B = české h, Bb = české b). */
'use strict';
const ZR = (() => {
  const qa = (id, title, list) => F3.qa(id, title, list);
  const terms = (id, title, list, desc) => F3.terms(id, title, list, desc);
  const sf = q => J.suf(q);
  const S = {}, Q = {};
  const IVD = ['č1', 'v2', 'v3', 'č4', 'č5', 'v6', 'v7'];
  const RIM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
  const DQ = ['maj7', 'mi7', 'mi7', 'maj7', '7', 'mi7', 'hd'];
  const keyOk = (t, ivs) => ivs.every(iv => { const p = T.up(t, iv); return p && Math.abs(p.alt) < 2; });

  /* ---------- Akordové značky ---------- */
  const VAR = [
    ['Cmaj7', 'velký septakord'], ['CΔ7', 'velký septakord'], ['CM7', 'velký septakord'], ['Cj7', 'velký septakord'],
    ['Cmi7', 'malý mollový septakord'], ['Cm7', 'malý mollový septakord'], ['C-7', 'malý mollový septakord'],
    ['Cm7b5', 'polozmenšený septakord'], ['Cø', 'polozmenšený septakord'], ['Cmi7(b5)', 'polozmenšený septakord'],
    ['Cdim7', 'zmenšený septakord'], ['C°7', 'zmenšený septakord'], ['Co7', 'zmenšený septakord'],
    ['C+', 'zvětšený kvintakord'], ['Caug', 'zvětšený kvintakord'], ['C(#5)', 'zvětšený kvintakord'],
    ['Cm(maj7)', 'mollový s velkou septimou'], ['C-Δ7', 'mollový s velkou septimou'], ['Cmi(maj7)', 'mollový s velkou septimou'],
    ['Csus4', 'průtažný kvintakord'], ['Csus', 'průtažný kvintakord'],
    ['C6/9', 'durový se sextou a nonou'], ['C69', 'durový se sextou a nonou'],
    ['Cadd9', 'durový s přidanou nonou'], ['C(add9)', 'durový s přidanou nonou'],
  ];
  const TYPY = [...new Set(VAR.map(x => x[1]))];
  S['j-znacky'] = () => [
    Sec('varianty', 'Různé zápisy téže značky', P_('x'),
      Tbl(['Akord', 'Běžné zápisy'], TYPY.map(t => [t, VAR.filter(x => x[1] === t).map(x => x[0]).join(', ')]))),
    Sec('hybridy', 'Hybridy a polychordy', P_('x'),
      Tbl(['Značka', 'Tóny', 'Jak zní'], [
        ['Bb/C (hybrid)', 'C | Bb D F', `C9sus4: septima, nona, kvarta bez tercie`],
        ['F/G (hybrid)', 'G | F A C', 'G9sus4, dominanta bez tercie'],
        ['D/C (hybrid)', 'C | D F# A', 'lydický zvuk: 9, #11, 13 nad C'],
        ['Db/C (hybrid)', 'C | Db F Ab', 'frygický zvuk: b9, 11, b13 nad C'],
        ['C/E (obrat)', 'E | C E G', 'sextakord C dur, bas je tón akordu'],
        ['D nad C7 (polychord)', 'C E Bb | D F# A', 'C13(#11): 9, #11, 13 nad dominantou'],
        ['A nad C7 (polychord)', 'C E Bb | A C# E', 'C13(b9): 13, b9, 3 nad dominantou'],
      ]),
      h('div', { class: 'row2' },
        PlayBtn('Bb/C', () => Snd.chord([36, 58, 62, 65], 0, 2)),
        PlayBtn('D/C', () => Snd.chord([36, 62, 66, 69], 0, 2)),
        PlayBtn('Db/C', () => Snd.chord([36, 61, 65, 68], 0, 2)),
        PlayBtn('D nad C7', () => Snd.chord([36, 52, 58, 62, 66, 69], 0, 2)))),
  ];
  Q.varianty = {
    id: 'j-varianty', title: 'Různé zápisy značek', desc: 'Jaký akord značka označuje, a která značka znamená totéž.',
    gen: () => {
      const [z, t] = pick(VAR);
      if (Math.random() < 0.5) return { html: `Jaký akord označuje značka <b>${z}</b>?`, choices: makeChoices(t, TYPY, 4), answer: t, explain: `${z}: ${t} (také ${VAR.filter(x => x[1] === t && x[0] !== z).map(x => x[0]).join(', ')})` };
      const same = VAR.filter(x => x[1] === t && x[0] !== z);
      const a = pick(same)[0];
      return { html: `Která značka znamená totéž co <b>${z}</b>?`, choices: makeChoices(a, VAR.filter(x => x[1] !== t).map(x => x[0]), 4), answer: a, explain: `${z} = ${same.map(x => x[0]).join(' = ')}: ${t}` };
    }
  };

  /* ---------- Akordické stupnice ---------- */
  const MEL = [
    ['I', 'mimaj7', 'melodická moll', 'mollová tónika'],
    ['II', 'sus7b9', 'dórská b2', 'průtažná dominanta s frygickým zvukem'],
    ['III', 'maj7s5', 'lydická zvětšená', 'mollová tónika bIIImaj7(#5)'],
    ['IV', '7s11', 'lydická dominantní (b7)', 'IV7 v moll, tritónová substituce, nedominantní dominanty'],
    ['V', '7b13', 'mixolydická b13', 'dominanta do moll'],
    ['VI', 'hd', 'lokrická s velkou nonou', 'IImi7(b5) do moll'],
    ['VII', '7alt', 'alterovaná', 'alterovaná dominanta V7alt'],
  ];
  const IVM = ['č1', 'v2', 'm3', 'č4', 'č5', 'v6', 'v7'];
  const msym = (r, q) => q === 'sus7b9' ? J.sym(r, 'sus7') + '(b9)' : J.sym(r, q);
  S['j-stupnice'] = () => [
    Sec('melmoll', 'Diatonika melodické moll', P_('x'),
      Tbl(['Stupeň', 'Akord v c moll', 'Stupnice', 'Kde se používá'], MEL.map((m, i) => [m[0], msym(T.up(T.P(0, 0, 4), IVM[i]), m[1]), m[2], m[3]])),
      h('div', { class: 'row2' }, PlayBtn('c moll melodická', () => Snd.melody([60, 62, 63, 65, 67, 69, 71, 72], 0.3, 0.35)),
        PlayBtn('akordy na stupních', () => [[48, 51, 55, 59], [50, 55, 60, 63], [51, 55, 59, 62], [53, 57, 59, 63], [55, 59, 63, 65], [57, 60, 63, 67], [59, 63, 67, 69]].forEach((c, i) => Snd.chord(c, i * 0.9, 0.85))))),
    Sec('symetrie', 'Symetrické stupnice', P_('x'),
      Tbl(['Stupnice', 'Stavba', 'Různých transpozic', 'K akordu'], [
        ['celotónová', 'šest celých tónů', '2', 'dominanta s #5: C7(#5), C9(#5, #11)'],
        ['zmenšená půltón – tón', 'osm tónů, začíná půltónem', '3', 'dominanta C7(b9) s tenzemi #9, #11, 13'],
        ['zmenšená tón – půltón', 'osm tónů, začíná celým tónem', '3', 'zmenšený septakord Cdim7'],
        ['zvětšená', 'malá tercie a půltón střídavě, šest tónů', '4', 'Cmaj7(#5), v moderním jazzu'],
        ['chromatická', 'dvanáct půltónů', '1', 'jako průchod'],
      ]),
      h('div', { class: 'row2' },
        PlayBtn('celotónová', () => Snd.melody([60, 62, 64, 66, 68, 70, 72], 0.3, 0.35)),
        PlayBtn('půltón – tón', () => Snd.melody([60, 61, 63, 64, 66, 67, 69, 70, 72], 0.3, 0.35)),
        PlayBtn('tón – půltón', () => Snd.melody([60, 62, 63, 65, 66, 68, 69, 71, 72], 0.3, 0.35)))),
  ];
  Q.melmoll = {
    id: 'j-melmoll', title: 'Diatonika melodické moll', desc: 'Akordy a stupnice na stupních melodické moll v různých tóninách.',
    options: [{ key: 't', label: 'Otázka', values: [['mix', 'náhodně'], ['a', 'stupeň → akord'], ['s', 'akord → stupnice']] }],
    gen: o => {
      const t = T.P(pick([0, 1, 2, 3, 4, 5]), 0, 4), k = rnd(7), m = MEL[k];
      const key = J.n(t).toLowerCase() + ' moll';
      const syms = MEL.map((x, i) => msym(T.up(t, IVM[i]), x[1]));
      const tt = o.t === 'mix' ? pick(['a', 's']) : o.t;
      if (tt === 'a') return { html: `Jaký akord leží na <b>${m[0]}. stupni</b> melodické ${key}?`, choices: makeChoices(syms[k], syms, 4), answer: syms[k], explain: `${m[0]}: ${syms[k]}, stupnice ${m[2]}; ${m[3]}` };
      return { html: `Akord <b>${syms[k]}</b> leží na ${m[0]}. stupni melodické ${key}. Jaká je jeho stupnice?`, choices: makeChoices(m[2], MEL.map(x => x[2]), 4), answer: m[2], explain: `${m[0]}. stupeň melodické moll: ${m[2]}` };
    }
  };
  Q.symetrie = qa('j-symetrie', 'Symetrické stupnice', [
    ['Kolik různých transpozic má celotónová stupnice?', '2', ['3', '4', '6']],
    ['Kolik různých transpozic má zmenšená stupnice?', '3', ['2', '4', '8']],
    ['Kolik tónů má zmenšená stupnice?', '8', ['6', '7', '9']],
    ['Kolik tónů má celotónová stupnice?', '6', ['7', '8', '5']],
    ['Která stupnice patří k dominantě C7(b9) s tenzemi #9, #11 a 13?', 'zmenšená půltón – tón', ['zmenšená tón – půltón', 'celotónová', 'alterovaná']],
    ['Která stupnice patří ke zmenšenému septakordu?', 'zmenšená tón – půltón', ['zmenšená půltón – tón', 'celotónová', 'lokrická']],
    ['Která stupnice patří k dominantě C7(#5)?', 'celotónová', ['zmenšená tón – půltón', 'mixolydická', 'lydická']],
    ['Proč má zmenšená stupnice jen tři transpozice?', 'opakuje se po malé tercii', ['opakuje se po velké tercii', 'má jen tři různé intervaly', 'nemá čistou kvintu']],
    ['Proč má celotónová stupnice jen dvě transpozice?', 'posun o celý tón dá tytéž tóny', ['nemá půltóny ani tercie', 'má jen šest tónů', 'neobsahuje základní tón']],
  ]);

  /* ---------- Diatonika ---------- */
  S['j-diatonika'] = () => [
    Sec('zavery', 'Závěry a jejich reharmonizace', P_('x'),
      Tbl(['Závěr', 'Základní podoba v C dur', 'Obměny'], [
        ['autentický', `G7 – C${sf('maj7')}`, `D${sf('mi7')} – G7 – C; D${sf('mi7')} – Db7 – C (subV); D${sf('hd')} – G7(b9) – C (z moll)`],
        ['plagální', 'F – C', `F${sf('mi6')} – C (mollová subdominanta); F${sf('mi7')} – Bb7 – C (backdoor); Db${sf('maj7')} – C`],
        ['klamný', `G7 – A${sf('mi7')}`, `G7 – Ab${sf('maj7')} (bVI); G7 – E${sf('mi7')} (III)`],
        ['půlzávěr', `D${sf('mi7')} – G7`, 'fráze končí na dominantě, rozvod přijde v další frázi'],
      ]),
      h('div', { class: 'row2' },
        PlayBtn('autentický', () => { Snd.chord([43, 53, 59, 64], 0, 1); Snd.chord([48, 52, 59, 64], 1.1, 1.6); }),
        PlayBtn('subV', () => { Snd.chord([38, 53, 60, 64], 0, 1); Snd.chord([37, 53, 59, 63], 1.1, 1); Snd.chord([36, 52, 59, 64], 2.2, 1.6); }),
        PlayBtn('backdoor', () => { Snd.chord([41, 56, 60, 63], 0, 1); Snd.chord([46, 56, 62, 65], 1.1, 1); Snd.chord([48, 55, 60, 64], 2.2, 1.6); }),
        PlayBtn('klamný do bVI', () => { Snd.chord([43, 53, 59, 62], 0, 1); Snd.chord([44, 55, 60, 63], 1.1, 1.6); }))),
    Sec('rozbor', 'Jak rozebrat harmonii písně', P_('x'),
      Tbl(['Krok', 'Na co se dívat'], [
        ['1. forma', 'počet taktů, díly (AABA, ABAC, blues), kde začíná bridge'],
        ['2. tónina a tonální centra', 'kde je tónika; kam vedou dominanty a II–V'],
        ['3. římské číslice', 'každý akord jako stupeň tóniny nebo dočasného centra'],
        ['4. dominanty', 'tonální, mimotonální (V7/x), tritónové substituce, nedominantní'],
        ['5. výpůjčky', 'akordy z moll nebo jiného modu (IVmi, bVII7, bVImaj7)'],
        ['6. akordické stupnice', 'ke každému akordu podle funkce a tónů melodie'],
        ['7. melodie', 'které tóny jsou akordické, které tenze, kde jsou průchody'],
      ])),
  ];
  Q.rimske = {
    id: 'j-rimske', title: 'Značky → římské číslice', desc: 'Určete stupně diatonického postupu v durové tónině.',
    gen: () => {
      let t; do { t = T.P(...pick(J.ROOTS), 4); } while (!keyOk(t, IVD));
      const deg = []; while (deg.length < 4) { const d = rnd(7); if (deg[deg.length - 1] !== d) deg.push(d); }
      const sym = d => J.sym(T.up(t, IVD[d]), DQ[d]);
      const ans = deg.map(d => RIM[d]).join(' – ');
      const pool = new Set();
      for (let i = 0; i < 40; i++) { const x = deg.slice(); x[rnd(4)] = rnd(7); const s = x.map(d => RIM[d]).join(' – '); if (s !== ans) pool.add(s); }
      return { html: `Tónina <b>${J.n(t)} dur</b>: ${deg.map(sym).join(' | ')}. Jaké jsou to stupně?`, choices: makeChoices(ans, [...pool], 4), answer: ans, explain: deg.map(d => `${sym(d)} = ${RIM[d]}`).join(', ') };
    }
  };

  /* ---------- Dominanta ---------- */
  S['j-dominanta'] = () => [
    Sec('cil', 'Tenze dominanty podle cíle', P_('x'),
      Tbl(['Dominanta', 'Kam míří', 'Typické tenze', 'Stupnice'], [
        ['V7', 'do durové tóniky', '9, 13', 'mixolydická'],
        ['V7', 'do mollové tóniky', 'b9, b13', 'mixolydická b9 b13'],
        ['V7/II, V7/III, V7/VI', 'do mollového akordu', 'b9, b13', 'mixolydická b9 b13'],
        ['V7/IV, V7/V', 'do durového akordu', '9, 13', 'mixolydická'],
        ['subV7, IV7, bVII7', 'nedominantně nebo o půltón dolů', '9, #11, 13', 'lydická dominantní'],
        ['V7alt', 'kamkoli, nejčastěji do moll', 'b9, #9, #11, b13', 'alterovaná'],
      ]),
      h('div', { class: 'row2' },
        PlayBtn('G13 – C', () => { Snd.chord([43, 53, 59, 64], 0, 1.2); Snd.chord([48, 52, 59, 62], 1.3, 1.6); }),
        PlayBtn('G7(b13) – Cmi', () => { Snd.chord([43, 53, 59, 63], 0, 1.2); Snd.chord([48, 51, 58, 62], 1.3, 1.6); }),
        PlayBtn('G7alt – Cmi', () => { Snd.chord([43, 53, 59, 63, 70], 0, 1.2); Snd.chord([48, 51, 58, 62, 67], 1.3, 1.6); }))),
    Sec('sus', 'Průtažné (sus) dominanty', P_('x'),
      Tbl(['Značka', 'Tóny v C', 'Použití'], [
        [`C${sf('sus7')}`, 'C F G Bb', 'dominanta bez tercie; místo dvojice Gmi7 – C7'],
        ['C9sus4 = Bb/C', 'C Bb D F', 'měkká dominanta, časté v popu a soulu'],
        [`C${sf('sus7')}(b9)`, 'C F G Bb Db', 'frygický zvuk, II. stupeň melodické moll'],
        ['sus akordy jako plocha', 'několik sus akordů za sebou', 'nefunkční harmonie, např. H. Hancock: Maiden Voyage'],
      ]),
      h('div', { class: 'row2' },
        PlayBtn('C7sus4 – C7', () => { Snd.chord([36, 53, 55, 58], 0, 1.2); Snd.chord([36, 52, 55, 58], 1.3, 1.2); }),
        PlayBtn('Bb/C', () => Snd.chord([36, 58, 62, 65], 0, 2)))),
  ];
  Q.domCil = qa('j-dom-cil', 'Tenze dominanty podle cíle', [
    ['Jaké tenze obvykle dostane V7 před durovou tónikou?', '9, 13', ['b9, b13', '9, #11, 13', 'b9, #9']],
    ['Jaké tenze obvykle dostane V7 před mollovou tónikou?', 'b9, b13', ['9, 13', '9, #11, 13', '9, 11']],
    ['Jaké tenze má obvykle V7/VI (míří do mollového akordu)?', 'b9, b13', ['9, 13', '9, #11, 13', '11, 13']],
    ['Jaké tenze má obvykle V7/IV (I7 do IVmaj7)?', '9, 13', ['b9, b13', 'b9, #9', '#11, b13']],
    ['Jaké tenze má obvykle tritónová substituce subV7?', '9, #11, 13', ['b9, b13', '9, 11', 'b9, #9, b13']],
    ['Která stupnice patří k bVII7 v backdoor závěru?', 'lydická dominantní', ['alterovaná', 'mixolydická b9 b13', 'zmenšená tón – půltón']],
    ['Podle čeho se volí tenze na mimotonální dominantě?', 'podle tónů tóniny, do které míří', ['vždy alterované', 'vždy 9 a 13', 'podle basu předchozího akordu']],
    ['Který tón chybí v akordu C7sus4?', 'tercie (e)', ['septima (bb)', 'kvinta (g)', 'základní tón (c)']],
    ['Jak lze zapsat C9sus4 jako lomený akord?', 'Bb/C', ['C/Bb', 'G/C', 'F/C']],
  ]);

  /* ---------- II–V–I a mimotonální funkce ---------- */
  S['j-251'] = () => [
    Sec('retezy', 'Řetězy dominant a II–V', P_('x'),
      Tbl(['Postup', 'V C dur', 'Kde se vyskytuje'], [
        ['postupné dominanty (kvintový řetěz)', 'E7 – A7 – D7 – G7 – C', 'bridge rhythm changes, Sweet Georgia Brown'],
        ['řetěz II–V', `B${sf('hd')} E7 | E${sf('mi7')} A7 | D${sf('mi7')} G7 | C`, 'standardy, turnaroundy'],
        ['chromatický řetěz se subV', 'E7 – Eb7 – D7 – Db7 – C', 'každá druhá dominanta nahrazená substitucí'],
        ['turnaround I – VI – II – V', `C – A7 – D${sf('mi7')} – G7`, 'konec chorusu, návrat na začátek'],
        ['turnaround se subV', `C – Eb7 – D${sf('mi7')} – Db7`, 'chromatický bas c – eb – d – db'],
      ]),
      h('div', { class: 'row2' },
        PlayBtn('kvintový řetěz', () => [[40, 56, 62], [45, 55, 61], [38, 54, 60], [43, 53, 59], [36, 52, 60]].forEach((c, i) => Snd.chord(c, i * 0.9, i === 4 ? 1.6 : 0.85))),
        PlayBtn('chromatický se subV', () => [[40, 56, 62], [39, 55, 61], [38, 54, 60], [37, 53, 59], [36, 52, 60]].forEach((c, i) => Snd.chord(c, i * 0.9, i === 4 ? 1.6 : 0.85))))),
    Sec('modulace', 'Modulace v jazzu', P_('x'),
      Tbl(['Způsob', 'Jak', 'Příklad'], [
        ['přes II–V nové tóniny', 'II–V do nové tóniny bez přípravy', `C${sf('maj7')} | Eb${sf('mi7')} Ab7 | Db${sf('maj7')}`],
        ['společný akord', 'akord patří do obou tónin a změní funkci', `A${sf('mi7')} (VI v C) = II v G: A${sf('mi7')} – D7 – G`],
        ['přímá', 'nová tónina bez přípravy, v popu často o půltón nebo celý tón výš', 'poslední refrén o tón výš'],
        ['tonální centra', 'skladba prochází řadou tónin', 'J. Kern: All the Things You Are (Ab, C, Eb, G, E, Ab)'],
        ['symetrické dělení', 'tóniny po velkých terciích', 'J. Coltrane: Giant Steps (B, G, Eb)'],
      ])),
  ];
  Q.retez = {
    id: 'j-retez', title: 'Doplňte řetěz dominant', desc: 'Kvintový řetěz III7 – VI7 – II7 – V7 – I v různých tóninách.',
    gen: () => {
      let t; do { t = T.P(...pick(J.ROOTS), 4); } while (!keyOk(t, ['v3', 'v6', 'v2', 'č5']));
      const rr = ['v3', 'v6', 'v2', 'č5'].map(iv => J.sym(T.up(t, iv), '7'));
      const k = rnd(4); const shown = rr.map((x, i) => i === k ? '<b>?</b>' : x).concat(J.n(t)).join(' – ');
      const pool = J.ROOTS.map(r => J.sym(T.P(...r, 4), '7')).filter(x => !rr.includes(x));
      return { html: `Doplňte: ${shown}`, choices: makeChoices(rr[k], pool.concat(rr[k]), 4), answer: rr[k], explain: `${rr.join(' – ')} – ${J.n(t)}: každá dominanta míří o kvintu dolů` };
    }
  };

  /* ---------- Výpůjčky a reharmonizace ---------- */
  S['j-vypujcky'] = () => [
    Sec('klise', 'Line cliché a pedál', P_('x'),
      Tbl(['Postup', 'Akordy', 'Pohybující se hlas'], [
        ['line cliché v moll', `A${sf('mi')} – A${sf('mimaj7')} – A${sf('mi7')} – A${sf('mi6')}`, 'a – g# – g – f# (klesá po půltónech)'],
        ['line cliché v dur', `C – Caug – C6 – C7`, 'g – g# – a – bb (stoupá po půltónech)'],
        ['tónický pedál', `C – D${sf('mi7')}/C – G7/C – C`, 'bas drží c'],
        ['dominantní pedál', `D${sf('mi7')}/G – C/G – D${sf('mi7')}/G – G7`, 'bas drží g před rozvodem'],
      ]),
      h('div', { class: 'row2' },
        PlayBtn('cliché v moll', () => [[45, 57, 60, 64], [45, 56, 60, 64], [45, 55, 60, 64], [45, 54, 60, 64]].forEach((c, i) => Snd.chord(c, i * 1, 0.95))),
        PlayBtn('cliché v dur', () => [[48, 55, 60, 64], [48, 56, 60, 64], [48, 57, 60, 64], [48, 58, 60, 64]].forEach((c, i) => Snd.chord(c, i * 1, 0.95))))),
    Sec('postup', 'Reharmonizace melodie krok za krokem', P_('x'),
      Tbl(['Krok', 'Co udělat'], [
        ['1. cílové tóny', 'najděte dlouhé a přízvučné tóny melodie'],
        ['2. vztah k akordu', 'určete, zda je tón akordický, tenze, nebo avoid'],
        ['3. nový akord', 'vyberte akord, pro který je tón akordický nebo tenze'],
        ['4. závěry frází', 'kadence zachovejte, nebo je záměrně obměňte (klamný závěr, backdoor)'],
        ['5. bas', 'zkontrolujte vedení basu: krokem, chromaticky, pedál'],
        ['6. vodicí tóny', 'tercie a septimy mají navazovat krokem nebo ležet'],
        ['7. zkouška', 'zahrajte s melodií a poslouchejte, zda reharmonizace neruší melodii'],
      ])),
  ];
  Q.reharmPojmy = terms('j-reharm-pojmy', 'Pojmy reharmonizace', [
    ['line cliché', 'jeden hlas se pohybuje po půltónech, ostatní tóny akordu leží'],
    ['pedál', 'držený tón v basu pod měnícími se akordy'],
    ['backdoor', 'závěr IVmi7 – bVII7 – I'],
    ['tritónová substituce', 'dominanta nahrazená dominantou o tritón vzdálenou'],
    ['modální záměna', 'výpůjčka akordu z jiného modu se stejnou tónikou'],
    ['klamný závěr', 'dominanta se nerozvede do tóniky, ale např. do VI'],
    ['průchodný zmenšený akord', 'zmenšený septakord mezi dvěma sousedními stupni'],
    ['konstantní struktura', 'stejný typ akordu posunovaný bez ohledu na tóninu'],
    ['kontrafakt', 'nová melodie na harmonii existující písně'],
    ['turnaround', 'krátký postup na konci formy, který vede zpět na začátek'],
  ], 'Deset pojmů z reharmonizace a rozboru.');

  /* ---------- Blues a formy ---------- */
  const PARKER = [['Fmaj7'], ['Emi7(b5)', 'A7'], ['Dmi7', 'G7'], ['Cmi7', 'F7'], ['Bb7'], ['Bbmi7', 'Eb7'], ['Ami7', 'D7'], ['Abmi7', 'Db7'], ['Gmi7'], ['C7'], ['F', 'D7'], ['Gmi7', 'C7']];
  const fix = s => s.replace(/mi7\(b5\)/, sf("hd")).replace(/mi7(?!\()/g, sf("mi7")).replace(/maj7/, sf("maj7"));
  const pk = PARKER.map(b => b.map(fix));
  const RA = [['Bb', 'G7'], ['Cmi7', 'F7'], ['Bb', 'G7'], ['Cmi7', 'F7'], ['Bb', 'Bb7'], ['Eb', 'Edim7'], ['Bb/F', 'G7'], ['Cmi7', 'F7']].map(b => b.map(fix));
  const RB = ['D7', 'D7', 'G7', 'G7', 'C7', 'C7', 'F7', 'F7'];
  S['j-blues'] = () => [
    Sec('parker', 'Parker blues (Bird blues)', P_('x'),
      Tbl(['Takt', 'Akordy (F)', 'Takt', 'Akordy (F)'], [0, 2, 4, 6, 8, 10].map(i => [String(i + 1), pk[i].join(' '), String(i + 2), pk[i + 1].join(' ')])),
      P_('Pro srovnání jednoduché jazzové blues v F: F7 | Bb7 | F7 | ' + fix('Cmi7') + ' F7 | Bb7 | Bdim7 | F7 | D7 | ' + fix('Gmi7') + ' | C7 | F7 D7 | ' + fix('Gmi7') + ' C7.')),
    Sec('rhythm', 'Rhythm changes podrobně', P_('x'),
      Tbl(['Díl', 'Takty 1–4', 'Takty 5–8'], [
        ['A (Bb)', RA.slice(0, 4).map(b => b.join(' ')).join(' | '), RA.slice(4).map(b => b.join(' ')).join(' | ')],
        ['B (bridge)', RB.slice(0, 4).join(' | '), RB.slice(4).join(' | ')],
      ]),
      Tbl(['Skladba', 'Autor'], [['Anthropology', 'Ch. Parker, D. Gillespie'], ['Oleo', 'S. Rollins'], ['Cotton Tail', 'D. Ellington'], ['Moose the Mooche', 'Ch. Parker']])),
  ];
  Q.parker = {
    id: 'j-parker', title: 'Parker blues a rhythm changes', desc: 'Doplňte akordy v taktu.',
    options: [{ key: 'f', label: 'Forma', values: [['mix', 'náhodně'], ['p', 'Parker blues v F'], ['r', 'rhythm changes v Bb']] }],
    gen: o => {
      const f = o.f === 'mix' ? pick(['p', 'r']) : o.f;
      if (f === 'p') { const i = rnd(12), a = pk[i].join(' '); return { html: `Parker blues v F: jaké akordy jsou v <b>${i + 1}. taktu</b>?`, choices: makeChoices(a, pk.map(b => b.join(' ')), 4), answer: a, explain: pk.map((b, k) => `${k + 1}: ${b.join(' ')}`).join(' | ') }; }
      if (Math.random() < 0.4) { const a = RB.filter((x, i) => i % 2 === 0).join(' – '); return { html: 'Rhythm changes v Bb: jaké dominanty tvoří <b>bridge</b>?', choices: shuffle([a, 'G7 – C7 – F7 – Bb7', 'Eb7 – Ab7 – Db7 – Gb7', 'D7 – Db7 – C7 – B7']), answer: a, explain: 'bridge: III7 – VI7 – II7 – V7, každá dominanta dva takty' }; }
      const i = rnd(8), a = RA[i].join(' ');
      return { html: `Rhythm changes v Bb, díl A: jaké akordy jsou v <b>${i + 1}. taktu</b>?`, choices: makeChoices(a, [...new Set(RA.map(b => b.join(' ')))], 4), answer: a, explain: RA.map((b, k) => `${k + 1}: ${b.join(' ')}`).join(' | ') };
    }
  };

  /* ---------- Modální harmonie ---------- */
  S['j-modalni'] = () => [
    Sec('kvarty', 'Kvartové voicingy a akord So What', P_('x'),
      Tbl(['Voicing', 'Tóny', 'Poznámka'], [
        ['So What (v D dórské)', 'E A D G B', 'tři čisté kvarty a nahoře velká tercie; M. Davis: So What (1959), klavír B. Evans'],
        ['tentýž o stupeň níž', 'D G C F A', 'posun po tónech dórského modu'],
        ['kvartový nad dominantou', 'B E A D nad G', 'G13sus bez septimy, vrstvy kvart'],
        ['McCoy Tyner', 'kvinta v levé, kvarty v pravé ruce', 'modální jazz 60. let, kvartet J. Coltrana'],
      ]),
      h('div', { class: 'row2' },
        PlayBtn('So What', () => { Snd.note(38, 0, 2); Snd.chord([52, 57, 62, 67, 71], 0, 2); }),
        PlayBtn('posun po dórském modu', () => [[52, 57, 62, 67, 71], [50, 55, 60, 65, 69]].forEach((c, i) => Snd.chord(c, i * 1.1, 1))))),
    Sec('konstantni', 'Konstantní struktura a planing', P_('x'),
      Tbl(['Technika', 'Co se děje', 'Příklad'], [
        ['konstantní struktura', 'stále stejný typ akordu na různých základních tónech', 'sus akordy v Maiden Voyage (H. Hancock)'],
        ['planing (paralelní posun)', 'celý voicing se posouvá rovnoběžně', 'C. Debussy, kvartové voicingy v modálním jazzu'],
        ['pedál s měnícími se akordy', 'bas drží, akordy nad ním se mění volně', 'modální intra a vampy'],
        ['symetrický posun', 'akordy po malých nebo velkých terciích', 'Coltrane changes, zmenšené posuny'],
      ]),
      h('div', { class: 'row2' }, PlayBtn('paralelní maj7', () => [[60, 64, 67, 71], [62, 66, 69, 73], [63, 67, 70, 74], [65, 69, 72, 76]].forEach((c, i) => Snd.chord(c, i * 0.9, 0.85))))),
  ];
  Q.kvarty = qa('j-kvarty', 'Kvartová a modální harmonie', [
    ['Z jakých intervalů se skládá akord So What (zdola)?', 'tři čisté kvarty a velká tercie', ['čtyři čisté kvarty', 'dvě kvinty a tercie', 'tercie a tři kvarty']],
    ['V jakém modu stojí skladba So What?', 'dórském', ['lydickém', 'mixolydickém', 'frygickém']],
    ['Kdo hrál na klavír na albu Kind of Blue (1959)?', 'Bill Evans', ['McCoy Tyner', 'Herbie Hancock', 'Thelonious Monk']],
    ['Co je konstantní struktura?', 'stejný typ akordu na různých základních tónech', ['stále stejná tónina', 'stejný bas pod různými akordy', 'opakovaná melodie']],
    ['Co je planing?', 'rovnoběžný posun celého voicingu', ['postupné vrstvení tenzí', 'výměna basu', 'zdvojení melodie']],
    ['Proč kvartový voicing nezní jako dur ani moll?', 'chybí v něm výrazná tercie nad základním tónem', ['obsahuje tritón', 'nemá základní tón v basu', 'je vždy alterovaný']],
    ['Který pianista je spojen s kvartovými voicingy v kvartetu J. Coltrana?', 'McCoy Tyner', ['Bill Evans', 'Oscar Peterson', 'Bud Powell']],
  ]);

  /* ---------- Voicingy ---------- */
  S['j-voicing'] = () => [
    Sec('spread', 'Spread voicings', P_('x'),
      Tbl(['Akord', 'Levá ruka', 'Pravá ruka'], [
        [`C${sf('maj7')}(9)`, 'C – B', 'E G D'],
        [`D${sf('mi9')}`, 'D – C', 'F A E'],
        ['G13', 'G – F', 'B E A'],
        [`A${sf('mi7')}(11)`, 'A – G', 'C D E'],
      ]),
      h('div', { class: 'row2' },
        PlayBtn(`C${sf('maj7')}(9)`, () => Snd.chord([36, 47, 64, 67, 74], 0, 2)),
        PlayBtn(`D${sf('mi9')} – G13 – C${sf('maj7')}`, () => { Snd.chord([38, 48, 53, 57, 64], 0, 1.1); Snd.chord([43, 53, 59, 64, 69], 1.2, 1.1); Snd.chord([36, 47, 64, 67, 74], 2.4, 1.8); }))),
    Sec('techniky', 'Double lead, kvarty a klastry: pravidla', P_('x'),
      Tbl(['Technika', 'Pravidla', 'Kdy se hodí'], [
        ['double lead', 'melodie zdvojená o oktávu níž, mezi nimi dva až tři tóny akordu nebo tenze; mezi hlasy se vyhnout malé noně', 'sekce saxofonů, výrazná melodie'],
        ['kvartový', 'pod melodií převážně čisté kvarty z akordické stupnice, jedna tercie je možná', 'modální skladby, otevřený zvuk'],
        ['klastr', 'sekundy v těsné poloze ve střední poloze, tóny z akordické stupnice', 'měkké plochy, balady'],
        ['trojzvuk ve vrchní struktuře', 'durový nebo mollový trojzvuk nahoře, pod ním tercie a septima', 'dominanty s tenzemi'],
        ['spread', 'základ a septima (nebo tercie) dole, nahoře zbylé tóny a tenze', 'klavír, big band, smyčce'],
      ])),
  ];
  Q.voicPojmy = terms('j-voic-pojmy', 'Druhy voicingů', [
    ['těsná poloha', 'všechny hlasy v rozsahu oktávy'],
    ['drop 2', 'druhý hlas shora přeložený o oktávu níž'],
    ['drop 3', 'třetí hlas shora přeložený o oktávu níž'],
    ['double lead', 'melodie zdvojená o oktávu níž'],
    ['spread voicing', 'základní tón a septima dole, tenze a další tóny nahoře'],
    ['shell voicing', 'jen základní tón, tercie a septima'],
    ['klastr', 'tóny akordu převážně v sekundách'],
    ['kvartový voicing', 'tóny převážně v čistých kvartách'],
    ['trojzvuk ve vrchní struktuře', 'trojzvuk nad tercií a septimou dominanty'],
    ['voicing bez základu', 'akord bez základního tónu, ten hraje basa'],
  ], 'Deset druhů úpravy akordu.');

  /* ---------- Improvizace ---------- */
  S['j-improvizace'] = () => [
    Sec('bebop', 'Bebopové stupnice', P_('x'),
      Tbl(['Stupnice', 'Tóny od C', 'Přidaný tón', 'K akordu'], [
        ['dominantní bebopová', 'C D E F G A Bb B', 'velká septima', 'C7, také IImi7 před ním'],
        ['durová bebopová', 'C D E F G G# A B', 'zvětšená kvinta', `C${sf('maj7')}, C6`],
        ['dórská bebopová', 'C D Eb E F G A Bb', 'velká tercie', `C${sf('mi7')}`],
      ]),
      h('div', { class: 'row2' },
        PlayBtn('dominantní bebopová dolů', () => Snd.melody([72, 71, 70, 69, 67, 65, 64, 62, 60], 0.22, 0.25)),
        PlayBtn('durová bebopová dolů', () => Snd.melody([72, 71, 69, 68, 67, 65, 64, 62, 60], 0.22, 0.25)))),
    Sec('obkrouzeni', 'Obkroužení a chromatické přístupy', P_('x'),
      Tbl(['Přístup', 'Jak', 'Příklad na cíl c'], [
        ['chromaticky zdola', 'půltón pod cílovým tónem', 'b – c'],
        ['diatonicky shora', 'sousední tón stupnice nad cílem', 'd – c'],
        ['obkroužení', 'tón nad cílem, tón pod cílem, cíl', 'd – b – c'],
        ['dvojitá chromatika', 'dva půltóny k cíli', 'bb – b – c, nebo d – db – c'],
        ['chromatický průchod', 'půltón mezi dvěma akordickými tóny', 'e – eb – d (na Dmi7 před G7)'],
      ]),
      h('div', { class: 'row2' }, PlayBtn('obkroužení c', () => { Snd.note(36, 0, 1.5); Snd.melody([62, 59, 60], 0.25, 0.3); }))),
  ];
  Q.bebop = qa('j-bebop', 'Bebopové stupnice a přístupy', [
    ['Jaký tón přidává dominantní bebopová stupnice k mixolydické?', 'velkou septimu', ['zvětšenou kvintu', 'velkou tercii', 'malou nonu']],
    ['Jaký tón přidává durová bebopová stupnice k jónské?', 'zvětšenou kvintu (malou sextu)', ['malou septimu', 'malou tercii', 'zvětšenou kvartu']],
    ['Jaký tón přidává dórská bebopová stupnice k dórské?', 'velkou tercii', ['velkou septimu', 'malou sextu', 'malou nonu']],
    ['Proč má bebopová stupnice osm tónů?', 'v osminách pak na doby padají akordické tóny', ['aby byla symetrická', 'kvůli rozsahu saxofonu', 'aby neobsahovala avoid']],
    ['Co je obkroužení (enclosure)?', 'tón nad cílem, tón pod cílem a pak cíl', ['opakování cílového tónu', 'skok o oktávu', 'chromatický běh přes celou oktávu']],
    ['Kde leží chromatický přístup zdola k tónu c?', 'b (h)', ['d', 'bb (b)', 'db']],
    ['Které tóny bebopové stupnice padají na doby, když hrajete od základního tónu dolů v osminách?', 'akordické tóny', ['tenze', 'chromatické průchody', 'avoid tóny']],
  ]);

  const ADDQ = { 'j-znacky': [Q.varianty], 'j-stupnice': [Q.melmoll, Q.symetrie], 'j-diatonika': [Q.rimske], 'j-dominanta': [Q.domCil], 'j-251': [Q.retez], 'j-vypujcky': [Q.reharmPojmy], 'j-blues': [Q.parker], 'j-modalni': [Q.kvarty], 'j-voicing': [Q.voicPojmy], 'j-improvizace': [Q.bebop] };
  Object.keys(S).forEach(id => {
    const c = Chapters.find(x => x.id === id); if (!c) return;
    const qs = ADDQ[id] || [];
    c.quizzes.push(...qs.map(q => q.id).filter(q => !c.quizzes.includes(q)));
    const r = c.render;
    c.render = function (bd) {
      const o = r.call(this, bd);
      const cv = [...bd.children].find(x => x.id === 'cviceni');
      S[id]().forEach(s => cv ? bd.insertBefore(s, cv) : bd.append(s));
      if (qs.length) { const box = cv || bd.appendChild(Sec('cviceni', 'Cvičení')); qs.forEach(q => box.append(Ex(q))); }
      return o;
    };
  });
  return { Q, S };
})();
