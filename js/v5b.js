/* Dvojí výklad – rozšíření Intonace, rytmu a sluchové analýzy (oddíly z d5-rozsireni.js) */
'use strict';
VY.add('s-rytmus', {
  slabiky: [`
Rytmus se snáz čte a pamatuje, když ho *vyslovujete*. Každá doba má svou slabiku a dělení doby další slabiky. Rytmus pak nejdřív řeknete, potom vytleskáte.

Kterou soustavu slabik použijete, je jedno. Hlavní je používat stále tutéž.`, `
Kodályova soustava (ta, ti-ti, ti-ri-ti-ri) pojmenovává rytmické hodnoty a je rozšířená v hudební výchově. Soustava *takadimi* (ta, ta di, ta ka di mi; triola ta ki da) pojmenovává polohu v době: *ta* je vždy začátek doby, *di* její polovina. Stejná slabika tak znamená stejné místo v době bez ohledu na zápis, což se hodí u synkop a nepravidelných taktů. Počítání čísly (1 a 2 a) je nejbližší dirigentské a ansámblové praxi.`],
  nepravidelne: [`
Nepravidelné dělení znamená, že se doba rozdělí jinak, než dovoluje takt. Nejčastější je *triola*: tři noty místo dvou. V taktu 6/8 je to naopak: *duola* jsou dvě noty místo tří.

Při ťukání si držte doby a nepravidelné noty rozložte rovnoměrně mezi ně.`, `
Obecně platí: útvar se zapisuje číslem nad trámcem a hodnotami nejbližšími skutečné délce (kvintola na čtvrťovou dobu v šestnáctinách). V dobách dělených na dvě se objevuje triola, kvintola, sextola a septola, v dobách tečkovaných duola a kvartola. Sextolu odlište od dvou triol: sextola má jeden přízvuk na začátku, dvě trioly přízvuk na začátku každé. *Dvě tečky* prodlužují notu o polovinu a čtvrtinu, dvakrát tečkovaná čtvrťová má tedy 7/16 celé noty a obvykle ji doplňuje šestnáctina do celé doby.`],
  polyrytmus: [`
Polyrytmus jsou dvě různá dělení zároveň, třeba tři údery v jedné ruce proti dvěma ve druhé. Nejprve ho ťukejte pomalu podle společné mřížky: u 3 : 2 počítejte šest dílů. Jedna ruka hraje na 1, 3, 5, druhá na 1 a 4.

Až to jde, mřížku přestaňte počítat a vnímejte oba hlasy jako jeden rytmický vzorec.`, `
Společná mřížka je nejmenší společný násobek obou dělení: 3 : 2 → 6, 4 : 3 → 12, 5 : 4 → 20. Z výsledného vzorce je vidět, kdy hlasy zazní současně a kdy samostatně: u 3 : 2 vznikne rytmus čtvrťová, osmina, osmina, čtvrťová v mřížce šesti (1, 3, 4, 5). Polyrytmus 3 : 2 je základem hemioly i afrických a latinskoamerických rytmických vzorců; v jazzu se objevuje jako přetížení 3 proti 4 (fráze ve čtvrťových triolách nebo skupiny po třech osminách proti taktu 4/4).`],
  flexibilita: [`
Udržet tempo znamená počítat doby i tam, kde nic nezní. Při pomlkách a dlouhých notách se tempo rozjíždí nejčastěji.

V kánonu ostatní zpívají jinou část melodie než vy. Nenechte se jimi strhnout a držte se svého hlasu.`, `
Rytmická flexibilita podle ŠVP znamená tři dovednosti: udržet stálé metrum, udržet vlastní linku proti jiným (rytmický i melodicko-rytmický kánon) a vybrat z vícehlasu jednu linku k zápisu. U třetí pomáhá barva nástroje a poloha; linku si nejdřív zazpívejte nebo vyťukejte sám a teprve potom ji zapisujte. U kánonu je dobré cvičit nejdřív s nahrávkou nebo metronomem, kde druhý hlas nastupuje přesně.`],
});
VY.add('s-diktat', {
  stupne: [`
Každý tón v tónině má svou roli. *Tónika* (I) je cíl, *dominanta* (V) a tercie (III) jsou opěrné tóny. Ostatní tóny chtějí někam pokračovat: VII. stupeň nahoru k tónice, IV. stupeň dolů ke III.

Když v diktátu poznáte, který stupeň slyšíte, nemusíte počítat intervaly.`, `
Tah stupňů vychází z kvintakordu tóniky: tóny I, III a V jsou klidové, ostatní k nim tíhnou nejbližší cestou. Nejsilnější je tah půltónových kroků (VII–I, IV–III v dur, VI–V v moll). Sluchová práce se stupni se v praxi opírá o relativní solmizaci nebo o čísla stupňů; obojí převádí melodii do vztahů v tónině a chyba v jednom tónu se nepřenáší dál, jak se to stává při počítání intervalů.`],
  'mody-mel': [`
Modální stupnice poznáte podle jednoho *charakteristického tónu*. Dórská zní jako moll s velkou sextou, lydická jako dur se zvětšenou kvartou.

Zeptejte se nejdřív, jestli melodie zní spíš durově, nebo mollově. Potom hledejte tón, který se od dur nebo moll liší.`, `
Charakteristický tón odlišuje mod od nejbližší durové nebo mollové stupnice: dórská (VI. velká), frygická (II. malá), lydická (IV. zvětšená), mixolydická (VII. malá), lokrická (II. malá a V. zmenšená). Pentatonika nemá půltóny, a proto nemá ani citlivý tón a melodie nemá jasný tah k tónice. Bluesová stupnice přidává k mollové pentatonice zmenšenou kvintu; v praxi se blue notes intonují i mezi temperovanými tóny. Celotónová stupnice nemá čistou kvintu ani půltóny, a nemá tedy tóniku.`],
  dvojhlas: [`
Ve dvojhlasu sledujte, jak se hlasy k sobě pohybují. Když jdou spolu v terciích, zní skoro jako jeden hlas. Když jdou proti sobě, snadno je od sebe odlišíte.

Nejdřív zapište hlas, který slyšíte lépe, obvykle horní. Druhý potom dopište podle intervalů mezi hlasy.`, `
Rozlišujeme pohyb rovný (paralelní, se stejným intervalem), souběžný (stejný směr, různý interval), protipohyb a boční pohyb. Paralelní tercie a sexty jsou v tonální hudbě běžné a zní splývavě; paralelní kvinty a oktávy se v klasické sazbě nepoužívají, v populární hudbě a ve středověkém organu ano. Při zápisu pomáhá určovat intervaly na těžkých dobách (bývají konsonantní) a mezi nimi sledovat jen směr pohybu.`],
  chyby: [`
Chyby v diktátu se opakují. Nejčastější je, že celá melodie je posunutá o stupeň, protože první tón byl zapsaný špatně.

Na konci diktátu vždy zkontrolujte začátek proti tónice, oktávy po skocích a součet hodnot v taktech.`, `
Chyby se dají rozdělit na systematické (posun o stupeň, špatná oktáva, chybějící předznamenání) a jednotlivé (záměna sousedních intervalů, chybná délka). Systematická chyba poškodí celý zbytek diktátu, proto je dobré mít kontrolní body: první tón, tóny na těžkých dobách, závěrečný tón. U chromatiky pomáhá určit, ke kterému tónu chromatický tón vede: zvýšený tón vede nahoru, snížený dolů, a podle toho se píše křížek nebo béčko.`],
});
VY.add('s-harmonie', {
  bas: [`
V harmonickém diktátu poslouchejte nejdřív *bas*. Je nejnižší a nejsnáz se zpívá. Když víte, kam bas jde, většinou víte i akord.

Bas skáče hlavně mezi hlavními funkcemi, krokem jde do sousedních akordů a do obratů.`, `
Skok kvarty nahoru nebo kvinty dolů v basu je typický pro kvintový vztah akordů (V–I, II–V, I–IV). Krokový pohyb basu signalizuje sousední stupně (IV–V, V–VI) nebo obraty (I–V6–I, V4/3 mezi I a I6). Stojící bas pod změnou akordu bývá K⁶₄ před dominantou nebo prodleva. Po basu je dobré poslouchat soprán, protože krajní hlasy spolu určují většinu harmonické informace.`],
  modulace: [`
Při modulaci se objeví tón, který do výchozí tóniny nepatří. Podle něj poznáte, kam modulace vede. Do dominanty přibude křížek, do subdominanty béčko.

Do paralelní moll vede citlivý tón, například v C dur gis vedoucí k a.`, `
Diatonická modulace postupuje přes společný akord (pivot), který patří oběma tóninám, a novou tóninu potvrdí kadence s dominantou. Sluchově je rozhodující nový citlivý tón: do dominanty zvýšený IV. stupeň, do subdominanty snížený VII. (septima tónického akordu jako V7 nové tóniny), do paralelní moll zvýšený V. stupeň. Krátké vybočení s jednou vedlejší dominantou modulace není, novou tóninu musí potvrdit kadence.`],
  chromatika: [`
Chromatický postup je řada půltónů. Často se skrývá v basu nebo v jednom hlasu uvnitř akordů, zatímco ostatní tóny zůstávají.

Poslouchejte, který hlas se pohybuje, a zda jde nahoru, nebo dolů.`, `
Lamentový bas (chromaticky sestupný kvartový postup od tóniky k dominantě) je typický pro barokní nářky a passacaglie. Chromatická linka uvnitř akordu (C – C(#5) – C6 – C7) a line cliché v moll jsou běžné v písňové a jazzové harmonii. Chromatické tóny lze rozdělit na alterace stupňů (vedlejší dominanty, citlivé tóny) a průchodné tóny bez harmonické funkce. ŠVP požaduje rozpoznat chromatiku v jedno- až čtyřhlase; nejprve je proto dobré ji najít a teprve potom určit, k čemu směřuje.`],
  'jazz-sluch': [`
Jazzové postupy se nejsnáz poznají podle basu. II – V – I má bas po kvartách nahoru. Když místo dominanty přijde *tritonová substituce*, bas jde chromaticky dolů.

Poslouchejte také druh akordů: mollový septakord, dominanta a velký septakord dávají II – V – I.`, `
Doškální postupy (II–V–I, I–VI–II–V) mají bas v kvintovém kruhu; mimotonální postupy přidávají vedlejší dominanty, řetězy dominant, subV a zmenšené průchodné akordy. SubV7 má s V7 společný tritón, proto zní podobně, liší se basem (půltón nad cílem místo kvinty). Zmenšený průchodný akord (I – #Idim7 – IImi7) se pozná podle chromaticky stoupajícího basu a typického zvuku zmenšeného septakordu.`],
});
VY.add('s-akordy', {
  'kvinta-sluch': [`
Kvintakordy jsou čtyři. Durový a mollový jsou klidné, zmenšený a zvětšený napjaté. Zmenšený zní stísněně, zvětšený nejasně.

Nejdřív určete, jestli je akord klidný, nebo napjatý. Potom rozhodujte mezi dvěma možnostmi.`, `
Dur a moll se liší jen tercií, zmenšený a zvětšený navíc kvintou. Zvětšený kvintakord dělí oktávu na tři velké tercie, a proto zní ve všech obratech stejně; obrat se u něj sluchem určit nedá, jen ze zápisu. Zmenšený kvintakord je část dominantního septakordu (VII. stupeň dur) a sluch ho vnímá jako dominantu bez základního tónu.`],
  'sept-sluch': [`
Septakord je kvintakord a k němu septima. Určete nejdřív kvintakord a potom septimu: velká septima leží půltón pod oktávou, malá celý tón.

Dominantní septakord se chce rozvést. Velký a malý mollový septakord zní klidněji.`, `
Sedm běžných septakordů vzniká kombinací čtyř kvintakordů a septimy velké, malé nebo zmenšené. Zmenšený septakord dělí oktávu na čtyři malé tercie a ve všech obratech zní stejně. Polozmenšený se od malého mollového liší jen kvintou, proto se snadno zaměňují; polozmenšený je tmavší a chce pokračovat k dominantě. ŠVP ve 3. ročníku požaduje určit sluchem druh i obrat a zapsat akord značkou.`],
  'obrat-bas': [`
Obrat poznáte podle toho, který tón je v basu. Zazpívejte si nejnižší tón a zjistěte, kde je základní tón akordu.

Když je v basu septima, obrat se jmenuje *sekundakord*. Septima a základní tón tvoří u basu sekundu, a to je slyšet.`, `
Názvy obratů vycházejí z intervalů nad basem: sextakord (3 a 6), kvartsextakord (4 a 6), kvintsextakord (3, 5, 6), terckvartakord (3, 4, 6), sekundakord (2, 4, 6). Sluchově je sekundakord nejsnazší, protože sekunda je v něm u basu. Kvartsextakord zní nestabilně a v klasické harmonii se objevuje jen v určitých situacích (kadenční, průchodný, prodlevový).`],
});
VY.add('s-intonace', {
  cista: [`
Klavír je naladěný *temperovaně*: všechny půltóny jsou stejně velké. Zpěváci a smyčcové nástroje mohou intonovat *čistě*, podle poměrů frekvencí. Rozdíl je nejvíc slyšet u tercií.

Když zpíváte tercii v durovém akordu, intonujte ji spíš níž, akord pak zní klidně.`, `
Čisté intervaly vycházejí z poměrů malých celých čísel (3 : 2, 5 : 4, 6 : 5). Rovnoměrná temperatura dělí oktávu na 12 stejných půltónů po 100 centech; kvinty jsou proti čistým nižší o necelé 2 centy, velké tercie vyšší asi o 14 centů. A cappella sbory a smyčcová kvarteta proto upravují intonaci podle souzvuku. Melodická intonace se naopak někdy od čisté odchyluje opačně: citlivý tón se zpívá výš, aby se zdůraznil tah k tónice.`],
  kanon: [`
Kánon je píseň, kterou zpívají všichni stejně, jen s posunutým nástupem. Musíte svůj hlas umět tak dobře, abys ho udržel, i když kolem zní jiné tóny.

Zkuste zazpívat ukázku s nahrávkou jednoho hlasu a potom se dvěma hlasy.`, `
V kánonu musí každá část melodie souznít s ostatními, proto jsou jednoduché kánony postavené na jednom akordu nebo na opakujícím se harmonickém kruhu. Ukázka na této stránce používá jen tóny kvintakordu C dur s jedním průchodným tónem, druhý hlas nastupuje o takt později a o oktávu níž. ŠVP požaduje v 1. ročníku kánony a jednohlasé písně, ve 2. ročníku jazz kánony.`],
  vnitrni: [`
Vnitřní sluch je schopnost slyšet tón v duchu, dřív než ho zazpíváte. Pomáhají *pamětné tóny*: tóny, které si pamatujete odjinud, třeba ladicí a¹ nebo nejnižší struna vašeho nástroje.

Než začnete zpívat z listu, zkuste si první tón představit.`, `
Absolutní sluch (určení tónu bez opory) má jen malá část hudebníků, relativní sluch (určení tónu podle jiného) se dá vycvičit. Pamětné tóny jsou most mezi nimi: tón spojený s pohybem (hmat, struna) nebo s častým zážitkem (ladění orchestru na a¹ = 440 Hz) se pamatuje lépe. Ve 3. ročníku ŠVP požaduje zpívat zpaměti delší úseky a zapsat je po poslechu.`],
  soudoba: [`
Soudobá hudba často nemá tóninu, a tak se nedá zpívat podle stupňů. Zpívá se *interval po intervalu*. Pomáhají opory: tritón leží mezi kvartou a kvintou, velká septima je o půltón níž než oktáva.

Každý další tón počítejte od toho předchozího, ne od začátku.`, `
Intervalová intonace se opírá o intervaly, které zpěvák zná jistě (prima, oktáva, čistá kvarta a kvinta, tercie), a od nich odvozuje ostatní. Malá sekunda se zpívá jako krok k citlivému tónu, septimy a nony jako odchylka od oktávy. Užitečné je také dočasné „tonální myšlení“: tři po sobě jdoucí tóny se často dají slyšet jako část akordu nebo stupnice, i když skladba jako celek tonální není.`],
  synteza: [`
Zpívat a zároveň ťukat rytmus je těžké, protože se musíte soustředit na dvě věci. Proto nacvičte každou část zvlášť a teprve potom je spoj.

Začněte pomalu. Rychlost přidávejte, až když to jde bez chyby.`, `
Syntéza melodie a rytmu v ŠVP (3. ročník) znamená zpívat melodii a přitom provádět vlastní rytmický doprovod, případně dvouhlasá rytmická cvičení ve složitějších rytmech. Pomáhá, když doprovod zautomatizujete tak, že nevyžaduje pozornost, a melodii nejdřív vyslovíte v rytmu bez výšky. Kontrolou je nahrávka vlastního výkonu.`],
});
