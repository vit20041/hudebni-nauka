/* Všeobecná hudební nauka – rozšíření kapitol: další oddíly, tabulky, ukázky a cvičení.
   Oddíly se vkládají před oddíl Cvičení, nová cvičení na jeho konec. Texty Základ / Do hloubky jsou v v1b.js. */
'use strict';
const NR = (() => {
  const b = p => T.base(p.step, p.alt);
  const fmt = x => String(Math.round(x * 10) / 10).replace('.', ',');
  const pult = n => n === 1 ? 'půltón' : n >= 2 && n <= 4 ? 'půltóny' : 'půltónů';
  function terms(id, title, list, desc) {
    return {
      id, title, desc, options: [{ key: 'dir', label: 'Směr', values: [['q', 'pojem → význam'], ['a', 'význam → pojem']] }],
      gen: o => {
        const [a, c] = pick(list);
        if (o.dir === 'a') return { html: `Který pojem odpovídá popisu: <b>${c}</b>?`, choices: makeChoices(a, list.map(x => x[0]), 4), answer: a, explain: `${a} – ${c}` };
        return { html: `Co je <b>${a}</b>?`, choices: makeChoices(c, list.map(x => x[1]), 4), answer: c, explain: `${a} – ${c}` };
      }
    };
  }
  const qa = (id, title, list, desc) => ({ id, title, desc, gen: () => { const [q, a, wrong, ex] = pick(list); return { html: q, choices: shuffle([a, ...wrong]), answer: a, explain: ex || a }; } });

  /* další stupnice (pro notové ukázky) */
  Object.assign(T.SCALES, {
    cikm: { n: 'cikánská (maďarská) moll', iv: ['č1', 'v2', 'm3', 'zv4', 'č5', 'm6', 'v7'] },
    dvharm: { n: 'dvojitá harmonická', iv: ['č1', 'm2', 'v3', 'č4', 'č5', 'm6', 'v7'] },
    durharm: { n: 'durová harmonická', iv: ['č1', 'v2', 'v3', 'č4', 'č5', 'm6', 'v7'] },
    okt: { n: 'zmenšená (oktatonická)', iv: ['č1', 'v2', 'm3', 'č4', 'zv4', 'zv5', 'v6', 'v7'] },
    akust: { n: 'akustická (lydická dominantní)', iv: ['č1', 'v2', 'v3', 'zv4', 'č5', 'v6', 'm7'] },
  });

  const Q = {};
  /* --- tón: kmitočty a ladění --- */
  const RAT = [['oktávu', 2, '2 : 1'], ['čistou kvintu', 3 / 2, '3 : 2'], ['čistou kvartu', 4 / 3, '4 : 3'], ['velkou tercii', 5 / 4, '5 : 4'], ['malou tercii', 6 / 5, '6 : 5']];
  const CENT = [['malá sekunda', 1], ['velká sekunda', 2], ['malá tercie', 3], ['velká tercie', 4], ['čistá kvarta', 5], ['tritón', 6], ['čistá kvinta', 7], ['malá sexta', 8], ['velká sexta', 9], ['malá septima', 10], ['velká septima', 11], ['oktáva', 12]];
  Q.hz = {
    id: 'ton-hz', title: 'Kmitočty a ladění', desc: 'Kmitočet tónu a, poměry čistých intervalů a centy v temperovaném ladění.',
    options: [{ key: 't', label: 'Otázky', values: [['mix', 'náhodně'], ['a', 'kmitočty tónů a'], ['r', 'poměry intervalů'], ['c', 'centy']] }],
    gen: o => {
      const t = o.t === 'mix' ? pick(['a', 'r', 'c']) : o.t;
      if (t === 'a') {
        const oct = 1 + rnd(7); const p = T.P(5, 0, oct); const f = T.freq(T.midi(p));
        const pool = [1, 2, 3, 4, 5, 6, 7].map(x => fmt(T.freq(T.midi(T.P(5, 0, x))))).map(x => x + ' Hz');
        return { html: `Jaký kmitočet má tón <b>${T.name(p)}</b>, když je a¹ = 440 Hz?`, choices: makeChoices(fmt(f) + ' Hz', pool, 4), answer: fmt(f) + ' Hz', explain: `${T.name(p)} = ${fmt(f)} Hz. O oktávu výš je kmitočet dvojnásobný, o oktávu níž poloviční.` };
      }
      if (t === 'r') {
        const base = pick([120, 240, 300, 360, 480, 600]); const [n, r, txt] = pick(RAT);
        const ans = Math.round(base * r) + ' Hz';
        const pool = RAT.map(x => Math.round(base * x[1]) + ' Hz').concat([base * 3 + ' Hz', Math.round(base * 1.4) + ' Hz']);
        return { html: `Tón má kmitočet <b>${base} Hz</b>. Jaký kmitočet má tón o <b>${n}</b> výš v čistém (přirozeném) ladění?`, choices: makeChoices(ans, pool, 4), answer: ans, explain: `Poměr ${txt}: ${base} × ${txt.split(' : ')[0]} / ${txt.split(' : ')[1]} = ${ans}` };
      }
      const [n, s] = pick(CENT);
      const pool = CENT.map(x => x[1] * 100 + ' centů').concat(['50 centů', '1000 centů']);
      return { html: `Kolik centů má <b>${n}</b> v rovnoměrně temperovaném ladění?`, choices: makeChoices(s * 100 + ' centů', pool, 4), answer: s * 100 + ' centů', explain: `${s} ${pult(s)} × 100 centů = ${s * 100} centů` };
    }
  };
  /* alikvotní řada: [oktáv navíc, interval] */
  const HARM = [null, [0, 'č1'], [1, 'č1'], [1, 'č5'], [2, 'č1'], [2, 'v3'], [2, 'č5'], [2, 'm7'], [3, 'č1'], [3, 'v2'], [3, 'v3']];
  const harm = (f, n) => { const [o, iv] = HARM[n]; const p = T.up(f, iv); return T.P(p.step, p.alt, p.oct + o); };
  Q.alikvot = {
    id: 'ton-alikvot', title: 'Alikvotní řada', desc: 'Určete tón alikvotní řady podle jeho pořadí. Základní tón je 1.',
    gen: () => {
      const f = pick([T.P(0, 0, 2), T.P(1, 0, 2), T.P(3, 0, 2), T.P(4, 0, 2), T.P(5, 0, 1)]);
      const n = 2 + rnd(9); const ans = T.name(harm(f, n));
      const pool = [...new Set([2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => T.name(harm(f, i))))];
      return { html: `Který tón je <b>${n}.</b> v alikvotní řadě tónu <b>${T.name(f)}</b>? <span class="mut">(Základní tón je 1.)</span>`, choices: makeChoices(ans, pool, 4), answer: ans,
        explain: `Řada od ${T.name(f)}: ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => (i === n ? '<b>' : '') + i + '. ' + T.name(harm(f, i)) + (i === n ? '</b>' : '')).join(', ')}.${n === 7 ? ' Sedmý tón zní o něco níž než temperovaná malá septima.' : ''}` };
    }
  };

  /* --- posuvky: anglické názvy a platnost --- */
  const EN = p => 'CDEFGAB'[p.step] + (p.alt > 0 ? '♯' : p.alt < 0 ? '♭' : '');
  const ALL = []; for (let s = 0; s < 7; s++) for (const a of [-1, 0, 1]) ALL.push(T.P(s, a, 4));
  Q.anglicky = {
    id: 'pos-anglicky', title: 'České a anglické názvy tónů', desc: 'Akordové značky a zahraniční noty používají anglické názvy: h = B, b = B♭.',
    options: [{ key: 'dir', label: 'Směr', values: [['mix', 'náhodně'], ['en', 'česky → anglicky'], ['cz', 'anglicky → česky']] }],
    gen: o => {
      const dir = o.dir === 'mix' ? pick(['en', 'cz']) : o.dir;
      const p = Math.random() < 0.35 ? pick([T.P(6, 0, 4), T.P(6, -1, 4), T.P(2, -1, 4), T.P(5, -1, 4)]) : pick(ALL);
      if (dir === 'en') return { html: `Jak se anglicky zapíše český tón <b>${b(p)}</b>?`, choices: makeChoices(EN(p), ALL.map(EN).concat(['H', 'H♭']), 4), answer: EN(p), explain: `${b(p)} = ${EN(p)}${p.step === 6 ? ' (anglicky se h píše B, české b je B♭)' : ''}` };
      return { html: `Jak se česky jmenuje tón <b>${EN(p)}</b>?`, choices: makeChoices(b(p), ALL.map(b), 4), answer: b(p), explain: `${EN(p)} = ${b(p)}${p.step === 6 ? ' (anglické B je české h)' : ''}` };
    }
  };
  Q.platnost = qa('pos-platnost', 'Platnost posuvek', [
    ['Jak dlouho platí náhodná posuvka?', 'do konce taktu, pro tón v téže oktávě', ['do konce skladby', 'jen pro jednu notu', 'do konce taktu ve všech oktávách']],
    ['Platí posuvka z předznamenání i v jiné oktávě?', 'ano, ve všech oktávách', ['ne, jen v oktávě, kde je napsaná', 'jen v houslovém klíči', 'jen v prvním taktu']],
    ['Nota cis je ligaturou převázaná přes taktovou čáru. Jak zní převázaná nota v dalším taktu?', 'jako cis, ligatura posuvku přenáší', ['jako c, posuvka skončila s taktem', 'podle předznamenání', 'jako des']],
    ['Za převázanou notou cis následuje v tomtéž taktu další c bez posuvky. Jak zní?', 'jako c, posuvka přenesená ligaturou platí jen pro převázanou notu', ['jako cis', 'jako ces', 'podle předchozího taktu']],
    ['Co je výstražná (připomínací) posuvka?', 'posuvka, která jen připomíná platnou výšku, často v závorce', ['posuvka platná pro celou skladbu', 'posuvka, kterou hráč smí vynechat', 'dvojitá posuvka']],
    ['Jak se z cisis stane v dalším taktu cis?', 'napíše se křížek, dřív se psalo ♮♯', ['napíše se odrážka', 'nic se nepíše', 'napíše se béčko']],
    ['Jak se zapíše změna předznamenání uprostřed skladby?', 'za dvojitou taktovou čarou; zrušené posuvky se mohou označit odrážkami', ['jen slovem v textu', 'na začátku každé noty', 'nijak, platí původní']],
    ['Platí náhodná posuvka pro stejný tón v jiném hlase na téže osnově?', 'formálně ano, ale v praxi se pro jistotu napíše znovu', ['nikdy', 'jen v basovém klíči', 'jen pro sopránový hlas']],
  ], 'Kdy posuvka platí a kdy už ne.');

  /* --- intervaly: půltóny a intervaly ve stupnici --- */
  const IVS = ['zv1', 'm2', 'v2', 'zv2', 'zm3', 'm3', 'v3', 'zm4', 'č4', 'zv4', 'zm5', 'č5', 'zv5', 'm6', 'v6', 'zv6', 'zm7', 'm7', 'v7', 'č8'];
  const C1 = T.P(0, 0, 4);
  const semis = iv => T.interval(C1, T.up(C1, iv)).semis;
  Q.pultony = {
    id: 'iv-pultony', title: 'Intervaly podle počtu půltónů', desc: 'Kolik půltónů má interval a který interval dané velikosti má daný počet půltónů.',
    options: [{ key: 'dir', label: 'Směr', values: [['mix', 'náhodně'], ['n', 'interval → půltóny'], ['q', 'půltóny → druh']] }],
    gen: o => {
      const dir = o.dir === 'mix' ? pick(['n', 'q']) : o.dir;
      const iv = pick(IVS); const s = semis(iv); const x = T.parseIv(iv); const nm = T.ivName(iv);
      if (dir === 'n') return { html: `Kolik půltónů má <b>${nm}</b>?`, choices: makeChoices(String(s), [s - 1, s + 1, s - 2, s + 2, 12 - s].filter(v => v >= 0 && v <= 13).map(String), 4), answer: String(s), explain: `${nm}: ${s} ${pult(s)}` };
      const qs = T.isPerf(x.num) ? ['č', 'zv', 'zm'] : ['v', 'm', 'zv', 'zm'];
      const size = T.IVN[x.num - 1];
      return { html: `Která <b>${size}</b> má <b>${s} ${pult(s)}</b>?`, choices: qs.map(q => T.ivName(q + x.num)), answer: nm, explain: qs.map(q => `${T.ivName(q + x.num)} = ${semis(q + x.num)}`).join(', ') };
    }
  };
  const pair = (s, i, j) => `${b(s[i])}–${b(s[j])}`;
  Q.veStupnici = {
    id: 'iv-ve-stupnici', title: 'Tritón a zvětšená sekunda ve stupnici', desc: 'Najděte ve stupnici charakteristické intervaly: tritón v dur, zvětšenou sekundu a zmenšenou septimu v harmonické moll.',
    gen: () => {
      const v = pick(['tri', 'zv2', 'zm7']);
      const k = pick(T.KEYS.filter(x => Math.abs(x.acc) <= 5 && x.mode === (v === 'tri' ? 'dur' : 'moll')));
      const s = T.scale(k.tonic, v === 'tri' ? 'dur' : 'harm');
      if (v === 'tri') {
        const ans = pair(s, 3, 6);
        return { html: `Mezi kterými tóny stupnice <b>${k.name}</b> je <b>zvětšená kvarta</b> (tritón)?`, choices: shuffle([ans, pair(s, 0, 3), pair(s, 1, 4), pair(s, 4, 7)]), answer: ans, explain: `IV.–VII. stupeň: ${ans}. Obrat VII.–IV. je zmenšená kvinta.` };
      }
      if (v === 'zv2') {
        const ans = pair(s, 5, 6);
        return { html: `Mezi kterými sousedními tóny harmonické <b>${k.name}</b> je <b>zvětšená sekunda</b>?`, choices: shuffle([ans, pair(s, 4, 5), pair(s, 6, 7), pair(s, 1, 2)]), answer: ans, explain: `VI.–VII. stupeň (zvýšený VII.): ${ans}` };
      }
      const ans = pair(s, 6, 5);
      return { html: `Od kterého tónu ke kterému (nahoru) je v harmonické <b>${k.name}</b> <b>zmenšená septima</b>?`, choices: shuffle([ans, pair(s, 1, 0), pair(s, 4, 3), pair(s, 0, 6)]), answer: ans, explain: `Ze zvýšeného VII. stupně nahoru k VI.: ${ans}. Je to obrat zvětšené sekundy.` };
    }
  };

  /* --- stupnice: názvy stupňů a další stupnice --- */
  const DEG = ['tonika', 'supertonika', 'medianta', 'subdominanta', 'dominanta', 'submedianta', 'citlivý tón'];
  Q.nazvy = {
    id: 'st-nazvy-stupnu', title: 'Názvy stupňů v tónině', desc: 'Tonika, supertonika, medianta, subdominanta, dominanta, submedianta, citlivý tón. U moll se počítá s harmonickou stupnicí.',
    options: [{ key: 'dir', label: 'Směr', values: [['mix', 'náhodně'], ['t', 'název → tón'], ['n', 'tón → název']] }],
    gen: o => {
      const dir = o.dir === 'mix' ? pick(['t', 'n']) : o.dir;
      const k = pick(T.KEYS.filter(x => Math.abs(x.acc) <= 5));
      const s = T.scale(k.tonic, k.mode === 'dur' ? 'dur' : 'harm').slice(0, 7).map(b);
      const i = rnd(7); const ROMN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
      if (dir === 't') return { html: `Který tón je <b>${DEG[i]}</b> v tónině <b>${k.name}</b>?`, choices: makeChoices(s[i], s, 4), answer: s[i], explain: `${DEG[i]} = ${ROMN[i]}. stupeň: ${s[i]}` };
      return { html: `Jak se nazývá tón <b>${s[i]}</b> v tónině <b>${k.name}</b>?`, choices: makeChoices(DEG[i], DEG, 4), answer: DEG[i], explain: `${s[i]} je ${ROMN[i]}. stupeň, ${DEG[i]}` };
    }
  };
  Q.dalsi = terms('st-dalsi', 'Další stupnice – pojmy', [
    ['cikánská (maďarská) moll', 'harmonická moll se zvýšeným IV. stupněm, dvě zvětšené sekundy'],
    ['dvojitá harmonická stupnice', 'malá sekunda a zvětšená sekunda v obou tetrachordech (c des e f g as h)'],
    ['durová harmonická', 'dur se sníženým VI. stupněm (c d e f g as h)'],
    ['zmenšená (oktatonická) stupnice', 'osm tónů, pravidelně se střídá celý tón a půltón'],
    ['akustická (lydická dominantní)', 'dur se zvýšenou kvartou a malou septimou'],
    ['celotónová stupnice', 'šest tónů po celých tónech'],
    ['pentatonika', 'pět tónů bez půltónů'],
    ['bluesová stupnice', 'mollová pentatonika s přidanou zmenšenou kvintou'],
    ['chromatická stupnice', 'všech dvanáct půltónů po řadě'],
    ['mody s omezenou transpozicí', 'Messiaenovy stupnice, které se po několika transpozicích opakují'],
  ], 'Přiřaďte název stupnice k popisu.');

  /* --- akordy: značky --- */
  const ZN = [
    ['', ['č1', 'v3', 'č5'], 'durový kvintakord'], ['m', ['č1', 'm3', 'č5'], 'mollový kvintakord'], ['+', ['č1', 'v3', 'zv5'], 'zvětšený kvintakord'], ['dim', ['č1', 'm3', 'zm5'], 'zmenšený kvintakord'],
    ['7', ['č1', 'v3', 'č5', 'm7'], 'malý durový (dominantní) septakord'], ['maj7', ['č1', 'v3', 'č5', 'v7'], 'velký septakord'], ['m7', ['č1', 'm3', 'č5', 'm7'], 'malý mollový septakord'],
    ['m7♭5', ['č1', 'm3', 'zm5', 'm7'], 'malý zmenšený (polozmenšený) septakord'], ['dim7', ['č1', 'm3', 'zm5', 'zm7'], 'zmenšený septakord'], ['m(maj7)', ['č1', 'm3', 'č5', 'v7'], 'velký mollový septakord'],
    ['6', ['č1', 'v3', 'č5', 'v6'], 'durový kvintakord s přidanou sextou'], ['m6', ['č1', 'm3', 'č5', 'v6'], 'mollový kvintakord s přidanou velkou sextou'], ['sus4', ['č1', 'č4', 'č5'], 'kvarta místo tercie'],
    ['sus2', ['č1', 'v2', 'č5'], 'sekunda místo tercie'], ['add9', ['č1', 'v3', 'č5', 'v9'], 'durový kvintakord s přidanou nonou'], ['9', ['č1', 'v3', 'č5', 'm7', 'v9'], 'dominantní nónový akord'],
  ];
  const tones = (r, ivs) => ivs.map(iv => b(T.up(r, iv))).join(' – ');
  Q.znacky = {
    id: 'ak-znacky-tony', title: 'Akordové značky a tóny', desc: 'Z akordové značky určete tóny akordu, nebo k tónům najděte značku.',
    options: [{ key: 'dir', label: 'Směr', values: [['mix', 'náhodně'], ['t', 'značka → tóny'], ['z', 'tóny → značka']] }],
    gen: o => {
      const dir = o.dir === 'mix' ? pick(['t', 'z']) : o.dir;
      const r = T.P(rnd(6), 0, 4); const R = T.cap(b(r));
      const z = pick(ZN); const sym = R + z[0]; const ans = tones(r, z[1]);
      if (dir === 't') return { html: `Které tóny tvoří akord <b>${sym}</b>?`, choices: makeChoices(ans, ZN.map(x => tones(r, x[1])), 4), answer: ans, explain: `${sym}: ${z[2]}, ${ans}` };
      return { html: `Jaká značka patří akordu <b>${ans}</b> (spodní tón je základní)?`, choices: makeChoices(sym, ZN.map(x => R + x[0]), 4), answer: sym, explain: `${sym}: ${z[2]}` };
    }
  };

  /* --- přednes: ozdoby --- */
  Q.ozdoby = terms('pr-ozdoby', 'Melodické ozdoby', [
    ['dlouhý příraz (appoggiatura)', 'malá nota bez přeškrtnutí, bere hlavní notě část hodnoty a hraje se na dobu'],
    ['krátký příraz (acciaccatura)', 'malá přeškrtnutá nota, zahraje se co nejkratší před hlavní notou'],
    ['skupinka (dvojitý příraz)', 'dvě nebo více malých not před hlavní notou'],
    ['nátryl', 'krátká vlnovka: hlavní tón, horní sousední tón, hlavní tón'],
    ['mordent', 'přeškrtnutá vlnovka: hlavní tón, spodní sousední tón, hlavní tón'],
    ['obal', 'ležaté S: horní tón, hlavní, spodní, hlavní'],
    ['trylek', 'tr s vlnovkou: rychlé střídání hlavního a horního sousedního tónu'],
    ['arpeggio', 'svislá vlnovka před akordem: tóny se zahrají postupně zdola'],
    ['glissando', 'čára mezi dvěma notami: klouzavý přechod přes všechny výšky'],
    ['tremolo', 'přeškrtnutá nožička: rychlé opakování tónu nebo střídání dvou tónů'],
  ], 'Přiřaďte ozdobu nebo značku k popisu.');

  /* --- oddíly --- */
  const S = {};
  S.ton = () => [
    Sec('notopis', 'Pravidla notopisu',
      P_('x'),
      Tbl(['Pravidlo', 'Jak'], [
        ['směr nožičky', 'pod 3. linkou nahoru (vpravo od hlavičky), od 3. linky dolů (vlevo); na 3. lince obvykle dolů'],
        ['skupina s trámcem', 'směr určí nota nejvzdálenější od 3. linky'],
        ['dva hlasy na jedné osnově', 'horní hlas má nožičky nahoru, dolní dolů, i když tím vybočí z pravidla'],
        ['trámce', 'spojují noty jedné doby; v 4/4 mohou spojit 1. a 2. nebo 3. a 4. dobu, ne přes polovinu taktu'],
        ['začátek řádku', 'klíč, předznamenání, taktové označení (takt jen na začátku nebo při změně)'],
        ['pomocné linky', 'nejvýš 3–4, jinak raději 8va nebo jiný klíč'],
        ['akoláda {', 'spojuje osnovy jednoho nástroje (klavír, harfa, varhany)'],
        ['hranatá závorka [', 'spojuje skupinu nástrojů nebo hlasy sboru'],
        ['vícetaktová pomlka', 'v partech: silná vodorovná čára s číslem počtu taktů'],
      ])),
    Sec('ladeni', 'Ladění a kmitočty',
      P_('x'),
      Tbl(['Tón', 'Kmitočet'], [['A₂ (nejnižší tón klavíru)', '27,5 Hz'], ['A₁', '55 Hz'], ['A', '110 Hz'], ['a', '220 Hz'], ['c¹', '261,6 Hz'], ['a¹ (komorní a)', '440 Hz'], ['a²', '880 Hz'], ['c⁵ (nejvyšší tón klavíru)', '4186 Hz']]),
      Tbl(['Interval', 'Čisté ladění', 'Temperované ladění'], [['oktáva', '2 : 1 = 1200 centů', '1200 centů'], ['čistá kvinta', '3 : 2 ≈ 702 centů', '700 centů'], ['čistá kvarta', '4 : 3 ≈ 498 centů', '500 centů'], ['velká tercie', '5 : 4 ≈ 386 centů', '400 centů'], ['malá tercie', '6 : 5 ≈ 316 centů', '300 centů']]),
      h('div', { class: 'row2' },
        PlayBtn('temperovaná velká tercie', () => Snd.chord([60, 64])),
        PlayBtn('čistá velká tercie', () => Snd.chord([60, 63.863])))),
  ];
  S.rytmus = () => [
    Sec('psani', 'Jak psát rytmus v taktu',
      P_('x'),
      Tbl(['Situace', 'Správný zápis'], [
        ['4/4, nota přes polovinu taktu', 'rozdělit ligaturou na 2. a 3. době (výjimka: čtvrťová – půlová – čtvrťová se smí psát vcelku)'],
        ['6/8', 'skupiny po třech osminách, aby byly vidět dvě doby; ne 3 × 2 osminy'],
        ['3/4, tón přes celý takt', 'půlová s tečkou, ne celá nota'],
        ['prázdný takt', 'celá pomlka v každém taktu, bez ohledu na taktové označení'],
        ['pomlky', 'podle dob: v 4/4 na 2. a 3. době dvě čtvrťové, ne půlová'],
        ['tečkovaná nota přes dobu', 'v jednoduchém zápisu raději ligatura, aby byla vidět doba'],
        ['šestnáctiny', 'trámec po jedné době, dva trámce'],
      ])),
    Sec('nepravidelne', 'Nepravidelné skupiny, hemiola, polyrytmie',
      P_('x'),
      Tbl(['Skupina', 'Počet not', 'V čase kolika'], [['duola', '2', '3'], ['triola', '3', '2'], ['kvartola', '4', '3'], ['kvintola', '5', '4'], ['sextola', '6', '4'], ['septola', '7', '4 (nebo 8)']]),
      Tbl(['Pojem', 'Co to je', 'Příklad'], [
        ['hemiola', 'dva trojdobé takty zní jako jeden takt se třemi dvojdobými skupinami (3/4 + 3/4 → 3/2)', 'barokní kadence, couranta, menuet'],
        ['polyrytmie', 'současně různé dělení doby (3 proti 2, 4 proti 3)', 'Chopin: Fantazie-impromptu'],
        ['polymetrie', 'současně různé takty', 'Mozart: Don Giovanni, finále 1. jednání (3/4, 2/4, 3/8)'],
      ])),
  ];
  S.posuvky = () => [
    Sec('platnost', 'Kdy posuvka platí',
      P_('x'),
      Tbl(['Situace', 'Platí?'], [
        ['tentýž tón dál v taktu, stejná oktáva', 'ano'],
        ['tentýž tón v jiné oktávě', 'ne (u předznamenání ano)'],
        ['převázaná nota přes taktovou čáru', 'ano, jen pro převázanou notu'],
        ['další takt', 'ne; často se píše výstražná posuvka, třeba v závorce'],
        ['po dvojkřížku jen křížek', 'napíše se ♯ (starší zápis ♮♯)'],
        ['změna předznamenání', 'za dvojitou čarou, zrušené posuvky se mohou označit odrážkami'],
      ])),
    Sec('jazyky', 'Názvy tónů v jiných jazycích',
      P_('x'),
      Tbl(['Česky / německy', 'Anglicky', 'Italsky / francouzsky'], [
        ['c', 'C', 'do (ut)'], ['d', 'D', 're (ré)'], ['e', 'E', 'mi'], ['f', 'F', 'fa'], ['g', 'G', 'sol'], ['a', 'A', 'la'], ['h', 'B', 'si'],
        ['b', 'B♭ (B flat)', 'si bemolle / si bémol'], ['cis', 'C♯ (C sharp)', 'do diesis / do dièse'], ['es', 'E♭ (E flat)', 'mi bemolle / mi bémol'],
      ]),
      Tbl(['Pojem', 'Anglicky', 'Německy'], [['dur', 'major', 'Dur'], ['moll', 'minor', 'Moll'], ['křížek', 'sharp', 'Kreuz'], ['béčko', 'flat', 'Be'], ['odrážka', 'natural', 'Auflösungszeichen']])),
  ];
  S.intervaly = () => [
    Sec('velikosti', 'Intervaly podle počtu půltónů',
      P_('x'),
      Tbl(['Půltónů', 'Interval', 'Enharmonicky stejně zní'], [
        ['0', 'čistá prima', 'zmenšená sekunda'], ['1', 'malá sekunda', 'zvětšená prima'], ['2', 'velká sekunda', 'zmenšená tercie'], ['3', 'malá tercie', 'zvětšená sekunda'],
        ['4', 'velká tercie', 'zmenšená kvarta'], ['5', 'čistá kvarta', 'zvětšená tercie'], ['6', 'zvětšená kvarta (tritón)', 'zmenšená kvinta'], ['7', 'čistá kvinta', 'zmenšená sexta'],
        ['8', 'malá sexta', 'zvětšená kvinta'], ['9', 'velká sexta', 'zmenšená septima'], ['10', 'malá septima', 'zvětšená sexta'], ['11', 'velká septima', 'zmenšená oktáva'], ['12', 'čistá oktáva', 'zvětšená septima'],
      ])),
    Sec('vestupnici', 'Intervaly ve stupnici',
      P_('x'),
      Tbl(['Stupnice', 'Interval', 'Mezi stupni', 'Příklad'], [
        ['dur', 'zvětšená kvarta (tritón)', 'IV.–VII.', 'C dur: f–h'],
        ['dur', 'zmenšená kvinta', 'VII.–IV.', 'C dur: h–f'],
        ['harmonická moll', 'zvětšená sekunda', 'VI.–VII.', 'a moll: f–gis'],
        ['harmonická moll', 'zmenšená septima', 'VII.–VI.', 'a moll: gis–f'],
        ['harmonická moll', 'zvětšená kvinta', 'III.–VII.', 'a moll: c–gis'],
        ['harmonická moll', 'zmenšená kvarta', 'VII.–III.', 'a moll: gis–c'],
      ])),
  ];
  const scaleFig = (kind, cap) => Fig(h('div', {}, scaleStaff(T.P(0, 0, 4), kind, { w: 440, scale: 1.15 }), PlayBtn('Přehrát', () => Snd.melody(T.scale(T.P(0, 0, 4), kind).map(T.midi), 0.32))), cap);
  S.stupnice = () => [
    Sec('nazvy', 'Názvy stupňů',
      P_('x'),
      Tbl(['Stupeň', 'Název', 'C dur', 'a moll (harmonická)'], [
        ['I.', 'tonika', 'c', 'a'], ['II.', 'supertonika', 'd', 'h'], ['III.', 'medianta', 'e', 'c'], ['IV.', 'subdominanta', 'f', 'd'],
        ['V.', 'dominanta', 'g', 'e'], ['VI.', 'submedianta', 'a', 'f'], ['VII.', 'citlivý tón', 'h', 'gis'],
      ])),
    Sec('dalsi', 'Další stupnice',
      P_('x'),
      Tbl(['Stupnice', 'Od c', 'Kde se objevuje'], [
        ['cikánská (maďarská) moll', 'c d es fis g as h', 'lidová hudba střední Evropy, F. Liszt: Uherské rapsodie'],
        ['dvojitá harmonická', 'c des e f g as h', 'hudba Blízkého východu a Balkánu'],
        ['durová harmonická', 'c d e f g as h', 'romantická harmonie (mollová subdominanta v dur)'],
        ['zmenšená (oktatonická)', 'c d es f fis gis a h', 'N. Rimskij-Korsakov, I. Stravinskij, O. Messiaen, jazz'],
        ['akustická (lydická dominantní)', 'c d e fis g a b', 'B. Bartók, jazz (4. modus melodické moll)'],
      ]),
      scaleFig('cikm', 'Cikánská moll od c¹'), scaleFig('durharm', 'Durová harmonická od c¹'), scaleFig('okt', 'Zmenšená (oktatonická) stupnice od c¹'), scaleFig('akust', 'Akustická stupnice od c¹')),
  ];
  S.akordy = () => [
    Sec('znacky', 'Akordové značky',
      P_('x'),
      Tbl(['Značka', 'Akord', 'Tóny od c'], ZN.map(z => ['C' + z[0] + (z[0] === 'm7♭5' ? ' (Cø)' : z[0] === 'dim7' ? ' (C°7)' : z[0] === 'maj7' ? ' (CΔ)' : z[0] === 'dim' ? ' (C°)' : ''), z[2], tones(C1, z[1])]).concat([['C/E', 'C dur s tónem e v basu (lomená značka)', 'e v basu, nad ním c – e – g']]))),
    Sec('jine', 'Akordy mimo terciovou stavbu',
      P_('x'),
      Tbl(['Akord', 'Stavba', 'Příklad'], [
        ['kvartový akord', 'na sebe vrstvené kvarty', 'c – f – b – es; A. Schönberg, jazz (modální voicing)'],
        ['klastr', 'shluk sousedních tónů (sekund)', 'H. Cowell, K. Penderecki'],
        ['akord s přidaným tónem', 'kvintakord s přidanou sextou nebo nonou', 'C6, Cadd9; C. Debussy, pop'],
        ['sus akord', 'kvarta nebo sekunda místo tercie', 'Csus4, Csus2'],
        ['polyakord', 'dva akordy současně', 'D/C (D dur nad C dur); I. Stravinskij: Petruška'],
        ['mystický akord', 'kvarty různého druhu', 'c – fis – b – e – a – d; A. Skrjabin'],
      ])),
  ];
  S.prednes = () => [
    Sec('ozdoby', 'Melodické ozdoby',
      P_('x'),
      Tbl(['Ozdoba', 'Značka', 'Provedení na tónu c²'], [
        ['dlouhý příraz', 'malá nota bez přeškrtnutí', 'd² na dobu, pak c²; příraz bere obvykle polovinu hodnoty'],
        ['krátký příraz', 'malá přeškrtnutá osminka', 'd² co nejkratší, pak c²'],
        ['skupinka', 'dvě a více malých not', 'např. h¹ d² před c²'],
        ['nátryl', 'krátká vlnovka', 'c² d² c²'],
        ['mordent', 'vlnovka přeškrtnutá svislou čárkou', 'c² h¹ c²'],
        ['obal', 'ležaté S (∾)', 'd² c² h¹ c²'],
        ['trylek', 'tr a vlnovka', 'c² d² c² d² …; v baroku začíná obvykle horním tónem'],
        ['arpeggio', 'svislá vlnovka před akordem', 'tóny akordu postupně zdola'],
        ['tremolo', 'přeškrtnutá nožička', 'rychlé opakování tónu'],
      ])),
  ];

  const ADDQ = { ton: [Q.hz, Q.alikvot], posuvky: [Q.anglicky, Q.platnost], intervaly: [Q.pultony, Q.veStupnici], stupnice: [Q.nazvy, Q.dalsi], akordy: [Q.znacky], prednes: [Q.ozdoby] };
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
