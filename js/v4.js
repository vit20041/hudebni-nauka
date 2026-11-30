/* Dvojí výklad – Díl IV (zápis tónů v akordových značkách mezinárodně, jako v celém dílu) */
'use strict';
VY.add('j-znacky', {
  system: [`
Značka akordu je zkratka. Čti ji zleva:
- velké písmeno: *od čeho* (C, Eb),
- druh: nic = dur, *mi* nebo *m* = moll, *dim* = zmenšený, *aug* nebo *+* = zvětšený,
- číslo: co se *přidává* (7, 9, 6),
- závorka: co se *změnilo* (b9, #11).

Nejdůležitější rozdíl: *7* je malá septima, *maj7* velká.`, `
Značka uvádí základní tón, druh trojzvuku, septimu, tenze a alterace. Bez doplňku jde o durový kvintakord; mi (m, –) je moll, dim (°) zmenšený, aug (+) zvětšený, sus4 a sus2 nahrazují tercii, (b5) u moll dává polozmenšený septakord (ø). Samotná 7 je vždy malá septima, velkou značí maj. Vyšší čísla (9, 11, 13) předpokládají septimu; bez ní se píše add. Varianty zápisu jsou v tabulce; používá se mezinárodní B = české h, Bb = české b.`],
  lomene: [`
Lomítko říká, co má hrát *basa*. C/E je obyčejný C dur, jen s e dole. Když ten basový tón do akordu nepatří (F/G), vznikne nová barva, *hybrid*. A když se nad sebe napíšou dva celé akordy, je to *polychord*.`, `
- *Obrat*: basový tón patří do akordu (C/E, C7/Bb); slouží plynulému basu.
- *Hybrid*: bas do horního akordu nepatří. F/G zní jako G9sus4, D/C jako lydické C. Často chybí tercie nad basem, takže je akord funkčně nejednoznačný.
- *Polychord*: dva úplné akordy nad sebou, zapisuje se vodorovnou čarou.

Při analýze rozhoduje celkový zvuk nad basem, ne jméno horního akordu.`],
});
VY.add('j-stupnice', {
  pojmy: [`
Ke každému akordu patří stupnice, která s ním dobře zní. Její tóny jsou trojí:
- *akordické*: ty jsou bezpečné,
- *tenze*: přidávají barvu, jako koření,
- *avoid*: dej si pozor, na nich se dlouho nezastavuj; leží těsně (půltón) nad tónem akordu a trou se s ním.

Přejít přes avoid rychle ale vůbec nevadí.`, `
- *Tenze* (9, 11, 13): tón přidaný nad septakord, obvykle celý tón nad akordickým tónem.
- *Alterovaná tenze* (b9, #9, #11, b13): typická pro dominantu.
- *Avoid*: tón půltón nad akordickým tónem, který ruší funkci akordu; v melodii možný jako průchod. Na dominantě půltónové tenze b9 a b13 vadit nemusí, vadí čistá kvarta proti tercii.

*Akordická stupnice* obsahuje akordické tóny, tenze a avoid; volí se podle funkce akordu v tónině, melodie a stylu. Pravidla pro avoid se mezi školami mírně liší (viz poznámka).`],
});
VY.add('j-diatonika', {
  funkce: [`
V tónině je sedm akordů, ale jen tři *rodiny*: klidná (I, III, VI), odcházející (IV, II) a napjatá (V, VII). Akordy z jedné rodiny se můžou *střídat*, protože mají většinu tónů společnou. Místo Cmaj7 zkus Emi7 nebo Ami7 a melodie bude pořád sedět.`, `
Akordy se společnými tóny se zastupují: *tónika* I, III, VI; *subdominanta* IV, II; *dominanta* V, VII. Zástupce má s hlavním akordem společné charakteristické (vodicí) tóny; tónické akordy neobsahují IV. stupeň, subdominantní ano a dominantní obsahují tritón IV–VII. Funkční mollová tónina kombinuje aiolskou a harmonickou moll (typické akordy jsou v rámečku), tónická moll může být i melodická (mi6, mi(maj7)).`],
});
VY.add('j-dominanta', {
  stupnice: [`
Dominanta snese skoro všechno, protože je napjatá tak jako tak. Když hraješ klidně, vezmi *mixolydickou*. Když chceš víc napětí, *alterovanou* nebo *půltón–celý tón*. Tabulka ti řekne, která se kam hodí; pusť si je a vybírej uchem.`, `
Na dominantním septakordu se uplatňují stupnice podle cíle a tenzí: mixolydická (9, 13), lydická b7 (9, #11, 13; subV7 a nedominantní dominanty), mixolydická b13 (9, b13), mixolydická b9 b13 (do moll), alterovaná (b9, #9, #11/b5, b13), půltón–celý tón (b9, #9, #11, 13), celotónová (9, #11, #5) a dórská b2 (nad sus4 s b9). Jde o obvyklý výběr osmi možností uvedený v tabulce; osnova školy jejich výčet neuvádí a pedagog může mít jiný.`],
  subv: [`
G7 obsahuje tóny *h* a *f* a právě ty vytvářejí napětí. Jenže stejné dva tóny má i *Db7*. Proto můžeš místo G7 zahrát Db7 a pořád to půjde do C. Bas navíc klouže po půltónech: D – Db – C. Tomu se říká *tritónová substituce*.`, `
G7 a Db7 sdílejí tritón: h–f v G7 = ces–f v Db7 (tercie a septima si vymění úlohu). Dominanta proto může být nahrazena dominantou o tritón vzdálenou, která se rozvádí o půltón dolů: IImi7 – *subV7* – Imaj7. Na subV7 se hraje *lydická b7* (9, #11, 13); #11 subV je základním tónem původní dominanty. Totožnost s alterovanou dominantou: alterovaná stupnice od G má stejné tóny jako lydická b7 od Db.`],
});
VY.add('j-251', {
  jadro: [`
*II–V–I* je nejčastější jazzový postup: příprava, napětí, domov. V C dur Dmi7 – G7 – Cmaj7.

Všimni si, jak málo se hýbe: septima prvního akordu sklouzne o půltón a stane se tercií dalšího, tercie zůstane a stane se septimou. Když hraješ jen tyhle tóny, harmonie je slyšet i bez basu.`, `
*Dominantní jádro* IImi7 – V7 míří do dur, IImi7(b5) – V7(b9) do moll. Vodicí tóny: septima IImi7 klesá o půltón do tercie V7, tercie IImi7 zůstává jako septima V7; při rozvodu do I se týž pohyb opakuje v druhém hlase. Řetěz vodicích tónů (guide tone line) je základem doprovodu i improvizace. Jádro se zpravidla umisťuje tak, že II stojí na těžším místě než V.`],
  mimo: [`
Každý akord si může říct o *vlastní dominantu*. Chceš zdůraznit Ami7? Dej před něj E7. A před E7 ještě Bmi7(b5), ať je z toho malé II–V. Na chvilku se zatváříš, že jsi v jiné tónině, a hned se vrátíš.

Dominanty se dají i řetězit, jedna spadne do druhé.`, `
Pět *mimotonálních dominant* míří do dočasných tónik: V7/II, V7/III, V7/IV, V7/V, V7/VI. Před každou může stát střídavá dominanta, tedy příslušná II (IImi7 nebo IImi7(b5) podle druhu cíle), a každou lze nahradit subV7/x. Dominanty se mohou řetězit (V7/III – V7/VI – V7/II – V7/V). VII. stupeň cílem nebývá, protože je zmenšený. Stupnice se volí podle druhu cíle: do mollového cíle obvykle s b9 a b13.`],
  zm: [`
*Zmenšený septakord* je lepidlo mezi akordy. Když jdeš z C do Dmi, vsuň mezi ně C#dim a bas půjde po půltónech. Nebo ho použij jen jako vychýlení: Cmaj7 – Cdim – Cmaj7 a jsi zpátky.`, `
- *Průchodný* spojuje sousední stupně: I – #Idim7 – IImi7 (zastupuje V7(b9)/II), sestupně IIImi7 – bIIIdim7 – IImi7.
- *Střídavý (pomocný)* se vrací na tentýž základní tón: Imaj7 – Idim7 – Imaj7.
- *#IVdim7* vede ze IV do I s kvintou v basu.

Vzestupné průchodné zmenšené akordy mají dominantní funkci (chybějící základní tón je velkou tercii pod jejich basem), sestupné bIIIdim7 dominantní funkci nemá. Vhodná je stupnice celý tón–půltón.`],
});
VY.add('j-vypujcky', {
  sd: [`
V durové písničce si můžeš půjčit akord z moll. Nejčastěji *subdominantu*: místo F zahraj Fmi. Ozve se to známé bodnutí u srdce. Příbuzné akordy, třeba Bb7 nebo Abmaj7, dělají totéž s jinou barvou.`, `
*Mollová subdominanta* (subdominant minor) přejímá do dur akordy obsahující sníženou sextu tóniny (bVI. stupeň, v C dur as): IVmi6, IVmi7, IImi7(b5), bVII7, bVImaj7, bIImaj7 a další, viz tabulka. Do tóniky se rozvádějí přímo (plagálně) nebo přes dominantu. Akord *bVII7* s rozvodem do I se označuje jako backdoor.`],
  t: [`
Půjčit si můžeš i *tóniku*: skladba v dur na okamžik zazní v moll. Obecně se tomu říká *modální záměna*: domov zůstává stejný, jen si vezmeš akord z jiné „verze“ téže tóniny.`, `
Z *mollové tóniky* se používají Imi6, Imi7, Imi(maj7), bIIImaj7 a bIIImaj7(#5). *Modální záměna* (modal interchange) je obecně výpůjčka akordu z jiného modu se stejnou tónikou: kromě aiolského a harmonické moll i z dórského, frygického, mixolydického či lydického. Akord si ponechává svůj stupeň, stupnice se volí podle modu, z něhož pochází.`],
  reharm: [`
*Reharmonizace* znamená nechat melodii, ale vyměnit pod ní akordy. Nejjednodušší výměny: zástupce z téže rodiny, tritónová substituce, vložené II–V. Jediná podmínka je, aby nový akord s melodií *ladil*. Zkus to na něčem, co znáš nazpaměť.`, `
*Reharmonizace* mění harmonii při zachování melodie. Prostředky: diatonická substituce, rozšíření dominanty o II, tritónová substituce, mimotonální dominanty, průchodné zmenšené akordy, výpůjčky z moll, změna basu (prodleva, stupňovitý bas), viz tabulka. Melodický tón má být v novém akordu akordický nebo tenzí, ne avoid; posuzuje se i harmonický rytmus a logika basu.`],
});
VY.add('j-blues', {
  blues: [`
*Blues* má dvanáct taktů a tři řádky: první řádek, skoro tentýž ještě jednou a pointa. Akordy jsou tři: na I, IV a V. Všechny mají malou septimu, a přesto nechtějí nikam; je to prostě zvuk blues.

Nad tím vším se dá hrát jedna stupnice a pořád to sedí.`, `
*Dvanáctitaktové blues* má tři čtyřtaktí (text obvykle a – a – b): 1–4 tónika (často s rychlou IV ve 2. taktu), 5–6 IV, 7–8 I, 9–10 V a IV (v jazzu IImi7 – V7), 11–12 I s turnaroundem. Dominantní septakordy na I a IV nemají dominantní funkci, jsou barvou. Melodiku určuje bluesová stupnice a *blue notes* (nízká tercie, kvinta, septima) v napětí proti durové tercii. Jazzové varianty vkládají II–V a mimotonální dominanty, mollové blues má mollové I a IV.`],
  jazz: [`
Jazzové skladby (*standardy*) mívají 32 taktů. Nejčastěji *A A B A*: dvakrát totéž, pak jiný *můstek* (B) a návrat. Jiné jsou *A B A C*. Kapela zahraje melodii, pak nad stejnými akordy *improvizuje* a na konci melodii zopakuje.`, `
Nejčastější je 32taktová forma *AABA* (můstek B zpravidla v jiné tónině) a *ABAC*; specifická je forma *rhythm changes* podle I Got Rhythm a dvanáctitaktové blues, viz tabulka. Provedení: téma (head) – sóla (chorusy) – případně čtyřtaktí (trading fours) – téma. Ve formě se rozlišuje *chorus* jako jeden průchod harmonickým schématem; mimo něj stojí intro, interlude, coda a tag.`],
  pop: [`
Popová písnička střídá *sloku* (vypráví), *refrén* (to, co si pamatuješ) a občas *bridge* (něco jiného před koncem). Často jí stačí čtyři akordy dokola, třeba I – V – vi – IV. Není to lenost: opakování nechá vyniknout zpěv a rytmus.`, `
Části písně a jejich úlohu (intro, sloka, pre-chorus, refrén, bridge, outro) uvádí tabulka. Harmonicky převládají krátké smyčky (*loopy*): I–V–vi–IV a její rotace, I–vi–IV–V, vi–IV–I–V, i–bVII–bVI, mixolydické I–bVII–IV. Tónika bývá nejednoznačná (dur nebo paralelní moll), úlohu dominanty přebírá IV nebo bVII. Formu určuje spíš hustota aranžmá a melodie než změna harmonie.`],
});
VY.add('j-modalni', {
  mody: [`
V *modální* hudbě akordy nikam neutíkají. Místo příběhu je tu *nálada*: zůstaneš dlouho na jednom akordu a vychutnáváš barvu stupnice. Každý modus má jeden tón, který ho prozradí; dórský třeba velkou sextu. Právě ten tón hraj, jinak nikdo nepozná, že to není obyčejná moll.`, `
Mody od nejjasnějšího po nejtemnější: lydický – (jónský) – mixolydický – dórský – aiolský – frygický. Modalitu určuje *charakteristický tón*; *kadenční akord* ho obsahuje a nahrazuje dominantu (dórský: IImi7 nebo IV7; frygický: bIImaj7; lydický: II; mixolydický: bVIImaj7 nebo Vmi7), viz tabulka. Vyhýbáme se tritónovému postupu V7–I paralelní durové tóniny, který by modus zrušil.`],
  nefunkcni: [`
Některé skladby opouštějí staré dobré „chci domů“. John *Coltrane* v Giant Steps skáče mezi tóninami vzdálenými o velkou tercii, rychle a pravidelně. Jinde se akordy řadí prostě proto, že dobře zní jejich bas nebo melodie. Tomu se říká *nefunkční* harmonie.`, `
*Postupné (extended) dominanty* tvoří řetěz dominant po kvintách dolů bez mezitónik. *Coltrane changes* dělí oktávu po velkých terciích: tonální centra C – Ab – E spojují jejich dominanty (C – Eb7 – Ab – B7 – E – G7 – C). *Nefunkční harmonie* řadí akordy podle basové linie, melodie, konstantní struktury (paralelní akordy stejného druhu) nebo symetrie, nikoli podle funkcí; typická je pro jazz od 60. let (Shorter, Hancock).`],
});
VY.add('j-voicing', {
  dropy: [`
*Voicing* je způsob, jak tóny akordu rozložíš. Když je namačkáš k sobě, je to *těsná* sazba. Když druhý hlas shora spustíš o oktávu níž, vznikne *drop 2*: zní otevřeněji a líp se hraje třeba na kytaru. Čím víc hlasů spustíš, tím širší zvuk.`, `
- *Těsná (close)*: všechny hlasy v rozsahu oktávy.
- *Drop 2 / drop 3*: druhý / třetí hlas shora o oktávu níž.
- *Drop 2+4*: druhý a čtvrtý hlas shora o oktávu níž.
- *Double lead*: melodie zdvojená o oktávu níž.

Užívají se v blokové harmonizaci (saxofonová sekce, kytara, klavír). V hluboké poloze platí dolní hranice intervalů; malé intervaly pod malou oktávou splývají.`],
  klavir: [`
Na klavír v kapele nemusíš hrát základní tón, ten má basa. Stačí *tercie a septima*, ty řeknou, jaký to je akord, a k nim jedna dvě *tenze* pro barvu. Levá ruka se pak skoro nehýbe, jen se prsty posunou o půltón.`, `
Typy klavírních voicingů (shell, rootless A a B, kvartové, vrchní struktury, spread a další) uvádí tabulka. *Rootless* voicingy vynechávají základní tón; podoba A začíná tercií, podoba B septimou a ve sledu II–V–I se střídají, takže hlasy postupují krokem. *Kvartové* voicingy se hodí pro modální hudbu. Poloha: spodní hlas zhruba mezi d a c¹.`],
  shell: [`
*Shell voicing* je kostra akordu o třech tónech: bas, tercie a septima. Jsou dvě podoby: buď je nahoře septima, nebo tercie.

Trik: když bas jde po kvintách, podoby se *střídají* a horní tóny se skoro nehnou. Septima klesne o krok a je z ní tercie dalšího akordu. Až se dostaneš moc nízko nebo vysoko, na konci fráze přeskoč.`, `
*Shell voicing* má tři hlasy: základní tón v basu a nad ním tercii a septimu v podobě *1–3–7* (septima nahoře), nebo *1–7–3* (tercie nahoře jako decima). Při postupu basu o kvartu nebo kvintu se podoby střídají.
- *Bas*: základní tóny; smí skákat, v klesající sekvenci střídá směr.
- *První akord*: zvolit soprán (decimu, nebo septimu) a doplnit střední hlas.
- *Další akordy*: společný tón leží, druhý hlas nejkratší cestou; septima klesá do tercie, tercie se stává septimou.
- *Rozsah*: soprán nejvýš h¹; dole nejníž A – c – g pro 1–3–7 a E – d – g pro 1–7–3.
- Na hranici rozsahu změnit podobu nebo přesunout všechny hlasy, nejlépe na konci fráze, obvykle po čtyřech taktech.
- U akordu bez septimy (X6) místo ní sexta.`],
  ust: [`
Zvuk „velkých jazzmanů“ se dá podvést: levou rukou hraj tercii a septimu dominanty, pravou úplně obyčejný *durový akord odjinud*. Nad C7 třeba D dur nebo Ab dur. Vyjdou z toho samy všechny ty barevné tenze.`, `
*Vrchní struktura* (upper structure triad) je trojzvuk nad tercií a septimou dominanty, který obsahuje aspoň jednu tenzi. Nad C7 například D (9, #11, 13), Eb (#9), Gb (b9, #11), Ab (#9, b13), A (b9, 13); úplný přehled je v tabulce. Volba odpovídá stupnici: D lydické b7, Gb a A zmenšené půltón–celý tón, Ab alterované. Melodie bývá nejvyšším tónem trojzvuku.`],
  approach: [`
Když harmonizuješ melodii ve více hlasech, důležité tóny dostanou svůj akord. Ale co s rychlými tónky mezi nimi? Těm se říká *approach*: postačí, když celý akord *sklouzne* o krok nebo půltón do cíle. Posluchač slyší hladký pohyb.`, `
Při vícehlasé harmonizaci (blokově, v sekci) dostávají akordické tóny a tenze voicing znějícího akordu. *Přístupové tóny* (approach notes) jsou krátké a harmonizují se vzhledem k cíli: chromatický, diatonický, dominantní, zmenšený a paralelní přístup, viz tabulka. Cílový tón má být delší nebo na těžším místě; všechny hlasy mají pokud možno postoupit, opakovaný tón v hlase oslabuje pohyb.`],
});
VY.add('j-groove-kap', {
  groove: [`
*Groove* je to, co ti pohne nohou. Ve *swingu* nejsou osminy stejné: první je delší, druhá kratší, jako když poskakuješ. V rocku a bosse jsou *rovné*. *Backbeat* je rána na druhou a čtvrtou dobu, na kterou se tleská.`, `
Vzorky jsou zjednodušené základní podoby. *Swingové osminy* jsou přibližně triolové (dlouhá – krátká), poměr se s tempem vyrovnává; *rovné* (straight) jsou stejně dlouhé. *Backbeat* je přízvuk na 2. a 4. době. Latinské styly řídí *clave* (2–3, nebo 3–2) a jednotlivé nástroje mají pevné vzorky. Skutečný groove vytváří mikročasování (laid back, on top) a souhra basy s bicími.`],
  pojmy: [`
Muzikanti mají na rytmus vlastní slovník: *feel* je celkový pocit, *laid back* hraní o chlup za dobou, *break* krátké ticho kapely. Nemusíš se je učit nazpaměť, spíš si je spoj s nahrávkou.`, `
Tabulka shrnuje pojmy z oblasti metra, mikročasování a aranžmá (feel, time, pocket, ghost notes, polyrytmus, half time a double time, break, stop time a další). Při rozboru je důležité rozlišit změnu *pulzu* a změnu *dojmu z pulzu*: u half-time feelu se tempo a délka formy nemění, mění se jen umístění backbeatu.`],
});
VY.add('j-improvizace', {
  kapela: [`
Pusť si kapelu, zvol pomalé tempo a hraj. Nemusíš hrát hodně: dva dobře umístěné tóny jsou lepší než řada náhodných. Zkus nejdřív rytmus na jediném tónu, pak přidávej.`, `
Doprovod je určený k cvičení nad konkrétním harmonickým schématem. Doporučený postup: základní tóny, vodicí tóny (tercie, septima), rozložené akordy v osminách, akordické stupnice, vlastní fráze s pomlkami. Sleduj formu (kde začíná chorus) a rozvody na těžkých dobách; tempo zvyšuj až po bezpečném zvládnutí.`],
  material: [`
Z čeho se dá stavět sólo? Z *tónů akordu* (bezpečné), ze *stupnice* (spojuje), z *blues* (výraz) a z *přístupových tónků*, které cíl obtočí shora i zdola. A hlavně z *motivu*: zahraj nápad, zopakuj ho, pozměň. Tak vznikne příběh.`, `
Melodický materiál (akordické tóny, guide tones, akordické a bebopové stupnice, pentatoniky, bluesová stupnice, chromatické přístupy a enclosures, vrchní struktury, sekvenční vzorky) a jeho použití uvádí tabulka. Bebopové stupnice přidávají průchodný tón, aby akordické tóny padaly na doby. Soudržnost sóla zajišťuje motivická práce, frázování a směřování k cílovým tónům, ne množství materiálu.`],
});
VY.add('j-dejiny', {
  jazz: [`
Jazz vznikl v Americe z blues, černošských písní, pochodů a ragtimu. Začal v *New Orleans* jako společná improvizace, ve třicátých letech rozhýbal sály *swing*, ve čtyřicátých ho *bebop* proměnil v rychlé umění pro posluchače. Pak přišel *cool*, *hard bop*, *modální* jazz, *free* a s elektřinou *fusion*. Každý směr tak trochu odpovídal na ten předchozí.`, `
Vývoj po stylových obdobích s osobnostmi a znaky je v tabulce: kořeny (blues, spirituál, ragtime), New Orleans a chicagský jazz, swing a big bandy, bebop, cool, hard bop, modální jazz, free jazz, fusion a pluralita od 80. let. Sleduje se proměna role rytmické sekce, poměru aranžmá a improvizace a harmonického jazyka: od kolektivní improvizace přes sólo nad změnami akordů k modální a volné hře. Období se překrývají a data jsou orientační.`],
  pop: [`
Populární hudba vyrostla z podobných kořenů jako jazz. *Rhythm and blues* a *country* daly *rock’n’roll*, z něj vyrostl rock v mnoha podobách, vedle toho *soul*, *funk*, *disco*, *reggae*, *hip hop* a elektronika. Styly se neustále míchají; tabulka ti pomůže se v nich vyznat.`, `
Tabulka řadí hlavní styly populární hudby podle období. Dvě vývojové linie, afroamerická (blues, gospel, R&B, soul, funk, hip hop) a country/folková, se spojují v rock’n’rollu a dále diferencují (beat, psychedelie, hard rock, art rock, punk, new wave, metal, elektronická taneční hudba). Podstatný je vliv technologie: elektrická kytara, vícestopý záznam, syntezátor, sampler, digitální produkce.`],
  cz: [`
U nás začal jazz mezi válkami: *Jaroslav Ježek* psal pro Osvobozené divadlo písničky, které zná každý dodnes. Po válce přišly big bandy, v šedesátých letech divadla malých forem jako *Semafor* a bigbít, pak undergroundové a folkové proudy. Jména a zařazení jsou v tabulce.`, `
Česká scéna v tabulce sleduje jazz (Ježek a Osvobozené divadlo, swingové orchestry, moderní jazz 60. let) a populární hudbu (divadla malých forem, big beat, jazzrock, folk, alternativa, popové proudy). Vývoj ovlivňovaly politické podmínky: omezení jazzu za okupace a po roce 1948, uvolnění 60. let, normalizace, zásahy proti jazzové sekci a undergroundu, otevření po roce 1989.`],
});
