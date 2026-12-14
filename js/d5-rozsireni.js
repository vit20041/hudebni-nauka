/* Intonace, rytmus a sluchová analýza – rozšíření kapitol: další oddíly, tabulky, ukázky a cvičení.
   Oddíly se vkládají před oddíl Cvičení, nová cvičení na jeho konec. Texty Základ / Do hloubky jsou ve v5b.js.
   Potřebuje F3 (d3-formy.js). */
'use strict';
const IR = (() => {
  const qa = (id, title, list) => F3.qa(id, title, list);
  const S = {}, Q = {};
  const RIM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
  const row = (...b) => h('div', { class: 'row2' }, ...b);
  /* akord v jednoduché sazbě: bas 40–51, horní tóny v rozmezí 60–71 */
  const KV = { dur: [0, 4, 7], mi: [0, 3, 7], 7: [0, 4, 7, 10], zm: [0, 3, 6], zv: [0, 4, 8] };
  const vo = (r, q = 'dur') => [((r - 40) % 12 + 12) % 12 + 40, ...KV[q].map(i => ((r + i - 60) % 12 + 12) % 12 + 60)];
  const seq = (list, d = 0.85, t0 = 0) => list.forEach(([r, q], i) => Snd.chord(vo(r, q), t0 + i * d, d * 0.95));
  const kad = (t, moll, t0 = 0) => seq([[t, moll ? 'mi' : 'dur'], [t + 5, moll ? 'mi' : 'dur'], [t + 7, '7'], [t, moll ? 'mi' : 'dur']], 0.8, t0);

  /* ---------- Rytmus ---------- */
  const deleni = (n, B = 0.7) => { for (let k = 0; k < 4; k++) { Snd.click(k * B, k === 0); for (let j = 0; j < n; j++) Snd.wood(k * B + j * B / n, j ? 0.6 : 1); } };
  const poly = (a, b, L = 1.5, rep = 3) => { for (let c = 0; c < rep; c++) { for (let j = 0; j < a; j++) Snd.note(79, c * L + j * L / a, 0.14, 0.7); for (let j = 0; j < b; j++) Snd.note(55, c * L + j * L / b, 0.18, 0.8); } };
  S['s-rytmus'] = () => [
    Sec('slabiky', 'Rytmické slabiky a počítání', P_('x'),
      Tbl(['Rytmus na jednu dobu', 'Kodályovy slabiky', 'Takadimi'], [
        ['čtvrťová nota', 'ta', 'ta'],
        ['dvě osminy', 'ti-ti', 'ta di'],
        ['čtyři šestnáctiny', 'ti-ri-ti-ri', 'ta ka di mi'],
        ['osmina a dvě šestnáctiny', 'ti ti-ri', 'ta di mi'],
        ['triola', 'tri-o-la', 'ta ki da'],
        ['tečkovaná osmina a šestnáctina', 'tim-ri', 'ta mi'],
      ])),
    Sec('nepravidelne', 'Nepravidelné dělení a dvě tečky', P_('x'),
      Tbl(['Útvar', 'Kolik not', 'Místo kolika'], [
        ['duola', '2', '3 (v taktech 6/8, 9/8, 12/8)'],
        ['triola', '3', '2'],
        ['kvartola', '4', '3 (v taktech s tečkovanou dobou)'],
        ['kvintola', '5', '4'],
        ['sextola', '6', '4'],
        ['septola', '7', '4'],
      ]),
      Box('def', '<p><b>Dvě tečky</b> prodlouží notu o polovinu a ještě o čtvrtinu její hodnoty. Dvakrát tečkovaná čtvrťová nota trvá čtvrťovou + osminu + šestnáctinu, tedy 7 šestnáctin.</p>'),
      row(PlayBtn('osminy', () => deleni(2)), PlayBtn('triola', () => deleni(3)), PlayBtn('kvintola', () => deleni(5)), PlayBtn('sextola', () => deleni(6)))),
    Sec('polyrytmus', 'Polyrytmus 3 : 2 a 4 : 3', P_('x'),
      Tbl(['Polyrytmus', 'Společná mřížka', 'Horní hlas', 'Spodní hlas'], [
        ['3 : 2', '6 dílů', '1, 3, 5', '1, 4'],
        ['2 : 3', '6 dílů', '1, 4', '1, 3, 5'],
        ['4 : 3', '1, 4, 7, 10', '1, 5, 9'],
        ['3 : 4', '1, 5, 9', '1, 4, 7, 10'],
      ]),
      row(PlayBtn('3 : 2', () => poly(3, 2)), PlayBtn('4 : 3', () => poly(4, 3)))),
    Sec('flexibilita', 'Udržet tempo a vlastní hlas', P_('x'),
      h('ul', {}, h('li', {}, 'Doby počítejte v duchu nebo nohou, i když hrajete jen pomlku.'), h('li', {}, 'U kánonu si nejdřív svůj hlas zazpívejte sám, potom s nahrávkou.'), h('li', {}, 'Zapisujete jednu linku z vícehlasu: sledujte její barvu a polohu, ostatní hlasy berte jako doprovod.'))),
  ];
  Q.nepr = {
    id: 's-ryt-nepr', title: 'Dělení doby sluchem', desc: 'Metronom ťuká doby, dřívko je dělí. Kolik not připadá na jednu dobu?',
    options: [{ key: 's', label: 'Výběr', values: [['z', '2, 3, 4'], ['v', '2 až 6']] }],
    gen: o => {
      const L = [[2, 'osminy (2)'], [3, 'triola (3)'], [4, 'šestnáctiny (4)'], ...(o.s === 'v' ? [[5, 'kvintola (5)'], [6, 'sextola (6)']] : [])];
      const x = pick(L);
      return { html: 'Jak se dělí doba?', play: () => deleni(x[0]), choices: L.map(y => y[1]), answer: x[1], explain: x[1] };
    }
  };
  Q.poly = {
    id: 's-polyrytmus', title: 'Polyrytmus sluchem', desc: 'Vysoký a hluboký hlas hrají současně různé dělení. Určete poměr horní : spodní.',
    gen: () => {
      const L = [[3, 2], [2, 3], [4, 3], [3, 4]], x = pick(L), nm = y => `${y[0]} : ${y[1]}`;
      return { html: 'Jaký poměr zazněl (horní : spodní)?', play: () => poly(x[0], x[1]), choices: L.map(nm), answer: nm(x), explain: `horní hlas ${x[0]} údery, spodní ${x[1]} za stejnou dobu` };
    }
  };
  Q.rytPojmy = qa('s-ryt-pojmy', 'Rytmické pojmy', [
    ['Kolik šestnáctin trvá dvakrát tečkovaná čtvrťová nota?', '7', ['6', '5', '8']],
    ['Co je kvintola?', 'pět not v čase čtyř', ['pět not v čase tří', 'pět not v čase šesti', 'pět dob v taktu']],
    ['V jakém taktu se nejčastěji objevuje duola?', 'v 6/8', ['ve 4/4', 've 2/4', 've 3/4']],
    ['Jaká společná mřížka slouží k ťukání polyrytmu 3 : 2?', '6 dílů', ['5 dílů', '3 díly', '12 dílů']],
    ['Jaká společná mřížka slouží k ťukání polyrytmu 4 : 3?', '12 dílů', ['7 dílů', '6 dílů', '8 dílů']],
    ['Jak se v systému takadimi vyslovují čtyři šestnáctiny na dobu?', 'ta ka di mi', ['ta di ta di', 'ti-ri-ti-ri', 'ta ki da mi']],
    ['Jak se rozloží takt 7/8, když jsou doby 2 + 2 + 3?', 'dvě krátké doby a jedna dlouhá', ['tři stejné doby', 'jedna dlouhá a dvě krátké', 'sedm stejných dob']],
  ]);

  /* ---------- Melodické diktáty ---------- */
  const DUR = [0, 2, 4, 5, 7, 9, 11], MOL = [0, 2, 3, 5, 7, 8, 10];
  const mod = (b, iv) => Snd.melody([...iv.map(i => b + i), b + 12], 0.32, 0.3);
  S['s-diktat'] = () => [
    Sec('stupne', 'Stupně a jejich tah', P_('x'),
      Tbl(['Stupeň', 'V C dur', 'Chování v melodii'], [
        ['I', 'c', 'nejstabilnější, cíl melodie'],
        ['II', 'd', 'nestabilní, vede k I nebo III'],
        ['III', 'e', 'stabilní, tón tónického kvintakordu'],
        ['IV', 'f', 'tíhne o půltón dolů ke III'],
        ['V', 'g', 'stabilní, opěrný tón melodie'],
        ['VI', 'a', 'tíhne dolů k V'],
        ['VII', 'h', 'citlivý tón, tíhne o půltón nahoru k I'],
      ]),
      row(PlayBtn('kadence a VII → I', () => { kad(60, false); Snd.melody([71, 72], 0.7, 0.8, 3.6); }), PlayBtn('kadence a IV → III', () => { kad(60, false); Snd.melody([65, 64], 0.7, 0.8, 3.6); }))),
    Sec('mody-mel', 'Melodie v modech a dalších stupnicích', P_('x'),
      Tbl(['Stupnice', 'Ve srovnání s', 'Charakteristický tón'], [
        ['dórská', 'moll', 'velká sexta'],
        ['frygická', 'moll', 'malá sekunda'],
        ['lydická', 'dur', 'zvětšená kvarta'],
        ['mixolydická', 'dur', 'malá septima'],
        ['lokrická', 'moll', 'malá sekunda a zmenšená kvinta'],
        ['pentatonika', 'dur nebo moll', 'chybějí půltóny'],
        ['bluesová', 'mollová pentatonika', 'přidaná zmenšená kvinta'],
        ['celotónová', '–', 'samé celé tóny, chybí čistá kvinta'],
      ]),
      row(PlayBtn('dórská', () => mod(62, [0, 2, 3, 5, 7, 9, 10])), PlayBtn('frygická', () => mod(64, [0, 1, 3, 5, 7, 8, 10])), PlayBtn('lydická', () => mod(65, [0, 2, 4, 6, 7, 9, 11])), PlayBtn('mixolydická', () => mod(67, [0, 2, 4, 5, 7, 9, 10])), PlayBtn('celotónová', () => mod(60, [0, 2, 4, 6, 8, 10])))),
    Sec('dvojhlas', 'Dvojhlas: pohyb hlasů', P_('x'),
      Tbl(['Pohyb', 'Co slyšíte', 'Na co dát pozor'], [
        ['rovný', 'hlasy jdou stejným směrem o stejný interval', 'v tercii a sextě zní jako jedna barva'],
        ['souběžný', 'stejným směrem, interval se mění', 'sledujte, který hlas skáče'],
        ['protipohyb', 'hlasy se rozcházejí nebo sbíhají', 'nejsnáz se zapisuje, hlasy se nepletou'],
        ['boční', 'jeden hlas drží tón, druhý se pohybuje', 'držený tón je opora, od něj počítejte intervaly'],
      ]),
      row(PlayBtn('rovný v tercii', () => { Snd.melody([64, 65, 67, 65, 64], 0.5, 0.48); Snd.melody([60, 62, 64, 62, 60], 0.5, 0.48); }), PlayBtn('protipohyb', () => { Snd.melody([67, 69, 71, 72], 0.5, 0.48); Snd.melody([60, 57, 55, 48], 0.5, 0.48); }))),
    Sec('chyby', 'Časté chyby v diktátu', P_('x'),
      Tbl(['Chyba', 'Co pomůže'], [
        ['celá melodie posunutá o stupeň', 'ověřte první tón proti tónice, zazpívejte si kadenci'],
        ['záměna tercie a kvarty, sexty a septimy', 'zazpívejte si všechny tóny mezi nimi'],
        ['chybná oktáva po velkém skoku', 'poslední tón porovnejte s prvním'],
        ['zapomenutá posuvka u chromatického tónu', 'zjistěte, ke kterému tónu chromatický tón vede'],
        ['takt nesedí', 'sečtěte hodnoty v každém taktu, hledejte chybějící pomlku nebo tečku'],
      ])),
  ];
  Q.stupen = {
    id: 's-stupen', title: 'Stupeň tóniny sluchem', desc: 'Zazní kadence a po ní jeden tón. Který je to stupeň?',
    options: [{ key: 'k', label: 'Tónina', values: [['dur', 'dur'], ['moll', 'moll (přirozená)']] }, { key: 'r', label: 'Stupně', values: [['h', 'I, III, V'], ['v', 'všechny']], def: 'v' }],
    gen: o => {
      const t = 55 + rnd(8), moll = o.k === 'moll', SC = moll ? MOL : DUR;
      const L = o.r === 'h' ? [0, 2, 4] : [0, 1, 2, 3, 4, 5, 6];
      const d = pick(L), m = t + SC[d];
      return { html: `Kadence v ${moll ? 'moll' : 'dur'}, potom tón. Který stupeň zazněl?`, play: () => { kad(t, moll); Snd.note(m, 3.7, 1.6); }, choices: L.map(i => RIM[i]), answer: RIM[d], explain: `${RIM[d]}. stupeň` };
    }
  };
  Q.modTon = qa('s-mody-ton', 'Charakteristické tóny stupnic', [
    ['Který tón odlišuje dórskou stupnici od přirozené moll?', 'velká sexta', ['malá sekunda', 'velká septima', 'zvětšená kvarta']],
    ['Který tón odlišuje frygickou stupnici od přirozené moll?', 'malá sekunda', ['velká sexta', 'zmenšená kvinta', 'malá tercie']],
    ['Který tón odlišuje lydickou stupnici od dur?', 'zvětšená kvarta', ['malá septima', 'malá sexta', 'malá tercie']],
    ['Který tón odlišuje mixolydickou stupnici od dur?', 'malá septima', ['zvětšená kvarta', 'malá sekunda', 'velká sexta']],
    ['Který interval chybí celotónové stupnici?', 'čistá kvinta', ['velká tercie', 'velká sekunda', 'malá septima']],
    ['Co má pentatonika navíc nebo méně proti dur?', 'chybějí jí oba půltónové kroky (IV a VII)', ['má navíc citlivý tón', 'chybí jí kvinta', 'má navíc zvětšenou kvartu']],
    ['Který tón přidává bluesová stupnice k mollové pentatonice?', 'zmenšenou kvintu', ['velkou sextu', 'velkou septimu', 'malou sekundu']],
    ['Který stupeň dur je citlivý tón?', 'VII', ['IV', 'II', 'VI']],
    ['Kam tíhne IV. stupeň dur?', 'o půltón dolů ke III', ['o půltón nahoru k V', 'o celý tón nahoru', 'k I skokem']],
  ]);

  /* ---------- Harmonické diktáty ---------- */
  const MODUL = [
    ['do dominanty', 'objeví se zvýšený IV. stupeň (v C dur fis)', t => [[t + 9, 'mi'], [t + 2, '7'], [t + 7, 'dur'], [t, 'dur'], [t + 2, '7'], [t + 7, 'dur']]],
    ['do subdominanty', 'objeví se snížený VII. stupeň (v C dur b)', t => [[t, '7'], [t + 5, 'dur'], [t + 10, 'dur'], [t + 7, 'mi'], [t, '7'], [t + 5, 'dur']]],
    ['do paralelní moll', 'objeví se zvýšený V. stupeň (v C dur gis) jako citlivý tón', t => [[t + 2, 'mi'], [t + 4, '7'], [t + 9, 'mi'], [t + 5, 'dur'], [t + 4, '7'], [t + 9, 'mi']]],
    ['bez modulace', 'zůstávají jen tóny výchozí tóniny', t => [[t + 9, 'mi'], [t + 2, 'mi'], [t + 7, '7'], [t, 'dur'], [t + 7, '7'], [t, 'dur']]],
  ];
  S['s-harmonie'] = () => [
    Sec('bas', 'Jak slyšet bas', P_('x'),
      Tbl(['Postup', 'Bas', 'Poznávací znak'], [
        ['V – I', 'kvarta nahoru nebo kvinta dolů', 'nejsilnější závěr'],
        ['IV – V', 'krok nahoru', 'příprava dominanty'],
        ['V – VI', 'krok nahoru', 'přerušený (klamný) závěr, místo tóniky přijde moll'],
        ['I – I6', 'tercie nahoru', 'stejný akord, jen bas se pohne'],
        ['K⁶₄ – V', 'bas stojí', 'nad stojícím basem se akord změní'],
      ]),
      row(PlayBtn('I – IV – V – I', () => kad(60, false)), PlayBtn('V – VI', () => seq([[60, 'dur'], [67, '7'], [69, 'mi']])))),
    Sec('modulace', 'Modulace sluchem', P_('x'),
      Tbl(['Modulace z dur', 'Poznávací tón'], MODUL.slice(0, 3).map(x => [x[0], x[1]])),
      row(...MODUL.slice(0, 3).map(x => PlayBtn(x[0], () => { kad(60, false); seq(x[2](60), 0.85, 3.4); })))),
    Sec('chromatika', 'Chromatické postupy', P_('x'),
      Tbl(['Postup', 'Kde je chromatika', 'Příklad'], [
        ['lamentový bas', 'bas sestupuje po půltónech od tóniky k dominantě', 'd moll: d – cis – c – h – b – a'],
        ['chromatická linka v akordu', 'jeden tón akordu se pohybuje po půltónech', 'C – C(#5) – C6 – C7'],
        ['line cliché v moll', 'tón tóniky klesá po půltónech', 'Ami – Ami(maj7) – Ami7 – Ami6'],
        ['vedlejší dominanta', 'zvýšený tón jako citlivý tón k cílovému akordu', 'C – A7 – Dmi (cis vede k d)'],
      ]),
      row(PlayBtn('lamentový bas', () => Snd.melody([50, 49, 48, 47, 46, 45], 0.6, 0.58)),
        PlayBtn('C – C(#5) – C6 – C7', () => [[67], [68], [69], [70]].forEach((x, i) => Snd.chord([48, 60, 64, ...x], i * 0.9, 0.85))),
        PlayBtn('line cliché', () => [69, 68, 67, 66].forEach((x, i) => Snd.chord([45, 60, 64, x], i * 0.9, 0.85))))),
    Sec('jazz-sluch', 'Jazzové postupy sluchem', P_('x'),
      Tbl(['Postup', 'Bas', 'Jak ho poznáte'], [
        ['II – V – I', 'kvarta nahoru, kvarta nahoru', 'mollový septakord, dominanta, tónika'],
        ['subV – I', 'půltón dolů', 'dominanta s chromaticky klesajícím basem'],
        ['řetěz dominant', 'stále kvarta nahoru', 'samé dominantní septakordy'],
        ['I – VI – II – V', 'kvarta nahoru od VI', 'kruh, který se vrací k tónice'],
        ['zmenšený průchodný', 'půltón nahoru', 'I – #Idim7 – IImi7: bas stoupá chromaticky'],
      ]),
      row(PlayBtn('II – V – I', () => [[38, 60, 65, 69], [43, 59, 65, 69], [36, 59, 64, 67]].forEach((x, i) => Snd.chord(x, i * 1, 0.95))),
        PlayBtn('II – subV – I', () => [[38, 60, 65, 69], [37, 59, 65, 68], [36, 59, 64, 67]].forEach((x, i) => Snd.chord(x, i * 1, 0.95))))),
  ];
  Q.modul = {
    id: 's-modulace', title: 'Modulace sluchem', desc: 'Po kadenci výchozí tóniny přijde postup. Kam směřuje?',
    gen: () => {
      const t = 57 + rnd(7), x = pick(MODUL);
      return { html: 'Kam postup moduluje?', play: () => { kad(t, false); seq(x[2](t), 0.85, 3.4); }, choices: MODUL.map(y => y[0]), answer: x[0], explain: `${x[0]}: ${x[1]}` };
    }
  };

  /* ---------- Akordy sluchem ---------- */
  S['s-akordy'] = () => [
    Sec('kvinta-sluch', 'Čtyři druhy kvintakordů', P_('x'),
      Tbl(['Kvintakord', 'Tercie', 'Kvinta', 'Pomůcka'], [
        ['durový', 'velká', 'čistá', 'stabilní, jasný'],
        ['mollový', 'malá', 'čistá', 'stabilní, tmavší'],
        ['zmenšený', 'malá', 'zmenšená', 'nestabilní, napjatý, chce se rozvést'],
        ['zvětšený', 'velká', 'zvětšená', 'nejasný, zní stejně ve všech obratech'],
      ]),
      row(...[['dur', 'durový'], ['mi', 'mollový'], ['zm', 'zmenšený'], ['zv', 'zvětšený']].map(([q, n]) => PlayBtn(n, () => { const v = KV[q].map(i => 60 + i); Snd.melody(v, 0.4, 0.45); Snd.chord(v, 1.4, 1.6); })))),
    Sec('sept-sluch', 'Jak rozeznat septakordy', P_('x'),
      Tbl(['Septakord', 'Kvintakord + septima', 'Pomůcka'], [
        ['velký (maj7)', 'durový + velká', 'měkký, septima půltón pod oktávou'],
        ['dominantní (7)', 'durový + malá', 'napětí, chce se rozvést'],
        ['malý mollový (mi7)', 'mollový + malá', 'měkký, klidný'],
        ['polozmenšený (mi7(b5))', 'zmenšený + malá', 'tmavý a nestabilní, méně než zmenšený'],
        ['zmenšený (dim7)', 'zmenšený + zmenšená', 'samé malé tercie, zní stejně ve všech obratech'],
        ['mollový s velkou septimou', 'mollový + velká', 'tmavý a zároveň ostrý'],
        ['zvětšený velký (maj7(#5))', 'zvětšený + velká', 'jasný, ale nejistý'],
      ]),
      Box('tip', '<p>Nejdřív poznejte spodní kvintakord (dur, moll, zmenšený), potom septimu: velká septima je půltón pod oktávou a tře se se základním tónem, malá septima je celý tón pod oktávou.</p>')),
    Sec('obrat-bas', 'Obrat podle basu', P_('x'),
      Tbl(['V basu je', 'Kvintakord', 'Septakord'], [
        ['základní tón', 'základní tvar', 'základní tvar'],
        ['tercie', 'sextakord', 'kvintsextakord'],
        ['kvinta', 'kvartsextakord', 'terckvartakord'],
        ['septima', '–', 'sekundakord'],
      ]),
      row(PlayBtn('D⁷ a jeho obraty', () => [[43, 59, 62, 65], [47, 55, 62, 65], [50, 55, 59, 65], [53, 55, 59, 62]].forEach((x, i) => Snd.chord(x, i * 1.3, 1.2))))),
  ];
  Q.septPojmy = qa('s-sept-pojmy', 'Septakordy a obraty – pojmy', [
    ['Z čeho se skládá polozmenšený septakord?', 'ze zmenšeného kvintakordu a malé septimy', ['ze zmenšeného kvintakordu a zmenšené septimy', 'z mollového kvintakordu a malé septimy', 'z durového kvintakordu a malé septimy']],
    ['Z čeho se skládá velký septakord?', 'z durového kvintakordu a velké septimy', ['z durového kvintakordu a malé septimy', 'z mollového kvintakordu a velké septimy', 'ze zvětšeného kvintakordu a malé septimy']],
    ['Který septakord zní stejně ve všech obratech?', 'zmenšený', ['polozmenšený', 'dominantní', 'malý mollový']],
    ['Který kvintakord zní stejně ve všech obratech?', 'zvětšený', ['zmenšený', 'mollový', 'durový']],
    ['Jak se jmenuje obrat septakordu se septimou v basu?', 'sekundakord', ['terckvartakord', 'kvintsextakord', 'kvartsextakord']],
    ['Jak se jmenuje obrat septakordu s tercií v basu?', 'kvintsextakord', ['sekundakord', 'terckvartakord', 'sextakord']],
    ['Jak se jmenuje obrat kvintakordu s kvintou v basu?', 'kvartsextakord', ['sextakord', 'terckvartakord', 'sekundakord']],
    ['Jak daleko pod oktávou leží velká septima?', 'o půltón', ['o celý tón', 'o malou tercii', 'o velkou tercii']],
  ]);

  /* ---------- Intonace ---------- */
  S['s-intonace'] = () => [
    Sec('cista', 'Čistá intonace a temperované ladění', P_('x'),
      Tbl(['Interval', 'Poměr frekvencí', 'Čistě (centy)', 'Temperovaně (centy)', 'Temperovaně o'], [
        ['oktáva', '2 : 1', '1200', '1200', '0'],
        ['čistá kvinta', '3 : 2', '702', '700', '−2'],
        ['čistá kvarta', '4 : 3', '498', '500', '+2'],
        ['velká tercie', '5 : 4', '386', '400', '+14'],
        ['malá tercie', '6 : 5', '316', '300', '−16'],
        ['velká sexta', '5 : 3', '884', '900', '+16'],
      ]),
      Box('def', '<p><b>Cent</b> je setina temperovaného půltónu. Oktáva má 1200 centů.</p>')),
    Sec('kanon', 'Zpěv kánonu', P_('x'),
      h('ul', {}, h('li', {}, 'Svůj hlas se naučte zpaměti, dřív než začnete zpívat s ostatními.'), h('li', {}, 'Poslouchejte, s kým váš hlas tvoří souzvuk, ne kdo zpívá stejně jako vy.'), h('li', {}, 'Počítejte takty: nástup druhého hlasu je pevně daný.')),
      row(PlayBtn('kánon: jeden hlas', () => Snd.melody([60, 64, 67, 64, 67, 67, 72, 72, 76, 74, 72, 67, 72, 72, 72, 72], 0.4, 0.38)),
        PlayBtn('kánon: dva hlasy', () => { const m = [60, 64, 67, 64, 67, 67, 72, 72, 76, 74, 72, 67, 72, 72, 72, 72]; Snd.melody(m, 0.4, 0.38); Snd.melody(m.map(x => x - 12), 0.4, 0.38, 1.6); }))),
    Sec('vnitrni', 'Vnitřní sluch a pamětné tóny', P_('x'),
      Tbl(['Opora', 'Jak ji použít'], [
        ['ladicí tón a¹ = 440 Hz', 'zapamatujte si ho z ladění nástroje a odvozujte od něj'],
        ['nejnižší a nejvyšší tón vlastního hlasu', 'víte, kde jste v rozsahu'],
        ['prázdné struny nebo známý tón nástroje', 'spojení s hmatem pomáhá paměti'],
        ['zpěv v duchu', 'tón nejdřív představit, teprve potom zazpívat'],
      ])),
    Sec('soudoba', 'Intonace soudobé hudby', P_('x'),
      Tbl(['Interval', 'Opora pro zpěv'], [
        ['malá sekunda', 'zpívejte jako citlivý tón k cíli'],
        ['tritón', 'leží mezi čistou kvartou a čistou kvintou'],
        ['velká septima', 'půltón pod oktávou: představte si oktávu a vraťte se'],
        ['malá septima', 'celý tón pod oktávou, nebo dvě kvarty nad sebou'],
        ['malá nona', 'půltón nad oktávou'],
        ['zmenšená oktáva', 'enharmonicky velká septima, zpívá se stejně'],
      ]),
      row(PlayBtn('tritón mezi č4 a č5', () => Snd.melody([60, 65, 60, 66, 60, 67], 0.5, 0.48)), PlayBtn('v7 jako oktáva bez půltónu', () => Snd.melody([60, 72, 71], 0.7, 0.68)))),
    Sec('synteza', 'Zpěv s vlastním rytmickým doprovodem', P_('x'),
      h('ol', {}, h('li', {}, 'Nacvičte doprovod (tleskání, ťukání) samostatně, až jde bez přemýšlení.'), h('li', {}, 'Melodii vyslovte v rytmu na slabiky bez výšky tónu.'), h('li', {}, 'Melodii zazpívejte bez doprovodu.'), h('li', {}, 'Spojte obojí pomalu, potom zrychlujte.'))),
  ];
  Q.intPojmy = qa('s-int-pojmy', 'Intonace a ladění', [
    ['Kolik centů má temperovaný půltón?', '100', ['50', '12', '200']],
    ['Kolik centů má oktáva?', '1200', ['1000', '700', '1100']],
    ['Jaký poměr frekvencí má čistá kvinta?', '3 : 2', ['4 : 3', '5 : 4', '2 : 1']],
    ['Jaký poměr frekvencí má čistá velká tercie?', '5 : 4', ['6 : 5', '3 : 2', '9 : 8']],
    ['Je čistá velká tercie vyšší, nebo nižší než temperovaná?', 'nižší asi o 14 centů', ['vyšší asi o 14 centů', 'stejná', 'nižší asi o 2 centy']],
    ['Je čistá kvinta vyšší, nebo nižší než temperovaná?', 'vyšší asi o 2 centy', ['nižší asi o 2 centy', 'vyšší asi o 14 centů', 'stejná']],
    ['Jak se zpívá tritón, když nemáte oporu v tónině?', 'mezi čistou kvartou a čistou kvintou', ['jako dvě malé tercie nad sebou od oktávy', 'jako velká sexta bez půltónu', 'jako dvě kvinty']],
    ['Jak si představit velkou septimu?', 'půltón pod oktávou', ['celý tón pod oktávou', 'půltón nad sextou', 'dvě kvinty nad sebou']],
    ['Jaký je ladicí tón a¹?', '440 Hz', ['432 Hz', '220 Hz', '880 Hz']],
  ]);

  /* ---------- Zpěv obratů akordů ---------- */
  const AKK = {
    dur: ['durový', 'durového kvintakordu', [0, 4, 7]], mi: ['mollový', 'mollového kvintakordu', [0, 3, 7]],
    zm: ['zmenšený', 'zmenšeného kvintakordu', [0, 3, 6]], zv: ['zvětšený', 'zvětšeného kvintakordu', [0, 4, 8]],
    d7: ['dominantní septakord', 'dominantního septakordu', [0, 4, 7, 10]], v7: ['velký septakord', 'velkého septakordu', [0, 4, 7, 11]],
    mm7: ['malý mollový septakord', 'malého mollového septakordu', [0, 3, 7, 10]], hd: ['malý zmenšený (polozmenšený) septakord', 'malého zmenšeného septakordu', [0, 3, 6, 10]],
    zm7: ['zmenšený septakord', 'zmenšeného septakordu', [0, 3, 6, 9]], vm7: ['velký mollový septakord', 'velkého mollového septakordu', [0, 3, 7, 11]],
  };
  const OBR3 = ['kvintakord', 'sextakord', 'kvartsextakord'], OBR4 = ['septakord', 'kvintsextakord', 'terckvartakord', 'sekundakord'];
  const CLEN = ['základ', 'tercie', 'kvinta', 'septima'], PORADI = ['nejnižší tón', 'druhý tón zdola', 'třetí tón zdola', 'čtvrtý tón zdola'];
  const IVS = ['', 'm2', 'v2', 'm3', 'v3', 'č4', 'tritón', 'č5'];
  const obratJm = (k, i) => { const [adj, gen, iv] = AKK[k]; if (iv.length === 3) return `${adj} ${OBR3[i]}`; return i ? `${OBR4[i]} (obrat ${gen})` : adj; };
  Q.obratZpev = {
    id: 's-obrat-zpev', title: 'Zazpívejte akord a jeho obraty', mode: 'sing', desc: 'Vyberte druhy akordů a obraty, které chcete cvičit (lze víc najednou). Zazní jeden tón akordu, zazpívejte celý akord rozloženě od nejnižšího tónu nahoru. Oktáva nezáleží.',
    options: [
      { key: 'ak', label: 'Kvintakordy a septakordy', multi: true, def: ['dur', 'mi'], values: [['dur', 'durový'], ['mi', 'mollový'], ['zm', 'zmenšený'], ['zv', 'zvětšený'], ['d7', 'dominantní sept.'], ['v7', 'velký sept.'], ['mm7', 'malý mollový sept.'], ['hd', 'malý zmenšený sept.'], ['zm7', 'zmenšený sept.'], ['vm7', 'velký mollový sept.']] },
      { key: 'ob', label: 'Tvar a obraty', multi: true, def: [0, 1, 2], values: [[0, 'základní tvar'], [1, '1. obrat (sextakord, kvintsextakord)'], [2, '2. obrat (kvartsextakord, terckvartakord)'], [3, '3. obrat (sekundakord)']] },
      { key: 'z', label: 'Zazní', values: [['b', 'nejnižší tón'], ['r', 'jiný tón akordu'], ['x', 'náhodně']] },
    ],
    gen: o => {
      const L = o.ak.filter(k => AKK[k]);
      let P = []; (L.length ? L : ['dur']).forEach(k => o.ob.forEach(i => { if (i < AKK[k][2].length) P.push([k, i]); }));
      if (!P.length) (L.length ? L : ['dur']).forEach(k => AKK[k][2].forEach((_, i) => P.push([k, i])));
      const [k, i] = pick(P), iv = AKK[k][2], n = iv.length;
      const rel = iv.map((_, j) => iv[(i + j) % n] + 12 * Math.floor((i + j) / n) - iv[i]);
      const b = 50 + rnd(8), ms = rel.map(r => b + r), cl = iv.map((_, j) => CLEN[(i + j) % n]);
      const z = o.z === 'b' ? 0 : o.z === 'r' ? 1 + rnd(n - 1) : rnd(n);
      const jm = obratJm(k, i);
      return {
        html: `Zazpívejte <b>${jm}</b>. Zazní ${z ? `jeho <b>${cl[z]}</b> (${PORADI[z]})` : `nejnižší tón (${cl[0]})`}.`,
        play: () => Snd.note(ms[z], 0, 1.5),
        sing: { notes: ms, labels: cl, hint: 'Zpívejte od nejnižšího tónu nahoru, každý tón chvíli podržte. Oktáva nezáleží.' },
        expect: { notes: ms, seq: true, pc: true, range: [45, 84], hint: 'Zahrajte tóny akordu postupně od nejnižšího.' },
        solutionPlay: () => { Snd.melody(ms, 0.5, 0.48); Snd.chord(ms, n * 0.5 + 0.2, 1.5); },
        explain: `${jm}: ${cl.join(' – ')}, intervaly zdola ${rel.slice(1).map((r, j) => IVS[r - rel[j]]).join(' + ')}`,
      };
    },
  };

  /* ---------- Řetěz obratů nahoru a dolů ---------- */
  Q.retez = {
    id: 's-retez-akordu', title: 'Řetěz akordů nahoru a dolů', desc: 'Zazní tón. Zazpívejte od něj zadaný akord nahoru, z jeho horního tónu další dolů a tak dál. Každý akord začíná posledním zazpívaným tónem. Oktáva nezáleží.',
    options: [
      Q.obratZpev.options[0], Q.obratZpev.options[1],
      { key: 'sm', label: 'Směr', values: [['s', 'střídavě nahoru a dolů'], ['n', 'náhodně']] },
      { key: 'zd', label: 'Zadání', values: [['p', 'postupně'], ['c', 'celý řetěz předem']] },
      { key: 'n', label: 'Akordů', values: [[4, '4'], [6, '6'], [8, '8'], [10, '10']], def: 8 },
    ],
    gen: o => {
      const L = o.ak.filter(k => AKK[k]), P = [];
      (L.length ? L : ['dur']).forEach(k => o.ob.forEach(i => { if (i < AKK[k][2].length) P.push([k, i]); }));
      if (!P.length) (L.length ? L : ['dur']).forEach(k => AKK[k][2].forEach((_, i) => P.push([k, i])));
      const start = 52 + rnd(8); let cur = start, prev = null;
      const R = [];
      for (let s = 0; s < o.n; s++) {
        let up = o.sm === 's' ? s % 2 === 0 : Math.random() < 0.5;
        if (cur > 67) up = false; else if (cur < 48) up = true;
        let ki; do ki = pick(P); while (P.length > 1 && prev && ki[0] === prev[0] && ki[1] === prev[1]);
        prev = ki;
        const [k, i] = ki, iv = AKK[k][2], n = iv.length;
        const rel = iv.map((_, j) => iv[(i + j) % n] + 12 * Math.floor((i + j) / n) - iv[i]);
        const cl = iv.map((_, j) => CLEN[(i + j) % n]);
        const ms = up ? rel.map(r => cur + r) : rel.map(r => cur - rel[n - 1] + r).reverse();
        R.push({ jm: obratJm(k, i), up, ms, cl: up ? cl : cl.slice().reverse() });
        cur = ms[n - 1];
      }
      const zadani = (r, j) => `${j + 1}. ${r.jm} ${r.up ? '↑ nahoru' : '↓ dolů'}`;
      const q = {
        html: `Zazní tón. Zazpívejte řetěz ${o.n} akordů${o.zd === 'p' ? ', další akord se ukáže po zazpívání předchozího' : ''}.`,
        play: () => Snd.note(start, 0, 1.5),
        solutionPlay: () => { let t = 0; R.forEach(r => { Snd.melody(r.ms, 0.42, 0.4, t); t += r.ms.length * 0.42 + 0.35; }); },
        explain: '',
        custom: (host, finish, onClean) => {
          let ci = 0, ti = 0, since = 0, fin = false; const bad = new Set();
          const stBtn = h('button', { class: 'btn', onclick: async () => { const ok = await Mic.start(); stBtn.textContent = ok ? 'Mikrofon běží' : 'Mikrofon nepovolen'; stBtn.disabled = ok; } }, Mic.running ? 'Mikrofon běží' : '🎤 Zapnout mikrofon');
          if (Mic.running) stBtn.disabled = true;
          const list = h('ol', { class: 'retez' });
          const tuner = h('div', { class: 'tuner' }, h('div', { class: 'tn' }, '–'), h('div', { class: 'tbar' }, h('i')), h('div', { class: 'tprog' }));
          const btnTon = h('button', { class: 'btn ghost', onclick: () => { Snd.stopAll(); Snd.note(R[ci].ms[0], 0, 1.2); } }, 'Zahrát počáteční tón');
          const btnHint = h('button', { class: 'btn ghost', onclick: () => { bad.add(ci); Snd.stopAll(); Snd.melody(R[ci].ms, 0.45, 0.43); draw(); } }, 'Nápověda: zahrát akord');
          const btnSkip = h('button', { class: 'btn ghost', onclick: () => { bad.add(ci); Snd.stopAll(); Snd.melody(R[ci].ms, 0.45, 0.43); nextChord(); } }, 'Nevím, přeskočit');
          host.append(h('p', { class: 'hint' }, 'Zpívejte tóny po jednom a každý chvíli podržte. Nápověda a přeskočení se počítají jako chyba.'),
            row(stBtn), list, tuner, row(btnTon, btnHint, btnSkip));
          function draw() {
            list.innerHTML = '';
            R.forEach((r, j) => {
              if (o.zd === 'p' && j > ci) return;
              const st = j < ci ? (bad.has(j) ? ' ✗' : ' ✓') : '';
              list.append(h('li', { class: j === ci && !fin ? 'cur' : j < ci ? (bad.has(j) ? 'bad' : 'ok') : '' }, zadani(r, j).replace(/^\d+\. /, '') + st));
            });
            const r = R[ci]; if (!r || fin) return;
            tuner.querySelector('.tprog').innerHTML = r.cl.map((c, i) => `<span class="${i < ti ? 'ok' : i === ti ? 'cur' : ''}">${c}</span>`).join('');
          }
          function nextChord() {
            ci++; ti = 0; since = 0;
            if (ci >= R.length) {
              fin = true; draw();
              const good = R.length - bad.size;
              q.explain = `správně ${good} z ${R.length}` + (bad.size ? `; chyby: ${[...bad].map(j => j + 1).join(', ')}. akord` : '');
              finish(bad.size === 0); return;
            }
            draw();
          }
          const off = Mic.on(m => {
            if (fin) return;
            const tn = tuner.querySelector('.tn'), bar = tuner.querySelector('.tbar i');
            if (!m) { tn.textContent = '–'; bar.style.left = '50%'; since = 0; return; }
            const tgt = R[ci].ms[ti];
            const diff = (((m.midi - tgt) * 100 % 1200) + 1800) % 1200 - 600;
            tn.innerHTML = `${T.name(T.spellMidi(m.note))} <small>${m.cents > 0 ? '+' : ''}${m.cents} c</small>`;
            bar.style.left = (50 + Math.max(-100, Math.min(100, diff)) / 2) + '%';
            bar.className = Math.abs(diff) < 40 ? 'good' : '';
            if (Math.abs(diff) < 40) {
              if (!since) since = performance.now();
              if (performance.now() - since > 400) { since = 0; ti++; if (ti >= R[ci].ms.length) nextChord(); else draw(); }
            } else since = 0;
          });
          onClean(off);
          draw();
        },
      };
      return q;
    },
  };

  /* ---------- Zpěv stupňů po kadenci ---------- */
  const MODY = {
    dur: ['dur', [0, 2, 4, 5, 7, 9, 11], [[0, 'dur'], [5, 'dur'], [7, '7'], [0, 'dur']]],
    aio: ['moll přirozená (aiolská)', [0, 2, 3, 5, 7, 8, 10], [[0, 'mi'], [5, 'mi'], [7, 'mi'], [0, 'mi']]],
    har: ['moll harmonická', [0, 2, 3, 5, 7, 8, 11], [[0, 'mi'], [5, 'mi'], [7, '7'], [0, 'mi']]],
    mel: ['moll melodická', [0, 2, 3, 5, 7, 9, 11], [[0, 'mi'], [5, 'dur'], [7, '7'], [0, 'mi']]],
    dor: ['dórská', [0, 2, 3, 5, 7, 9, 10], [[0, 'mi'], [5, 'dur'], [0, 'mi']]],
    fry: ['frygická', [0, 1, 3, 5, 7, 8, 10], [[0, 'mi'], [1, 'dur'], [0, 'mi']]],
    lyd: ['lydická', [0, 2, 4, 6, 7, 9, 11], [[0, 'dur'], [2, 'dur'], [0, 'dur']]],
    mix: ['mixolydická', [0, 2, 4, 5, 7, 9, 10], [[0, 'dur'], [10, 'dur'], [0, 'dur']]],
  };
  /* číslo stupně podle durové řady (♭2, ♭3, ♯4, ♭6, ♭7), znaménko podle vlastní stupnice */
  const REFC = [1, 2, 2, 3, 3, 4, 4, 5, 6, 6, 7, 7];
  const stLab = (pc, SC) => { const d = SC.indexOf(pc); if (d >= 0) return { l: `${d + 1}`, alt: false }; const x = REFC[pc], up = pc > SC[x - 1]; return { l: `${up ? '♯' : '♭'}${x}`, alt: true, w: `${up ? 'zvýšený' : 'snížený'} ${x}. stupeň` }; };
  Q.stupenZpev = {
    id: 's-stupen-zpev', title: 'Zazpívejte stupeň po kadenci', mode: 'sing', desc: 'Zazní kadence tóniny. Zazpívejte zadaný stupeň nebo řadu stupňů. Oktáva nezáleží.',
    options: [
      { key: 'k', label: 'Tónina', values: [['dur', 'dur'], ['aio', 'moll přirozená'], ['har', 'moll harmonická'], ['mel', 'moll melodická'], ['dor', 'dórská'], ['fry', 'frygická'], ['lyd', 'lydická'], ['mix', 'mixolydická'], ['nah', 'náhodně']] },
      { key: 'u', label: 'Úkol', values: [[1, 'jeden stupeň'], [4, 'řada 4 tónů'], [6, 'řada 6 tónů']] },
      { key: 'r', label: 'Stupně', values: [['h', '1, 3, 5'], ['d', 'všechny v tónině'], ['a', 'i alterované']], def: 'd' },
    ],
    gen: o => {
      const mk = o.k === 'nah' ? pick(Object.keys(MODY)) : o.k, [jm, SC, KAD] = MODY[mk];
      const t = 55 + rnd(8);
      const dia = o.r === 'h' ? [0, 2, 4].map(d => SC[d]) : SC;
      const alt = o.r === 'a' ? [...Array(12).keys()].filter(pc => !SC.includes(pc)) : [];
      let rel;
      if (o.u === 1) {
        const L = dia.filter(pc => pc), pc = alt.length && Math.random() < 0.5 ? pick(alt) : pick(L);
        rel = [pc];
      } else {
        const pool = []; for (let r = -5; r <= 12; r++) { const pc = ((r % 12) + 12) % 12; if (dia.includes(pc) || alt.includes(pc)) pool.push(r); }
        const isAlt = r => alt.includes(((r % 12) + 12) % 12);
        rel = S5u(() => {
          const s = [0];
          while (s.length < o.u - 1) {
            const p = s[s.length - 1];
            let c = pool.filter(r => r !== p && Math.abs(r - p) <= 7);
            if (isAlt(p)) c = c.filter(r => !isAlt(r) && Math.abs(r - p) <= 2);
            else if (s.some(isAlt)) c = c.filter(r => !isAlt(r));
            if (!c.length) return null;
            const w = c.map(r => isAlt(r) ? 2 : 1 / Math.abs(r - p));
            let x = Math.random() * w.reduce((a, b) => a + b), j = 0; while ((x -= w[j]) > 0) j++;
            s.push(c[j]);
          }
          const p = s[s.length - 1], end = Math.abs(p) <= Math.abs(p - 12) ? 0 : 12;
          if (p === end || Math.abs(p - end) > 7 || (isAlt(p) && Math.abs(p - end) > 2)) return null;
          if (alt.length && !s.some(isAlt)) return null;
          return [...s, end];
        }) || [0, SC[2], SC[1], 0];
      }
      const ms = rel.map(r => t + r), lab = rel.map(r => stLab(((r % 12) + 12) % 12, SC));
      const kad = () => seq(KAD.map(([r, q]) => [t + r, q]), 0.8);
      const sc = [...SC, 12].map(r => t + r);
      const txt = lab.map(x => x.l).join(' – ');
      return {
        html: `Tónina <b>${jm}</b>, zazní kadence. Zazpívejte ${o.u === 1 ? `<b>${lab[0].l}. stupeň</b>` : `stupně <b>${txt}</b>`}.`,
        play: kad,
        node: row(PlayBtn('kadence', kad), PlayBtn('stupnice', () => Snd.melody(sc, 0.35, 0.33)), PlayBtn('tónika', () => Snd.note(t, 0, 1.2))),
        sing: { notes: ms, labels: lab.map(x => x.l), hint: 'Zpívejte stupně po jednom, každý chvíli podržte. Oktáva nezáleží.' },
        expect: { notes: ms, seq: true, pc: true, range: [48, 84], hint: o.u === 1 ? 'Zahrajte stupeň na klaviatuře.' : 'Zahrajte stupně postupně.' },
        solutionPlay: () => { kad(); Snd.melody(ms, 0.6, 0.55, KAD.length * 0.8 + 0.3); },
        explain: [txt, ...lab.filter(x => x.alt).map(x => `${x.l} = ${x.w}`)].join('; '),
      };
    },
  };
  const S5u = f => { for (let i = 0; i < 300; i++) { const r = f(); if (r) return r; } return null; };

  const ADDQ = { 's-rytmus': [Q.nepr, Q.poly, Q.rytPojmy], 's-diktat': [Q.stupen, Q.modTon], 's-harmonie': [Q.modul], 's-akordy': [Q.septPojmy], 's-intonace': [Q.obratZpev, Q.retez, Q.stupenZpev, Q.intPojmy] };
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
  App.EarSets.push(['Rytmus, stupně a modulace', [Q.nepr, Q.poly, Q.stupen, Q.modul]]);
  return { Q, S };
})();
