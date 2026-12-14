/* Dvojí výklad – rozšíření Dějin hudby (oddíly z d7-rozsireni.js). Klíče oddílů se dopočítají podle názvu. */
'use strict';
(() => {
  const V = {
    1: {
      'Řecká hudební teorie': [`
Řekové o hudbě hodně přemýšleli. *Pythagoras* zjistil, že když zkrátíte strunu na polovinu, zazní oktáva, a na dvě třetiny kvinta. Hudba pro něj byla matematika.

Řekové také věřili, že hudba *vychovává*: jiná stupnice dělá člověka statečným, jiná změkčilým. Tomu říkali *étos*. Dochovala se jen hrstka skladeb, nejúplnější je *Seikilova píseň* vytesaná na náhrobku.`, `
Řecká teorie stojí na dvou proudech: pythagorejském (intervaly jako číselné poměry, ověřované na *monochordu*) a aristoxenském (výchozím měřítkem je sluch). Základní stavební jednotkou je sestupný *tetrachord* ve třech rodech (diatonický, chromatický, enharmonický); spojením tetrachordů vznikají soustavy a *tonoi*. Jejich názvy (dórský, frygický, lydický…) převzala středověká teorie pro církevní mody, které ale označují jiné řady. Nauka o *étosu* (Platón: Ústava, Aristotelés: Politika) přiřazuje stupnicím výchovný účinek. Z praxe se dochovaly zlomky, Delfské hymny a Seikilova píseň.`],
      'Klasifikace hudebních nástrojů': [`
Nástroje se dají roztřídit podle toho, *co v nich kmitá*: samo tělo nástroje (činely), napnutá blána (buben), struna (housle) nebo vzduch (flétna). K tomu přibyly nástroje elektrické.`, `
Systém E. M. von Hornbostela a C. Sachse (1914) třídí nástroje podle primárního kmitajícího prvku na *idiofony*, *membranofony*, *chordofony* a *aerofony*; později se doplnila skupina *elektrofonů*. Systém je hierarchický (desetinné třídění) a platí pro evropské i mimoevropské nástroje, proto ho užívá organologie i etnomuzikologie. Orchestrální dělení (smyčce, dřeva, žestě, bicí) je oproti němu praktické, ne systematické: saxofon je kovový, ale patří mezi dřeva.`],
    },
    3: {
      'Ars nova: formy a technika': [`
Ve 14. století skladatelé říkali, že dělají *novou hudbu* (ars nova). Uměli zapsat složitější rytmy a stavěli skladby jako konstrukce: v tenoru se pořád opakoval stejný rytmus a stejná melodie, jen se vůči sobě posouvaly.

Nejslavnějším skladatelem byl *Guillaume de Machaut*, básník i hudebník. Jeho mše je nejstarší celá mše od jednoho autora, kterou známe.`, `
Ars nova (asi 1320–1380) přináší menzurální notaci s rovnocenným dvojdobým a trojdobým dělením (Vitry), *izorytmické moteto* s periodickým opakováním taley a coloru v tenoru, *hoketus* a pevné formy světské písně (*formes fixes*: ballade, rondeau, virelai). Machautova Messe de Nostre Dame je nejstarší dochované úplné zhudebnění ordinaria jedním autorem. Italské *trecento* rozvíjí zpěvnější madrigal, kánonickou caccii a ballatu (Landini). Závěr století charakterizuje rytmicky přeplněná *ars subtilior*.`],
      'Duchovní drama a Hildegarda z Bingenu': [`
Ve středověkém kostele se o Velikonocích hrálo malé divadlo: anděl u hrobu se ptá žen, koho hledají (latinsky *Quem quaeritis*). Z toho vznikly delší zpívané hry. Česká hra *Mastičkář* do nich přidala i veselé scény z trhu.

*Hildegarda z Bingenu* byla abatyše, která psala vlastní zpěvy a hudební hru o ctnostech.`, `
*Liturgické drama* se vyvinulo z dialogického velikonočního tropu Quem quaeritis (10. století) a rozšířilo se na vánoční a biblické náměty (Hra o Danielovi z Beauvais). Postupně přechází z liturgie do lidového jazyka a na veřejné prostranství (mysterie, morality). *Hildegarda z Bingenu* je jednou z prvních skladatelek známých jménem; její zpěvy (Symphonia armonie celestium revelationum) mají široký ambitus a melismata, Ordo virtutum je hudební moralita. Sbírka *Carmina Burana* dokládá latinskou světskou lyriku vagantů.`],
    },
    5: {
      'Hudební tisk a šíření hudby': [`
Před rokem 1500 se noty musely ručně opisovat. Pak v Benátkách *Ottaviano Petrucci* vytiskl první sbírku vícehlasých skladeb. Hudba se najednou dala koupit a rozšířila se po celé Evropě.`, `
Petrucciho Odhecaton (1501) užíval vícenásobný otisk (linky, noty, text zvlášť), Attaingnant kolem roku 1528 zavedl tisk jedním otiskem pohyblivých typů, který zlevnil vydávání. Tisk sjednotil repertoár, podpořil amatérské muzicírování a vznik nakladatelských center (Benátky, Paříž, Antverpy, Norimberk). V českých zemích vycházejí tištěné kancionály Jednoty bratrské a na konci století hudební tisky Jiřího Nigrina, mezi nimi Handlovo Opus musicum.`],
      'Světská píseň: madrigal, chanson, loutnová píseň': [`
Vedle kostelní hudby se zpívalo i doma a u dvora. V Itálii *madrigaly*, kde hudba maluje slova, ve Francii *chansons*, které umí napodobit ptáky nebo bitvu, v Anglii písně s loutnou.`, `
Italský *madrigal* 16. století se vyvíjí od homofonních začátků (Arcadelt) k vrcholné polyfonii a výrazové chromatice (Marenzio, Gesualdo) a v Monteverdiho knihách přechází ke koncertantnímu slohu s continuem. Pařížská *chanson* (Janequin, Sermisy) je rytmicky pregnantní, často programní. Anglický madrigal (Morley, Weelkes) navazuje na italský, *loutnová píseň* (Dowland) je předzvěstí monodie. Německá *Lied* a *mistrovská píseň* měšťanských cechů a španělské *villancico* dotvářejí obraz světské tvorby.`],
    },
    7: {
      'Barokní tance v suitě': [`
Barokní *suita* je řada tanců ve stejné tónině. Pevné jsou čtyři: rozvážná *allemande*, běžící *courante*, pomalá a vážná *sarabanda* a rychlá skočná *gigue*. Mezi ně se vkládají další, třeba menuet nebo gavotta. Podle tabulky si je poznáte podle taktu a rytmu.`, `
Ustálený sled allemande – courante – sarabanda – gigue se spojuje s Frobergerem; volitelné tance (menuet, gavotta, bourrée, passepied, loure, polonaise) se vkládají před gigue. Každý tanec má charakteristický takt, tempo a rytmický model: sarabanda klade důraz na 2. dobu, gavotta začíná v polovině taktu, bourrée čtvrťovým předtaktím, courante pracuje s hemiolou. Suity se jmenují také partita, ouverture (s francouzskou předehrou) nebo ordre (Couperin); většina vět má reprízovou dvoudílnou formu.`],
      'Nástroje a hudební teorie baroka': [`
V baroku vznikly housle, na které se hraje dodnes (Stradivari). Basovou linku hrálo violoncello s cembalem nebo varhanami. Trubka neměla ventily, a tak trubači hráli melodie ve velmi vysoké poloze.

Teoretici tehdy napsali učebnice, ze kterých se učí dodnes: o kontrapunktu (Fux) a o harmonii (Rameau).`, `
Barokní instrumentář se odlišuje od klasicistního: continuo hrají cembalo, varhany, loutna nebo theorba s violoncellem, violou da gamba či fagotem; přirozená trubka a lesní roh hrají v rejstříku clarino. Lullyho orchestr 24 violons du Roi je vzorem disciplinovaného smyčcového tělesa. Teorie přechází od kontrapunktu k harmonii: Werckmeister navrhuje nerovnoměrná temperovaná ladění, Rameau (Traité de l’harmonie, 1722) formuluje základní bas, obraty akordů a funkční vztahy, Fux (Gradus ad Parnassum, 1725) kodifikuje kontrapunkt podle druhů, Mattheson systematizuje afekty a hudební rétoriku.`],
    },
    9: {
      'Předklasicismus a mannheimská škola': [`
Mezi Bachem a Haydnem psali skladatelé hudbu jednodušší a zpěvnější, bez složitého kontrapunktu. Velkou roli hrál *Mannheim*, kde vedl orchestr Čech *Jan Václav Stamic*. Jeho orchestr uměl hrát přesně a společně zesilovat, což tehdy posluchače ohromovalo.`, `
Předklasicismus (asi 1730–1770) zahrnuje *galantní sloh* s periodickou melodikou a jednoduchou harmonií a *empfindsamer Stil* C. P. E. Bacha s náhlými výrazovými kontrasty. Raná symfonie se formuje v Miláně (Sammartini), Vídni (Monn, Wagenseil) a zejména v *Mannheimu*, kde J. V. Stamic ustálil čtyřvětý cyklus s menuetem a disciplinovaný orchestr s efekty (crescendo, raketa, vzdech, tremolo). Mannheimskou školu tvořila řada Čechů (Stamicové, Fils, Richter). Johann Christian Bach přenesl galantní sloh do Londýna a ovlivnil mladého Mozarta.`],
      'Gluckova reforma opery': [`
V tehdejší opeře se zpěváci předváděli dlouhými ozdobami a děj stál. *Gluck* to změnil: hudba má sloužit příběhu, ne zpěvákovi. Jeho *Orfeus a Eurydika* je proto prostá a dojemná.`, `
Gluckova reforma reaguje na konvence opery seria (árie da capo, recitativ secco, virtuozita kastrátů). Spolu s libretistou R. Calzabigim prosazuje jednotu dramatu a hudby: předehra připravuje děj, recitativ doprovází orchestr, sbor a balet jsou součástí dramatu, melodie je prostá. Program shrnuje předmluva k Alceste (1767). V Paříži se spor reformní a italské opery vyhrotil do sporu *gluckistů a piccinnistů*. Gluck ovlivnil Mozartovu Idomenea i francouzskou operu 19. století.`],
    },
    11: {
      'Romantická opera v Německu, Itálii a Francii': [`
Romantická opera měla v každé zemi jinou tvář. Němci milovali *les, lidové písně a strašidla* (Weberův Čarostřelec). Italové chtěli hlavně *krásný zpěv* (bel canto). Francouzi stavěli *velkolepé* opery s davy na jevišti a baletem.`, `
Německá romantická opera (Weber, Marschner) staví na lidové písni, přírodě a nadpřirozenu a připravuje Wagnera. Italské *bel canto* (Rossini, Bellini, Donizetti) klade důraz na pěveckou linii, koloraturu a dvojdílnou árii (cantabile – cabaletta); z něj vyrůstá Verdi. Pařížská *grand opéra* (Meyerbeer, Auber, Halévy) spojuje historický námět, sbory, balet a výpravnou scénu a předznamenává velkou operu 19. století.`],
      'Virtuozita, salon a hudební instituce': [`
V 19. století se z hudebníků stávají *hvězdy*. Houslista *Paganini* a klavírista *Liszt* naplnili sály a lidé o nich mluvili jako o kouzelnících. Vedle velkých sálů se hrálo v *salonech*, menších společnostech, kde zněly krátké klavírní skladby a písně.`, `
Romantismus mění sociální postavení hudby: vedle dvora a církve rozhoduje měšťanské publikum, veřejné koncerty, spolky a trh. Virtuóz (Paganini, Liszt) je romantickým typem umělce; Liszt zavedl sólový klavírní recitál. Technický vývoj klavíru (kovový rám, Érardova dvojitá repetice) rozšiřuje dynamiku a techniku. Vznikají konzervatoře (Paříž, Praha, Lipsko, Vídeň), hudební kritika a časopisy (Schumannova Neue Zeitschrift für Musik) a nakladatelství.`],
    },
    13: {
      'Sběratelé lidových písní': [`
Lidové písně se dlouho zpívaly jen zpaměti. V 19. století je začali lidé *zapisovat* a vydávat ve sbírkách, protože v nich viděli to nejcennější, co národ má. Z těchto sbírek pak čerpali skladatelé jako Dvořák nebo Janáček.`, `
Sběratelství lidové písně vychází z Herderova pojetí lidové poezie jako projevu národního ducha. Na Moravě položil základ *František Sušil*, v Čechách *K. J. Erben*, později *František Bartoš* (s Janáčkem) a *Ludvík Kuba*. Ve 20. století přináší fonograf přesnější záznam (Bartók, Kodály) a vznikají vědecké edice. Sbírky ovlivnily melodiku i harmonii národních škol, od Dvořákových Moravských dvojzpěvů po Janáčkovu nápěvkovou teorii.`],
    },
    15: {
      'Česká hudba na přelomu století': [`
Po Dvořákovi přišla nová generace, hlavně jeho žáci. *Josef Suk* si vzal Dvořákovu dceru a po smrti tchána i manželky napsal smutnou symfonii *Asrael*. *Vítězslav Novák* jezdil na Slovácko a do Tater a psal o nich hudbu.`, `
*Česká moderna* (Suk, Novák, Foerster, Ostrčil) spojuje odkaz Dvořáka a Fibicha s podněty pozdního romantismu a impresionismu: rozšířená harmonie, polyfonní sazba, symbolické a psychologické náměty. Sukův vývoj vede od lyrické Serenády k tetralogii velkých orchestrálních děl (Asrael, Pohádka léta, Zrání, Epilog), Novák čerpá ze slovenského a moravského folkloru a přírody, Ostrčil jako šéf opery ND prosazuje moderní repertoár (Janáček, Berg).`],
      'Další skladatelé pozdního romantismu': [`
Kolem roku 1900 skládali velké romantické skladby i v zemích, které dosud nebyly hudebními centry: ve Finsku (*Sibelius*), Anglii (*Elgar*) a Rusku (*Rachmaninov*, *Skrjabin*). Každý z nich zní jinak, ale všichni ještě vycházejí z romantické tradice.`, `
Pozdní romantismus mimo německé centrum má výrazné národní a individuální podoby: Sibelius rozvíjí symfonii z organického růstu motivů, Elgar navazuje na Brahmse a anglickou sborovou tradici, Rachmaninov spojuje klavírní virtuozitu s ruskou melodikou, Skrjabin dospívá od chopinovských začátků k mystice a atonálnímu „mystickému akordu“. Reger obnovuje bachovský kontrapunkt v chromatické harmonii.`],
    },
    17: {
      'Jazz v artificiální hudbě': [`
Ve 20. letech se jazz dostal z barů do koncertních sálů. Evropští skladatelé (Milhaud, Ravel, Stravinskij, Martinů) si z něj brali rytmus a zvuk saxofonu, Američan *Gershwin* napsal pro klavír a jazzový orchestr *Rhapsody in Blue*.`, `
Jazz přitahuje evropské skladatele po první světové válce jako protiklad romantického patosu: synkopy, blue notes, ostinata a obsazení se saxofony a bicími (Milhaud, Křenek, Weill, Martinů, Schulhoff, Ravel, Stravinskij). V USA Gershwin spojuje jazz se symfonickou formou a vytváří americkou národní operu (Porgy a Bess). Od 40. let vede tento proud k třetímu proudu (third stream) padesátých let.`],
      'Hudba a politika 1933–1945': [`
Ve 30. letech začali diktátoři rozhodovat i o hudbě. V Sovětském svazu musel *Šostakovič* poslouchat kritiku od samotné strany. Nacisté zakazovali hudbu židovských a moderních skladatelů. Mnozí utekli do Ameriky, jiní zahynuli. V terezínském ghettu přesto vznikla dětská opera *Brundibár*.`, `
Totalitní režimy hudbu ideologicky řídí. V SSSR vyžaduje *socialistický realismus* srozumitelnost a optimismus; článek v Pravdě (1936) proti Lady Macbeth zahajuje perzekuci Šostakoviče. Nacistické Německo pronásleduje židovské a modernistické skladatele (výstava Entartete Musik, 1938), což vede k masové emigraci do USA. V terezínském ghettu vzniká rozsáhlá tvorba (Krása, Ullmann, Haas, Klein), jejíž autoři zahynuli v Osvětimi a dalších táborech; Schulhoff zemřel v internaci ve Wülzburgu.`],
    },
    19: {
      'Polystylovost, spektralismus, posvátný minimalismus': [`
Po roce 1965 se skladatelé vydali různými směry. Někteří skládají *koláže* z cizí hudby (Berio, Schnittke). Jiní zkoumají, z čeho se skládá jeden tón, a z toho stavějí skladbu (*spektralismus*). A někteří se obrátili k tiché, prosté a duchovní hudbě (*Pärt*, *Górecki*).`, `
Reakcí na serialismus je pluralita postupů. *Polystylovost* a koláž (Berio, Schnittke, Zimmermann) pracují s citacemi a střetem slohů. *Spektralismus* (Grisey, Murail, IRCAM) odvozuje harmonii a formu z analýzy zvukového spektra. *Posvátný minimalismus* (Pärt, Górecki, Tavener) se vrací k modalitě, tichu a duchovním textům. *Nová komplexita* (Ferneyhough) naopak vyhrocuje složitost zápisu. Současná hudba nemá jednotný sloh.`],
      'Hudba a technologie po roce 1945': [`
Po válce začali skladatelé pracovat v *rozhlasových studiích*. V Paříži stříhali nahrané zvuky vlaků a hlasů (*konkrétní hudba*), v Kolíně vytvářeli tóny elektronicky. Později přišly počítače a speciální institut IRCAM.`, `
Vývoj elektroakustické hudby začíná *konkrétní hudbou* (Schaeffer, Paříž 1948: montáž nahraných zvuků) a *elektronickou hudbou* kolínského studia WDR (syntéza sinusových tónů). Syntézu obou představuje Stockhausenův Gesang der Jünglinge (1956). Na výstavě Expo 1958 zněla Varèsova Poème électronique z stovek reproduktorů. Počítač vstupuje do kompozice algoritmicky (Hiller, Xenakis) i jako nástroj zvukové syntézy; IRCAM (1977) spojuje výzkum a tvorbu. Live electronics propojují živé nástroje s elektronikou.`],
    },
  };
  Object.keys(V).forEach(n => {
    const d = DH.find(x => x.n === +n); if (!d) return;
    const o = {};
    Object.keys(V[n]).forEach(t => { const i = d.secs.findIndex(s => s[0] === t); if (i >= 0) o['o' + i] = V[n][t]; });
    VY.add('dh-' + n, o);
  });
})();
