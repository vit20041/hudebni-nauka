/* Dějiny hudby – rozšíření témat artificiální hudby: další oddíly, osobnosti, pojmy, otázky, poslech
   a cvičení na chronologii děl. Oddíly se připojují na konec d.secs, texty Základ / Do hloubky jsou ve v7f.js. */
'use strict';
const DHR = (() => {
  const T_ = (head, rows) => `<table class="tbl"><tr>${head.map(x => `<th>${x}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
  const P = s => `<p>${s}</p>`;
  const ADD = {
    1: {
      secs: [
        ['Řecká hudební teorie', P('Pythagoras na <b>monochordu</b> odvodil intervaly z poměrů délek struny, Aristoxenos vycházel ze sluchu. Základní jednotkou je sestupný <b>tetrachord</b>.') +
          T_(['Pojem', 'Význam'], [['tetrachord', 'čtyři tóny v rozsahu čisté kvarty; rody diatonický, chromatický, enharmonický'], ['tonoi, harmoniai', 'řecké stupnice (dórská, frygická, lydická…); jejich jména později převzaly církevní mody, ale pro jiné řady tónů'], ['étos', 'nauka o působení hudby na charakter (Platón, Aristotelés)'], ['lyra a kithara', 'strunné nástroje Apollónova kultu'], ['aulos', 'dvojitý plátkový nástroj Dionýsova kultu'], ['hydraulis', 'vodní varhany (Ktésibios, 3. stol. př. n. l.)'], ['Seikilova píseň', 'epitaf z 1.–2. stol. n. l., nejstarší úplně dochovaná skladba s notací']])],
        ['Klasifikace hudebních nástrojů', P('Organologie třídí nástroje podle toho, co kmitá. Systém E. M. von Hornbostela a C. Sachse (1914) se používá dodnes.') +
          T_(['Skupina', 'Co kmitá', 'Příklady'], [['idiofony', 'samo pevné těleso nástroje', 'činely, xylofon, zvony, triangl'], ['membranofony', 'napnutá blána', 'tympány, malý buben, tamburína'], ['chordofony', 'struna', 'housle, kytara, harfa, klavír'], ['aerofony', 'vzduchový sloupec', 'flétna, klarinet, trubka, varhany'], ['elektrofony', 'elektrický obvod (doplněno později)', 'theremin, elektrofonické varhany, syntezátor']])],
      ],
      who: [['Pythagoras ze Samu', '6. stol. př. n. l.', 'číselné poměry intervalů', 'monochord'], ['Aristoxenos z Tarentu', '4. stol. př. n. l.', 'hudební teorie založená na sluchu', 'Základy harmoniky']],
      terms: [['tetrachord', 'řada čtyř tónů v rozsahu kvarty'], ['monochord', 'jednostrunný přístroj k měření intervalů'], ['étos', 'působení hudby na charakter člověka'], ['aulos', 'řecký dvojitý plátkový nástroj'], ['idiofony', 'nástroje, u nichž kmitá samo těleso'], ['aerofony', 'nástroje, u nichž kmitá vzduchový sloupec']],
      qa: [['Jaký poměr délek struny dává čistou kvintu?', '2 : 3', ['1 : 2', '3 : 4', '4 : 5']], ['Který nástroj patřil k Dionýsovu kultu?', 'aulos', ['kithara', 'lyra', 'hydraulis']], ['Jak se nazývá nejstarší úplně dochovaná skladba s notací?', 'Seikilova píseň', ['Delfský hymnus', 'Ut queant laxis', 'Sumer is icumen in']], ['Do které skupiny patří tympány?', 'membranofony', ['idiofony', 'chordofony', 'aerofony']]],
      listen: [['Seikilos', 'Seikilova píseň', 'epitaf, nejstarší úplně dochovaná skladba']],
    },
    3: {
      secs: [
        ['Ars nova: formy a technika', P('Název dal epoše traktát <b>Ars nova</b> Philippa de Vitry (asi 1322). Nová notace umožnila jemnější rytmus, včetně dvojdobého dělení.') +
          T_(['Pojem', 'Význam'], [['izorytmie', 'tenor opakuje rytmický model (<b>talea</b>) a melodickou řadu (<b>color</b>), které se navzájem posouvají'], ['hoketus', 'hlasy se střídají v tónech a pauzách, melodie je „rozkouskovaná“'], ['formes fixes', 'pevné formy francouzské písně: ballade, rondeau, virelai'], ['Machaut: Messe de Nostre Dame', 'nejstarší známé úplné zhudebnění mešního ordinaria jedním autorem'], ['trecento', 'italské 14. století: madrigal, caccia (kánon), ballata; Francesco Landini'], ['ars subtilior', 'konec 14. století: rytmicky nejsložitější hudba středověku']])],
        ['Duchovní drama a Hildegarda z Bingenu', P('Z velikonočního tropu <b>Quem quaeritis</b> (10. století) vzniklo liturgické drama, z něj hry o Danielovi, mysterie a moralita.') +
          T_(['Dílo nebo jev', 'Význam'], [['Hildegarda z Bingenu (1098–1179)', 'abatyše, mystička; zpěvy Symphonia, morální hra Ordo virtutum'], ['Hra o Danielovi', 'liturgické drama z Beauvais, 13. století'], ['Carmina Burana', 'sbírka latinských a německých písní, rukopis z 13. století z kláštera Benediktbeuern'], ['Mastičkář', 'česká velikonoční hra se světskými scénami, 14. století']])],
      ],
      who: [['Hildegarda z Bingenu', '1098–1179', 'abatyše, autorka duchovních zpěvů', 'Ordo virtutum; Symphonia'], ['Philippe de Vitry', '1291–1361', 'teoretik ars nova', 'traktát Ars nova'], ['Francesco Landini', 'asi 1325–1397', 'italské trecento', 'Ecco la primavera']],
      terms: [['izorytmie', 'opakování rytmického a melodického modelu v tenoru'], ['talea', 'opakovaný rytmický model'], ['color', 'opakovaná melodická řada'], ['hoketus', 'střídání tónů a pauz mezi hlasy'], ['formes fixes', 'ballade, rondeau, virelai'], ['liturgické drama', 'zpívané biblické výjevy v kostele']],
      qa: [['Kdo napsal traktát Ars nova?', 'Philippe de Vitry', ['Guillaume de Machaut', 'Guido z Arezza', 'Perotinus']], ['Co je talea?', 'opakovaný rytmický model v izorytmickém motetu', ['opakovaná melodická řada', 'druh mše', 'francouzská píseň']], ['Z kterého tropu vzniklo liturgické drama?', 'Quem quaeritis', ['Kyrie eleison', 'Dies irae', 'Victimae paschali laudes']], ['Která forma patří mezi formes fixes?', 'virelai', ['moteto', 'organum', 'conductus']]],
      listen: [['Hildegarda z Bingenu', 'O virtus Sapientiae', ''], ['Landini', 'Ecco la primavera', 'ballata']],
    },
    5: {
      secs: [
        ['Hudební tisk a šíření hudby', P('Knihtisk změnil šíření hudby: skladby se poprvé dostaly k mnoha lidem ve stejné podobě.') +
          T_(['Rok, místo', 'Událost'], [['1501, Benátky', 'Ottaviano Petrucci vydává Harmonice musices Odhecaton, první tištěnou sbírku vícehlasé hudby'], ['kolem 1528, Paříž', 'Pierre Attaingnant tiskne noty jedním otiskem, tisk zlevní'], ['16. století, Antverpy', 'Tielman Susato vydává chansons a tance'], ['1561, 1564', 'bratrské kancionály Šamotulský a Ivančický'], ['konec 16. století, Praha', 'Jiří Nigrin tiskne Handlovo Opus musicum']])],
        ['Světská píseň: madrigal, chanson, loutnová píseň', T_(['Země', 'Druh', 'Autoři a díla'], [['Itálie', 'madrigal', 'J. Arcadelt, L. Marenzio, C. Gesualdo, C. Monteverdi'], ['Francie', 'chanson', 'C. Janequin: La guerre (bitva u Marignana), Le chant des oiseaux'], ['Anglie', 'madrigal, loutnová píseň', 'T. Morley; J. Dowland: Flow my tears'], ['Německo', 'Lied, mistrovská píseň', 'H. Isaac; Hans Sachs (mistrovští pěvci)'], ['Španělsko', 'villancico', 'J. del Encina']])],
      ],
      who: [['Ottaviano Petrucci', '1466–1539', 'první tiskař vícehlasé hudby', 'Harmonice musices Odhecaton'], ['Clément Janequin', 'asi 1485–1558', 'francouzská programní chanson', 'La guerre; Le chant des oiseaux'], ['John Dowland', '1563–1626', 'anglická loutnová píseň', 'Flow my tears; Lachrimae'], ['Carlo Gesualdo', '1566–1613', 'chromatický madrigal', 'Moro, lasso, al mio duolo']],
      terms: [['chanson', 'francouzská vícehlasá světská píseň'], ['madrigalismus', 'hudební zobrazení slova v madrigalu'], ['villancico', 'španělská světská píseň s refrénem'], ['loutnová píseň', 'píseň pro hlas a loutnu (Dowland)'], ['Odhecaton', 'první tištěná sbírka vícehlasé hudby (1501)']],
      qa: [['Kdo vydal první tištěnou sbírku vícehlasé hudby (1501)?', 'Ottaviano Petrucci', ['Pierre Attaingnant', 'Tielman Susato', 'Jiří Nigrin']], ['Co zobrazuje Janequinova chanson La guerre?', 'bitvu u Marignana', ['ptačí zpěv', 'pařížský trh', 'hon na jelena']], ['Kdy zasedal Tridentský koncil?', '1545–1563', ['1415–1418', '1618–1648', '1517–1521']], ['Který skladatel je známý chromatickými madrigaly?', 'Carlo Gesualdo', ['Thomas Morley', 'Clément Janequin', 'Josquin des Prez']]],
      listen: [['Janequin', 'Le chant des oiseaux', ''], ['Dowland', 'Flow my tears', ''], ['Gesualdo', 'Moro, lasso, al mio duolo', '']],
    },
    7: {
      secs: [
        ['Barokní tance v suitě', P('Základ suity allemande – courante – sarabanda – gigue se ustálil v 17. století (připisuje se J. J. Frobergerovi). Mezi sarabandu a gigue se vkládají volitelné tance.') +
          T_(['Tanec', 'Takt a tempo', 'Poznávací znak'], [['allemande', '4/4, mírně', 'krátké předtaktí, plynulý pohyb šestnáctin'], ['courante / corrente', '3/2 nebo 3/4; francouzská pohyblivá, italská rychlá', 'střídání 3/2 a 6/4 (hemiola)'], ['sarabanda', '3/4, pomalu', 'důraz na 2. době'], ['gigue', '6/8, 12/8, rychle', 'skoky, často fugovaný začátek'], ['menuet', '3/4, mírně', 'dvojice menuetů, druhý jako trio'], ['gavotta', '2/2, mírně', 'nástup v polovině taktu'], ['bourrée', '2/2, živě', 'čtvrťové předtaktí'], ['passepied', '3/8, rychle', 'lehký, rychlý menuet']])],
        ['Nástroje a hudební teorie baroka', T_(['Oblast', 'Co vědět'], [['housle', 'Cremona: Amati, Stradivari, Guarneri del Gesù'], ['continuo', 'cembalo (Ruckers), varhany, loutna, theorba, viola da gamba, violoncello'], ['varhany', 'stavitelé Arp Schnitger, Gottfried Silbermann'], ['trubka', 'přirozená trubka bez ventilů, vysoký rejstřík clarino'], ['orchestr', 'Lullyho 24 houslí krále (24 violons du Roi)'], ['A. Werckmeister (1691)', 'nerovnoměrně temperované ladění'], ['J.-Ph. Rameau: Traité de l’harmonie (1722)', 'základní bas, obraty akordů, funkce'], ['J. J. Fux: Gradus ad Parnassum (1725)', 'učebnice kontrapunktu podle druhů'], ['J. Mattheson: Der vollkommene Capellmeister (1739)', 'afekty, hudební rétorika']])],
      ],
      who: [['Johann Jakob Froberger', '1616–1667', 'ustálení suity', 'Lamento sopra la dolorosa perdita'], ['Johann Pachelbel', '1653–1706', 'varhaník, chorální předehry', 'Kánon a gigue D dur'], ['Johann Joseph Fux', '1660–1741', 'teoretik, dvorní kapelník ve Vídni', 'Gradus ad Parnassum; Costanza e Fortezza']],
      terms: [['allemande', 'mírný tanec ve 4/4, první věta suity'], ['sarabanda', 'pomalý trojdobý tanec s důrazem na 2. době'], ['gigue', 'rychlý závěrečný tanec suity v 6/8 nebo 12/8'], ['gavotta', 'tanec v 2/2 s nástupem v polovině taktu'], ['theorba', 'basová loutna s prodlouženým krkem'], ['clarino', 'vysoký rejstřík přirozené trubky']],
      qa: [['Který tanec suity má důraz na 2. době trojdobého taktu?', 'sarabanda', ['gigue', 'allemande', 'bourrée']], ['Kdo napsal Traité de l’harmonie (1722)?', 'Jean-Philippe Rameau', ['J. J. Fux', 'J. Mattheson', 'A. Werckmeister']], ['Který tanec začíná v polovině taktu?', 'gavotta', ['sarabanda', 'courante', 'gigue']], ['Které město proslulo stavbou houslí (Amati, Stradivari)?', 'Cremona', ['Benátky', 'Lipsko', 'Neapol']]],
      listen: [['Pachelbel', 'Kánon a gigue D dur', ''], ['Bach', 'Francouzská suita č. 5 G dur BWV 816', ''], ['Froberger', 'Lamento sopra la dolorosa perdita', '']],
    },
    9: {
      secs: [
        ['Předklasicismus a mannheimská škola', P('Mezi barokem a klasicismem (asi 1730–1770) se prosazuje jednodušší, zpěvná homofonie: <b>galantní sloh</b> a citově vypjatý <b>empfindsamer Stil</b> (C. P. E. Bach).') +
          T_(['Centrum', 'Osobnosti', 'Přínos'], [['Mannheim', 'Jan Václav Stamic, František Xaver Richter, Antonín Fils, Christian Cannabich', 'čtyřvětá symfonie s menuetem, ukázněný orchestr, mannheimské crescendo, raketa a vzdech'], ['Milán', 'G. B. Sammartini', 'raná koncertní symfonie'], ['Vídeň', 'G. M. Monn, G. Ch. Wagenseil', 'raná symfonie a divertimento'], ['Berlín a Hamburk', 'C. P. E. Bach', 'klavírní sonáty, empfindsamer Stil'], ['Londýn', 'J. Ch. Bach', 'galantní sloh, vliv na mladého Mozarta']])],
        ['Gluckova reforma opery', P('Christoph Willibald Gluck (1714–1787), který mládí prožil v Čechách, chtěl operu zbavit pěvecké exhibice a vrátit ji dramatu.') +
          T_(['Zásada reformy', 'Jak'], [['hudba slouží dramatu', 'žádné ozdoby a opakování textu jen pro zpěváka'], ['předehra', 'připravuje náladu děje'], ['recitativ', 'doprovází orchestr (accompagnato), přechody mezi čísly jsou plynulé'], ['sbor a balet', 'součást děje'], ['díla', 'Orfeus a Eurydika (Vídeň 1762), Alceste (1767, předmluva s programem reformy), Ifigenie v Tauridě (Paříž 1779)']])],
      ],
      who: [['Christoph Willibald Gluck', '1714–1787', 'reforma opery', 'Orfeus a Eurydika; Alceste; Ifigenie v Tauridě'], ['Carl Philipp Emanuel Bach', '1714–1788', 'empfindsamer Stil', 'Solfeggietto c moll; pruské a württemberské sonáty'], ['Giovanni Battista Sammartini', 'asi 1700–1775', 'raná symfonie v Miláně', 'symfonie']],
      terms: [['galantní sloh', 'lehká, zpěvná homofonie poloviny 18. století'], ['empfindsamer Stil', 'citově vypjatý sloh (C. P. E. Bach)'], ['mannheimské crescendo', 'postupné zesílení celého orchestru'], ['mannheimská raketa', 'rychle stoupající rozložený akord'], ['reformní opera', 'Gluckova opera, v níž hudba slouží dramatu']],
      qa: [['Kde působil Jan Václav Stamic?', 'v Mannheimu', ['ve Vídni', 'v Miláně', 'v Londýně']], ['Která opera zahájila Gluckovu reformu (1762)?', 'Orfeus a Eurydika', ['Alceste', 'Ifigenie v Tauridě', 'Don Giovanni']], ['Co je mannheimská raketa?', 'rychle stoupající rozložený akord', ['postupné zesílení orchestru', 'sestupná chromatika', 'trylek v houslích']], ['Kdo je hlavním představitelem empfindsamer Stil?', 'Carl Philipp Emanuel Bach', ['Johann Christian Bach', 'Joseph Haydn', 'Christoph Willibald Gluck']]],
      listen: [['Gluck', 'Orfeus a Eurydika Tanec blažených duchů', ''], ['C. P. E. Bach', 'Solfeggietto c moll', '']],
    },
    11: {
      secs: [
        ['Romantická opera v Německu, Itálii a Francii', T_(['Země', 'Druh', 'Díla'], [['Německo', 'romantická opera: les, lidová píseň, nadpřirozeno', 'C. M. von Weber: Čarostřelec (Berlín 1821)'], ['Itálie', '<b>bel canto</b>: krása a ohebnost zpěvu', 'G. Rossini: Lazebník sevillský (1816); V. Bellini: Norma (1831); G. Donizetti: Lucia di Lammermoor (1835)'], ['Francie', '<b>grand opéra</b>: historický námět, sbory, balet, výprava', 'G. Meyerbeer: Hugenoti (1836); G. Rossini: Vilém Tell (1829)']])],
        ['Virtuozita, salon a hudební instituce', T_(['Jev', 'Co vědět'], [['virtuóz', 'N. Paganini (24 caprice pro sólové housle), F. Liszt (zavedl sólový klavírní recitál)'], ['salon', 'soukromé společenské večery, kde se hrála klavírní a písňová drobná tvorba (Chopin)'], ['klavír', 'kovový rám a dvojitá repetiční mechanika (Érard) umožnily silnější a rychlejší hru'], ['kritika', 'R. Schumann založil Neue Zeitschrift für Musik (1834)'], ['konzervatoře', 'Paříž 1795, Praha 1811, Lipsko 1843 (F. Mendelssohn)'], ['veřejné koncerty', 'filharmonické spolky a koncertní sály, platící publikum']])],
      ],
      who: [['Carl Maria von Weber', '1786–1826', 'německá romantická opera', 'Čarostřelec; Vyzvání k tanci'], ['Gioacchino Rossini', '1792–1868', 'bel canto, komická opera', 'Lazebník sevillský; Vilém Tell'], ['Vincenzo Bellini', '1801–1835', 'bel canto', 'Norma; Náměsíčná'], ['Gaetano Donizetti', '1797–1848', 'bel canto', 'Lucia di Lammermoor; Nápoj lásky'], ['Niccolò Paganini', '1782–1840', 'houslový virtuóz', '24 caprice; Houslový koncert č. 2 (La campanella)']],
      terms: [['bel canto', 'italský pěvecký sloh s důrazem na krásu tónu a koloraturu'], ['grand opéra', 'velkolepá francouzská historická opera s baletem'], ['recitál', 'koncert jediného umělce'], ['salon', 'soukromý společenský večer s hudbou'], ['virtuóz', 'interpret s mimořádnou technikou']],
      qa: [['Která opera je vrcholem německé romantické opery před Wagnerem (1821)?', 'Čarostřelec', ['Fidelio', 'Lohengrin', 'Kouzelná flétna']], ['Kdo založil časopis Neue Zeitschrift für Musik?', 'Robert Schumann', ['Franz Liszt', 'Felix Mendelssohn', 'Hector Berlioz']], ['Kdo napsal 24 caprice pro sólové housle?', 'Niccolò Paganini', ['Franz Liszt', 'Louis Spohr', 'Henri Vieuxtemps']], ['Kdy byla otevřena pražská konzervatoř?', '1811', ['1795', '1843', '1869']]],
      listen: [['Weber', 'Čarostřelec předehra', ''], ['Bellini', 'Norma Casta diva', ''], ['Paganini', 'Caprice č. 24 a moll', '']],
    },
    13: {
      secs: [
        ['Sběratelé lidových písní', P('Romantický zájem o „ducha národa“ (J. G. Herder: Hlasy národů, 1778–1779) vedl k soupisu lidových písní. Sbírky se staly zdrojem pro skladatele národních škol.') +
          T_(['Sběratel', 'Sbírka'], [['František Sušil', 'Moravské národní písně (1835–1860)'], ['Karel Jaromír Erben', 'Prostonárodní české písně a říkadla (1862–1864)'], ['František Bartoš', 'Národní písně moravské; s L. Janáčkem Národní písně moravské v nově nasbírané (1899–1901)'], ['Ludvík Kuba', 'Slovanstvo ve svých zpěvech'], ['B. Bartók a Z. Kodály', 'od roku 1905 fonografické záznamy maďarských, slovenských a rumunských písní']])],
      ],
      who: [['František Sušil', '1804–1868', 'sběratel moravských písní', 'Moravské národní písně'], ['Karel Jaromír Erben', '1811–1870', 'sběratel českých písní, básník', 'Prostonárodní české písně a říkadla; Kytice'], ['František Bartoš', '1837–1906', 'sběratel moravských písní', 'Národní písně moravské']],
      terms: [['folklorismus', 'využití lidové hudby v umělé tvorbě'], ['sběratelství', 'zapisování lidových písní přímo od zpěváků']],
      qa: [['Kdo vydal sbírku Moravské národní písně (1835–1860)?', 'František Sušil', ['K. J. Erben', 'F. Bartoš', 'L. Kuba']], ['S kým vydával Leoš Janáček sbírky moravských písní?', 's Františkem Bartošem', ['s K. J. Erbenem', 's Ludvíkem Kubou', 's Vítězslavem Novákem']], ['Kdo v Maďarsku nahrával lidové písně fonografem?', 'Béla Bartók a Zoltán Kodály', ['Franz Liszt', 'Ferenc Erkel', 'Leoš Janáček']]],
      listen: [],
    },
    15: {
      secs: [
        ['Česká hudba na přelomu století', P('Dvořákovi žáci a jejich vrstevníci spojují pozdní romantismus s novými podněty. Mluví se o <b>české moderně</b>.') +
          T_(['Skladatel', 'Díla'], [['Josef Suk (1874–1935)', 'Serenáda Es dur (1892), Pohádka, symfonie Asrael (1906), Pohádka léta, Zrání; člen Českého kvarteta, Dvořákův zeť'], ['Vítězslav Novák (1870–1949)', 'V Tatrách, Slovácká suita, Bouře, opera Lucerna'], ['Josef Bohuslav Foerster (1859–1951)', 'opera Eva, symfonie, sbory'], ['Otakar Ostrčil (1879–1935)', 'Honzovo království; šéf opery Národního divadla od 1920']])],
        ['Další skladatelé pozdního romantismu', T_(['Skladatel', 'Země', 'Díla'], [['Jean Sibelius (1865–1957)', 'Finsko', 'Finlandia, 7 symfonií, Houslový koncert'], ['Sergej Rachmaninov (1873–1943)', 'Rusko, od 1917 v emigraci', 'Klavírní koncert č. 2 (1901), Rapsodie na Paganiniho téma'], ['Alexandr Skrjabin (1872–1915)', 'Rusko', 'Prométheus, mystický akord'], ['Edward Elgar (1857–1934)', 'Anglie', 'Enigma variace (1899), pochody Pomp and Circumstance'], ['Max Reger (1873–1916)', 'Německo', 'varhanní a variační díla, kontrapunkt']])],
      ],
      who: [['Josef Suk', '1874–1935', 'česká moderna, Dvořákův žák a zeť', 'Asrael; Serenáda Es dur; Zrání'], ['Vítězslav Novák', '1870–1949', 'česká moderna, slovácké inspirace', 'V Tatrách; Slovácká suita'], ['Jean Sibelius', '1865–1957', 'finský symfonik', 'Finlandia; Houslový koncert d moll'], ['Sergej Rachmaninov', '1873–1943', 'ruský klavírista a skladatel', 'Klavírní koncert č. 2'], ['Edward Elgar', '1857–1934', 'anglický pozdní romantik', 'Enigma variace']],
      terms: [['česká moderna', 'česká hudba přelomu 19. a 20. století (Suk, Novák, Foerster, Ostrčil)']],
      qa: [['Čí památce je věnována Sukova symfonie Asrael?', 'Antonína Dvořáka a Sukovy ženy Otilie', ['Bedřicha Smetany', 'Zdeňka Fibicha', 'Gustava Mahlera']], ['Kdo napsal Enigma variace?', 'Edward Elgar', ['Gustav Holst', 'Jean Sibelius', 'Max Reger']], ['Které Novákovo dílo je inspirováno Slováckem?', 'Slovácká suita', ['Pohádka léta', 'Asrael', 'Taras Bulba']]],
      listen: [['Suk', 'Serenáda pro smyčce Es dur', ''], ['Novák', 'V Tatrách', ''], ['Sibelius', 'Finlandia', ''], ['Rachmaninov', 'Klavírní koncert č. 2', '']],
    },
    17: {
      secs: [
        ['Jazz v artificiální hudbě', T_(['Rok', 'Dílo', 'Autor'], [['1918', 'Ragtime pro 11 nástrojů', 'I. Stravinskij'], ['1923', 'La création du monde (Stvoření světa)', 'D. Milhaud'], ['1924', 'Rhapsody in Blue', 'G. Gershwin'], ['1927', 'Jonny spielt auf', 'E. Křenek'], ['1927', 'Kuchyňská revue', 'B. Martinů'], ['1928', 'Třígrošová opera', 'K. Weill'], ['1930', 'Hot-Sonate', 'E. Schulhoff'], ['1931', 'Klavírní koncert G dur', 'M. Ravel'], ['1935', 'Porgy a Bess', 'G. Gershwin'], ['1945', 'Ebony Concerto', 'I. Stravinskij']])],
        ['Hudba a politika 1933–1945', T_(['Jev', 'Co vědět'], [['Sovětský svaz', 'socialistický realismus (1934); článek „Chaos místo hudby“ v Pravdě (1936) proti Šostakovičově opeře Lady Macbeth mcenského újezdu'], ['nacistické Německo', 'zákaz „zvrhlého umění“, výstava Entartete Musik (Düsseldorf 1938)'], ['emigrace', 'A. Schönberg, I. Stravinskij, P. Hindemith, B. Bartók, K. Weill, B. Martinů odcházejí do USA'], ['Terezín', 'H. Krása: Brundibár; V. Ullmann: Císař z Atlantidy; P. Haas, G. Klein'], ['oběti', 'E. Schulhoff zemřel v internačním táboře Wülzburg (1942), Krása, Ullmann, Haas a Klein zahynuli 1944–1945']])],
      ],
      who: [['George Gershwin', '1898–1937', 'spojení jazzu a artificiální hudby', 'Rhapsody in Blue; Porgy a Bess'], ['Kurt Weill', '1900–1950', 'songová opera', 'Třígrošová opera'], ['Erwin Schulhoff', '1894–1942', 'český avantgardista, jazz', 'Hot-Sonate; Pět grotesek'], ['Hans Krása', '1899–1944', 'terezínský skladatel', 'Brundibár'], ['Viktor Ullmann', '1898–1944', 'terezínský skladatel', 'Císař z Atlantidy']],
      terms: [['socialistický realismus', 'povinný umělecký směr v SSSR od roku 1934'], ['Entartete Musik', '„zvrhlá hudba“, nacistické označení zakázané hudby']],
      qa: [['Která dětská opera se hrála v Terezíně?', 'Brundibár (Hans Krása)', ['Císař z Atlantidy', 'Kuchyňská revue', 'Jonny spielt auf']], ['Jak se jmenovala nacistická výstava zakázané hudby (1938)?', 'Entartete Musik', ['Neue Sachlichkeit', 'Ars nova', 'Bauhaus']], ['Kdo napsal Rhapsody in Blue (1924)?', 'George Gershwin', ['Paul Whiteman', 'Darius Milhaud', 'Kurt Weill']], ['Proti které opeře byl namířen článek „Chaos místo hudby“ (1936)?', 'Lady Macbeth mcenského újezdu', ['Láska ke třem pomerančům', 'Nos', 'Vojna a mír']]],
      listen: [['Milhaud', 'La création du monde', ''], ['Gershwin', 'Rhapsody in Blue', ''], ['Krása', 'Brundibár', ''], ['Schulhoff', 'Hot-Sonate', '']],
    },
    19: {
      secs: [
        ['Polystylovost, spektralismus, posvátný minimalismus', T_(['Směr', 'Princip', 'Díla'], [['koláž a polystylovost', 'citace a střet slohů v jedné skladbě', 'L. Berio: Sinfonia (1968–1969, 3. věta na Mahlerovo scherzo); A. Schnittke: Concerto grosso č. 1 (1977)'], ['spektralismus', 'skladba vychází z rozboru zvukového spektra (alikvotů)', 'G. Grisey: Les espaces acoustiques; T. Murail: Gondwana'], ['posvátný minimalismus', 'prostá modální sazba, ticho, duchovní texty', 'A. Pärt: Fratres, Spiegel im Spiegel (styl tintinnabuli); H. M. Górecki: Symfonie č. 3 (1976)'], ['nová komplexita', 'mimořádně složitý zápis rytmu a artikulace', 'B. Ferneyhough']])],
        ['Hudba a technologie po roce 1945', T_(['Rok, místo', 'Událost'], [['1948, Paříž', 'P. Schaeffer: konkrétní hudba z nahraných zvuků (později studio GRM)'], ['1951, Kolín nad Rýnem', 'studio elektronické hudby WDR (H. Eimert, K. Stockhausen)'], ['1956', 'K. Stockhausen: Gesang der Jünglinge'], ['1957', 'L. Hiller: Illiac Suite, skladba vytvořená počítačem'], ['1958, Brusel', 'E. Varèse: Poème électronique v pavilonu Philips (Le Corbusier, I. Xenakis)'], ['1977, Paříž', 'P. Boulez zakládá IRCAM'], ['Československo', 'experimentální studio rozhlasu v Plzni; M. Kabeláč, R. Komorous']])],
      ],
      who: [['Luciano Berio', '1925–2003', 'koláž, Sekvence pro sólové nástroje', 'Sinfonia; Sequenze'], ['Alfred Schnittke', '1934–1998', 'polystylovost', 'Concerto grosso č. 1'], ['Gérard Grisey', '1946–1998', 'spektralismus', 'Les espaces acoustiques'], ['Pierre Schaeffer', '1910–1995', 'konkrétní hudba', 'Étude aux chemins de fer']],
      terms: [['polystylovost', 'spojení různých slohů a citací v jedné skladbě'], ['spektralismus', 'kompozice odvozená ze zvukového spektra'], ['tintinnabuli', 'Pärtův styl: melodický hlas a hlas rozloženého trojzvuku'], ['IRCAM', 'pařížský institut pro výzkum hudby a akustiky (1977)']],
      qa: [['Na kterou skladbu odkazuje 3. věta Beriovy Sinfonie?', 'na scherzo Mahlerovy 2. symfonie', ['na Beethovenovu 5. symfonii', 'na Bachovy pašije', 'na Wagnerova Tristana']], ['Kdo založil IRCAM (1977)?', 'Pierre Boulez', ['Pierre Schaeffer', 'Karlheinz Stockhausen', 'Iannis Xenakis']], ['Kdo je hlavním představitelem spektralismu?', 'Gérard Grisey', ['Arvo Pärt', 'Steve Reich', 'Luciano Berio']], ['Jak se jmenuje Pärtův kompoziční styl?', 'tintinnabuli', ['serialismus', 'spektralismus', 'aleatorika']]],
      listen: [['Berio', 'Sinfonia 3. věta', ''], ['Pärt', 'Spiegel im Spiegel', ''], ['Górecki', 'Symfonie č. 3', ''], ['Grisey', 'Partiels', '']],
    },
  };
  DH.forEach(d => {
    const a = ADD[d.n]; if (!a) return;
    const has = (arr, k) => arr.some(x => x[0] === k);
    a.secs.forEach(s => { if (!has(d.secs, s[0])) d.secs.push(s); });
    a.who.forEach(w => { if (!d.who.some(x => x[0] === w[0])) d.who.push(w); });
    a.terms.forEach(t => { if (!has(d.terms, t[0])) d.terms.push(t); });
    a.qa.forEach(q => { if (!has(d.qa, q[0])) d.qa.push(q); });
    a.listen.forEach(l => d.listen.push(l));
  });

  /* chronologie děl */
  const WK = [
    ['G. de Machaut: Messe de Nostre Dame', 1365, 'asi 1360–1365'], ['O. Petrucci: Odhecaton', 1501], ['G. P. da Palestrina: Missa Papae Marcelli (vydání)', 1567], ['C. Monteverdi: Orfeo', 1607], ['H. Purcell: Dido a Aeneas', 1689, 'asi 1689'],
    ['J. S. Bach: Braniborské koncerty (věnování)', 1721], ['A. Vivaldi: Čtvero ročních dob (vydání)', 1725], ['J. S. Bach: Matoušovy pašije', 1727], ['G. B. Pergolesi: La serva padrona', 1733], ['G. F. Händel: Mesiáš', 1742],
    ['Ch. W. Gluck: Orfeus a Eurydika', 1762], ['W. A. Mozart: Figarova svatba', 1786], ['W. A. Mozart: Don Giovanni', 1787], ['W. A. Mozart: Kouzelná flétna', 1791], ['J. Haydn: Stvoření', 1798],
    ['C. M. von Weber: Čarostřelec', 1821], ['L. van Beethoven: 9. symfonie', 1824, '', 'klasicismus'], ['H. Berlioz: Fantastická symfonie', 1830], ['R. Wagner: Tristan a Isolda (premiéra)', 1865], ['B. Smetana: Prodaná nevěsta (premiéra)', 1866],
    ['G. Bizet: Carmen', 1875], ['A. Dvořák: Symfonie Z Nového světa', 1893, '', 'romantismus'], ['C. Debussy: Faunovo odpoledne', 1894, '', '-'], ['G. Puccini: Tosca', 1900, '', '-'], ['A. Dvořák: Rusalka', 1901, '', '-'],
    ['L. Janáček: Její pastorkyňa', 1904, '', '-'], ['R. Strauss: Salome', 1905, '', '-'], ['A. Schönberg: Pierrot lunaire', 1912], ['I. Stravinskij: Svěcení jara', 1913], ['G. Gershwin: Rhapsody in Blue', 1924],
    ['A. Berg: Vojcek (premiéra)', 1925], ['M. Ravel: Bolero', 1928], ['C. Orff: Carmina Burana', 1937], ['B. Martinů: Polní mše', 1939], ['O. Messiaen: Kvartet na konec času', 1941],
    ['K. Stockhausen: Gesang der Jünglinge', 1956], ['K. Penderecki: Žalozpěv za oběti Hirošimy', 1960], ['T. Riley: In C', 1964], ['H. M. Górecki: Symfonie č. 3', 1976], ['A. Pärt: Fratres', 1977],
  ];
  const EP = [[1430, 'středověk'], [1600, 'renesance'], [1750, 'baroko'], [1820, 'klasicismus'], [1900, 'romantismus'], [3000, '20. století']];
  const epoch = y => EP.find(e => y < e[0])[1];
  const yr = w => w[2] || String(w[1]);
  const chrono = {
    id: 'dh-chrono', title: 'Chronologie děl', desc: 'Které dílo vzniklo dřív a do kterého období patří. Čtyřicet děl od Machauta po Pärta.',
    options: [{ key: 't', label: 'Otázky', values: [['mix', 'náhodně'], ['d', 'které dřív'], ['e', 'období'], ['r', 'seřadit tři díla']] }],
    gen: o => {
      const t = o.t === 'mix' ? pick(['d', 'e', 'r']) : o.t;
      if (t === 'd') {
        let a, b; do { a = pick(WK); b = pick(WK); } while (Math.abs(a[1] - b[1]) < 8);
        const ans = a[1] < b[1] ? a[0] : b[0];
        return { html: 'Které dílo vzniklo <b>dřív</b>?', choices: [a[0], b[0]], answer: ans, explain: `${a[0]}: ${yr(a)}; ${b[0]}: ${yr(b)}` };
      }
      if (t === 'e') {
        const w = pick(WK.filter(x => x[3] ? x[3] !== '-' : Math.abs(x[1] - 1600) > 10 && Math.abs(x[1] - 1750) > 10 && Math.abs(x[1] - 1820) > 6 && Math.abs(x[1] - 1900) > 6));
        const ans = w[3] || epoch(w[1]);
        return { html: `Do kterého období patří <b>${w[0]}</b>?`, choices: makeChoices(ans, EP.map(e => e[1]), 4), answer: ans, explain: `${yr(w)}: ${ans}` };
      }
      let s; do { s = [pick(WK), pick(WK), pick(WK)]; } while (new Set(s).size < 3 || Math.min(Math.abs(s[0][1] - s[1][1]), Math.abs(s[1][1] - s[2][1]), Math.abs(s[0][1] - s[2][1])) < 10);
      const ord = s.slice().sort((x, y) => x[1] - y[1]);
      const L = ['A', 'B', 'C'];
      const lab = arr => arr.map(x => L[s.indexOf(x)]).join(' → ');
      const ans = lab(ord);
      const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map(p => lab(p.map(i => s[i])));
      return { html: 'Seřaďte díla od nejstaršího:<br>' + s.map((x, i) => `<b>${L[i]}</b>: ${x[0]}`).join('<br>'), choices: makeChoices(ans, perms, 4), answer: ans, explain: ord.map(x => `${x[0]} (${yr(x)})`).join(' → ') };
    }
  };
  const c = Chapters.find(x => x.id === 'dh-1');
  if (c) {
    c.quizzes.push(chrono.id);
    const r = c.render;
    c.render = function (b) { const o = r.call(this, b); const cv = [...b.children].find(x => x.id === 'cviceni'); (cv || b).append(Ex(chrono)); return o; };
  }
  return { ADD, WK };
})();
