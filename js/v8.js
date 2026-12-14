/* Dvojí výklad – Díl VIII */
'use strict';
VY.add('ni-atlas', {
  mapa: [`
Tady na jednom místě vidíte, *jak hluboko a jak vysoko* který nástroj hraje. Porovnejte ho s klaviaturou a s ostatními nástroji.`, `
Mapa srovnává znějící rozsahy. Horní hranice je u většiny nástrojů orientační: závisí na hráči, nástroji a dynamice. Pro instrumentaci je důležitější *poloha*: kde je tón nosný, kde slabý a kde únavný. Údaje v jednotlivých kartách proto čtěte spolu s poznámkami o barvě.`],
  transp: [`
Když hráč na klarinet *in B* zahraje c, ozve se b. Proč tak složitě? Protože klarinetů je víc velikostí a díky transpozici na nich hráč hraje *stejnými hmaty*.

Pomůcka: *zapsané c zní jako tón v názvu*. Kytara a kontrabas zase znějí o oktávu níž, než je napsáno, aby se ušetřily pomocné linky.`, `
U *transponujících nástrojů* se zapsané c rozezní jako tón uvedený v názvu ladění (in B: b, in F: f, in Es: es, v příslušné oktávě). Důvodem je jednotný prstoklad v rodině nástrojů. Part se píše opačně, než nástroj transponuje: pro nástroj in B o velkou sekundu výš, včetně předznamenání (+2 křížky). *Oktávové nástroje* (kontrabas, kytara, pikola, zvonkohra a další) se zapisují v jiné oktávě kvůli pomocným linkám. Přehled je v tabulce.`],
});
VY.add('ni-akustika', {
  ton: [`
Zvuk je *chvění vzduchu*, které doputuje k uchu. Pravidelné chvění slyšíme jako tón, nepravidelné jako šum. Vzduchem letí asi 343 metrů za vteřinu; proto blesk vidíte dřív, než slyšíte hrom.

Člověk slyší zhruba od 20 chvění za vteřinu do 20 tisíc. Nejlépe slyšíme tam, kde leží srozumitelnost řeči.`, `
*Zvuk* je mechanické vlnění; ve vzduchu se při 20 °C šíří asi 343 m/s. Periodické kmitání vnímáme jako *tón*, neperiodické jako *hluk (šum)*. Výška odpovídá kmitočtu, síla amplitudě, barva spektru a jeho průběhu v čase, viz tabulka. Slyšitelný rozsah je přibližně 16–20 Hz až 20 kHz, horní mez s věkem klesá; největší citlivost je asi mezi 2 a 5 kHz. Vnímaná hlasitost proto závisí i na kmitočtu.`],
  rada: [`
Struna nekmitá jen celá. Zároveň kmitá i po polovinách, třetinách, čtvrtinách… a každá část přidá svůj slabší tón. Těm všem dohromady se říká *harmonická řada*. Je vždycky stejná a schovává se v ní oktáva, kvinta i durový akord.

Žestě díky ní hrají i bez ventilů a housle dělají flažolety.`, `
Struna i vzduchový sloupec kmitají zároveň v celku, polovinách, třetinách a dál. *Harmonické tóny* jsou částkové tóny s kmitočty v celočíselných násobcích základního. *Alikvoty* se obvykle nazývají tóny nad základním, takže 1. alikvot je 2. harmonický. Na řadě stojí flažolety smyčců, přirozené tóny žesťů, přefukování dřev i rejstříky varhan. 7., 11. a 13. harmonický se od temperovaného ladění výrazně liší, 5. je asi o 14 centů nízký.`],
  barva: [`
Proč zní a¹ na flétnu jinak než na hoboj? Oba hrají stejný tón, ale každý do něj přimíchá *jiné množství vyšších tónů*. Složky jsou stejné, liší se jejich poměr. Zkuste si v ukázce barvu namíchat.

A zajímavost: když základní tón úplně vynecháte, ucho si ho domyslí.`, `
*Barvu* určuje zastoupení harmonických ve spektru, *formanty* (pevné oblasti zesílení), průběh nasazení a doznění a šumové složky. Sám ustálený úsek bez nasazení se často nepozná. Sluch doplňuje i chybějící základní tón (*reziduální výška*): vnímá společný rozestup vyšších harmonických, proto slyšíme basovou linku i z malého reproduktoru.`],
  razy: [`
Když zní dva skoro stejné tóny, zvuk začne *vlnit*: zesiluje a slábne. To jsou *rázy* a podle nich se ladí; jakmile zmizí, ladí to. Zkuste tóny k sobě přibližovat a poslouchejte, jak se vlnění zpomaluje.`, `
Skládáním dvou tónů blízkých kmitočtů vznikají *rázy* s kmitočtem rovným rozdílu obou (|f₁ − f₂|). Asi do 15 Hz se vnímají jako kolísání hlasitosti, dál jako drsnost a nakonec jako dva tóny. Využívají se při ladění a v rejstřících (voix céleste). Silné tóny navíc vytvářejí v uchu *kombinační tóny*, zejména rozdílový.`],
  trubice: [`
Čím *delší* trubka nebo struna, tím *hlubší* tón. Struna poloviční délky zní o oktávu výš. Pomůže i struna silnější nebo méně napnutá, proto jsou basové struny tlusté a ovinuté drátem.

Trubka na jednom konci zavřená zní o oktávu hlouběji než stejně dlouhá otevřená.`, `
*Struna*: kmitočet roste s odmocninou napětí, klesá s délkou a odmocninou hmotnosti na jednotku délky; poloviční délka = oktáva. *Otevřená trubice* kmitá celou harmonickou řadou (f = c/2L), *uzavřená válcová* jen lichými harmonickými a o oktávu níž (f = c/4L), proto klarinet přefukuje do duodecimy. *Kuželová* trubice uzavřená plátkem se chová jako otevřená a přefukuje do oktávy (hoboj, saxofon, fagot). Skutečnou délku mění korekce u otevřeného konce.`],
  ladeni: [`
Ukazuje se, že všechny intervaly najednou přesně naladit *nejde*: když složíte dvanáct čistých kvint, nevyjde to přesně na stejný tón, od kterého se začalo. Některé intervaly se proto musí upravit. Dnes se odchylka rozdělí rovnoměrně mezi všechny tóny, a tak můžeme hrát ve všech tóninách.`, `
Dvanáct čistých kvint převyšuje sedm oktáv o *pythagorejské koma* (asi 23,5 centu), čtyři kvinty převyšují čistou tercii o *syntonické koma* (asi 21,5 centu). Historická ladění (pythagorejské, čisté, středotónové, nerovnoměrné temperatury) tyto rozdíly rozdělují různě, viz tabulka. *Rovnoměrná temperatura* dělí oktávu na 12 půltónů po 100 centech (poměr ¹²√2): kvinty jsou o 2 centy úzké, velké tercie asi o 14 centů široké.`],
});
VY.add('ni-trideni', {
  kjj: [`
Nástroje se dají třídit podle toho, *co v nich kmitá*: struna, vzduch, blána, nebo celé těleso. U dechových se pak ptáme, co vzduch rozechvěje: proud vzduchu z úst (flétny), plátek, dva plátky, nebo rty.

Pozor na jména: saxofon je z plechu, a přesto patří mezi *dřevěné* nástroje. Rozhoduje plátek, ne materiál.`, `
Školní třídění podle tvoření tónu má čtyři hlavní skupiny: bicí samozvučné, bicí blanozvučné (laditelné a s neurčitou výškou), strunné (smyčcové, drnkací, úderné) a dechové (dřevěné ústní, dřevěné plátkové, žesťové nátrubkové, vícehlasé); zvlášť stojí elektrofony. Flétny jsou nástroje *ústní*, dále příčné a podélné; akustické texty jim říkají i retné nebo hranové. Tabulka uvádí, co kmitá. Zařazení mezi dřevěné a žesťové dechové nezávisí na materiálu, ale na způsobu tvoření tónu: kovová flétna a saxofon jsou dřevěné, dřevěný cink nátrubkový.`],
  hs: [`
Odborníci používají systém *Hornbostela a Sachse*. Rozhoduje v něm, zda kmitá *těleso samo* (zvonek), *blána* (buben), *struna* (housle), *vzduch* (flétna), nebo zvuk vzniká *elektricky* (syntezátor). Hodí se na nástroje z celého světa.`, `
Systém Ericha von Hornbostela a Curta Sachse (1914) třídí podle primárního zdroje kmitání: *idiofony* (1), *membranofony* (2), *chordofony* (3), *aerofony* (4); později přibyly *elektrofony* (5). Dále se dělí desetinným číslováním podle konstrukce a způsobu rozeznění. Příklady jsou v tabulce. Výhodou je nezávislost na evropském orchestru.`],
  orch: [`
V orchestru jsou čtyři skupiny: *dřeva*, *žestě*, *bicí* a *smyčce*. Smyčců je nejvíc, protože jednotlivě hrají nejtišeji. K nim se podle skladby přidá harfa, celesta, klavír nebo varhany.`, `
- *Dřevěné dechové*: flétny, hoboje, klarinety, fagoty a příbuzné.
- *Žestě*: lesní rohy, trubky, trombony, tuba.
- *Bicí*: tympány, bubny, činely, melodické bicí.
- *Smyčce*: I. a II. housle, violy, violoncella, kontrabasy.
- Dále harfa, celesta, klavír, varhany.

Pořadí odpovídá partituře; lesní rohy stojí nad trubkami, protože se pojí i s dřevy.`],
});
VY.add('ni-hranove', {
  nastroje: [`
U těchto nástrojů nic pevného nekmitá. Proud vzduchu naráží na *hranu* a střídavě proklouzává dovnitř a ven. Stejně zahvízdáte na láhev. Patří sem příčné flétny, zobcové flétny i pikola; podrobnosti jsou v kartách.`, `
Zdrojem kmitání je proud vzduchu lámaný o hranu: u příčných fléten ho usměrňují rty, u zobcových kanálek v hubičce. Flétny jsou akusticky otevřené a přefukují do oktávy. Cylindrické vrtání s parabolickou hlavicí má Böhmova flétna, zobcové flétny se k dolnímu konci zužují. Rozsahy, ladění a barvy jsou v kartách.`],
  aranz: [`
Flétna v hloubce je tichá; pište k ní slabý doprovod, nebo ji zdvojte. Nahoře je naopak slyšet zřetelně. Spotřebuje hodně vzduchu, takže *nezapomeňte na nádechy*. Dvě flétny v terciích znějí dobře téměř ve všech polohách.`, `
- Hluboká poloha zaniká už vedle jedné trubky: sólo, nebo zdvojení.
- Dlouhé fráze potřebují místo na nádech, spotřeba vzduchu je velká.
- Spolehlivé jsou dvě flétny v terciích a flétna zdvojená pikolou v oktávě.
- Barva se s výškou jasní a zesiluje; dynamiku v krajích rozsahu nelze volně volit.
- Péče: po hře vytřít vlhkost, nenechávat u topení, polštářky chránit před nečistotou.`],
});
VY.add('ni-jednoplatkove', {
  klarinety: [`
V hubičce klarinetu kmitá *jeden plátek* z třtiny. Dole zní temně a sametově, nahoře jasně. Zvláštnost: když ho přefouknete, nevyskočí o oktávu, ale o *oktávu a kvintu*. Klarinetů je celá rodina od malého po basový.`, `
Klarinet má převážně válcové vrtání a chová se jako uzavřená trubice: převažují liché harmonické a přefukuje se do *duodecimy*. Rejstříky: šalmajový (chalumeau), přechodové tóny hrdla, klarinový (clarino) a vysoký (altissimo). Nejběžnější jsou nástroje in B a in A, dále malý in Es a basklarinet in B. Podrobnosti v kartách.`],
  saxofony: [`
*Saxofon* vymyslel Adolphe Sax v první polovině 19. století: plátek jako klarinet, ale kovový kužel. Všechny saxofony mají *stejné hmaty*, od sopránu po baryton, jen znějí v jiné výšce. Kdo umí alt, zahraje i na tenor.`, `
Saxofon spojuje jednoduchý plátek s *kuželovou* trubicí, proto přefukuje do oktávy. Všechny mají stejný zápis (houslový klíč, zapsané b až fis³) a hmaty; ladění B a Es se střídají po kvartách a kvintách: soprán in B, alt in Es, tenor in B, baryton in Es. Patentován byl v roce 1846. Podrobnosti jsou v kartách.`],
  aranz: [`
V big bandu sedí pět saxofonů a vede je první alt. Klarinetu nedávejte rychlé běhy přes hranici mezi b¹ a h¹, jsou prstově náročné. Nejhlubší tóny saxofonu se *těžko hrají potichu*.`, `
- Saxofonová sekce big bandu: alt 1 (vedoucí), tenor 1, alt 2, tenor 2, baryton; rozložení viz voicingy v Dílu IV.
- Přechod klarinetu mezi rejstříky (zapsané b¹–h¹) je hmatově nejtěžší; rychlé trylky přes něj nepsat.
- Nejhlubší zapsané b–cis¹ saxofonu nejde dobře v pianu.
- Péče: plátek po hře sejmout a usušit, vytřít vlhkost, korky mazat.`],
});
VY.add('ni-dvouplatkove', {
  nastroje: [`
Tady kmitají *dva plátky proti sobě*, jako když pískáte na stéblo trávy. Zvuk je výrazný, trochu nosový. Vysoko je *hoboj*, o kousek níž *anglický roh* a hluboko *fagot*, jehož trubka je tak dlouhá, že se musí přeložit napůl.`, `
Dvojitý plátek budí kuželovou trubici, nástroje přefukují do oktávy. Hoboj (in C) udává orchestru ladicí a¹, anglický roh je in F, fagot se píše v basovém a tenorovém klíči. Kontrafagot zní o oktávu níž, než je zapsán. Strojky si hráči často vyrábějí sami; jejich kvalita ovlivňuje tón i intonaci. Podrobnosti jsou v kartách.`],
  aranz: [`
Hobojista má zvláštní potíž: *vzduchu má moc*, ne málo, a potřebuje pauzy, aby ho vydechl. Hluboké tóny hoboje a fagotu neznějí potichu. Fagot s violoncellem tvoří plný a pevný bas.`, `
- Nejhlubší tóny hoboje a fagotu nejdou dobře v pianissimu.
- Hobojista potřebuje pauzy na vydechnutí a odpočinek rtů.
- Fagot s violoncellem v oktávě nebo unisonu tvoří klasický bas, s klarinetem měkkou střední polohu.
- Péče: strojky před hrou navlhčit, skladovat v pouzdře; dřevo chránit před prudkou změnou teploty.`],
});
VY.add('ni-natrubkove', {
  princip: [`
Zkuste bzučet rty do hadice a ozve se tón. Napnete-li rty víc, přeskočíte na vyšší, ale *jen na některé*: ty z harmonické řady. Aby šly zahrát i tóny mezi nimi, musí se trubka *prodloužit*. Na trubce to dělají ventily, na trombonu snižec.

První ventil sníží o celý tón, druhý o půltón, třetí o tři půltóny. V simulaci uvidíte, kudy vzduch jde.`, `
Bez ventilů znějí jen tóny harmonické řady. Každý ventil zapojí další trubici: 2. ventil −1 půltón, 1. ventil −2, 3. ventil −3; kombinacemi až −6, čímž se zaplní kvinta mezi 2. a 3. harmonickým. Snižec trombonu dělá totéž: sedm poloh po půltónu (−0 až −6). Spojení ventilů vychází ladičsky vysoko, protože jednotlivé smyčky jsou krátké pro už prodlouženou trubici; vyrovnává se vysouváním cuků, čtvrtým ventilem nebo kompenzací. Přehled hmatů je v tabulce.`],
  trubky: [`
*Trubka* je jasná a průrazná, *křídlovka* má širší a kuželovitou trubku, proto zní měkce. *Kornet* je něco mezi. Nejběžnější je trubka in B. Dusítko zvuk promění: zkuste si poslechnout Milese Davise.`, `
Trubka má převážně válcové vrtání, kornet a křídlovka převahu kuželového; proto je jejich barva měkčí. Orchestrálně se užívá in B a in C, dále in D, Es a pikola in B/A. Dusítka (straight, cup, harmon, plunger, bucket) mění spektrum. Podrobnosti jsou v kartách.`],
  ostatni: [`
*Lesní roh* je stočený do kruhu a zní jemně; hráč má ruku v ozvučníku. *Trombon* má snižec, takže umí skutečné glissando. *Tuba* je největší a drží spodek.`, `
*Lesní roh* (nejčastěji dvojitý F/B) hraje vysoko v harmonické řadě, kde jsou tóny blízko sebe, proto je nasazení riskantní. *Trombon* (tenorový in B, tenorbasový s kvartventilem) je netransponující, klíč basový a tenorový. *Tuba* (in F, Es, C, B) je základem žesťů, má čtyři i více ventilů. Podrobnosti jsou v kartách a simulacích.`],
  aranz: [`
Žestě jsou silné: trubka snadno překryje i dva rohy. A hráči se unaví, takže po vysoké pasáži *napište pauzu*. Skutečné glissando umí trombon, ale ne mezi libovolnými tóny. Na nasazení dusítka dejte hráči pár vteřin.`, `
- Vyvážení: ve forte se jedna trubka nebo trombon vyrovná zhruba dvěma rohům.
- Vysoká poloha unavuje, po dlouhé frázi psát pauzu.
- Glissando trombonu funguje jen mezi polohami téhož harmonického.
- Na nasazení dusítka je potřeba pár vteřin.
- Big band: 4 trubky (první vede), 4 trombony (čtvrtý bývá bastrombon).
- Starší zápis rohu v basovém klíči zní o kvartu výš, nový o kvintu níž; ověřit zvyklost.
- Péče: vypustit vodu, mazat ventily a snižec, občas propláchnout.`],
});
VY.add('ni-vicehlase', {
  nastroje: [`
Tyhle nástroje umí víc tónů najednou a pohání je vzduch. U *varhan* ho dodává měch do tisíců píšťal, u *akordeonu* ho pumpuje hráč rukama a uvnitř kmitají malé kovové *jazýčky*.`, `
Skupina zahrnuje nástroje se zásobou vzduchu a řadou ozvučných těles: píšťalové (varhany) a jazýčkové (akordeon, harmonium, foukací harmonika). Varhanní rejstřík označuje délka v stopách (8′ zní v zapsané poloze, 4′ o oktávu výš, 16′ o oktávu níž). Volné (průrazné) jazýčky znějí bez ozvučné trubice. Podrobnosti jsou v kartách.`],
  dalsi: [`
Sem patří i *dudy*, *foukací harmonika* a další příbuzní. U dud drží vzduch vak, proto tón nepřestává ani při nádechu, a k melodii pořád zní jeden hluboký tón. Přehled je v tabulce.`, `
Tabulka uvádí další zástupce (harmonium, foukací harmonika, dudy a další) s popisem. Společným znakem je oddělení zdroje vzduchu od tvorby tónu; u dud stálý tlak zajišťuje vak a *bordun* zní nepřetržitě.`],
});
VY.add('ni-smyccove', {
  nastroje: [`
Žíně smyčce jsou natřené *kalafunou*, takže struna se jich chytá a zase pouští, stokrát za vteřinu. Rodina má čtyři členy: *housle*, *viola*, *violoncello*, *kontrabas*. Čím větší, tím hlubší a tím dál jsou tóny od sebe.`, `
Smyčec strunu střídavě unáší a pouští (*Helmholtzův pohyb*), vzniká plné spektrum pilovitého tvaru. Housle (g d¹ a¹ e²), viola (c g d¹ a¹) a violoncello (C G d a) se ladí v kvintách, kontrabas v kvartách (E₁ A₁ D G, zapisuje se o oktávu výš). Technika: détaché, legato, spiccato, sul ponticello, sul tasto, pizzicato, con sordino a další, viz karty.`],
  flaz: [`
*Flažolet* je jemný tón podobný flétně. Stačí se struny *jen lehce dotknout* ve správném místě, třeba v polovině, a zazní vyšší tón z harmonické řady. V notách ho poznáte podle kosočtverce.`, `
*Přirozené* flažolety: lehký dotek prázdné struny v 1/2, 1/3, 1/4 nebo 1/5 délky dá 2., 3., 4. nebo 5. harmonický. *Umělé*: ukazovák drží tón, malíček se lehce dotkne struny o kvartu výš; zní dvě oktávy nad drženým tónem. Zapisují se kosočtvercem v místě dotyku (případně kroužkem nad znějícím přirozeným flažoletem).`],
  aranz: [`
Smyčce jsou velmi univerzální, ale hlídejte tyto věci: dva tóny najednou jdou jen na *sousedních strunách*, čtyři se rozloží. Na přechod z drnkání zpátky ke smyčci dejte čas. Unisono zní dobře ve velké skupině; u dvou houslí je slyšet každá odchylka ladění.`, `
- Dvojhmaty na sousedních strunách; bezpečné jsou sexty a kvinty s prázdnou strunou, velké rozpětí v nízkých polohách hrát nelze.
- Troj- a čtyřhmaty se lámou (tóny nezní současně).
- Na změnu pizzicato/arco nechat čas.
- Unisono zní plněji než dva hlasy po dvou hráčích; divisi vyžaduje dost hráčů.
- Violoncella s kontrabasy v oktávě tvoří plný bas, samotná violoncella znějí lehčeji.
- Velký orchestr zhruba 16–14–12–10–8 (I. a II. housle, violy, violoncella, kontrabasy).
- Péče: setřít kalafunu, povolit smyčec, hlídat vlhkost vzduchu.`],
});
VY.add('ni-drnkaci', {
  harfa: [`
*Harfa* má struny jen pro bílé klávesy. Jak zahrát cis? Nohou. Sedm *pedálů* (pro každé písmeno jeden) dokáže struny přitáhnout o půltón nebo o dva. Proto harfistka nebo harfista nezahraje rychlou chromatiku, zato glissando je pro harfu typické.`, `
Pedálová (dvojzáběrová) harfa se ladí v Ces dur; sedm pedálů má tři polohy (♭, ♮, ♯) a mění vždy všechny struny téhož jména. Chromatika vyžaduje přestavení, enharmonické shody (dis = es) dovolují glissando v pentatonice, celotónové stupnici nebo zmenšeném septakordu. Hraje se čtyřmi prsty každé ruky, malíčky ne. Nastavení pedálů vyzkoušejte ve widgetu.`],
  kytary: [`
*Kytara* má šest strun laděných E A d g h e¹ a píše se o oktávu výš, než zní. *Mandolína* má struny po dvojicích a hraje se trsátkem, *banjo* má místo desky blánu, *ukulele* jen čtyři struny. Pražce zaručí, že tón vždycky ladí.`, `
Kytara (E A d g h e¹) se zapisuje v houslovém klíči o oktávu výš, než zní. Mandolína má čtyři zdvojené struny laděné jako housle, pětistrunné banjo otevřené G ladění s krátkou pátou strunou, ukulele nejčastěji g¹ c¹ e¹ a¹ (reentrantní). Při psaní akordů rozhoduje rozpětí čtyř prstů a dosažitelnost na sousedních strunách. Podrobnosti v kartách.`],
  cemb: [`
*Cembalo* vypadá jako klavír, ale struny se v něm *drnkají* brkem. Ať zmáčknete klávesu jakkoli, zní stejně silně. Proto má víc sad strun a páčky, kterými se přidávají nebo ubírají.`, `
Cembalo rozeznívá struny trnem s brkem na skokanu. Dynamiku úhoz téměř neovlivní, mění se *rejstříky* (8′, 8′, 4′, loutnový) a spojkou manuálů; výraz vytváří artikulace, agogika a zdobení. Patřilo k continuu baroka. Příbuzné nástroje jsou spinet a virginal.`],
  dalsi: [`
Drnkacích nástrojů je na světě mnoho: loutna, balalajka, citera a mnoho dalších. Tabulka vám je krátce představí.`, `
Tabulka uvádí další drnkací nástroje (loutny, citery, harfy a jejich lidové i historické podoby) se stručným popisem. Při zařazení rozhoduje, zda má nástroj krk (loutnové), nebo struny napjaté přes těleso (citerové).`],
});
VY.add('ni-uderne', {
  nastroje: [`
Tady se struna *udeří*. V *klavíru* kladívkem, které hned odskočí, u *klavichordu* kovovým plíškem, který na struně zůstane, u *cimbálu* paličkou v ruce. Klavír má přes dvě stě strun a tah o síle mnoha tun, proto potřebuje litinový rám.`, `
Úderné strunné nástroje: klavír (kladívková mechanika s vybavením a opakováním), klavichord (tangenta), cimbál (paličky). Klavír má 88 kláves (A₂–c⁵), v basu jednu až dvě, jinak tři struny na tón; pedály: pravý zvedá dusítka, levý posouvá mechaniku (una corda), prostřední sostenuto. Hlasitost určuje rychlost kladívka. Podrobnosti ukazují simulace.`],
  srov: [`
Tři klávesové nástroje se liší způsobem hry. *Klavír* umí potichu i nahlas. *Cembalo* drnká a zní vždy stejně silně. *Klavichord* je tak tichý, že se hodí jen do malé místnosti, ale tón na něm můžete i po úderu rozechvět.`, `
Tabulka srovnává způsob rozeznění, dynamiku, dobu trvání tónu, možnosti ovlivnění tónu a historické užití. Klíčový rozdíl: u klavíru se kladívko před úderem odpojí, u klavichordu zůstává tangenta ve styku se strunou (*bebung*), u cembala se struna drnká a síla úhozu hlasitost téměř nemění.`],
});
VY.add('ni-bici', {
  blana: [`
*Blanozvučné* nástroje mají napjatou blánu: bubny všech velikostí. Většina nemá určitou výšku, ale *tympány* hrají skutečné tóny a dají se pedálem přeladit. *Malý buben* drnčí díky strunám na spodní bláně.`, `
*Membranofony* se dělí na nástroje s určitou výškou (tympány, rototomy) a bez ní (malý a velký buben, tomy, konga, bonga). Kruhová blána kmitá v neharmonických módech; u tympánů kotel a místo úderu (asi čtvrtina od okraje) zvýrazní řadu blízkou harmonické. Pedálové tympány umožňují přeladění a glissando.`],
  samo: [`
Tyhle bicí *hrají melodii*: xylofon a marimba mají kameny ze dřeva, vibrafon a zvonkohra z kovu. Pod kameny visí trubky, které tón zesílí. Vibrafon má navíc motorek, díky kterému se zvuk vlní.`, `
Idiofony s určitou výškou: xylofon (zní o oktávu výš), marimba, vibrafon (pedál, otáčivé klapky), zvonkohra (o dvě oktávy výš), celesta, trubicové zvony, crotales. Kameny leží v uzlech přibližně 22 % délky od krajů; vybráním se ladí první alikvot (marimba dvě oktávy, xylofon duodecima). Hraje se dvěma až čtyřmi paličkami.`],
  samo2: [`
Činely, triangl, tam-tam, claves, maracas… nemají určitou výšku tónu, přidávají *barvu a rytmus*. Přehled je v tabulce.`, `
Idiofony bez určité výšky mají husté neharmonické spektrum: činely, tam-tam, triangl, tamburína (kombinovaná), woodblock, claves, maracas, cabasa a další, viz tabulka. Rozhoduje druh paličky, místo úderu a doznění. Gong na rozdíl od tam-tamu určitou výšku mít může.`],
  souprava: [`
*Bicí souprava* je sada bubnů a činelů pro jednoho hráče: nohy mají kopák a hi-hat, ruce zbytek. V notách má každý buben svoje místo na osnově a činely se píšou *křížkem*.`, `
Part se píše do pětilinkové osnovy s neutrálním klíčem: dole kopák, ve třetí mezeře malý buben, tomy podle výšky, křížkové hlavičky pro činely. Uspořádání se v edicích mírně liší, proto se přikládá legenda. Obvykle se píše dvojhlasně (ruce nožičkou nahoru, nohy dolů), v jazzu stačí slash notace s údery kapely. Ukázky v kapele jsou v Dílu IV.`],
  aranz: [`
Bicista má jen *dvě ruce*. Než něco napíšete, projděte si, jestli se to dá stihnout i s přechodem od nástroje k nástroji. Napište, jakou paličkou hrát a jestli má činel *doznít, nebo se ztlumit*.`, `
- Tympanista potřebuje čas na přeladění; uvést výchozí ladění.
- U činelů a tam-tamu předepsat doznění (laissez vibrer, l. v.), nebo ztlumení.
- Uvést druh paličky (měkká, tvrdá, metličky).
- Jeden hráč nezvládne marimbu, tympány i činely naráz; party rozvrhnout podle hráčů a počítat s přechody.`],
});
VY.add('ni-elektro', {
  elektricke: [`
*Elektrická kytara* má normální struny, ale jejich chvění snímá magnet a zesiluje aparát. *Hammondovy varhany* mají místo píšťal točící se kolečka, *Rhodes* malé kovové tyčky. Zvuk vzniká mechanickým pohybem, elektřina ho snímá a zesiluje.`, `
*Elektrické a elektromechanické* nástroje mají mechanický zdroj kmitů snímaný elektromagneticky nebo piezoelektricky: elektrická kytara a baskytara, Hammondovy varhany (tónová kola), Rhodes (tyčinka a rezonanční ladička), Wurlitzer (jazýčky), clavinet. Na zvuku se podílí poloha snímače, zesilovač a reproduktor (Leslie). Podrobnosti ukazují karty a simulace.`],
  elektronicke: [`
U *elektronických* nástrojů nic nekmitá, tón vyrobí obvod nebo počítač. Prvním slavným byl *theremin*, na který se hraje bez dotyku. Potom přišly *syntezátory*, *samplery* a digitální nástroje v počítači.`, `
Elektronické nástroje generují signál elektronicky: theremin, Martenotovy vlny, modulární a kompaktní syntezátory, digitální FM nástroje, samplery, virtuální nástroje; roky a autoři jsou v tabulce. Vývoj vede od analogových oscilátorů přes napěťové řízení k digitální syntéze a MIDI (1983), které oddělilo ovládání od zdroje zvuku.`],
  synth: [`
*Oscilátor* vytvoří zvuk plný vyšších tónů, *filtr* z něj část ubere a *obálka* určí, jak rychle zvuk nastoupí a odezní. *LFO* některou složku pomalu a pravidelně mění. Tomu se říká *subtraktivní* syntéza, protože zvuk vzniká ubíráním.`, `
Signálová cesta: *oscilátor* (sinus, pila, obdélník, šum) → *filtr* (odebírá část spektra, rezonance zvýrazní mezní kmitočet) → *zesilovač* řízený obálkou *ADSR* (attack, decay, sustain, release). *LFO* moduluje výšku (vibrato), hlasitost (tremolo) nebo filtr. Další způsoby: *aditivní* (skládání sinusů), *FM* (modulace kmitočtu), *samplování*, *granulární*, wavetable, fyzikální modelování. Vyzkoušejte v simulaci.`],
  efekty: [`
Efekty zvuk *přetvoří*: dozvuk (reverb) napodobí velký prostor, ozvěna (delay) ho zopakuje, zkreslení (distortion) zdrsní, wah-wah mění barvu podobně jako samohlásky. Tabulka říká, co který dělá.`, `
Efekty se dělí na časové (reverb, delay), modulační (chorus, flanger, phaser, tremolo), dynamické (kompresor, limiter, gate), filtrační (ekvalizér, wah-wah) a nelineární (overdrive, distortion, fuzz, bitcrusher), viz tabulka. Záleží na pořadí v řetězci: zkreslení za dozvukem zní jinak než před ním.`],
});
VY.add('ni-svet', {
  prehled: [`
Každá část světa má své nástroje: v Indii *sitár* a *tabla*, v Japonsku *koto* a *šakuhači*, na Jávě celé orchestry z gongů (*gamelan*), v Africe *djembe* a *kalimba*. Často se ladí úplně jinak než náš klavír, a proto mají odlišný zvuk.`, `
Tabulka řadí nástroje podle oblastí a druhu. Při poznávání je podstatné ladění a způsob hry: indická hudba užívá mikrointervaly (šruti) a bordun, gamelan ladění slendro a pelog s párovými rázy, japonská hudba proměnlivou intonaci (meri–kari), africká polyrytmiku a bzučivé přídavné prvky. Přepis do evropské osnovy je proto vždy přibližný.`],
  poslech: [`
Pusťte si ukázky a zkuste nejdřív hádat: *struna, dech, nebo úder*? Pak teprve odkud je. Ukázky jsou jen krátké; skutečnou hru si pusťte z nahrávek pod nimi.`, `
Kalimba (mbira z Keni), dudy a ocelové bubny jsou živé nahrávky, ostatní nástroje mají syntetický zvuk. Všechno je převedeno do evropského temperovaného ladění, takže skutečné ladění, ornamentika a způsob hry chybí. K porovnání slouží odkazované nahrávky hráčů.`],
});
VY.add('ni-telesa', {
  komorni: [`
Když hraje pár lidí a každý má svůj part, je to *komorní hudba*. Nejslavnější je *smyčcový kvartet*: dvoje housle, viola a violoncello. V jazzu podobně hraje *trio* nebo *kvintet*. Jména podle počtu hráčů si najdete v tabulce.`, `
Komorní obsazení je dáno jedním hráčem na hlas: smyčcové trio, kvartet, kvintet, klavírní trio, dechové kvinteto a další; jazzová combo a big band, viz tabulka. Klavírní kvintet bývá klavír se smyčcovým kvartetem. Rozhodující je samostatnost hlasů a hra bez dirigenta.`],
  orchestr: [`
Orchestr *rostl*. V baroku stačily smyčce a cembalo, u Mozarta přibyla dřeva po dvou, u Wagnera a Mahlera už hrála asi stovka hráčů. Ve 20. století skladatelé často zase ubírali a míchali neobvyklé skupiny.`, `
Vývoj obsazení po obdobích je v tabulce: barokní orchestr s continuem, klasicistní s párovými dřevy, rohy, trubkami a tympány, romantický s trombony, tubou, harfami a rozšířenými dřevy, 20. století s velkými bicími i komorními orchestry. Růst souvisí s velikostí sálů, vývojem nástrojů (ventily, Böhmova mechanika) a s nároky na barvu.`],
  ostatni: [`
Kromě symfonického orchestru existují *dechovky*, *big bandy*, *sbory*, *cimbálové muziky* a mnoho dalších souborů. Tabulka vysvětlí, kdo v nich hraje.`, `
Tabulka uvádí další tělesa (dechový orchestr, brass band, big band, cimbálová muzika, pěvecké sbory, komorní orchestr a další) s typickým obsazením. Brass band se od dechového orchestru liší tím, že nemá dřeva.`],
});
VY.add('ni-partitura', {
  poradi: [`
Partitura má pevné pořadí. Odshora: *dřeva, žestě, bicí, smyčce*. A v každé skupině jdou nástroje od vysokých k hlubokým. Takže když hledáte kontrabas, podívejte se úplně dolů.`, `
Shora dolů: pikola, flétny, hoboje, anglický roh, klarinety, basklarinet, fagoty, kontrafagot, lesní rohy, trubky, trombony, tuba, tympány, bicí, harfa, celesta a klavír, sólový nástroj a zpěv, I. a II. housle, violy, violoncella, kontrabasy. Uvnitř skupin od vyšších k hlubším; výjimkou jsou lesní rohy nad trubkami. Big band: saxofony, trubky, trombony, kytara, klavír, basa, bicí.`],
  cteni: [`
Neber to všechno naráz. Najděte *melodii*, pak *bas* a teprve potom výplň. Zjistěte, jestli jsou party napsané tak, jak znějí, nebo tak, jak je čte hráč. A u viol si zvykněte na altový klíč: prostřední linka je c¹.`, `
- Zjistit obsazení a zda je partitura transponovaná, nebo in C.
- Určit hlavní hlas a bas, potom vnitřní hlasy.
- Převést jeden akord do znějící výšky a určit harmonii.
- Altový klíč: jako houslový o septimu níž (o sekundu výš a oktávu níž), nebo od c¹ na prostřední lince.
- Harmonii ověřit podle funkcí, formu podle stavby.

Pomáhá sledovat zdvojení: totéž v různých oktávách není nový hlas.`],
  psani: [`
Než napíšete part, rozhodněte, *jak má znít*. Pak ho přepište do ladění nástroje a podívejte se, jestli neleží moc vysoko nebo hluboko. Přidejte dynamiku, obloučky a *místa na nádech*. A myslete na to, že hráč musí někdy otočit stránku.`, `
- Určit tóninu skladby ve znějící podobě.
- Transponovat melodii do ladění nástroje včetně předznamenání.
- Ověřit polohu: pohodlná, ne na okraji rozsahu.
- Doplnit dynamiku, frázování, nádechy a smyky.
- Neobvyklé značky vysvětlit v legendě.
- Zkontrolovat obraty stránek a orientační noty po dlouhé pauze.`],
  zdvoj: [`
Když dva nástroje hrají totéž, vznikne *třetí barva*. Flétna s houslemi je jiná než flétna nebo housle. Pozor na žestě, ty ostatní snadno přehluší, a na husté akordy v hloubce, kde splývají: *dole pište široko, nahoře hustě*.`, `
Účinky vybraných zdvojení jsou v tabulce. Žestě snadno překryjí dřeva a smyčce; melodii umístit výš, nebo ji svěřit výraznější barvě. Husté akordy v hluboké poloze znějí nezřetelně, pod malým c psát raději kvinty a oktávy (rozložení podle harmonické řady). Unisono barvu mísí, oktávové zdvojení ji rozjasňuje.`],
  soucasne: [`
Moderní skladatelé chtějí i zvuky, na které noty nestačí: klepání do nástroje, hru za kobylkou, šepot, shluky tónů. Vymysleli pro to nové značky. V tabulce jsou ty nejčastější; jinak platí, že je skladatel vysvětlí na začátku.`, `
Tabulka vysvětluje značky a techniky soudobé notace (klastr, mikrotóny, multifoniky, rozšířené techniky, časová notace, aleatorní úseky a další). Notace není jednotná, závazná je legenda skladby. Odlišujte zápis *výsledku* (co má znít) od zápisu *činnosti* (co má hráč udělat).`],
});
VY.add('ni-poslech', { navod: [`
Neptej se hned „co to je?“. Ptejte se postupně: *jak tón začal* (drnknutím, úderem, nebo měkce)? *Dozněl, nebo trval*? Jaká je *barva*: nosová, dutá, kovová? *Vysoko, nebo hluboko*? A slyšíte nějaký *vedlejší zvuk*, dech nebo šum smyčce? Většinou tak zbudou jen dva kandidáti.`, `
- *Nasazení*: ostré (drnknutí, úder), nebo pozvolné (smyčec, dech).
- *Průběh*: doznívá, nebo trvá; vibrato.
- *Barva*: nosová (hoboj), dutá (klarinet v hloubce), kovová (trubka), zastřená (viola, anglický roh).
- *Poloha*: hluboko, střed, vysoko (pozor na nástroje v krajní poloze, barva se mění).
- *Doprovodné zvuky*: dech, klapky, šum smyčce, tah snižce.

Ukázky jsou složené z jednotlivých tónů; plynulé spojení a frázování uslyšíte až v nahrávkách.`] });
