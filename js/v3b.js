/* Dvojí výklad – rozšíření hudebních forem (oddíly z d3-rozsireni.js) */
'use strict';
VY.add('f-stavba', {
  slozky: [`
Když skladbu rozebíráte, poslouchejte postupně jednotlivé *složky*: melodii, harmonii, rytmus, tempo, sílu, barvu nástrojů a to, jak jsou hlasy uspořádané. Forma vzniká tím, že se tyto složky opakují, mění, nebo vracejí.`, `
Hudební dílo se analyzuje podle složek (parametrů), které ŠVP dělí podle výšky (melodika, harmonie, polyfonie), času (rytmus, metrum, tempo, agogika), intenzity (dynamika), kvality (barva) a tvaru (forma). Formu vytváří vztah úseků v těchto složkách: *opakování* (stejný materiál), *obměna* (podobný), *kontrast* (nový) a *návrat*. Při rozboru je proto potřeba všímat si, které složky se mezi díly mění: střední díl třídílné formy se od krajních často liší tóninou a fakturou, i když melodie zůstává příbuzná.`],
  faktura: [`
*Faktura* je způsob, jak jsou hlasy poskládané. Buď je jeden hlas sám (*monodie*), nebo jeden vede melodii a ostatní ho doprovázejí (*homofonie*), nebo je více samostatných melodií najednou (*polyfonie*). Když hraje víc lidí tutéž melodii a každý ji trochu jinak ozdobí, je to *heterofonie*.`, `
*Faktura* (sazba) popisuje uspořádání hlasů. *Monodie* je jednohlas bez doprovodu (chorál, lidová píseň). *Heterofonie* vzniká současným provedením téže melodie s individuálními obměnami (lidová a mimoevropská hudba). *Polyfonie* spojuje rytmicky a melodicky samostatné hlasy (imitace, kánon, fuga). *Homofonie* má hlavní hlas s doprovodem, nebo akordickou sazbu se společným rytmem (chorálová, homorytmická sazba). Klasická hudba faktury střídá: homofonní téma bývá v provedení zpracováno polyfonně (fugato).`],
  nepravidelna: [`
Pravidelná perioda má 8 taktů, ale skladatelé to často poruší: něco zopakují, vloží navíc, nebo konec jedné věty zároveň začne další. Takové místo poznáte tak, že počítání po čtyřech taktech přestane sedět.

Častá je i *tematická věta*: dva takty motiv, dva takty jeho opakování a pak čtyři takty, které ho rozvinou (2 + 2 + 4).`, `
Pravidelná (kvadratická) stavba se narušuje *rozšířením* (opakováním fráze, sekvencí, vsuvkou, prodloužením kadence), *zkrácením* a *překrytím* (elizí), kdy závěrečný takt jedné věty je prvním taktem následující. Vedle periody je druhým základním typem tématu *tematická věta* (2 + 2 + 4): úvodní dvoutaktí, jeho opakování nebo sekvence a rozvíjející úsek se zkracováním motivů, zakončený kadencí. Typická je pro hlavní témata Beethovenových sonát. Při rozboru se nepravidelnosti určují vzhledem k předpokládanému pravidelnému modelu.`],
});
VY.add('f-pisnove', {
  reprizova: [`
Barokní tance mají většinou dva díly a každý se opakuje. První díl odejde z hlavní tóniny jinam (do dominanty), druhý začne tam a vrátí se domů. Proto se jí říká *reprízová dvoudílná forma*: díly se opakují (repríza = opakování).`, `
*Reprízová dvoudílná forma* (||: a :||: b :||) je základní formou barokních tanců a suitových vět. Její podstatou je tóninový plán: první díl moduluje z tóniky do dominanty (v moll do paralelní dur), druhý začíná v nové tónině, prochází dalšími příbuznými tóninami a vrací se do tóniky. Oba díly mívají podobný začátek i závěr. *Zaokrouhlená* (zaoblená) varianta vrací na konci druhého dílu úvodní nebo závěrečný materiál prvního dílu a stojí na přechodu k třídílné formě; z ní se vyvinula sonátová forma.`],
  analyza: [``, ``],
});
VY.add('f-velka', {
  dalsi: [`
Schéma A – B – A má i řada dalších skladeb: *pochod* s klidnějším triem, romantické *nokturno* s rozbouřeným středem nebo barokní *árie da capo*. Někdy se prostřední díl vrátí ještě jednou: A – B – A – B – A.`, `
Princip velké písňové formy (A – B – A s rozvinutými díly) se uplatňuje v pochodu s triem, v tanečních formách 19. století, v romantických miniaturách (nokturno, impromptu, intermezzo), v barokní árii da capo a ve scherzu. Rozšířené scherzo se dvěma trii (A – B – A – B – A, u Beethovena a Schumanna) se blíží rondu. Návrat dílu A bývá zkrácený nebo obměněný (A′) a doplněný kódou, ve které se kontrastní díl ještě připomene.`],
  tonplan: [`
Menuet je v hlavní tónině. *Trio* se od něj liší i tóninou: bývá v subdominantě, v paralelní nebo ve stejnojmenné tónině. Pak se vrátí menuet v hlavní tónině, tentokrát bez opakování.`, `
Menuet i trio jsou samy malými písňovými formami s vlastním tóninovým plánem (zpravidla modulace do dominanty v prvním dílu). Trio kontrastuje tóninou (subdominantová, paralelní, stejnojmenná) a obsazením nebo fakturou; v klasických symfoniích v něm často vystupují dechové nástroje. Návrat menuetu (Menuetto da capo) se hraje bez repetic. U scherza platí totéž, jen tempo a výraz jsou výraznější.`],
});
VY.add('f-variace', {
  cyklus: [`
Variační cyklus začíná *tématem*, které musí jít snadno zapamatovat. Pak přicházejí variace a postupně se rozhýbávají: noty se zkracují, melodie se přestěhuje do basu, jedna variace bývá v moll, jedna pomalá. Na konci je rychlé finále nebo dokonce fuga.`, `
Klasický variační cyklus graduje: první variace se drží tématu (ornamentace melodie, figurace doprovodu), další zrychlují pohyb diminucí hodnot, přesouvají melodii do jiného hlasu a mění fakturu. Kontrast přináší variace ve stejnojmenném tónorodu (*minore*, *maggiore*) a pomalá ozdobná variace (Adagio) před závěrem. Finále bývá rychlé, často v jiném metru, s rozšířenou kódou; romantické cykly končí fugou (Brahms, Händelovy variace). *Charakterové variace* 19. století mění výraz natolik, že téma zůstává jen v obrysu harmonie nebo motivu.`],
  priklady: [`
V tabulce jsou slavné variace. Zkuste si některé pustit a sledovat, co zůstává stejné: melodie, nebo jen harmonie a bas?`, `
Výběr ukazuje hlavní typy: ostinátní variace (Bachova Chaconne, Beethovenových 32 variací c moll), variace na společný bas s kánony (Goldbergovy variace), ornamentální klasické variace (Mozart), dvojité variace střídající dvě témata (Haydn, Symfonie č. 103), charakterové cykly 19. století (Diabelliho variace, Elgar) a orchestrální a koncertantní variace (Dvořák, Rachmaninov).`],
});
VY.add('f-rondo', {
  rondeau: [`
Starší francouzské *rondeau* je jednoduché: hlavní myšlenka (*refrén*) se vrací pořád stejně a mezi tím zazní pokaždé jiná epizoda (*kuplet*). Najdete ho hlavně v cembalových skladbách Couperina.`, `
*Rondeau* francouzského baroka (Couperin, Rameau) střídá neměnný *refrén* v hlavní tónině s *kuplety*, které přinášejí nový materiál nebo obměnu refrénu a pohybují se v příbuzných tóninách. Počet kupletů není pevný. Klasické rondo převzalo princip návratu, ale epizody rozvinulo, ustálilo jejich počet a tóninový plán a spojilo je převedeními.`],
  tonplan: [`
V rondu se hlavní téma vrací vždycky v *hlavní tónině*. Epizody jsou jinde: první obvykle v dominantě, druhá třeba v subdominantě nebo v moll. V sonátovém rondu se první epizoda nakonec vrátí taky, ale v hlavní tónině, jako v repríze sonáty.`, `
Tóninový plán ronda staví na stálosti refrénu v tónice a kontrastu epizod: B v dominantě (v moll v paralelní dur), C v subdominantě, ve stejnojmenné nebo paralelní tónině. *Sonátové rondo* (A – B – A – C – A – B – A) přejímá od sonátové formy tóninové vyrovnání: epizoda B zní poprvé v dominantě a podruhé v tónice, střed C bývá nahrazen provedením. Poslední A často přechází v kódu.`],
});
VY.add('f-sonata', {
  expozice: [`
Expozice má čtyři úseky: *hlavní téma* v hlavní tónině, *převedení*, které hudbu odvede jinam, *vedlejší téma* v nové tónině (bývá zpěvnější) a *závěrečnou skupinu*, která novou tóninu potvrdí. V klasicismu se celá expozice opakuje.`, `
Expozice vytváří tóninový konflikt. *Hlavní téma* stanoví tóninu a charakter, často jako perioda nebo tematická věta. *Převedení* (most) rozkládá motivy, moduluje a končí na dominantě nové tóniny, často s pauzou (mediální cezura). *Vedlejší téma* stojí v dominantové tónině (v moll v paralelní dur) a kontrastuje charakterem, není to však pravidlo: u Haydna bývá odvozeno z hlavního. *Závěrečná skupina* potvrzuje novou tóninu řadou kadencí a může mít vlastní téma. Repetice expozice upevňuje témata v paměti posluchače.`],
  provedeni: [`
V provedení se témata rozeberou na kousky a skladatel s nimi pracuje: posouvá je, převrací, střídá tóniny. Na konci provedení hudba zůstane stát na dominantě a čeká na návrat hlavního tématu.`, `
Provedení je oblast tóninové nestability a motivické práce: rozklad témat na motivy, sekvence, rychlé modulace i do vzdálených tónin, fugata, kontrapunktické spojení motivů. Může přinést nové téma (Beethoven, Eroica) nebo *falešnou reprízu* (hlavní téma v nehlavní tónině). Závěrečný úsek, *retransice*, směřuje na dominantu hlavní tóniny, často s dominantovou prodlevou, a vytváří napětí, které vyřeší nástup reprízy.`],
  odchylky: [`
Ne každá sonátová forma vypadá podle učebnice. Haydn někdy žádné opravdové druhé téma nemá, Mozart v jedné známé sonátě začne reprízu v jiné tónině, Beethoven přidá na konec dlouhou kódu. Schéma je jen výchozí bod.`, `
Sonátová forma je spíše soubor postupů než pevné schéma. Mezi časté odchylky patří monotematická expozice (Haydn), repríza začínající v subdominantě, aby repríza nemusela měnit převedení (Mozart, KV 545), rozsáhlá kóda s vlastním zpracováním (Beethoven), forma bez provedení v pomalých větách a předehrách, koncertní forma s dvojí expozicí a sólovou kadencí a expozice se třemi tóninami u Schuberta. V romantismu se forma rozšiřuje, témata se cyklicky vracejí v dalších větách a tóninové vztahy využívají terciovou příbuznost.`],
});
VY.add('f-polyfonie', {
  dalsi: [`
Kromě invence a fugy je řada dalších skladeb, ve kterých hlasy jdou samostatně nebo kde hráč volně „preluduje“: *preludium*, *toccata*, *fantazie*. Na varhanách se hodně hrají *chorální předehry* na známé chorály.`, `
Imitační *ricercar* renesance a raného baroka je předchůdcem fugy. Volné formy *preludium*, *toccata* a *fantazie* vycházejí z improvizace: preludium často zpracovává jediný figurační model, toccata střídá virtuózní a imitační úseky. *Chorální předehra* zpracovává protestantský chorál (cantus firmus v jednom hlase, zdobený chorál, fughetta). Ostinátní variace *passacaglia* a *chaconne* stojí na opakovaném basu nebo harmonii. *Dvojitá fuga* zpracovává dvě témata postupně a pak současně, *fugato* je fugový úsek uvnitř jiné formy.`],
});
VY.add('f-cykly', {
  koncert: [`
*Koncert* je souboj i rozhovor sólisty s orchestrem. V baroku se střídala malá skupina sólistů s celým orchestrem (*concerto grosso*), pak přišel koncert pro jednoho sólistu. Bývá třívětý: rychle – pomalu – rychle, a v první větě má sólista *kadenci*, kde hraje sám.`, `
*Concerto grosso* (Corelli, Händel) staví na střídání skupiny sólistů (concertino) a celého orchestru (ripieno, tutti). *Barokní sólový koncert* (Vivaldi) ustálil třívětý sled rychle – pomalu – rychle a *ritornelovou formu* krajních vět: orchestrální ritornel se v různých tóninách vrací mezi sólovými epizodami. *Klasický koncert* (Mozart) spojuje ritornelový princip se sonátovou formou: dvojitá expozice (orchestr, pak sólista), sólová kadence před závěrečným ritornelem, finále rondo. Romantický koncert zdůrazňuje virtuozitu a dramatický vztah sólisty a orchestru, věty někdy spojuje.`],
  dalsi: [`
Vedle sonáty, symfonie a suity existují lehčí cykly: *divertimento* a *serenáda* (zábavná hudba klasicismu), *symfonická suita* (výběr z baletu) nebo cykly krátkých skladeb s jedním námětem.`, `
Klasicistní zábavné cykly (divertimento, kasace, serenáda, notturno) mají volnější počet vět, často dva menuety a pochod, a byly určeny pro společenské příležitosti. Barokní suita má varianty partita a ouvertura (francouzská předehra následovaná tanci). V 19. a 20. století vznikají koncertní suity z jevištních děl, cykly miniatur spojené námětem (Schumann) a cykly symfonických básní (Smetana, Má vlast).`],
});
VY.add('f-vokalni', {
  opera: [`
Opera se skládá z *jednání* a ta z menších čísel. *Recitativ* posouvá děj, *árie* se zastaví u citů jedné postavy, v *ansámblech* zpívá víc postav najednou a *finále* jednání vyvrcholí. Na začátku bývá orchestrální *předehra*.

Druhů opery je víc: vážná, komická, s mluvenými dialogy, velkolepá francouzská a Wagnerovo hudební drama.`, `
*Číslová opera* 17.–18. století střídá uzavřená čísla (árie, ansámbly, sbory) spojená recitativy; v opeře seria dominuje árie da capo, v opeře buffa ansámbl a dějová finále (Mozart). *Singspiel* a opéra comique nahrazují recitativ mluveným dialogem. Grand opéra 19. století rozšiřuje formát o balet, sbory a výpravu. Wagnerovo *hudební drama* ruší číslovou stavbu ve prospěch průběžné hudby organizované příznačnými motivy (leitmotivy). Národní opery 19. století (Smetana, Dvořák, Glinka) spojují tyto tradice s národním námětem a lidovou intonací.`],
  mse: [`
*Mše* má pět stálých částí, které se zpívají při každé bohoslužbě: Kyrie, Gloria, Credo, Sanctus s Benedictus a Agnus Dei. *Rekviem* je mše za zemřelé: místo Glorie a Creda má sekvenci *Dies irae* (Den hněvu) a další zvláštní části.`, `
Hudební mše zhudebňuje *ordinarium*, neměnné části liturgie (Kyrie, Gloria, Credo, Sanctus s Benedictus, Agnus Dei); části *proprium* (introit, graduale, offertorium, communio) se mění podle dne a zhudebňují se méně často. *Rekviem* (missa pro defunctis) vynechává Glorii a Credo a obsahuje introit Requiem aeternam, sekvenci Dies irae, offertorium Domine Jesu Christe a communio Lux aeterna. Velká koncertní zhudebnění (Bach, Mozart, Beethoven, Verdi, Dvořák) přesahují liturgickou funkci.`],
});
VY.add('f-moderni', {
  principy: [`
Ve 20. století skladatelé vymýšleli, co skladbu drží pohromadě, když už ne tónina. Někdo opakuje jeden model a jen ho zesiluje (*Bolero*), jiný střídá krátké kontrastní bloky jako mozaiku, další nechá hudbu pomalu proměňovat (minimalismus) nebo část rozhodnutí přenechá hráčům.`, `
Ve 20. století formu nenese tonální plán, ale jiné principy: *ostinato a gradace* (Ravel), *montáž bloků* (Stravinskij, Janáček), *řada a variace* (Schönberg, Webern), *proces* s pomalou, slyšitelnou proměnou (minimalismus: Reich, Glass), *řízená aleatorika* s volnou koordinací hlasů (Lutosławski), *otevřená forma* s pořadím částí volí interpret (Stockhausen, Klavírní skladba XI), *momentová forma* ze samostatných okamžiků bez směřování a *neoklasicismus* s návratem k barokním a klasickým formám.`],
});
