/* Hudební formy – rozšíření kapitol: další oddíly, tabulky, poslech a cvičení.
   Oddíly se vkládají před oddíl Cvičení, nová cvičení na jeho konec. Texty Základ / Do hloubky jsou v v3b.js. */
'use strict';
const FR = (() => {
  const L = F3.listen;
  const Q = {};
  /* tóninový plán sonátové formy */
  const kname = k => k.name;
  const rel = (k, dAcc, mode) => T.KEYS.find(x => x.acc === k.acc + dAcc && x.mode === mode);
  Q.sonTon = {
    id: 'f-sonata-ton', title: 'Tóninový plán sonátové formy', desc: 'Určete tóninu vedlejšího tématu podle klasického tóninového plánu.',
    gen: () => {
      for (let i = 0; i < 50; i++) {
        const k = pick(T.KEYS.filter(x => Math.abs(x.acc) <= 4));
        const where = pick(['expozice', 'repríza']);
        let ans, why;
        if (k.mode === 'dur') { ans = where === 'expozice' ? rel(k, 1, 'dur') : k; why = where === 'expozice' ? 'v dur stojí vedlejší téma v expozici v dominantové tónině' : 'v repríze se vedlejší téma vrací v hlavní tónině'; }
        else { ans = where === 'expozice' ? rel(k, 0, 'dur') : k; why = where === 'expozice' ? 'v moll stojí vedlejší téma v expozici v paralelní dur' : 'v repríze zní vedlejší téma v hlavní tónině (moll; někdy ve stejnojmenné dur)'; }
        if (!ans) continue;
        const pool = [k, rel(k, 1, k.mode), rel(k, -1, k.mode), rel(k, 0, k.mode === 'dur' ? 'moll' : 'dur'), rel(k, 1, 'dur'), rel(k, -1, 'dur')].filter(Boolean).map(kname);
        return { html: `Sonátová forma v <b>${k.name}</b>: v jaké tónině je vedlejší téma v <b>${where === 'expozice' ? 'expozici' : 'repríze'}</b>?`,
          choices: makeChoices(ans.name, [...new Set(pool)], 4), answer: ans.name, explain: `${ans.name}: ${why}` };
      }
    }
  };
  Q.slozky = F3.terms('f-pojmy-stavba', 'Stavba a faktura – pojmy', [
    ['homofonie', 'jeden hlas vede melodii, ostatní ji doprovázejí'], ['polyfonie', 'několik samostatných rovnocenných hlasů'], ['monodie', 'jednohlasá melodie bez doprovodu'],
    ['heterofonie', 'hlasy hrají tutéž melodii současně, ale každý trochu jinak zdobenou'], ['rozšíření', 'prodloužení věty nad pravidelný počet taktů'], ['vsuvka', 'vložený úsek uvnitř věty, který ji rozšíří'],
    ['překrytí (elize)', 'poslední takt jedné věty je současně prvním taktem další'], ['cezura', 'místo, kde se hudební myšlenka člení (jako čárka nebo tečka)'], ['tematická věta', 'stavba 2 + 2 + 4 takty: motiv, jeho opakování a rozvinutí'],
    ['faktura', 'způsob, jak jsou v sazbě uspořádány hlasy a doprovod'],
  ], 'Přiřaďte pojem k popisu.');
  Q.sonPojmy = F3.terms('f-pojmy-sonata2', 'Sonátová forma podrobně – pojmy', [
    ['převedení (most)', 'úsek expozice, který moduluje od hlavního k vedlejšímu tématu'], ['závěrečná skupina', 'konec expozice, potvrzuje tóninu vedlejšího tématu'], ['retransice', 'konec provedení, připravuje návrat hlavního tématu, často na dominantě'],
    ['falešná repríza', 'hlavní téma se v provedení objeví v jiné tónině, jako by začínala repríza'], ['kóda', 'dohra po repríze, u Beethovena někdy jako druhé provedení'], ['monotematická sonátová forma', 'vedlejší téma je obměnou hlavního (častá u Haydna)'],
    ['dvojitá expozice', 'v koncertu: témata nejdřív zahraje orchestr, potom sólista'], ['kadence (sólová)', 'volný sólový úsek v koncertu, často před kódou první věty'], ['fugato', 'úsek s fugovými nástupy uvnitř homofonní skladby'],
  ], 'Přiřaďte pojem k popisu.');
  Q.koncert = F3.terms('f-pojmy-koncert', 'Koncert a cykly – pojmy', [
    ['concerto grosso', 'barokní koncert, ve kterém se střídá skupina sólistů s celým orchestrem'], ['concertino', 'skupina sólistů v concertu grossu'], ['ripieno (tutti)', 'celý orchestr v concertu grossu'],
    ['ritornel', 'orchestrální úsek, který se v barokním koncertu vrací mezi sólovými epizodami'], ['divertimento', 'lehký zábavný cyklus o více větách, často pro menší obsazení'], ['serenáda', 'večerní hudba, cyklus lehčích vět, původně pro venkovní provedení'],
    ['partita', 'barokní název pro suitu (u Bacha i pro sólové housle)'], ['symfonická suita', 'výběr z baletu, opery nebo scénické hudby pro koncertní provedení'],
  ], 'Přiřaďte pojem k popisu.');
  Q.opera = F3.terms('f-pojmy-opera', 'Opera a duchovní formy – pojmy', [
    ['libreto', 'text opery'], ['předehra (ouvertura)', 'orchestrální úvod opery'], ['recitativ secco', 'recitativ doprovázený jen generálbasem (cembalo, violoncello)'], ['recitativ accompagnato', 'recitativ doprovázený orchestrem'],
    ['árie da capo', 'árie A – B – A, ve které zpěvák při návratu A zdobí'], ['ansámbl', 'současný zpěv několika sólistů (duet, tercet, kvartet)'], ['finále', 'závěr jednání, kde se sejde více postav a děj vrcholí'],
    ['ordinarium', 'neměnné části mše: Kyrie, Gloria, Credo, Sanctus, Agnus Dei'], ['proprium', 'části mše, které se mění podle dne církevního roku'], ['opera buffa', 'italská komická opera 18. století'],
    ['opera seria', 'vážná italská opera na mytologický nebo historický námět'], ['singspiel', 'německá zpěvohra s mluvenými dialogy'], ['hudební drama', 'Wagnerova opera s průběžnou hudbou a příznačnými motivy'],
  ], 'Přiřaďte pojem k popisu.');
  Q.rondoPlan = F3.qa('f-rondo-plan', 'Rondo a variace – otázky', [
    ['V jaké tónině bývá první epizoda (B) ronda v dur?', 'v dominantové tónině', ['v subdominantové tónině', 've stejnojmenné moll', 'v hlavní tónině']],
    ['Čím se sonátové rondo liší od velkého ronda?', 'na místě střední epizody je provedení a epizoda B se vrací v hlavní tónině', ['nemá refrén', 'má jen jednu epizodu', 'refrén se vrací v jiné tónině']],
    ['Jak se jmenuje návratný díl ve francouzském rondeau?', 'refrén', ['kuplet', 'trio', 'kóda']],
    ['Jak se nazývají epizody ve francouzském rondeau?', 'kuplety', ['ritornely', 'tria', 'strofy']],
    ['Co jsou dvojité variace?', 'variace střídavě na dvě různá témata', ['dvě variace téže části tématu', 'variace pro dva nástroje', 'variace na opakující se bas']],
    ['Co znamená „minore“ ve variačním cyklu?', 'variace v mollové tónině', ['pomalá variace', 'variace pro menší obsazení', 'zkrácená variace']],
    ['Co bývá na konci velkých variačních cyklů 19. století?', 'fuga nebo rozšířené finále', ['opakování tématu bez změny', 'menuet', 'recitativ']],
    ['Na čem stojí passacaglia a chaconne?', 'na opakujícím se basu nebo harmonickém modelu', ['na střídání dvou témat', 'na refrénu s kuplety', 'na tóninovém plánu sonáty']],
  ]);

  /* --- oddíly --- */
  const S = {};
  S['f-stavba'] = () => [
    Sec('slozky', 'Hudební složky',
      Tbl(['Složka', 'Co sledujeme při rozboru'], [
        ['melodika', 'rozsah, směr, kroky a skoky, vrchol, motivy'],
        ['harmonie', 'tónina, funkce, závěry, modulace'],
        ['rytmus a metrum', 'takt, typické rytmické útvary, synkopy, změny metra'],
        ['tempo a agogika', 'rychlost, zrychlování a zpomalování, fermaty'],
        ['dynamika', 'síla zvuku, gradace a útlum'],
        ['barva', 'nástroje, rejstříky, způsob hry'],
        ['faktura', 'jak jsou uspořádány hlasy: melodie s doprovodem, polyfonie, akordy'],
        ['forma', 'členění na části, opakování, kontrast, návrat'],
      ])),
    Sec('faktura', 'Druhy faktury',
      Tbl(['Faktura', 'Popis', 'Příklad'], [
        ['monodie', 'jeden hlas bez doprovodu', 'gregoriánský chorál, lidová píseň zpívaná sólo'],
        ['heterofonie', 'tutéž melodii hraje více hlasů současně a každý ji zdobí jinak', 'lidová hudba, hudba mimoevropských kultur'],
        ['polyfonie', 'několik samostatných, rovnocenných hlasů', 'kánon, fuga, renesanční motet'],
        ['homofonie', 'hlavní melodie s doprovodem, nebo hlasy v akordech se stejným rytmem', 'píseň s klavírem, chorál, klasická sonáta'],
      ])),
    Sec('nepravidelna', 'Nepravidelná stavba',
      Tbl(['Jev', 'Co se děje'], [
        ['rozšíření opakováním', 'zopakuje se motiv nebo závěrečná fráze'],
        ['rozšíření sekvencí', 'motiv se posune o stupeň a věta se prodlouží'],
        ['vsuvka', 'dovnitř věty se vloží nový úsek'],
        ['prodloužení závěru', 'závěrečný akord nebo kadence se natáhne (fermata, opakovaná kadence)'],
        ['zkrácení', 'věta má méně taktů, než by odpovídalo pravidelné stavbě'],
        ['překrytí (elize)', 'poslední takt jedné věty je zároveň prvním taktem další'],
        ['tematická věta (2 + 2 + 4)', 'motiv, jeho opakování nebo sekvence a rozvíjející čtyřtaktí; častá u Beethovena'],
      ]),
      L([['Beethoven', 'Sonáta f moll op. 2 č. 1, 1. věta', 'hlavní téma jako tematická věta 2 + 2 + 4'], ['Mozart', 'Malá noční hudba KV 525, 2. věta (Romance)', 'pravidelné periody']])),
  ];
  S['f-pisnove'] = () => [
    Sec('reprizova', 'Reprízová dvoudílná forma',
      Tbl(['Díl', 'Obsah', 'Tónina (dur)', 'Tónina (moll)'], [
        ['||: a :||', 'první myšlenka, končí mimo hlavní tóninu', 'T → D', 't → paralelní dur'],
        ['||: b :||', 'začíná v nové tónině, vrací se do hlavní', 'D → T', 'paralelní dur → t'],
        ['zaokrouhlená varianta', 'na konci b se vrátí závěr nebo začátek a', '', ''],
      ]),
      L([['Bach', 'Francouzské suity BWV 812–817', 'tance v reprízové dvoudílné formě'], ['Händel', 'Suita d moll HWV 437, Sarabanda', '']])),
    Sec('analyza', 'Jak rozebrat malou formu',
      h('ol', {},
        h('li', { html: 'Najděte <b>závěry</b> (kadence): kde se hudba zastaví na tónice nebo na dominantě.' }),
        h('li', { html: 'Spočítejte <b>takty</b> mezi závěry a určete věty a periody.' }),
        h('li', { html: 'Porovnejte úseky: <b>opakování</b> (a – a), <b>obměna</b> (a – a′), nebo <b>kontrast</b> (a – b)?' }),
        h('li', { html: 'Zjistěte <b>tóniny</b> dílů (hlavní, dominantová, paralelní).' }),
        h('li', { html: 'Zapište <b>schéma</b> s čísly taktů, například a (1–8) – b (9–16) – a (17–24).' })),
      Tbl(['Skladba', 'Schéma'], [
        ['L. van Beethoven: Óda na radost (melodie)', 'a – a′ – b – a′ (malá třídílná se zopakovaným prvním dílem)'],
        ['W. A. Mozart: „Ah, vous dirai-je, maman“ (téma KV 265)', 'a – b – a']
      ])),
  ];
  S['f-velka'] = () => [
    Sec('dalsi', 'Další skladby ve velké písňové formě',
      Tbl(['Skladba', 'Stavba', 'Poznámka'], [
        ['pochod s triem', 'pochod – trio – pochod', 'trio bývá v subdominantové tónině a klidnější'],
        ['valčík', 'často řetězec valčíků s úvodem a kódou', 'u J. Strausse ml. pět valčíků za sebou'],
        ['nokturno, impromptu', 'A – B – A′', 'romantická miniatura s kontrastním středem'],
        ['scherzo se dvěma trii', 'A – B – A – B – A', 'Beethoven (7. symfonie), Schumann'],
        ['árie da capo', 'A – B – A (s improvizovaným zdobením)', 'barokní opera a oratorium'],
      ]),
      L([['Chopin', 'Nokturno Es dur op. 9 č. 2', ''], ['Beethoven', 'Symfonie č. 7 A dur, 3. věta', 'scherzo, trio se opakuje dvakrát'], ['Sousa', 'The Stars and Stripes Forever', 'pochod s triem']])),
    Sec('tonplan', 'Tóninový plán menuetu a scherza',
      Tbl(['Díl', 'Obvyklá tónina'], [
        ['menuet (scherzo)', 'hlavní tónina; uvnitř malá forma s modulací do dominanty'],
        ['trio', 'subdominantová, paralelní nebo stejnojmenná tónina'],
        ['menuet da capo', 'hlavní tónina, hraje se bez repetic'],
      ])),
  ];
  S['f-variace'] = () => [
    Sec('cyklus', 'Stavba variačního cyklu',
      Tbl(['Část', 'Co se v ní děje'], [
        ['téma', 'jednoduchá a zapamatovatelná, nejčastěji malá písňová forma s repeticemi'],
        ['první variace', 'blízko tématu: ozdobená melodie, pohyb v doprovodu'],
        ['střední variace', 'rostoucí pohyb (diminuce), přesun melodie do jiného hlasu, kontrastní charakter'],
        ['minore / maggiore', 'variace ve stejnojmenném tónorodu'],
        ['pomalá variace', 'často Adagio před závěrem, nejvíc zdobená'],
        ['finále', 'rychlá variace, rozšířená kóda, ve velkých cyklech fuga'],
      ])),
    Sec('priklady', 'Slavné variační cykly',
      Tbl(['Skladatel', 'Dílo', 'Typ'], [
        ['J. S. Bach', 'Goldbergovy variace BWV 988', 'árie a 30 variací na společný bas, každá třetí je kánon'],
        ['J. S. Bach', 'Chaconne z Partity d moll pro sólové housle BWV 1004', 'ostinátní variace'],
        ['W. A. Mozart', '12 variací na „Ah, vous dirai-je, maman“ KV 265', 'ornamentální variace'],
        ['J. Haydn', 'Symfonie č. 103 Es dur, 2. věta', 'dvojité variace (dvě střídající se témata)'],
        ['L. van Beethoven', '32 variací c moll WoO 80', 'variace na opakující se harmonii'],
        ['L. van Beethoven', 'Diabelliho variace op. 120', '33 charakterových variací'],
        ['J. Brahms', 'Variace a fuga na Händelovo téma op. 24', 'cyklus zakončený fugou'],
        ['A. Dvořák', 'Symfonické variace op. 78', 'orchestrální variace na vlastní téma'],
        ['E. Elgar', 'Enigma variace op. 36', 'charakterové portréty přátel'],
        ['S. Rachmaninov', 'Rapsodie na Paganiniho téma op. 43', 'variace pro klavír a orchestr'],
      ])),
  ];
  S['f-rondo'] = () => [
    Sec('rondeau', 'Francouzské rondeau',
      Tbl(['Část', 'Popis'], [
        ['refrén', 'hlavní myšlenka, vrací se vždy beze změny a v hlavní tónině'],
        ['kuplet', 'epizoda mezi refrény, pokaždé jiná, často v příbuzné tónině'],
        ['schéma', 'R – K1 – R – K2 – R – K3 – R'],
      ]),
      L([['F. Couperin', 'Les Barricades mystérieuses', 'rondeau']])),
    Sec('tonplan', 'Tóninový plán ronda',
      Tbl(['Forma', 'A', 'B', 'A', 'C', 'A', 'B', 'A'], [
        ['malé rondo (dur)', 'T', 'D', 'T', '', '', '', ''],
        ['velké rondo (dur)', 'T', 'D', 'T', 'S nebo stejnojmenná moll', 'T', '', ''],
        ['sonátové rondo (dur)', 'T', 'D', 'T', 'provedení nebo nová epizoda', 'T', 'T', 'T (kóda)'],
      ]),
      L([['Beethoven', 'Sonáta c moll op. 13 „Patetická“, 3. věta', 'sonátové rondo'], ['Mozart', 'Koncert pro lesní roh Es dur KV 495, 3. věta', 'rondo v rytmu lovecké hudby']])),
  ];
  S['f-sonata'] = () => [
    Sec('expozice', 'Expozice podrobně',
      Tbl(['Úsek', 'Úkol', 'Tónina (dur / moll)'], [
        ['hlavní téma', 'představí charakter věty, často rázné', 'T / t'],
        ['převedení (most)', 'moduluje, rozkládá motivy, připraví dominantu nové tóniny', 'z T do D / z t do III'],
        ['vedlejší téma', 'kontrast: zpěvnější, klidnější, jiná faktura', 'D / paralelní dur'],
        ['závěrečná skupina', 'potvrdí novou tóninu kadencemi', 'D / paralelní dur'],
        ['repetice', 'expozice se v klasicismu opakuje (repetiční znaménka)', ''],
      ])),
    Sec('provedeni', 'Jak pracuje provedení',
      Tbl(['Prostředek', 'Co se děje'], [
        ['motivická práce', 'témata se rozkládají na motivy a ty se obměňují'],
        ['modulace', 'rychlé střídání tónin, často vzdálených'],
        ['sekvence', 'motiv se opakuje od různých stupňů'],
        ['fugato', 'imitační nástupy motivu v různých hlasech'],
        ['nová myšlenka', 'občas se objeví nové téma (Beethoven, Eroica)'],
        ['falešná repríza', 'hlavní téma zazní v cizí tónině'],
        ['retransice', 'dominantová prodleva připraví návrat hlavní tóniny'],
      ])),
    Sec('odchylky', 'Odchylky od schématu',
      Tbl(['Odchylka', 'Příklad'], [
        ['monotematická forma (vedlejší téma vychází z hlavního)', 'J. Haydn, řada symfonií a sonát'],
        ['repríza začíná v subdominantě', 'W. A. Mozart, Sonáta C dur KV 545, 1. věta'],
        ['rozsáhlá kóda jako druhé provedení', 'L. van Beethoven, Symfonie č. 3 Es dur „Eroica“, 1. věta'],
        ['sonátová forma bez provedení', 'pomalé věty, předehry'],
        ['dvojitá expozice a sólová kadence', 'první věty klasických koncertů'],
        ['tři tóniny v expozici', 'F. Schubert, některé sonáty a symfonie'],
      ])),
  ];
  S['f-polyfonie'] = () => [
    Sec('dalsi', 'Další polyfonní a volné formy',
      Tbl(['Forma', 'Popis'], [
        ['ricercar', 'renesanční a raně barokní imitační skladba, předchůdce fugy'],
        ['preludium', 'úvodní skladba, často na jediném figuračním modelu; v baroku před fugou nebo suitou'],
        ['toccata', 'virtuózní skladba pro klávesy, střídá volné a imitační úseky'],
        ['fantazie', 'volná, improvizačně působící skladba'],
        ['chorální předehra', 'zpracování protestantského chorálu, hlavně pro varhany'],
        ['passacaglia, chaconne', 'ostinátní variace na opakující se bas nebo harmonii'],
        ['fugato', 'fugový úsek uvnitř jiné formy'],
        ['dvojitá fuga', 'fuga na dvě témata, zpracovaná postupně nebo současně'],
      ]),
      L([['Bach', 'Toccata a fuga d moll BWV 565', ''], ['Bach', 'Passacaglia c moll BWV 582', ''], ['Frescobaldi', 'Ricercari', '']])),
  ];
  S['f-cykly'] = () => [
    Sec('koncert', 'Koncert',
      Tbl(['Druh', 'Období', 'Znaky', 'Příklad'], [
        ['concerto grosso', 'baroko', 'střídání skupiny sólistů (concertino) a celého orchestru (ripieno)', 'A. Corelli op. 6, G. F. Händel op. 6'],
        ['barokní sólový koncert', 'baroko', 'tři věty rychle – pomalu – rychle, ritornelová forma', 'A. Vivaldi: Čtvero ročních dob'],
        ['klasický koncert', 'klasicismus', 'dvojitá expozice, sólová kadence, finále rondo', 'W. A. Mozart: klavírní koncerty'],
        ['romantický koncert', 'romantismus', 'virtuozita, věty propojené, sólista proti orchestru', 'A. Dvořák: Koncert h moll pro violoncello'],
      ]),
      L([['Vivaldi', 'Čtvero ročních dob – Jaro, 1. věta', 'ritornelová forma'], ['Mozart', 'Klavírní koncert d moll KV 466', ''], ['Dvořák', 'Koncert pro violoncello h moll op. 104', '']])),
    Sec('dalsi', 'Další cykly',
      Tbl(['Cyklus', 'Popis'], [
        ['divertimento, kasace', 'lehké vícevěté skladby klasicismu pro menší obsazení'],
        ['serenáda', 'večerní hudba o více větách, často s pochodem a menuety'],
        ['partita, ouvertura', 'barokní názvy suity'],
        ['symfonická suita', 'výběr z baletu, opery nebo scénické hudby'],
        ['cyklus miniatur', 'řada krátkých skladeb spojených námětem (Schumann: Dětské scény)'],
        ['cyklus symfonických básní', 'B. Smetana: Má vlast'],
      ]),
      L([['Mozart', 'Malá noční hudba KV 525', 'serenáda'], ['Dvořák', 'Serenáda E dur pro smyčce op. 22', ''], ['Čajkovskij', 'Louskáček, suita op. 71a', 'symfonická suita z baletu']])),
  ];
  S['f-vokalni'] = () => [
    Sec('opera', 'Stavba opery',
      Tbl(['Část', 'Popis'], [
        ['předehra (ouvertura)', 'orchestrální úvod, často s tématy opery'],
        ['jednání a výstupy', 'velké a menší dějové celky'],
        ['recitativ', 'zpívaná řeč, posouvá děj (secco s continuem, accompagnato s orchestrem)'],
        ['árie', 'lyrické zastavení, postava vyjadřuje city'],
        ['ansámbly a sbory', 'současný zpěv více postav; sbor jako lid, vojáci…'],
        ['finále', 'vyvrcholení jednání, sejde se více postav'],
        ['mezihra', 'orchestrální číslo uvnitř opery'],
      ]),
      Tbl(['Druh', 'Znaky', 'Příklad'], [
        ['opera seria', 'vážná, mytologický nebo historický námět, árie da capo', 'G. F. Händel: Julius Caesar'],
        ['opera buffa', 'komická, současné postavy, ansámbly', 'W. A. Mozart: Figarova svatba'],
        ['singspiel', 'německy, mluvené dialogy', 'W. A. Mozart: Kouzelná flétna'],
        ['grand opéra', 'velkolepá francouzská opera s baletem', 'G. Meyerbeer: Hugenoti'],
        ['hudební drama', 'průběžná hudba, příznačné motivy', 'R. Wagner: Tristan a Isolda'],
        ['národní opera', 'národní námět, lidová intonace', 'B. Smetana: Prodaná nevěsta'],
      ])),
    Sec('mse', 'Mše a rekviem',
      Tbl(['Část', 'Mše (ordinarium)', 'Rekviem (zádušní mše)'], [
        ['1', 'Kyrie', 'Introitus (Requiem aeternam) a Kyrie'],
        ['2', 'Gloria', 'místo Glorie: Sequence Dies irae'],
        ['3', 'Credo', 'Offertorium (místo Creda)'],
        ['4', 'Sanctus a Benedictus', 'Sanctus a Benedictus'],
        ['5', 'Agnus Dei', 'Agnus Dei, Communio (Lux aeterna)'],
      ]),
      L([['Mozart', 'Requiem d moll KV 626', ''], ['Dvořák', 'Requiem op. 89', ''], ['Bach', 'Mše h moll BWV 232', '']])),
  ];
  S['f-moderni'] = () => [
    Sec('principy', 'Formové principy 20. století',
      Tbl(['Princip', 'Popis', 'Příklad'], [
        ['ostinato a gradace', 'opakující se model, mění se barva a síla', 'M. Ravel: Bolero'],
        ['montáž (mozaika)', 'krátké kontrastní bloky střídané a opakované', 'I. Stravinskij: Svěcení jara; L. Janáček'],
        ['řada a variace', 'dvanáctitónová řada v různých tvarech a transpozicích', 'A. Webern: Variace op. 27'],
        ['proces', 'pomalá stálá proměna, fázový posun', 'S. Reich: Piano Phase'],
        ['řízená aleatorika', 'hráči opakují úseky ve volném rytmu podle pokynů', 'W. Lutosławski: Benátské hry'],
        ['otevřená forma', 'pořadí částí volí interpret', 'K. Stockhausen: Klavírní skladba XI'],
        ['momentová forma', 'samostatné „momenty“ bez směřování k cíli', 'K. Stockhausen: Momente'],
        ['neoklasicismus', 'staré formy (suita, concerto grosso) novým jazykem', 'S. Prokofjev: Klasická symfonie'],
      ])),
  ];

  const ADDQ = { 'f-stavba': [Q.slozky], 'f-sonata': [Q.sonTon, Q.sonPojmy], 'f-rondo': [Q.rondoPlan], 'f-cykly': [Q.koncert], 'f-vokalni': [Q.opera] };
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
  return { Q };
})();
