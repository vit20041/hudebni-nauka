/* Kontrapunkt – rozšíření kapitol: další oddíly, tabulky, ukázky, poslech a cvičení.
   Oddíly se vkládají před oddíl Cvičení, nová cvičení na jeho konec. Texty Základ / Do hloubky jsou v v6b.js. */
'use strict';
const KR = (() => {
  const L = F3.listen;
  const terms = (id, title, list, desc) => F3.terms(id, title, list, desc);
  const qa = (id, title, list) => F3.qa(id, title, list);
  const nm = p => T.base(p.step, p.alt);
  const Q = {};

  /* --- mody: [název, finála (step), repercussa (step), ambitus, autentický?] --- */
  const MODY = [
    ['dórský', 1, 5, 'd–d¹', true], ['hypodórský', 1, 3, 'A–a', false], ['frygický', 2, 0, 'e–e¹', true], ['hypofrygický', 2, 5, 'H–h', false],
    ['lydický', 3, 0, 'f–f¹', true], ['hypolydický', 3, 5, 'c–c¹', false], ['mixolydický', 4, 1, 'g–g¹', true], ['hypomixolydický', 4, 0, 'd–d¹', false],
    ['aiolský', 5, 2, 'a–a¹', true], ['jónský', 0, 4, 'c–c¹', true],
  ];
  const ST = s => T.STEPS[s];
  Q.mody = {
    id: 'k-modus', title: 'Církevní mody: finála, repercussa, ambitus', desc: 'Osm církevních modů a dva Glareanovy (aiolský a jónský).',
    gen: () => {
      const m = pick(MODY); const v = pick(['fin', 'rep', 'amb', 'kdo']);
      if (v === 'fin') return { html: `Jakou <b>finálu</b> má ${m[0]} modus?`, choices: makeChoices(ST(m[1]), T.STEPS, 4), answer: ST(m[1]), explain: `${m[0]}: finála ${ST(m[1])}, repercussa ${ST(m[2])}, ambitus ${m[3]}` };
      if (v === 'rep') return { html: `Jaká je <b>repercussa</b> (tenor, recitační tón) modu <b>${m[0]}</b>?`, choices: makeChoices(ST(m[2]), T.STEPS, 4), answer: ST(m[2]), explain: `${m[0]}: finála ${ST(m[1])}, repercussa ${ST(m[2])}` + (m[4] ? ' (v autentickém modu obvykle kvinta nad finálou, u frygického c)' : ' (v plagálním modu obvykle o tercii níž než v autentickém)') };
      if (v === 'amb') return { html: `Jaký <b>ambitus</b> má ${m[0]} modus?`, choices: makeChoices(m[3], [...new Set(MODY.map(x => x[3]))], 4), answer: m[3], explain: `${m[0]}: ${m[4] ? 'autentický, od finály k její oktávě' : 'plagální, kvartu pod finálou až kvintu nad ní'} (${m[3]})` };
      const ans = m[4] ? 'autentický' : 'plagální';
      return { html: `Je <b>${m[0]}</b> modus autentický, nebo plagální?`, choices: ['autentický', 'plagální'], answer: ans, explain: m[4] ? 'ambitus od finály k oktávě nad ní' : 'předpona hypo-: ambitus od kvarty pod finálou ke kvintě nad ní' };
    }
  };
  /* --- klauzule --- */
  const CL_MODE = { dor: ['dórský', 1], fryg: ['frygický', 2], mix: ['mixolydický', 4], aiol: ['aiolský', 5], ion: ['jónský', 0] };
  function clauses(k) {
    const f = CL_MODE[k][1]; const fin = T.P(f, 0, 4);
    const sub = k === 'fryg' ? T.P((f + 6) % 7, 0, 4) : T.down(fin, 'm2');
    const up2 = T.P((f + 1) % 7, 0, 4), v = T.P((f + 4) % 7, 0, 4);
    return { cant: `${nm(sub)}–${nm(fin)}`, ten: `${nm(up2)}–${nm(fin)}`, bas: `${nm(v)}–${nm(fin)}`, fin: nm(fin) };
  }
  Q.klauzule = {
    id: 'k-klauzule', title: 'Klauzule v modech', desc: 'Kroky hlasů v závěru: cantizans (citlivý tón → finála), tenorizans (sekunda shora), bassizans (kvinta → finála).',
    gen: () => {
      const k = pick(['dor', 'mix', 'aiol', 'ion', 'fryg']); const c = clauses(k);
      const hl = k === 'fryg' ? pick(['cant', 'ten']) : pick(['cant', 'ten', 'bas']);
      const N = { cant: 'cantizans', ten: 'tenorizans', bas: 'bassizans' };
      const pool = [c.cant, c.ten, c.bas, `${c.fin}–${c.fin}`, `${nm(T.P((CL_MODE[k][1] + 3) % 7, 0, 4))}–${c.fin}`];
      return { html: `Modus <b>${CL_MODE[k][0]}</b>: jakým krokem přichází do finály hlas <b>${N[hl]}</b>?`, choices: makeChoices(c[hl], [...new Set(pool)], 4), answer: c[hl],
        explain: `${N[hl]}: ${c[hl]}.` + (k === 'fryg' ? ' Ve frygickém se VII. stupeň nezvyšuje, cantizans jde celým tónem a tenorizans půltónem shora (frygický závěr).' : hl === 'cant' && !['ion', 'lyd'].includes(k) ? ' Citlivý tón se zvyšuje posuvkou (musica ficta).' : '') };
    }
  };
  Q.prutahy = qa('k-prutahy-druhy', 'Průtahy ve dvojhlasu', [
    ['Jak hodnotíte průtah 7–6 v horním hlase?', 'dobrý, nejčastější', ['zakázaný', 'jen v závěru skladby', 'jen pod cantem firmem'], 'septima se rozvádí krokem dolů do sexty'],
    ['Jak hodnotíte průtah 4–3 v horním hlase?', 'dobrý', ['zakázaný', 'jen ve frygickém modu', 'jen ve trojhlase']],
    ['Jak hodnotíte průtah 9–8 v horním hlase?', 'možný, ale méně vhodný (rozvod do oktávy)', ['nejlepší ze všech', 'zakázaný vždy', 'jen pod cantem firmem']],
    ['Jak hodnotíte průtah 2–1 v horním hlase?', 'nevhodný (rozvod do primy)', ['nejčastější', 'dobrý v závěru', 'povinný v kadenci']],
    ['Jak hodnotíte průtah 2–3 ve spodním hlase?', 'dobrý, nejčastější pod cantem firmem', ['zakázaný', 'jen nad cantem firmem', 'jen ve 4 : 1']],
    ['Jak hodnotíte průtah 4–5 ve spodním hlase?', 'dobrý', ['zakázaný', 'jen v trojhlase', 'jen ve frygickém závěru']],
    ['Jak hodnotíte průtah 7–8 ve spodním hlase?', 'nevhodný (rozvod do oktávy)', ['nejlepší', 'povinný v závěru', 'dobrý vždy']],
    ['Kam se rozvádí průtah ve spodním hlase?', 'krokem dolů, interval se zvětší (2–3, 4–5)', ['krokem nahoru', 'skokem o kvartu', 'zůstane ležet']],
  ]);
  Q.figury = terms('k-figury', 'Melodické figury vokálního kontrapunktu', [
    ['průchodný tón', 'disonance na lehké době mezi dvěma tóny, krokem jedním směrem'],
    ['střídavý tón', 'krokem odejde od konsonance a krokem se vrátí'],
    ['nota cambiata', 'disonance krokem dolů, potom skok o tercii dolů a krok nahoru'],
    ['průtah', 'připravená disonance na těžké době, rozvod krokem dolů'],
    ['anticipace (portamento)', 'předjímá tón následujícího akordu, typicky před závěrem'],
    ['ligatura', 'spojení dvou not stejné výšky přes taktovou čáru'],
    ['klauzule', 'závěrečná formule hlasu (cantizans, tenorizans, bassizans)'],
    ['musica ficta', 'posuvky, které se psaly jen někdy a doplňovali je zpěváci (citlivý tón, b místo h)'],
  ], 'Přiřaďte pojem k popisu.');
  Q.kanon = terms('k-kanon', 'Druhy kánonu', [
    ['kánon v unisonu', 'risposta začíná od stejného tónu jako proposta'],
    ['kánon v kvintě', 'risposta je o kvintu výš (nebo kvartu níž)'],
    ['nekonečný (cirkulární) kánon', 'konec navazuje na začátek a kánon se dá opakovat stále dokola'],
    ['račí kánon', 'risposta je proposta pozpátku'],
    ['zrcadlový kánon (v protipohybu)', 'risposta převrací směr intervalů'],
    ['augmentační kánon', 'risposta má delší hodnoty'],
    ['menzurální (proporční) kánon', 'hlasy zpívají tutéž melodii v různých rytmických poměrech'],
    ['záhadný kánon', 'zapsaný jen jeden hlas, nástup a interval se musí uhodnout podle hádanky'],
    ['dvojitý kánon', 'dva kánony současně, čtyři hlasy'],
  ], 'Přiřaďte druh kánonu k popisu.');
  Q.vokFormy = terms('k-vok-formy', 'Formy vokální polyfonie', [
    ['moteto', 'vícehlasá duchovní skladba na latinský text, každá fráze textu má vlastní imitační úsek'],
    ['cantus firmus mše', 'všechny části mše stojí na téže převzaté melodii v tenoru'],
    ['parafrázová mše', 'převzatá melodie (často chorál) se volně zdobí a prochází všemi hlasy'],
    ['parodická mše', 'přebírá celou vícehlasou sazbu jiné skladby (moteta, chanson)'],
    ['madrigal', 'světská skladba na kvalitní básnický text, hudba zobrazuje slova'],
    ['chanson', 'francouzská světská píseň 15. a 16. století'],
    ['imitační úsek', 'část moteta, ve které hlasy postupně nastupují s týmž motivem'],
    ['madrigalismus', 'hudební zobrazení slova (stoupání při slově „nebe“, chromatika při bolesti)'],
  ], 'Přiřaďte pojem k popisu.');
  Q.instFormy = terms('k-inst-formy', 'Formy instrumentálního kontrapunktu', [
    ['dvouhlasá invence', 'krátká klavírní skladba z jednoho motivu, imitovaného v obou hlasech'],
    ['sinfonie (tříhlasá invence)', 'tříhlasá skladba podobná invenci'],
    ['triová sonáta', 'dva melodické nástroje a basso continuo'],
    ['sonata da chiesa', 'chrámová sonáta, obvykle pomalá – rychlá – pomalá – rychlá'],
    ['sonata da camera', 'komorní sonáta složená z tanců'],
    ['passacaglia', 'variace nad opakujícím se basem, obvykle v trojdobém taktu a v moll'],
    ['ground', 'anglický název opakujícího se basu (Purcell)'],
    ['ricercar', 'imitační instrumentální skladba 16. a 17. století, předchůdce fugy'],
    ['chorální předehra', 'varhanní zpracování protestantského chorálu'],
  ], 'Přiřaďte formu k popisu.');
  /* --- tonální odpověď --- */
  const DEGN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
  Q.tonOdp = {
    id: 'k-tonodp', title: 'Tonální, nebo reálná odpověď?', desc: 'Hlava tématu skáče mezi tónikou a dominantou. Tonální odpověď tónice odpovídá dominantou a dominantě tónikou.',
    options: [{ key: 'd', label: 'Odpověď', values: [['ton', 'tonální'], ['real', 'reálná'], ['mix', 'náhodně']] }],
    gen: o => {
      const kind = o.d === 'mix' ? pick(['ton', 'real']) : o.d;
      const k = pick(T.KEYS.filter(x => Math.abs(x.acc) <= 4));
      const s = T.scale(k.tonic, k.mode === 'dur' ? 'dur' : 'harm').slice(0, 7).map(nm);
      const head = pick([[0, 4], [4, 0]]);
      const ton = head[0] === 0 ? [4, 0] : [0, 4];
      const real = head.map(i => (i + 4) % 7);
      const f = a => a.map(i => s[i]).join(' – ');
      const ans = kind === 'ton' ? f(ton) : f(real);
      const pool = [f(ton), f(real), f([3, 0]), f([4, 1]), f([0, 3]), f([1, 5])];
      return { html: `Téma fugy v <b>${k.name}</b> začíná tóny <b>${f(head)}</b>. Jak začne <b>${kind === 'ton' ? 'tonální' : 'reálná'}</b> odpověď?`, choices: makeChoices(ans, [...new Set(pool)], 4), answer: ans,
        explain: kind === 'ton' ? `Tonální: ${head.map(i => DEGN[i]).join('–')} → ${ton.map(i => DEGN[i]).join('–')} (${f(ton)}); reálná by byla ${f(real)}.` : `Reálná: přesně o kvintu výš, ${f(real)}; tonální by byla ${f(ton)}.` };
    }
  };

  /* --- notová ukázka klauzulí --- */
  const clFig = () => {
    const A = [T.P(0, 1, 5), T.P(2, 0, 4), T.P(5, 0, 3)], B = [T.P(1, 0, 5), T.P(1, 0, 4), T.P(1, 0, 3)];
    const ps = arr => arr.map((p, i) => ({ ...p, st: i < 2 ? 0 : 1 }));
    const w = h('div', { class: 'qstaff' });
    w.append(Staff.draw({ staves: [{ clef: 'g' }, { clef: 'f' }], items: [{ t: 'n', d: 'w', ps: ps(A) }, { t: 'n', d: 'w', ps: ps(B) }], fit: true, minWidth: 220, scale: 1.3 }));
    return Fig(h('div', {}, w, PlayBtn('Přehrát', () => { Snd.chord(A.map(T.midi), 0, 1.1); Snd.chord(B.map(T.midi), 1.2, 1.8); })), 'Dórský závěr: cantizans cis²–d², tenorizans e¹–d¹, bassizans a–d');
  };

  /* --- oddíly --- */
  const S = {};
  S['k-cf'] = () => [
    Sec('mody', 'Modalita: osm církevních modů',
      P_('x'),
      Tbl(['Modus', 'Finála', 'Repercussa', 'Ambitus', 'Druh'], MODY.map(m => [m[0], ST(m[1]), ST(m[2]), m[3], m[4] ? 'autentický' : 'plagální'])),
      Tbl(['Musica ficta', 'Kde', 'Proč'], [
        ['zvýšený VII. stupeň', 'v závěrech dórského (cis), mixolydického (fis), aiolského (gis)', 'citlivý tón do finály'],
        ['b místo h', 'v dórském a lydickém, kolem tónu f', 'vyhnout se tritónu f–h'],
        ['pikardská tercie', 'poslední akord mollového modu', 'závěrečný souzvuk s velkou tercií'],
      ])),
    Sec('rytmus', 'Rytmizace a přízvučnost vokální melodie',
      P_('x'),
      Tbl(['Zásada', 'Vysvětlení'], [
        ['základní hodnoty', 'celá a půlová nota; čtvrťové jen krokem a nejvýš po několika za sebou'],
        ['začátek a konec', 'delší hodnoty, pohyb se rozbíhá a ke konci zase zklidní'],
        ['delší nota na lehké době', 'nesmí následovat kratší přes taktovou čáru bez ligatury'],
        ['skok po rychlých hodnotách', 'po čtvrťových se neskáče, skok přichází z delší noty'],
        ['přízvuk slova', 'přízvučná slabika na těžké době nebo na delší notě'],
        ['melisma', 'víc tónů na jednu slabiku, nejčastěji na přízvučné slabice'],
        ['sylabický zpěv', 'každé slabice jeden tón'],
        ['opakovaný tón', 'možný jen kvůli textu, ne v cantu firmu'],
      ])),
  ];
  S['k-11'] = () => [
    Sec('zavery', 'Závěry (klauzule)',
      P_('x'),
      Tbl(['Hlas', 'Krok do finály', 'Dórský modus (d)'], [
        ['cantizans (typicky soprán)', 'citlivý tón → finála (VII–I)', 'cis–d'],
        ['tenorizans (typicky tenor)', 'sekunda shora → finála (II–I)', 'e–d'],
        ['bassizans (typicky bas)', 'kvinta → finála (V–I)', 'a–d'],
        ['altizans (alt)', 'kvinta zůstane nebo jde do tercie', 'a–a nebo a–f(is)'],
        ['frygický závěr', 'tenorizans půltónem (f–e), cantizans celým tónem (d–e)', 'velká sexta → oktáva'],
      ]),
      clFig()),
    Sec('vicehlas', 'Trojhlas a čtyřhlas nota proti notě',
      P_('x'),
      Tbl(['Zásada', 'Vysvětlení'], [
        ['úplný trojzvuk', 'základní tón, tercie a kvinta; sextakord je možný, kvartsextakord ne'],
        ['zdvojení', 'nejlépe základní tón; tercie méně, citlivý tón nikdy'],
        ['kvarta', 'mezi horními hlasy dovolená, proti basu disonance'],
        ['paralely', 'paralelní kvinty a oktávy jsou chybou mezi každou dvojicí hlasů'],
        ['skryté paralely', 'mezi krajními hlasy se hlídají přísně, ve vnitřních se tolerují'],
        ['závěr', 'poslední souzvuk může mít jen základní tón a kvintu, nebo pikardskou tercii'],
        ['rozestup', 'sousední horní hlasy nejvýš oktávu od sebe, bas může být dál'],
      ])),
  ];
  S['k-21'] = () => [
    Sec('figury', 'Figury: průchod, střídavý tón, cambiata',
      P_('x'),
      Tbl(['Figura', 'Pohyb', 'Kde'], [
        ['průchodný tón', 'konsonance – disonance – konsonance, krokem jedním směrem', 'lehká doba (2 : 1, 3 : 1, 4 : 1)'],
        ['střídavý tón', 'krok od tónu a zpět', '3 : 1 a 4 : 1'],
        ['nota cambiata', 'disonance krokem dolů, skok o tercii dolů, krok nahoru', '4 : 1 (Fux)'],
        ['dvojitý střídavý tón', 'horní a spodní soused kolem jednoho tónu', '4 : 1, volněji'],
        ['anticipace', 'tón následujícího souzvuku zazní o dobu dřív', 'před závěrem'],
      ]),
      Tbl(['Poměr', 'Těžká doba', 'Ostatní doby'], [['2 : 1', 'konsonance', 'průchod'], ['3 : 1', 'konsonance', 'průchod, střídavý tón'], ['4 : 1', 'konsonance', 'průchod, střídavý tón, cambiata'], ['6 : 1', 'konsonance', 'jako 3 : 1, ve dvou trojicích']])),
  ];
  S['k-syn'] = () => [
    Sec('prutahy', 'Které průtahy jsou dobré',
      P_('x'),
      Tbl(['Hlas s průtahem', 'Dobrý', 'Méně vhodný', 'Nevhodný'], [['horní (nad cantem firmem)', '7–6, 4–3', '9–8', '2–1'], ['spodní (pod cantem firmem)', '2–3, 4–5', '9–10 (jako 2–3 o oktávu dál)', '7–8']])),
    Sec('kvetnaty', 'Květnatý kontrapunkt podrobně',
      P_('x'),
      Tbl(['Zásada', 'Vysvětlení'], [
        ['střídání druhů', 'celé, půlové, čtvrťové noty a synkopy; nemá převládnout jeden druh'],
        ['osminové noty', 'jen po dvou, krokem, na lehké části doby (jako ozdoba)'],
        ['ligatury', 'nota na lehké době se váže přes čáru: průtah nebo konsonantní synkopa'],
        ['rytmus k cantu firmu', 'kontrapunkt se rytmicky nemá shodovat s cantem firmem'],
        ['závěr', 'často průtah 7–6 (nad CF) nebo 2–3 (pod CF) před finálou'],
      ])),
  ];
  S['k-imitace'] = () => [
    Sec('kanon', 'Kánon v dějinách',
      P_('x'),
      Tbl(['Druh', 'Příklad'], [
        ['kánon v unisonu', 'lidové kánony, Bratře Kubo'],
        ['račí kánon', 'G. de Machaut: Ma fin est mon commencement; J. S. Bach: Hudební obětina'],
        ['menzurální kánon', 'J. Ockeghem: Missa prolationum'],
        ['kánony ve všech intervalech', 'J. S. Bach: Goldbergovy variace (každá třetí variace, od primy po nonu)'],
        ['kánon nad ostinátním basem', 'J. Pachelbel: Kánon D dur'],
        ['kánon ve volné imitaci', 'C. Franck: Sonáta A dur pro housle a klavír, finále'],
      ]),
      L([['Bach', 'Goldbergovy variace BWV 988, Variace 3 (kánon v unisonu)', ''], ['Pachelbel', 'Kánon a gigue D dur', ''], ['Machaut', 'Ma fin est mon commencement', 'račí kánon']])),
    Sec('vokformy', 'Formy vokální polyfonie',
      P_('x'),
      Tbl(['Forma', 'Stavba', 'Příklad'], [
        ['moteto', 'řada imitačních úseků, každý na jednu frázi textu', 'Josquin des Prez: Ave Maria … virgo serena'],
        ['cantus firmus mše', 'převzatá melodie v tenoru prochází celou mší', 'G. Dufay: Missa L’homme armé'],
        ['parafrázová mše', 'zdobená převzatá melodie ve všech hlasech', 'Josquin des Prez: Missa Pange lingua'],
        ['parodická mše', 'převzatá celá vícehlasá sazba', 'T. L. de Victoria: Missa O quam gloriosum'],
        ['volně komponovaná mše', 'bez převzaté předlohy', 'G. P. da Palestrina: Missa Papae Marcelli'],
        ['madrigal', 'světský text, madrigalismy', 'C. Monteverdi, C. Gesualdo, L. Marenzio'],
      ]),
      L([['Josquin des Prez', 'Ave Maria … virgo serena', ''], ['Palestrina', 'Missa Papae Marcelli', 'maturitní ukázka'], ['Gesualdo', 'Moro, lasso, al mio duolo', 'chromatický madrigal']])),
  ];
  S['k-fuga'] = () => [
    Sec('invence', 'Dvouhlasá invence',
      P_('x'),
      Tbl(['Úsek', 'Co se děje', 'Invence C dur BWV 772'], [
        ['1. úsek', 'motiv v obou hlasech, imitace v oktávě, modulace do dominanty', 'takty 1–7, závěr v G dur'],
        ['2. úsek', 'motiv v obratu a v sekvencích, modulace do paralelní moll', 'takty 7–15, závěr v a moll'],
        ['3. úsek', 'návrat do hlavní tóniny, sekvence, závěr', 'takty 15–22, C dur'],
      ]),
      L([['Bach', 'Invence C dur BWV 772', '15 dvouhlasých invencí BWV 772–786'], ['Bach', 'Sinfonie f moll BWV 795', '15 tříhlasých sinfonií BWV 787–801']])),
    Sec('triova', 'Triová sonáta a concerto grosso',
      P_('x'),
      Tbl(['Forma', 'Obsazení', 'Příklad'], [
        ['triová sonáta', 'dva melodické nástroje a continuo (violoncello a cembalo), tedy obvykle čtyři hráči', 'A. Corelli: Triové sonáty op. 1–4'],
        ['sonata da chiesa', 'pomalá – rychlá – pomalá – rychlá, fugované rychlé věty', 'Corelli op. 1 a 3'],
        ['sonata da camera', 'sled tanců', 'Corelli op. 2 a 4'],
        ['varhanní triová sonáta', 'dva manuály a pedál hrají tři samostatné hlasy', 'J. S. Bach: BWV 525–530'],
        ['concerto grosso', 'concertino (obvykle obsazení triové sonáty) proti ripienu', 'A. Corelli op. 6, G. F. Händel op. 6, J. S. Bach: Braniborské koncerty'],
      ])),
    Sec('passacaglia', 'Passacaglia a ciacona',
      P_('x'),
      Tbl(['Skladba', 'Co se opakuje'], [
        ['J. S. Bach: Passacaglia c moll BWV 582', 'osmitaktové téma v pedálu, 20 variací a fuga'],
        ['J. S. Bach: Ciacona d moll z Partity BWV 1004', 'harmonický model, přes 60 variací pro sólové housle'],
        ['H. Purcell: Dido a Aeneas, árie „When I am laid in earth“', 'ground: chromaticky klesající bas'],
        ['H. I. F. Biber: Passacaglia g moll pro sólové housle', 'sestupná kvarta g–f–es–d'],
        ['J. Brahms: Symfonie č. 4, finále', 'osmitaktové téma, 30 variací a kóda'],
      ]),
      L([['Bach', 'Passacaglia c moll BWV 582', ''], ['Bach', 'Ciacona d moll BWV 1004', ''], ['Purcell', 'Dido and Aeneas, When I am laid in earth', '']])),
    Sec('rozbor', 'Jak rozebrat fugu',
      P_('x'),
      Tbl(['Krok', 'Na co se dívat'], [
        ['1. téma', 'délka, rozsah, hlava a tělo tématu, začíná na tónice, nebo na dominantě'],
        ['2. odpověď', 'reálná, nebo tonální; kde se mění interval'],
        ['3. expozice', 'pořadí nástupů hlasů, kontrasubjekt, přebytečný nástup'],
        ['4. mezivěty', 'z jakého motivu jsou, sekvence, kam modulují'],
        ['5. nástupy', 'v jakých tóninách téma zazní (dominanta, paralela, subdominanta)'],
        ['6. stretta a závěr', 'těsné nástupy, prodleva, kóda'],
        ['ukázka: Fuga C dur BWV 846', 'čtyřhlasá, nástupy alt – soprán – tenor – bas, téměř bez mezivět, mnoho strett'],
      ])),
  ];

  const ADDQ = { 'k-cf': [Q.mody, Q.vokFormy], 'k-11': [Q.klauzule], 'k-21': [Q.figury], 'k-syn': [Q.prutahy], 'k-imitace': [Q.kanon], 'k-fuga': [Q.tonOdp, Q.instFormy] };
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
  return { Q };
})();
