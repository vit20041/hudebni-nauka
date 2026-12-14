/* Nauka o nástrojích – rozšíření kapitol: repertoár, péče a údržba, dusítka, zvláštní způsoby hry, rozbor partitury.
   Oddíly se vkládají před oddíl Cvičení, nová cvičení na jeho konec. Texty Základ / Do hloubky jsou ve v8b.js.
   Potřebuje F3 (d3-formy.js). Repertoár psaný zpaměti, odborně nečtený. */
'use strict';
const D8R = (() => {
  const qa = (id, title, list) => F3.qa(id, title, list);
  const terms = (id, title, list, desc) => F3.terms(id, title, list, desc);
  const S = {}, Q = {};
  const rep = rows => Tbl(['Skladatel', 'Dílo', 'Proč ho znát'], rows);

  /* repertoár: [nástroj, skladatel, dílo, poznámka] – zdroj pro tabulky i cvičení */
  const REP = [
    ['flétna', 'W. A. Mozart', 'Koncert pro flétnu G dur KV 313', 'klasicistní koncert, běžná zkušební skladba'],
    ['flétna', 'J. S. Bach', 'Partita a moll pro sólovou flétnu BWV 1013', 'barokní sólová skladba bez doprovodu'],
    ['flétna', 'C. Debussy', 'Syrinx', 'sólová flétna, impresionismus'],
    ['flétna', 'C. Debussy', 'Faunovo odpoledne', 'orchestrální skladba, začíná sólem flétny v hluboké poloze'],
    ['flétna', 'B. Martinů', 'Sonáta pro flétnu a klavír č. 1', 'česká komorní literatura'],
    ['klarinet', 'W. A. Mozart', 'Koncert pro klarinet A dur KV 622', 'nejznámější klarinetový koncert'],
    ['klarinet', 'W. A. Mozart', 'Klarinetový kvintet A dur KV 581', 'klarinet a smyčcový kvartet'],
    ['klarinet', 'J. Brahms', 'Klarinetový kvintet h moll op. 115', 'pozdní romantická komorní hudba'],
    ['klarinet', 'G. Gershwin', 'Rhapsody in Blue', 'začíná trylkem a glissandem klarinetu'],
    ['klarinet', 'A. Copland', 'Koncert pro klarinet', 'napsáno pro Bennyho Goodmana'],
    ['saxofon', 'A. Glazunov', 'Koncert pro altsaxofon Es dur', 'základ klasického saxofonového repertoáru'],
    ['saxofon', 'J. Ibert', 'Concertino da camera', 'altsaxofon a komorní orchestr'],
    ['saxofon', 'M. Musorgskij / M. Ravel', 'Obrázky z výstavy: Starý hrad', 'sólo altsaxofonu v orchestru'],
    ['hoboj', 'W. A. Mozart', 'Koncert pro hoboj C dur KV 314', 'klasicistní koncert'],
    ['hoboj', 'R. Strauss', 'Koncert pro hoboj D dur', 'pozdní dílo, dlouhé melodické fráze'],
    ['hoboj', 'B. Martinů', 'Koncert pro hoboj a malý orchestr', 'česká literatura 20. století'],
    ['anglický roh', 'A. Dvořák', 'Symfonie č. 9 „Z Nového světa“, 2. věta', 'slavné sólo anglického rohu'],
    ['fagot', 'W. A. Mozart', 'Koncert pro fagot B dur KV 191', 'klasicistní koncert'],
    ['fagot', 'I. Stravinskij', 'Svěcení jara', 'začíná sólem fagotu ve velmi vysoké poloze'],
    ['dechový soubor', 'L. Janáček', 'Mládí', 'dechový sextet s basklarinetem'],
    ['dechový soubor', 'A. Dvořák', 'Serenáda d moll op. 44', 'dechy, violoncello a kontrabas'],
    ['trubka', 'J. Haydn', 'Koncert pro trubku Es dur', 'napsán pro klapkovou trubku, dnes na ventilovou'],
    ['trubka', 'J. N. Hummel', 'Koncert pro trubku', 'také pro klapkovou trubku'],
    ['lesní roh', 'W. A. Mozart', 'Koncerty pro lesní roh', 'čtyři koncerty pro přirozený roh'],
    ['lesní roh', 'R. Strauss', 'Koncert pro lesní roh č. 1', 'romantický koncert pro ventilový roh'],
    ['trombon', 'M. Ravel', 'Bolero', 'vysoké sólo trombonu'],
    ['tuba', 'R. Vaughan Williams', 'Koncert pro tubu f moll', 'jeden z prvních koncertů pro tubu'],
    ['tuba', 'M. Musorgskij / M. Ravel', 'Obrázky z výstavy: Bydlo', 'vysoké sólo tuby'],
    ['žesťový soubor', 'L. Janáček', 'Sinfonietta', 'úvodní fanfára velké skupiny trubek'],
    ['housle', 'J. S. Bach', 'Sonáty a partity pro sólové housle', 'základ sólového houslového repertoáru'],
    ['housle', 'L. van Beethoven', 'Koncert pro housle D dur op. 61', 'klasický koncert'],
    ['housle', 'A. Dvořák', 'Koncert pro housle a moll op. 53', 'český romantický koncert'],
    ['housle', 'N. Paganini', '24 caprices op. 1', 'virtuózní etudy'],
    ['viola', 'H. Berlioz', 'Harold v Itálii', 'symfonie se sólovou violou'],
    ['viola', 'B. Bartók', 'Koncert pro violu', 'dokončen po skladatelově smrti'],
    ['violoncello', 'J. S. Bach', 'Suity pro violoncello sólo', 'šest suit bez doprovodu'],
    ['violoncello', 'A. Dvořák', 'Koncert pro violoncello h moll op. 104', 'nejhranější violoncellový koncert'],
    ['violoncello', 'C. Saint-Saëns', 'Karneval zvířat: Labuť', 'zpěvné sólo violoncella'],
    ['kontrabas', 'G. Bottesini', 'Koncerty pro kontrabas', 'virtuóz 19. století'],
    ['smyčcový kvartet', 'A. Dvořák', 'Smyčcový kvartet F dur op. 96 „Americký“', 'nejznámější český kvartet'],
    ['smyčcový kvartet', 'B. Smetana', 'Smyčcový kvartet e moll „Z mého života“', 'autobiografický kvartet'],
    ['kytara', 'J. Rodrigo', 'Concierto de Aranjuez', 'nejznámější kytarový koncert'],
    ['kytara', 'H. Villa-Lobos', '12 etud', 'základ koncertní literatury pro kytaru'],
    ['harfa', 'W. A. Mozart', 'Koncert pro flétnu a harfu C dur KV 299', 'dvojkoncert'],
    ['harfa', 'C. Debussy', 'Tance pro harfu a smyčce', 'pro chromatickou, později i pedálovou harfu'],
    ['mandolína', 'A. Vivaldi', 'Koncert pro mandolínu C dur', 'barokní koncert'],
    ['cembalo', 'J. S. Bach', 'Goldbergovy variace', 'psané pro dvoumanuálové cembalo'],
    ['klavír', 'L. van Beethoven', '32 klavírních sonát', 'páteř klavírní literatury'],
    ['klavír', 'F. Chopin', 'Etudy op. 10 a op. 25', 'technika i koncertní skladby'],
    ['klavír', 'L. Janáček', 'Po zarostlém chodníčku', 'česká klavírní literatura'],
    ['cimbál', 'Z. Kodály', 'Háry János', 'cimbál v symfonickém orchestru'],
    ['bicí', 'E. Varèse', 'Ionisation', 'jedna z prvních skladeb jen pro bicí soubor'],
    ['bicí', 'B. Bartók', 'Sonáta pro dva klavíry a bicí', 'bicí jako rovnocenný partner'],
    ['bicí', 'M. Ravel', 'Bolero', 'malý buben drží stejný rytmus celou skladbu'],
    ['bicí', 'J. Haydn', 'Symfonie č. 103 „S vířením kotlů“', 'začíná vířením tympánů'],
    ['varhany', 'J. S. Bach', 'Passacaglia c moll BWV 582', 'variace nad basem v pedálu'],
    ['varhany', 'C.-M. Widor', 'Varhanní symfonie č. 5', 'závěrečná Toccata'],
    ['varhany', 'C. Saint-Saëns', 'Symfonie č. 3 c moll „Varhanní“', 'varhany v symfonickém orchestru'],
    ['varhany', 'L. Janáček', 'Glagolská mše', 'samostatné varhanní sólo'],
  ];
  const repOf = (...n) => rep(REP.filter(r => n.includes(r[0])).map(r => [r[1], r[2], (n.length > 1 ? r[0] + ': ' : '') + r[3]]));

  /* ---------- Flétny ---------- */
  S['ni-hranove'] = () => [
    Sec('repertoar', 'Repertoár flétny', P_('x'), repOf('flétna')),
    Sec('pece', 'Péče o flétnu', P_('x'),
      Tbl(['Kdy', 'Co dělat'], [
        ['před hrou', 'umýt ruce, složit nástroj točivým pohybem, netlačit na mechaniku'],
        ['po hře', 'vytřít vnitřek čisticí tyčkou s látkou, otřít otisky prstů'],
        ['uložení', 'v pouzdře, ne na slunci ani u topení'],
        ['servis', 'polštářky a mechaniku seřizuje opravář, ne hráč'],
      ])),
  ];
  /* ---------- Jednoplátkové ---------- */
  S['ni-jednoplatkove'] = () => [
    Sec('repertoar', 'Repertoár klarinetu a saxofonu', P_('x'), repOf('klarinet', 'saxofon')),
    Sec('pece', 'Plátky, hubička a péče', P_('x'),
      Tbl(['Co', 'Jak'], [
        ['plátky', 'střídat několik, před hrou navlhčit, ukládat do pouzdra na plátky'],
        ['síla plátku', 'čím silnější, tím víc odporu; volí se podle hubičky a hráče'],
        ['po hře', 'vytřít protahovákem, sundat a osušit plátek'],
        ['korkové čepy', 'mazat korkovým tukem, aby šly díly složit'],
        ['dřevěný klarinet', 'chránit před rychlou změnou teploty, nový nástroj zahrávat postupně'],
      ])),
  ];
  /* ---------- Dvouplátkové ---------- */
  S['ni-dvouplatkove'] = () => [
    Sec('platky', 'Strojek (dvojitý plátek)', P_('x'),
      Tbl(['', 'Hoboj', 'Fagot'], [
        ['strojek', 'úzký, navázaný na kovovou trubičku s korkem', 'širší, nasazuje se na es (zahnutou kovovou trubici)'],
        ['výroba', 'hráči si strojky většinou dělají sami z třtiny', 'také často vlastní výroba'],
        ['před hrou', 'namočit do vody', 'namočit do vody'],
      ])),
    Sec('repertoar', 'Repertoár hoboje a fagotu', P_('x'), repOf('hoboj', 'anglický roh', 'fagot', 'dechový soubor')),
  ];
  /* ---------- Žestě ---------- */
  S['ni-natrubkove'] = () => [
    Sec('dusitka', 'Dusítka a zakrytý tón', P_('x'),
      Tbl(['Dusítko', 'Zvuk', 'Kde'], [
        ['rovné (straight)', 'ostré, kovové, tišší', 'trubka, trombon, roh, tuba; v klasické partituře con sordino'],
        ['pohárkové (cup)', 'měkké, kulaté, tlumené', 'trubka a trombon, hlavně big band'],
        ['harmon (wah-wah)', 'bzučivé, se středovým jádrem; bez trubičky velmi tiché', 'trubka, jazz'],
        ['plunger', 'otevírání a zakrývání rukou, efekt „wa-wa“', 'trubka a trombon, jazz'],
        ['zakrytý tón (roh)', 'ruka hluboko v ozvučníku: kovový, bzučivý', 'lesní roh, v notách „+“'],
      ])),
    Sec('repertoar', 'Repertoár žesťů', P_('x'), repOf('trubka', 'lesní roh', 'trombon', 'tuba', 'žesťový soubor')),
    Sec('pece', 'Péče o žestě', P_('x'),
      Tbl(['Co', 'Jak'], [
        ['ventily', 'ventilový olej, píst vrátit správně natočený'],
        ['snižec trombonu', 'mazat přípravkem na snižce a rosit vodou'],
        ['ladicí cuky', 'mazat tukem, aby šly posouvat'],
        ['voda z dechu', 'vypouštět vodní klapkou nebo vylitím'],
        ['čištění', 'občas vykoupat ve vlažné vodě, nátrubek a trubice protáhnout kartáčkem'],
      ])),
  ];
  /* ---------- Smyčce ---------- */
  S['ni-smyccove'] = () => [
    Sec('efekty', 'Zvláštní způsoby hry sluchem', P_('x'),
      Tbl(['Způsob', 'Jak se hraje', 'Jak zní'], [
        ['sul ponticello', 'smyčcem těsně u kobylky', 'skelně, kovově, šumivě'],
        ['sul tasto', 'smyčcem nad hmatníkem', 'měkce, matně, jako flétna'],
        ['col legno battuto', 'údery dřevem smyčce', 'suché klapání'],
        ['tremolo', 'velmi rychlé opakování smykem', 'chvění, napětí'],
        ['flažolet', 'prst se struny jen dotýká', 'tenký, čistý, flétnový tón'],
        ['Bartókovo pizzicato', 'struna se vytáhne a pustí na hmatník', 'ostré prásknutí'],
        ['con sordino', 'dusítko na kobylce', 'zastřený, tišší, vzdálený zvuk'],
      ])),
    Sec('repertoar', 'Repertoár smyčcových nástrojů', P_('x'), repOf('housle', 'viola', 'violoncello', 'kontrabas', 'smyčcový kvartet')),
  ];
  /* ---------- Drnkací ---------- */
  S['ni-drnkaci'] = () => [
    Sec('repertoar', 'Repertoár drnkacích nástrojů', P_('x'), repOf('kytara', 'harfa', 'mandolína', 'cembalo')),
    Sec('pece', 'Struny a ladění', P_('x'),
      Tbl(['Nástroj', 'Na co dbát'], [
        ['kytara', 'nylonové a kovové struny nezaměňovat (kovové by poškodily krk klasické kytary), struny měnit podle opotřebení'],
        ['harfa', 'ladí se často, změnou teploty a vlhkosti se rozlaďuje; struny c jsou červené, f modré nebo černé'],
        ['cembalo', 'ladí se před každým koncertem, brky se vyměňují'],
        ['všechny', 'stálá vlhkost a teplota, nástroj nenechávat u topení ani v autě'],
      ])),
  ];
  /* ---------- Úderné strunné ---------- */
  S['ni-uderne'] = () => [
    Sec('repertoar', 'Repertoár klavíru a cimbálu', P_('x'), repOf('klavír', 'cimbál')),
    Sec('pece', 'Péče o klavír', P_('x'),
      Tbl(['Co', 'Jak'], [
        ['ladění', 'ladič obvykle jednou až dvakrát ročně, po přestěhování znovu'],
        ['prostředí', 'stálá vlhkost a teplota, ne u topení, okna ani venkovní zdi'],
        ['mechanika', 'seřízení a intonaci kladívek dělá ladič nebo technik'],
        ['povrch', 'neodkládat na klavír nápoje ani květiny'],
      ])),
  ];
  /* ---------- Vícehlasé dechové ---------- */
  S['ni-vicehlase'] = () => [Sec('repertoar', 'Repertoár varhan', P_('x'), repOf('varhany'))];
  /* ---------- Bicí ---------- */
  S['ni-bici'] = () => [Sec('repertoar', 'Repertoár bicích nástrojů', P_('x'), repOf('bicí'))];
  /* ---------- Partitura ---------- */
  S['ni-partitura'] = () => [
    Sec('dynamika', 'Dynamické rozpětí nástrojů', P_('x'),
      Tbl(['Nástroj', 'Slabší místa', 'Silná místa'], [
        ['flétna', 'hluboká poloha, snadno ji něco přehluší', 'vysoká poloha prořízne orchestr'],
        ['hoboj', 'nejhlubší tóny jdou potichu jen obtížně', 'střední poloha nese melodii'],
        ['klarinet', 'přechodové tóny hrdla', 'velmi široká dynamika, pianissimo v celém rozsahu'],
        ['fagot', 'vysoká poloha je tenká', 'hluboká poloha je plná'],
        ['lesní roh', 'hluboká poloha', 've forte přehluší dřevěné nástroje'],
        ['trubka, trombon', 'piano ve vysoké poloze je obtížné', 'nejsilnější nástroje orchestru'],
        ['smyčce', 'jednotlivý nástroj proti dechům', 'skupina má rovnoměrnou dynamiku v celém rozsahu'],
      ])),
    Sec('rozbor', 'Jak rozebrat partituru', P_('x'),
      h('ol', {}, ...['Obsazení: které nástroje hrají a v jakém pořadí jsou zapsané.', 'Ladění: které party jsou transponované a jak zní.', 'Polohy: hraje nástroj v silné, nebo slabé části rozsahu?', 'Dynamika: odpovídá síla nástroje požadované dynamice?', 'Kombinace: které nástroje hrají spolu (unisono, oktávy, akordy) a jak se mísí jejich barvy.', 'Funkce: kdo vede melodii, kdo doprovází, kdo drží basovou linku.'].map(t => h('li', {}, t)))),
  ];

  /* ---------- Cvičení ---------- */
  const NAS = [...new Set(REP.map(r => r[0]))];
  Q.rep = {
    id: 'n8r-repertoar', title: 'Repertoár: pro jaký nástroj', desc: 'Ke skladbě přiřaďte nástroj nebo soubor, pro který je známá.',
    gen: () => { const r = pick(REP); return { html: `${r[1]}: <b>${r[2]}</b>. Pro jaký nástroj nebo soubor?`, choices: makeChoices(r[0], NAS, 4), answer: r[0], explain: `${r[0]} – ${r[3]}` }; }
  };
  Q.pece = qa('n8r-pece', 'Péče a údržba nástrojů', [
    ['Čím se mažou korkové čepy klarinetu?', 'korkovým tukem', ['ventilovým olejem', 'kalafunou', 'vodou']],
    ['Co se dává na písty trubky?', 'ventilový olej', ['korkový tuk', 'kalafuna', 'vosk']],
    ['Co se udělá se strojkem hoboje před hrou?', 'namočí se do vody', ['natře se kalafunou', 'nahřeje se nad plamenem', 'promaže se olejem']],
    ['Jak často se obvykle ladí klavír v domácnosti?', 'jednou až dvakrát ročně', ['každý týden', 'jednou za deset let', 'jen po koupi']],
    ['Proč se nemají dávat kovové struny na klasickou kytaru?', 'jejich tah by poškodil krk a kobylku', ['zní příliš tiše', 'nejdou naladit', 'nejsou k dostání']],
    ['Čím se zbavuje žesťový nástroj vody z dechu?', 'vodní klapkou', ['ladicím cukem', 'dusítkem', 'nátrubkem']],
    ['Co hrozí dřevěnému klarinetu při rychlé změně teploty?', 'prasknutí těla', ['rozladění strun', 'ztráta kalafuny', 'zlomení plátku v pouzdře']],
    ['Kdo si obvykle vyrábí strojky na hoboj?', 'sám hráč', ['výrobce nástroje', 'ladič', 'dirigent']],
  ]);
  Q.dus = terms('n8r-dusitka', 'Dusítka a zvláštní způsoby hry', [
    ['rovné dusítko (straight)', 'ostrý, kovový zvuk žesťů'],
    ['pohárkové dusítko (cup)', 'měkký, kulatý, tlumený zvuk žesťů'],
    ['harmon', 'bzučivé jazzové dusítko trubky, typický zvuk Milese Davise'],
    ['plunger', 'zakrývání ozvučníku rukou, efekt „wa-wa“'],
    ['zakrytý tón', 'roh s rukou hluboko v ozvučníku, v notách „+“'],
    ['sul ponticello', 'smyčec u kobylky, skelný zvuk'],
    ['sul tasto', 'smyčec nad hmatníkem, měkký zvuk'],
    ['col legno battuto', 'údery dřevem smyčce'],
    ['Bartókovo pizzicato', 'struna pleskne o hmatník'],
    ['con sordino', 's dusítkem'],
  ]);
  Q.rozbor = qa('n8r-rozbor', 'Dynamika a rozbor partitury', [
    ['Ve které poloze je flétna nejslabší?', 'v hluboké', ['ve vysoké', 've střední', 'všude stejně']],
    ['Který dřevěný nástroj má nejširší dynamiku a pianissimo v celém rozsahu?', 'klarinet', ['hoboj', 'fagot', 'pikola']],
    ['Které nástroje jsou v orchestru nejsilnější?', 'trubky a trombony', ['flétny', 'violy', 'harfy']],
    ['Co je u hoboje obtížné?', 'hrát potichu nejhlubší tóny', ['hrát legato', 'hrát ve střední poloze', 'ladit']],
    ['Jak zní fagot ve vysoké poloze?', 'tence a napjatě', ['nejplněji', 'jako tuba', 'jako flétna v hloubce']],
    ['Na co se díváte jako první při rozboru partitury?', 'na obsazení', ['na dynamiku v posledním taktu', 'na tempo poslední věty', 'na název vydavatele']],
    ['Co ovlivňuje, zda bude nástroj slyšet?', 'poloha v rozsahu a dynamika ostatních', ['jen počet not', 'jen tempo', 'barva papíru partitury']],
  ]);

  const ADDQ = { 'ni-hranove': [Q.rep], 'ni-jednoplatkove': [Q.pece], 'ni-natrubkove': [Q.dus], 'ni-smyccove': [Q.dus], 'ni-partitura': [Q.rozbor, Q.rep] };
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
  return { Q, S, REP };
})();
