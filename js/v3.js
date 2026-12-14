/* Dvojí výklad – Díl III */
'use strict';
VY.add('f-stavba', {
  motiv: [`
*Motiv* je nejkratší kousek hudby, který si zapamatujete. Vzpomeňte na začátek Beethovenovy Páté: čtyři tóny a hned víte, co to je.

Skladatel ho málokdy jen opakuje. Posune ho výš, otočí, roztáhne, zkrátí nebo z něj vezme jen rytmus. Z jednoho nápadu tak vyroste celá skladba. Zkuste si to v ukázce.`, `
*Motiv* je nejmenší výrazná hudební myšlenka obvykle v rozsahu jednoho až dvou taktů, někdy jen několika dob, s charakteristickým rytmem a melodickým obrysem. Základem stavby není jeho opakování, ale *motivická práce*: opakování, sekvence, inverze, račí postup, augmentace, diminuce, odštěpení a obměna rytmu nebo intervalů. Přehled je v tabulce. Motivická práce spojuje věty i kontrastní témata a od klasicismu je hlavním prostředkem provedení.`],
  perioda: [`
Motivy se skládají do *frází* a fráze do *vět*, zpravidla po dvou a čtyřech taktech. Dvě věty vedle sebe jsou jako rozhovor: první se *zeptá* a zastaví se napůl cesty, druhá *odpoví* a skončí doma. Dohromady je to *perioda*, obvykle osm taktů.

Zkuste si poslechnout, že se po první větě opravdu nedá skončit.`, `
*Fráze* má obvykle dva takty, *věta* čtyři. *Perioda* (8 taktů) spojuje dvě souvztažné věty:
- *předvětí* končí otevřeně, nejčastěji polovičním závěrem na dominantě,
- *závětí* uzavírá celým autentickým závěrem na tónice.

Druhy period (například souběžná a kontrastní, modulující, dvojitá) uvádí tabulka. Symetrie se rozrušuje rozšířením (vsuvkou, opakováním závěru), zkrácením nebo překrytím konce s novým začátkem. Hotovou melodickou periodu najdete v kapitole 8 Dílu I.`],
});
VY.add('f-pisnove', {
  druhy: [`
Většina písniček má dva nebo tři krátké díly. *Dvoudílná* forma je a – b: první myšlenka, pak druhá. *Třídílná* je a – b – a: první, kontrast a návrat. Návrat funguje skoro vždycky, protože poznat něco známého je příjemné.

Prostřední díl se odliší třeba jinou tóninou, rytmem nebo náladou.`, `
Díly *malých písňových forem* mají zpravidla rozsah periody (8 taktů), proto se značí malými písmeny. Rozlišuje se forma dvoudílná (a – b, s návratem závětí prvního dílu i bez něj) a třídílná (a – b – a), přehled je v tabulce.

Kontrast středního dílu zajišťuje tónina (dominantová, paralelní), rytmus, doprovod nebo charakter. Tóninový plán třídílné formy bývá T – D (nebo paralela) – T; střední díl často končí na dominantě, aby připravil návrat.`],
});
VY.add('f-velka', {
  velka: [`
*Velká písňová forma* má tři velké díly: A – B – A, ale každé písmeno je samo o sobě malou písňovou formou.

Nejznámější je *menuet*: třídobý tanec, pak klidnější *trio* a zase menuet. Trio se jmenuje podle toho, že ho původně hráli jen tři hráči. Beethoven pak menuet vyměnil za *scherzo*, stejně stavěné, ale rychlé a s prudkými akcenty.`, `
*Velká písňová forma* má schéma A – B – A, přičemž každý díl je sám malou písňovou formou (A = a – b – a, B = c – d – c). Díl B kontrastuje tóninou, charakterem i obsazením.

*Menuet* je klasický třídobý tanec mírného tempa v podobě Menuet – Trio – Menuet da capo; při da capo se hraje bez repetic. *Trio* má jméno od původního obsazení třemi nástroji. *Scherzo* (žert) nahradilo menuet v symfoniích a sonátách od Beethovena: stejné schéma, rychlé tempo, prudké akcenty, humorný nebo dramatický výraz. V 19. století se vyskytuje i jako samostatná skladba.`],
});
VY.add('f-variace', {
  druhy: [`
*Variace* jsou proměny jednoho tématu. Nejdřív zazní téma a pak se opakuje, pokaždé jinak zpracované: ozdobené, rychlejší, v moll, s jiným doprovodem. Téma přitom zůstává rozpoznatelné.

Jiný druh stojí na *basu*, který se stále opakuje, zatímco horní hlasy se mění.`, `
*Variační forma* obměňuje téma při zachování některých jeho složek. Podle toho, co zůstává, se rozlišují variace ornamentální (figurační), charakterové a ostinátní (passacaglia, chaconne) a další, viz tabulka.

Typické proměny: tónorod (dur → moll, *minore*), rytmus (tečkovaný, triolový), figurace doprovodu, melodické zdobení průchodnými a střídavými tóny, přesun melodie do jiného hlasu, nová harmonie pod touž melodií. Cyklus graduje diminucí hodnot, pomalou variací před koncem a rozšířeným závěrem.`],
});
VY.add('f-rondo', {
  druhy: [`
*Rondo* je jako písnička s refrénem: hlavní myšlenka A se pořád vrací a mezi jejími návraty jsou epizody. *A B A C A*. Díky návratům je přehledné, a proto se hodí na živý závěr cyklu.`, `
*Rondo* střídá hlavní téma (ritornel) s epizodami. Druhy podle počtu epizod a jejich vztahu k sonátové formě uvádí tabulka: malé rondo, velké rondo, *sonátové rondo* s provedením na místě střední epizody a návratem první epizody v hlavní tónině. Předchůdcem je francouzské *rondeau* s kuplety. Je častou formou posledních vět sonát, koncertů a symfonií pro živé tempo a návraty známého tématu.`],
});
VY.add('f-sonata', {
  stavba: [`
*Sonátová forma* má tři části:
- *expozice*: představí se první a druhé téma, každé v jiné tónině,
- *provedení*: témata se dělí, mění a procházejí různými tóninami,
- *repríza*: obě se vrátí, tentokrát *ve stejné tónině*, napětí mezi tóninami se vyrovná.

Někdy je před tím pomalý úvod a po tom dohra, *kóda*. Zmenšené verzi se říká *sonatina*; často se hraje při výuce klavíru.`, `
*Sonátová forma* má tři části:
- *expozice*: hlavní téma v hlavní tónině, spojka (převedení, mezivěta) s modulací, vedlejší téma v jiné tónině (v dur obvykle dominantová, v moll paralelní dur) a závěrečné téma,
- *provedení*: motivické zpracování, modulace, směřuje k dominantě,
- *repríza*: návrat témat, vedlejší nyní v hlavní tónině.

Může ji uvádět pomalý úvod a uzavírat *kóda*. Podstatou je *tóninové napětí*, které repríza vyrovná, nikoli jen kontrast dvou témat. *Sonatina* je menší a prostší, s krátkým nebo chybějícím provedením; je typická pro instruktivní literaturu (Clementi, Kuhlau).`],
});
VY.add('f-polyfonie', {
  imitace: [`
*Imitace* znamená, že jeden hlas zopakuje, co před chvílí zahrál druhý. Když to opakuje celou dobu a přesně, je to *kánon*, jako když se u táboráku zpívá dokola „Bratře Kubo“ a každá skupina začne o kousek později.`, `
*Imitace* je napodobení motivu nebo tématu v jiném hlase, přesné nebo volné, od téhož nebo jiného tónu. *Kánon* je nejpřísnější imitace: druhý hlas (risposta) opakuje celý první hlas (propostu) v časovém odstupu. Podle intervalu se rozlišuje kánon v unisonu, oktávě, kvintě a tak dál, podle zpracování v inverzi, račí, augmentaci a diminuci. Kruhový kánon se může opakovat bez konce.`],
  fuga: [`
*Fuga* má jediné téma, ale hlasů několik. Začne jediný hlas. Pak se přidá druhý se stejným tématem o kus výš nebo níž, potom třetí a první zatím pokračuje protivětou. Pak si témata hlasy předávají a na konci se nástupy často překrývají: jeden ještě neskončil a druhý už začíná.

*Invence* je menší skladba: krátký motiv ve dvou hlasech.`, `
*Invence* (J. S. Bach, 15 dvouhlasých) je imitační skladba zpracovávající krátký motiv v obou hlasech.

*Fuga* je vrcholná polyfonní forma s jedním hlavním tématem:
- *expozice*: téma v hlavní tónině (*dux*), odpověď v dominantové (*comes*), první hlas pokračuje *kontrapunktem* (protivětou); odpověď je reálná, nebo tonální,
- *mezivěty*: úseky bez úplného tématu, často modulující sekvence z jeho motivů,
- *provedení*: nástupy tématu v příbuzných tóninách, *stretta* (překrývající se nástupy), návrat do hlavní tóniny.

Další polyfonní formy: *chorální předehra* (zpracování chorálu, hlavně pro varhany), *passacaglia* a *chaconne* (ostinátní variace), *motet* (vokální polyfonie).`],
});
VY.add('f-cykly', {
  suita: [`
*Suita* je sada tanců v jedné tónině. Základ tvoří čtyři a liší se hlavně tempem: *allemande* klidná, *courante* běžící, *sarabanda* pomalá a vznešená, *gigue* rychlá a skočná. Mezi poslední dva se vkládají další, třeba menuet nebo gavota.`, `
*Barokní suita* je sled stylizovaných tanců v téže tónině, většinou v reprízové dvoudílné formě. Jádro: *allemande* (mírná, 4/4), *courante* (rychlejší, třídobá), *sarabanda* (pomalá, třídobá), *gigue* (rychlá). Mezi sarabandu a gigue se vkládají tzv. galanterie: menuet, gavota, bourrée. Suitu může uvádět preludium. Podobné cykly nesou názvy partita nebo ouvertura; v 19. a 20. století je suita také výběr z baletu nebo scénické hudby.`],
  sonata: [`
Symfonie, sonáta, koncert i kvartet mají podobný plán:
- 1. věta *rychlá* a závažná,
- 2. *pomalá*, zpěvná,
- 3. *tanec* (menuet nebo scherzo),
- 4. *rychlý konec*.

Jméno se mění podle toho, kdo hraje: sólista, kvartet, nebo celý orchestr. Koncert tu taneční větu obvykle nemá.`, `
*Klasický sonátový cyklus* (sonáta, symfonie, koncert, smyčcový kvartet) má zpravidla tři nebo čtyři věty; tempa a formy jsou v první tabulce, názvy podle obsazení ve druhé. První věta bývá v sonátové formě, pomalá ve formě písňové, variační nebo sonátové bez provedení, třetí je menuet nebo scherzo, finále rondo, sonátové rondo nebo sonátová forma. Koncert je většinou třívětý a jeho první věta zná dvojí expozici (orchestr, sólista). Romantismus cyklus propojuje společnými tématy.`],
});
VY.add('f-vokalni', {
  pisen: [`
Hlavní otázka u písně zní: má každá sloka *stejnou* hudbu, nebo *jinou*? Lidové písničky mají stejnou (*strofická* píseň). Když se hudba mění podle děje, je píseň *prokomponovaná*. A mezi tím je cesta, kdy se melodie vrací, ale trochu obměněná.`, `
*Píseň* se třídí podle vztahu hudby a textových strof: *strofická* (táž hudba pro všechny sloky), *variovaná strofická* (obměny melodie, doprovodu, tónorodu) a *prokomponovaná* (hudba sleduje děj); viz tabulka. V umělé písni (Lied) je klavír rovnocenným nositelem výrazu. Písně se sdružují do *cyklů* s jednotným námětem nebo básníkem.`],
  velke: [`
Když se sejde sólový zpěv, sbor a orchestr, vznikají velká díla. *Opera* se hraje na jevišti v kostýmech, *oratorium* se provádí bez jeviště a kostýmů a bývá na biblický námět, *kantáta* je kratší. *Mše* a *rekviem* patří k bohoslužbě.

V nich se střídá *recitativ* (zpívané mluvení, posouvá děj) a *árie* (děj se zastaví a postava vyjádří, co cítí).`, `
Větší vokální a vokálně-instrumentální formy (opera, oratorium, kantáta, mše, rekviem, pašije, melodram a další) charakterizuje tabulka. Stavebními prvky jsou *recitativ* (secco s continuem, accompagnato s orchestrem), *árie* (často da capo: A – B – A), ansámbly, sbory a orchestrální čísla. Rozhodujícími hledisky jsou scéničnost, duchovní nebo světský námět a rozsah. Opera 19. století směřuje od uzavřených čísel k průběžné stavbě.`],
});
VY.add('f-moderni', {
  romantismus: [`
Romantici chtěli hudbou vyprávět. Vymysleli *symfonickou báseň*, která bez jediného slova líčí třeba řeku od pramene k moři, a spoustu krátkých *klavírních kousků*, kde každý zachytí jednu náladu. Staré formy se přitom uvolnily: místo pravidel rozhoduje příběh nebo pocit.`, `
Romantismus uvolňuje klasické formy a zavádí *programní* hudbu (symfonická báseň, programní symfonie, koncertní předehra) a *lyrické miniatury* (nokturno, impromptu, preludium, píseň beze slov), viz tabulka. Cyklus sjednocují *příznačné motivy* a fixní idea, formu určuje proměna tématu (Liszt) a průběžná stavba. Hranice mezi díly se stírají, tóninové plány se rozšiřují o terciovou příbuznost.`],
  '20': [`
Ve 20. století skladatelé hledali nové způsoby, jak hudbu držet pohromadě. Někdo zařídil, aby zaznělo všech *dvanáct tónů* dřív, než se některý zopakuje, jiný *opakoval* krátké vzorky pořád dokola, další nechal něco na *náhodě*, skládal z *hluků* nebo z nahrávek. A jiní se vrátili ke starým formám s novým jazykem.`, `
Hudba 20. století nahrazuje tonální plán jinými organizačními principy: dodekafonie a serialismus, neoklasicismus, aleatorika, témbrová a elektronická hudba, minimalismus a další, viz tabulka. Formu může nést řada, barva, hustota, proces nebo otevřená volba interpreta. *Dodekafonie* (Schönberg) pracuje s řadou dvanácti tónů ve čtyřech podobách: základní, račí, inverze a račí inverze, každá ve dvanácti transpozicích.`],
});
