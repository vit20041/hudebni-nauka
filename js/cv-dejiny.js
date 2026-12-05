/* Cvičebnice dějin (DH, DPJ) a maturitní trenažér (MZ) */
'use strict';
(() => {
  const { qa, chapter } = CV;

  const DH_A = [
    ['Který skladatel napsal Matoušovy pašije?', 'J. S. Bach', ['G. F. Händel', 'G. Ph. Telemann', 'H. Schütz']], ['Kdo napsal oratorium Mesiáš?', 'G. F. Händel', ['J. S. Bach', 'J. Haydn', 'F. Mendelssohn']],
    ['Kdo složil cyklus Čtvero ročních dob?', 'Antonio Vivaldi', ['Arcangelo Corelli', 'Tomaso Albinoni', 'Giuseppe Tartini']], ['Kolik preludií a fug obsahuje jeden díl Dobře temperovaného klavíru?', '24', ['12', '48', '30']],
    ['Který skladatel je autorem Stvoření světa a Ročních dob (oratoria)?', 'Joseph Haydn', ['W. A. Mozart', 'L. van Beethoven', 'G. F. Händel']], ['Kolik symfonií napsal Joseph Haydn?', 'přes sto (104)', ['9', '41', '27']],
    ['Kdo napsal operu Fidelio?', 'L. van Beethoven', ['W. A. Mozart', 'C. M. von Weber', 'F. Schubert']], ['Která Beethovenova symfonie obsahuje Ódu na radost?', '9.', ['5.', '3.', '6.']],
    ['Kdo je autorem písňového cyklu Krásná mlynářka?', 'Franz Schubert', ['Robert Schumann', 'Johannes Brahms', 'Hugo Wolf']], ['Kdo napsal Karneval op. 9 a Dětské scény?', 'Robert Schumann', ['Fryderyk Chopin', 'Ferenc Liszt', 'Felix Mendelssohn']],
    ['Který skladatel psal téměř výhradně pro klavír (nokturna, mazurky, polonézy)?', 'Fryderyk Chopin', ['Ferenc Liszt', 'Robert Schumann', 'Johannes Brahms']], ['Kdo zkomponoval tetralogii Prsten Nibelungův?', 'Richard Wagner', ['Giuseppe Verdi', 'Richard Strauss', 'C. M. von Weber']],
    ['Kdo napsal opery Rigoletto, La traviata a Aida?', 'Giuseppe Verdi', ['Giacomo Puccini', 'Gioacchino Rossini', 'Gaetano Donizetti']], ['Kdo je autorem oper Bohéma, Tosca a Madame Butterfly?', 'Giacomo Puccini', ['Giuseppe Verdi', 'Pietro Mascagni', 'Ruggero Leoncavallo']],
    ['Kdo napsal Lazebníka sevillského?', 'Gioacchino Rossini', ['W. A. Mozart', 'Giuseppe Verdi', 'Vincenzo Bellini']], ['Kdo napsal balety Labutí jezero, Šípková Růženka a Louskáček?', 'P. I. Čajkovskij', ['Igor Stravinskij', 'Sergej Prokofjev', 'Léo Delibes']],
    ['Kdo napsal Obrázky z výstavy?', 'Modest Musorgskij', ['N. Rimskij-Korsakov', 'Alexandr Borodin', 'P. I. Čajkovskij']], ['Který Smetanův kvartet nese podtitul Z mého života?', 'Smyčcový kvartet č. 1 e moll', ['Smyčcový kvartet č. 2 d moll', 'Klavírní trio g moll', 'Z domoviny']],
    ['Které Dvořákovo dílo vzniklo v Americe?', 'Symfonie č. 9 Z Nového světa', ['Slovanské tance', 'Stabat Mater', 'Rusalka']], ['Kdo napsal operu Rusalka?', 'Antonín Dvořák', ['Bedřich Smetana', 'Zdeněk Fibich', 'Leoš Janáček']],
    ['Kdo napsal operu Její pastorkyňa (Jenůfa)?', 'Leoš Janáček', ['Antonín Dvořák', 'Bohuslav Martinů', 'Josef Bohuslav Foerster']], ['Ze kterého kraje čerpal Janáček nápěvky a lidovou píseň?', 'z Moravy (Lašsko, Valašsko)', ['z jižních Čech', 'ze Slovenska', 'z Chodska']],
    ['Kdo napsal Asraela a Pohádku léta?', 'Josef Suk', ['Vítězslav Novák', 'Otakar Ostrčil', 'Zdeněk Fibich']], ['Kdo napsal Otvírání studánek a Gilgameš?', 'Bohuslav Martinů', ['Leoš Janáček', 'Petr Eben', 'Alois Hába']],
    ['Kdo se proslavil čtvrttónovou hudbou?', 'Alois Hába', ['Bohuslav Martinů', 'Josef Suk', 'Ervín Schulhoff']], ['Která skladba vyvolala skandál při premiéře v Paříži 1913?', 'Svěcení jara (Stravinskij)', ['Bolero (Ravel)', 'Faunovo odpoledne (Debussy)', 'Pierrot lunaire (Schönberg)']],
    ['Kdo vytvořil dvanáctitónovou techniku (dodekafonii)?', 'Arnold Schönberg', ['Alban Berg', 'Anton Webern', 'Paul Hindemith']], ['Kdo patří k druhé vídeňské škole?', 'Schönberg, Berg, Webern', ['Haydn, Mozart, Beethoven', 'Debussy, Ravel, Satie', 'Bartók, Kodály, Enescu']],
    ['Kdo napsal Bolero?', 'Maurice Ravel', ['Claude Debussy', 'Erik Satie', 'Paul Dukas']], ['Kdo zkomponoval skladbu 4′33″?', 'John Cage', ['Steve Reich', 'Philip Glass', 'Karlheinz Stockhausen']],
    ['Který směr pracuje s opakováním krátkých vzorců (Reich, Glass)?', 'minimalismus', ['serialismus', 'aleatorika', 'neoklasicismus']], ['Kdo napsal Carmina Burana?', 'Carl Orff', ['Paul Hindemith', 'Richard Strauss', 'Kurt Weill']],
    ['Co je aleatorika?', 'náhoda jako prvek skladby nebo provedení', ['přísná řada dvanácti tónů', 'hudba ze zvuků přírody', 'návrat k barokním formám']], ['Kdo napsal Válečné requiem?', 'Benjamin Britten', ['Edward Elgar', 'Ralph Vaughan Williams', 'Gustav Holst']],
    ['Kdo napsal Rapsodii v modrém?', 'George Gershwin', ['Leonard Bernstein', 'Aaron Copland', 'Duke Ellington']], ['Kdo zkomponoval West Side Story?', 'Leonard Bernstein', ['George Gershwin', 'Richard Rodgers', 'Cole Porter']],
    ['Kdo napsal Planety?', 'Gustav Holst', ['Edward Elgar', 'Benjamin Britten', 'Frederick Delius']], ['Kdo napsal Píseň o zemi (Das Lied von der Erde)?', 'Gustav Mahler', ['Anton Bruckner', 'Richard Strauss', 'Hugo Wolf']],
    ['Který skladatel napsal Dona Juana, Salome a Růžového kavalíra?', 'Richard Strauss', ['Richard Wagner', 'Gustav Mahler', 'Max Reger']], ['Kdo napsal Moldavu?', 'Bedřich Smetana', ['Antonín Dvořák', 'Zdeněk Fibich', 'Josef Suk']],
  ];
  const DH_B = [
    ['Které město se považuje za kolébku jazzu?', 'New Orleans', ['Chicago', 'New York', 'Kansas City']], ['Kdo nahrál s Hot Five a Hot Seven?', 'Louis Armstrong', ['King Oliver', 'Jelly Roll Morton', 'Sidney Bechet']],
    ['Kdo je autor Maple Leaf Rag?', 'Scott Joplin', ['Jelly Roll Morton', 'James P. Johnson', 'Fats Waller']], ['Kdo vedl orchestr v Cotton Clubu a napsal Mood Indigo?', 'Duke Ellington', ['Count Basie', 'Benny Goodman', 'Glenn Miller']],
    ['Komu se říkalo „král swingu“?', 'Benny Goodman', ['Count Basie', 'Glenn Miller', 'Artie Shaw']], ['Kdo stál u zrodu bebopu?', 'Charlie Parker a Dizzy Gillespie', ['Glenn Miller a Benny Goodman', 'Miles Davis a Gil Evans', 'Louis Armstrong a Earl Hines']],
    ['Které album Milese Davise je vrcholem modálního jazzu (1959)?', 'Kind of Blue', ['Birth of the Cool', 'Bitches Brew', 'Round About Midnight']], ['Které album Milese Davise otevřelo jazz-rock (fúzi)?', 'Bitches Brew', ['Kind of Blue', 'Sketches of Spain', 'Milestones']],
    ['Kdo nahrál A Love Supreme?', 'John Coltrane', ['Sonny Rollins', 'Ornette Coleman', 'Charles Mingus']], ['Kdo nahrál album The Shape of Jazz to Come a stojí u free jazzu?', 'Ornette Coleman', ['Thelonious Monk', 'Bill Evans', 'Stan Getz']],
    ['Co je cool jazz?', 'klidnější, uměřený styl konce 40. a 50. let (Davis, Mulligan, Baker)', ['tvrdý černošský styl s gospelovými prvky', 'improvizace bez harmonie', 'tradiční chicagský jazz']], ['Co je hard bop?', 'navázání na bebop s prvky blues a gospelu (Blakey, Silver)', ['jazz bez rytmiky', 'swing velkých orchestrů', 'jazz s elektronikou']],
    ['Kdo založil Jazz Messengers?', 'Art Blakey', ['Horace Silver', 'Max Roach', 'Charles Mingus']], ['Kdo je autorem bossa novy Desafinado a Garota de Ipanema?', 'A. C. Jobim', ['João Gilberto', 'Stan Getz', 'Astrud Gilberto']],
    ['Kdo vedl Weather Report?', 'Joe Zawinul a Wayne Shorter', ['Chick Corea a Stanley Clarke', 'Herbie Hancock a Ron Carter', 'John McLaughlin a Jan Hammer']], ['Který český hudebník hrál v Mahavishnu Orchestra?', 'Jan Hammer', ['Miroslav Vitouš', 'George Mraz', 'Karel Velebný']],
    ['Který český kontrabasista spoluzakládal Weather Report?', 'Miroslav Vitouš', ['George Mraz', 'Luděk Hulan', 'František Uhlíř']], ['Kdo napsal hudbu pro Osvobozené divadlo?', 'Jaroslav Ježek', ['R. A. Dvorský', 'Karel Vlach', 'Jiří Šlitr']],
    ['Kdo vedl nejznámější český swingový orchestr 40. let?', 'Karel Vlach', ['Gustav Brom', 'Kamil Behounek', 'Jaroslav Ježek']], ['Kdo založil divadlo Semafor?', 'Jiří Suchý a Jiří Šlitr', ['Voskovec a Werich', 'Hurvínek a Spejbl', 'Vlach a Brom']],
    ['Který orchestr vedl Gustav Brom?', 'brněnský jazzový big band', ['Orchestr Karla Vlacha', 'Orchestr Československého rozhlasu', 'Semafor']], ['Kdo je „král rokenrolu“?', 'Elvis Presley', ['Chuck Berry', 'Little Richard', 'Bill Haley']],
    ['Kdo nahrál Rock Around the Clock?', 'Bill Haley & His Comets', ['Elvis Presley', 'Buddy Holly', 'Jerry Lee Lewis']], ['Které album Beatles se považuje za první koncepční rockové album?', 'Sgt. Pepper’s Lonely Hearts Club Band', ['Abbey Road', 'Help!', 'Let It Be']],
    ['Ze kterého města pocházeli Beatles?', 'z Liverpoolu', ['z Londýna', 'z Manchesteru', 'z Birminghamu']], ['Kdo stál v čele Motownu?', 'Berry Gordy', ['Phil Spector', 'Quincy Jones', 'Ahmet Ertegun']],
    ['Kterou skupinu spojujeme s progresivním rockem a albem The Dark Side of the Moon?', 'Pink Floyd', ['Led Zeppelin', 'Deep Purple', 'The Who']], ['Který styl vznikl v Bronxu v 70. letech (DJ, MC, breakdance)?', 'hip hop', ['disco', 'punk', 'funk']],
    ['Kdo je „kmotr soulu“ a průkopník funku?', 'James Brown', ['Ray Charles', 'Marvin Gaye', 'Stevie Wonder']], ['Kdo nahrál Thriller (1982)?', 'Michael Jackson', ['Prince', 'Lionel Richie', 'Stevie Wonder']],
    ['Která skupina je spojená s českým undergroundem a procesem 1976?', 'The Plastic People of the Universe', ['Olympic', 'Pražský výběr', 'Katapult']], ['Kdo zpívá Modlitbu pro Martu?', 'Marta Kubišová', ['Helena Vondráčková', 'Hana Hegerová', 'Eva Pilarová']],
    ['Kdo založil skupinu Olympic?', 'Petr Janda', ['Michael Kocáb', 'Vladimír Mišík', 'Pavel Bobek']], ['Co je big beat?', 'české označení rokenrolu a beatu 60. let', ['jazzový orchestr', 'druh dechovky', 'elektronická taneční hudba']],
    ['Který styl vznikl v Jamajce (Bob Marley)?', 'reggae', ['calypso', 'salsa', 'samba']],
  ];
  const HT_KL = [
    ['Co je cantus firmus?', 'daná melodie, ke které se přidávají další hlasy', ['závěrečná kadence', 'imitace v kvintě', 'protipohyb krajních hlasů']], ['Jak se nazývá 1. druh kontrapunktu?', 'nota proti notě', ['dvě noty proti jedné', 'synkopy', 'květnatý kontrapunkt']],
    ['Co je 4. druh kontrapunktu?', 'synkopy (ligatury s prodlevami)', ['čtyři noty proti jedné', 'nota proti notě', 'volný (květnatý) kontrapunkt']], ['Jak se jmenuje téma fugy v jiné tónině (obvykle dominantě)?', 'odpověď (comes)', ['dux', 'kontrapunkt', 'mezivěta']],
    ['Co je stretto ve fuze?', 'nástupy tématu, které se překrývají', ['mezivěta bez tématu', 'závěrečná prodleva', 'expozice v tónice']], ['Co je kánon?', 'přísná imitace celé melodie v jiném hlase', ['střídání sóla a tutti', 'ostinátní bas', 'variace na téma']],
    ['Co je reálná a tonální odpověď?', 'reálná přesně transponuje téma, tonální mění intervaly kvůli tónině', ['reálná je v moll, tonální v dur', 'reálná je pro hlas, tonální pro nástroj', 'jde o stejnou věc']], ['Co je invence (Bach)?', 'krátká kontrapunktická skladba pro klávesy na jedné myšlence', ['vokální skladba', 'předehra opery', 'druh variací']],
    ['Kolik půltónů obsahuje chromatická stupnice v oktávě?', '12', ['7', '8', '24']], ['Jaký je kvintový kruh?', 'řada tónin seřazená po kvintách podle počtu předznamenání', ['řada pěti tónin', 'pětitónová stupnice', 'kadence I–IV–V']],
    ['Co je D⁹?', 'dominantní nónový akord (D⁷ + nona)', ['devítitónová stupnice', 'devátý stupeň stupnice', 'kvintakord s nonou bez septimy']], ['Jaký septakord leží na VII. stupni harmonické moll?', 'zmenšený septakord', ['malý mollový', 'velký durový', 'malý zmenšený']],
    ['Jaký septakord leží na VII. stupni v dur?', 'malý zmenšený (polozmenšený)', ['zmenšený', 'velký mollový', 'malý durový']], ['Co je neapolský sextakord?', 'durový kvintakord na sníženém II. stupni v 1. obratu', ['mollová subdominanta', 'zvětšený sextakord', 'vedlejší dominanta k VI.']],
    ['Který akord se používá k enharmonické modulaci nejčastěji?', 'zmenšený septakord', ['tónický kvintakord', 'kvartsextakord', 'neapolský sextakord']], ['Co je modulace?', 'přechod do nové tóniny, která se upevní kadencí', ['krátké vybočení k vedlejšímu stupni', 'opakování motivu výš', 'změna taktu']],
    ['Co je perioda?', 'uzavřená hudební myšlenka z předvětí a závětí (obvykle 8 taktů)', ['jeden motiv', 'sled tří vět', 'mezivěta mezi tématy']], ['Jakou stavbu má malá písňová forma třídílná?', 'a – b – a', ['a – a – b', 'a – b – c', 'a – b – a – c – a']],
    ['Jakou stavbu má rondo?', 'a – b – a – c – a (refrén se vrací mezi epizodami)', ['a – b – a', 'téma a variace', 'expozice – provedení – repríza']], ['Co je provedení v sonátové formě?', 'zpracování motivů témat v různých tóninách', ['první představení témat', 'závěr skladby', 'pomalý úvod']],
    ['V jaké tónině bývá 2. téma v expozici durové sonátové formy?', 'v dominantové', ['v subdominantové', 'v paralelní moll', 'v tónice']], ['V jaké tónině zazní 2. téma v repríze durové sonátové formy?', 'v hlavní tónině', ['v dominantové', 'v paralelní', 'v subdominantové']],
    ['Které věty má obvykle klasická symfonie?', 'rychlá (sonátová) – pomalá – menuet/scherzo – rychlé finále', ['pomalá – rychlá – pomalá', 'předehra – árie – sbor', 'allemande – courante – sarabande – gigue']], ['Které tance tvoří základ barokní suity?', 'allemande, courante, sarabande, gigue', ['menuet, valčík, polka, mazurka', 'pavana, gavota, polka, kankán', 'tango, rumba, samba, jive']],
    ['Co jsou variace?', 'téma a jeho obměny', ['střídání refrénu a epizod', 'imitace v několika hlasech', 'volná improvizace']], ['Co je passacaglia / chaconne?', 'variace nad opakovaným basem nebo harmonickým sledem', ['tanec ve 2/4', 'druh fugy bez tématu', 'vokální forma']],
    ['Co je koncert (klasický)?', 'skladba pro sólový nástroj a orchestr, obvykle o třech větách', ['skladba pro sbor a varhany', 'jednověté orchestrální dílo', 'opera bez zpěvu']], ['Co je concerto grosso?', 'barokní koncert, kde se střídá skupina sólistů (concertino) s orchestrem (ripieno)', ['koncert pro velký orchestr', 'koncert pro dva klavíry', 'sonáta pro varhany']],
    ['Co je mše (ordinarium)?', 'Kyrie, Gloria, Credo, Sanctus, Agnus Dei', ['Introit, Graduale, Alleluja, Offertorium', 'árie, recitativ, sbor', 'preludium a fuga']], ['Které věty má obvykle klavírní sonáta klasicismu?', 'tři: rychlá – pomalá – rychlá', ['jednu', 'pět', 'dvě pomalé']],
  ];

  chapter({
    id: 'cv-dh', part: 7, k: 'dh', title: 'Cvičebnice dějin hudby', short: 'skladatelé, díla, směry od baroka po současnost',
    lead: 'Rychlé otázky k artificiální hudbě: kdo co napsal, směry a slohy. Navazuje na otázky u jednotlivých témat.',
    sets: [['otazky', 'Otázky', [qa('cv-dh-qa', 'Skladatelé a díla', DH_A)]]],
  });
  chapter({
    id: 'cv-dpj', part: 7, k: 'dpj', title: 'Cvičebnice popu a jazzu', short: 'jazzové styly, osobnosti, alba, česká scéna',
    lead: 'Otázky k dějinám jazzu a populární hudby ve světě i u nás.',
    sets: [['otazky', 'Otázky', [qa('cv-dpj-qa', 'Jazz a populární hudba', DH_B)]]],
  });

  /* maturitní trenažér: náhodný příklad z cvičení více předmětů */
  const defOpts = d => Object.fromEntries((d.options || []).map(o => [o.key, o.def ?? o.values[0][0]]));
  const mix = (id, title, desc, keys, extra = []) => ({
    id, title, desc,
    gen: () => {
      const pool = [...keys.flatMap(k => (CV.byK[k] || []).filter(d => !d.noMix)), ...extra];
      const d = pick(pool), q = d.gen(defOpts(d));
      return { ...q, html: `<span class="mut">${d.title}</span><br>${q.html}` };
    },
  });
  const dhQa = () => (typeof DH === 'undefined' ? [] : DH.flatMap(d => (d.qa || []).map(x => [`<span class="mut">Téma ${d.n}</span> ${x[0]}`, x[1], x[2]])));
  const htQa = () => (typeof HTV === 'undefined' ? [] : Object.entries(HTV).flatMap(([n, v]) => (v.qa || []).map(x => [`<span class="mut">Téma ${n}</span> ${x[0]}`, x[1], x[2]])));
  const htKl = qa('cv-mz-ht-kl', 'Hudební teorie: kontrapunkt, harmonie, formy', HT_KL);
  chapter({
    id: 'cv-mz', part: 0, k: 'mz', title: 'Maturitní trenažér', short: 'náhodné otázky ze všech předmětů obou zkoušek',
    lead: 'Smíchané příklady ze všech cvičebnic a kontrolních otázek k maturitním tématům. Dobré na rozcvičku před zkouškou i na zjištění, kde jsou mezery.',
    sets: [
      ['ht', 'Hudební teorie', [htKl,
        mix('cv-mz-ht-mix', 'Mix hudební teorie', 'Náhodně: intervaly, stupnice, akordy, harmonie, generálbas, pojmy a otázky k tématům 1–20.', ['hn', 'har'], [htKl, { title: 'Otázky k tématům', gen: () => { const [q, a, w] = pick(htQa().length ? htQa() : HT_KL); return { html: q, choices: shuffle([a, ...w]), answer: a, explain: a }; } }])]],
      ['dh', 'Dějiny hudby', [mix('cv-mz-dh-mix', 'Mix dějin hudby', 'Náhodně z otázek ke všem dvaceti tématům a z obou cvičebnic dějin.', ['dh', 'dpj'], [{ title: 'Otázky k tématům', gen: () => { const L = dhQa(); const [q, a, w] = pick(L.length ? L : DH_A); return { html: q, choices: shuffle([a, ...w]), answer: a, explain: a }; } }])]],
    ],
  });
})();
