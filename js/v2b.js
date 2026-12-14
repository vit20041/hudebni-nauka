/* Dvojí výklad – rozšíření harmonie (oddíly z d2-rozsireni.js) */
'use strict';
VY.add('h-uvod', {
  stupne: [`
Na každém tónu stupnice můžete postavit kvintakord jen z tónů té stupnice. V dur tak vyjdou tři *durové* (I., IV., V.), tři *mollové* (II., III., VI.) a jeden *zmenšený* (VII.).

V harmonické moll je to jinak: durová je dominanta (V.), mollové tónika a subdominanta, a na III. stupni vznikne *zvětšený* kvintakord.`, `
Diatonické kvintakordy dur: I, IV, V durové; ii, iii, vi mollové; vii° zmenšený. V harmonické moll (se zvýšeným VII. stupněm): i, iv mollové; V, VI durové; ii°, vii° zmenšené; III+ zvětšený. Zvětšený kvintakord III. stupně se v klasické harmonii používá zřídka, nejčastěji jako alterovaná dominanta. V přirozené (aiolské) moll je dominanta mollová (v) a VII. stupeň durový (VII), v melodické moll se navíc zvýší VI. stupeň.

Druh kvintakordu určuje, jak se akord značí: římská číslice velká pro dur, malá pro moll, ° pro zmenšený, + pro zvětšený.`],
});
VY.add('h-sazba', {
  pohyb: [`
Když se dva hlasy pohnou, mohou jít:
- *stejným směrem* (přímý pohyb),
- stejným směrem a pořád ve stejné vzdálenosti (*paralelní* pohyb),
- *opačným směrem* (protipohyb),
- nebo jeden stojí a druhý se hýbe (*boční* pohyb).

Nejsamostatněji zní protipohyb. Paralelní pohyb je dobrý v terciích a sextách, v kvintách a oktávách je zakázaný.`, `
Rozlišují se čtyři druhy relativního pohybu dvou hlasů: *přímý* (oba stejným směrem, interval se mění), *paralelní* neboli souběžný (přímý pohyb ve stejném intervalu), *protipohyb* (opačné směry) a *boční* (jeden hlas leží). V dobré sazbě se střídají; protipohyb mezi krajními hlasy dává sazbě pevnost, boční pohyb vzniká při ležícím společném tónu. Paralelní tercie a sexty jsou nejčastějším zdrojem souzvučnosti, paralelní čisté kvinty, oktávy a primy ruší samostatnost hlasů a ve školní sazbě se nepřipouštějí.`],
  paralely: [`
Když jdou dva hlasy z čisté kvinty do další čisté kvinty (nebo z oktávy do oktávy), splynou a zní jako jeden. Proto je to ve čtyřhlasu chyba. Platí to i pro prostřední hlasy, nejen pro soprán a bas.

*Skrytá* kvinta nebo oktáva vznikne, když dva hlasy přijdou do kvinty nebo oktávy přímým pohybem. Mezi sopránem a basem ji nepište, pokud soprán skáče. Když jde soprán krokem, je v pořádku.`, `
*Paralelní (otevřené) kvinty a oktávy*: dva hlasy postupují z čisté kvinty (oktávy, primy) do čisté kvinty (oktávy, primy) téhož druhu. Zakazují se mezi kterýmikoli dvěma hlasy, i když jsou složené (duodecima, dvojitá oktáva) a i při protipohybu (tzv. antiparalely, například kvinta → duodecima). Nejsou paralelou: opakování téhož souzvuku, výměna tónů mezi hlasy na opakovaném akordu a postup čistá kvinta → zmenšená kvinta (s rozvodem zmenšené kvinty).

*Skryté (zakryté) kvinty a oktávy*: přímý pohyb do čisté kvinty nebo oktávy. Ve vnitřních hlasech se tolerují. Mezi krajními hlasy se připouštějí, když soprán postupuje krokem (typicky D → T se sopránem h – c), a nevhodné jsou, když soprán skáče. Postup zmenšená → čistá kvinta je mezi sopránem a basem nevhodný, ve středních hlasech přípustný.`],
  zdvojeni: [`
Čtyři hlasy a tři tóny: jeden se musí zdvojit. Nejčastěji *základní tón*. V obratech se řiďte tabulkou.

Nikdy nezdvojujte tón, který má předepsaný směr: citlivý tón, septimu a alterovaný tón. Oba hlasy by musely jít stejně a vznikly by paralelní oktávy.`, `
Volba zdvojení vychází ze dvou požadavků: akord má znít vyváženě a zdvojený tón nesmí mít vázaný rozvod. Základní tón je akusticky nejstabilnější, proto se v kvintakordu zdvojuje nejčastěji. Tercie durového akordu je ze tří tónů nejvýraznější a zdvojená zní tvrdě, u mollových akordů a VI. stupně po dominantě je zdvojení tercie běžné. V sextakordu VII. stupně se zdvojuje tercie, protože základní tón je citlivý tón. V kvartsextakordu se zdvojuje basový tón (kvinta), protože kvarta nad basem je disonantní a má rozvodový směr.

Vázané tóny (citlivý tón, septima, nona, alterované tóny, snížený základ neapolského akordu) se nezdvojují. Pokud by se zdvojily, buď by oba hlasy postoupily stejně a vznikly by paralelní oktávy, nebo by se jeden z nich nerozvedl.`],
});
VY.add('h-funkce', {
  tonfn: [`
Když k melodii hledáte akordy, ptejte se u každého tónu: *ve kterém akordu ten tón je?*

V C dur je tón c v tónice i subdominantě, g v tónice i dominantě. Tóny d a h jsou jen v dominantě, f a a jen v subdominantě, e jen v tónice. Z toho vybíráte.`, `
Hlavní funkce pokrývají všech sedm tónů stupnice, dva z nich (I. a V. stupeň) dvakrát. Tón I. stupně lze podložit T nebo S, V. stupně T nebo D; tóny II. a VII. stupně patří jen D, IV. a VI. jen S, III. jen T. Při harmonizaci melodie hlavními funkcemi je tedy volba většinou jednoznačná a rozhoduje se jen u tóniky a kvinty tóniny, a to podle směřování (T → S → D → T) a podle závěru. S vedlejšími funkcemi a septakordy se možnosti rozšiřují (viz kapitola Harmonizace melodie).`],
  okruh: [`
Funkce mají svůj přirozený sled: *tónika → subdominanta → dominanta → tónika*. Z klidu vyjdete ven, vznikne napětí a vrátíte se domů.

Opačný krok, z dominanty do subdominanty, zní jako by se hudba vracela zpátky. Ve cvičeních ho nepište.`, `
Funkční okruh T – S – D – T vystihuje směřování klasické harmonie: subdominanta se od tóniky vzdaluje, dominanta vytváří napětí s citlivým tónem a tónika ho uvolní. Postup D → S (*retrogrese*) obrací tento směr, oslabuje tonalitu a v klasicko-romantickém slohu se užívá jen výjimečně (například v sekvencích nebo v plagálním závěru po dominantní prodlevě). V populární hudbě a blues je naopak běžný (V – IV – I).`],
  zavery: [`
Závěr je jako interpunkce ve větě:
- *dokonalý autentický*: D → T, oba v základním tvaru a v sopránu tónika. To je tečka.
- *nedokonalý*: D → T, ale v sopránu jiný tón nebo obrat. Tečka, ale ne úplně pevná.
- *poloviční*: věta skončí na dominantě. To je otazník.
- *plagální*: S → T, měkké „amen“.
- *klamný*: místo tóniky přijde VI. stupeň. Překvapení, věta pokračuje.`, `
Síla závěru závisí na harmonii (D – T nejsilnější), na tvaru akordů (základní tvary), na melodické poloze (tónika v sopránu), na metrické poloze (tónika na těžké době) a na přípravě (K⁶₄ – D – T, předcházející subdominanta). *Dokonalý autentický závěr* splňuje vše a uzavírá větu nebo skladbu; *nedokonalý* některou podmínku nesplňuje a vyskytuje se uvnitř formy. *Poloviční závěr* končí na dominantě a typicky uzavírá předvětí periody, závětí pak odpovídá autentickým závěrem. *Plagální* závěr se objevuje samostatně nebo jako doplněk po autentickém (chorálové „amen“). *Klamný* závěr odkládá ukončení a vede k opakování kadence.`],
});
VY.add('h-obraty', {
  sextspoj: [`
Sextakordy hlavně rozhýbou bas. Místo skoků c – f – g – c může bas jít c – a – g – c (T – S⁶ – D – T).

Pamatujte: v durovém sextakordu nezdvojujte tón v basu a v D⁶ je v basu citlivý tón, který musí jít nahoru.`, `
Sextakordy slouží k plynulému vedení basu, ke střídání poloh téže funkce (T – T⁶) a k oslabení závěrového účinku uvnitř věty. Typické spoje: S⁶ – D (bas krokem dolů, horní hlasy protipohybem), D⁶ – T (citlivý tón v basu stoupá), T – T⁶ (změna polohy na opakované funkci). Ve spoji dvou sextakordů za sebou hrozí paralelní kvinty a oktávy, protože se celý akord posouvá; bezpečné je střídat sextakord se základním tvarem. Durový sextakord nezdvojuje basový tón, mollový ano.`],
  k64prehled: [`
Kvartsextakord zní nestabilně, proto se používá jen na čtyřech místech. Rozlište je podle doby a podle toho, co dělá bas: *kadenční* je na těžké době před dominantou, ostatní jsou na lehké době. *Průchodný* má bas krokem, *střídavý* má bas ležící a *následný* vznikne, když bas odskočí.`, `
Kvartsextakord se v klasické harmonii neužívá jako samostatný akord, ale jen v ustálených situacích, které vyrovnávají jeho nestabilitu:
- *kadenční* (K⁶₄): na těžké době, bas na V. stupni zůstává do dominanty; sexta a kvarta nad basem klesají do kvinty a tercie (dvojitý průtah),
- *průchodný*: na lehké době mezi dvěma tvary téže funkce, bas krokem (T – D⁶₄ – T⁶, S – T⁶₄ – S⁶),
- *střídavý* (prodlevový, sousední): na lehké době nad ležícím basem, dva hlasy se střídavě nadzvednou (T – S⁶₄ – T),
- *následný*: na lehké době, akord se nemění a bas odskočí ze základního tónu na kvintu (typicky v doprovodu tance).

Ve všech se zdvojuje basový tón.`],
});
VY.add('h-d7', {
  zavedeni: [`
Septima v D⁷ je napjatý tón, proto ji nesmíte „hodit“ do sazby jen tak. Nejlepší je, když už v předchozím akordu ležela ve stejném hlase (třeba f ze subdominanty), nebo když k ní hlas přijde krokem.`, `
Septima dominantního septakordu se zavádí:
- *připravená*: leží ve stejném hlase z předchozího akordu (S – D⁷: f; Sp – D⁷: f),
- *krokem*: hlas k ní přijde o sekundu, nejlépe shora (g – f) nebo zdola (e – f),
- *průchodem*: nad ležící dominantou postoupí hlas ze základního tónu o stupeň dolů (g – f – e),
- *volně skokem*: ve sopránu přípustné, v ostatních hlasech se vyhýbáme.

Septima se pak rozvádí o stupeň dolů; výjimkou je terckvartakord D⁴₃ – T⁶, kde smí stoupat, aby nevznikly paralelní kvinty.`],
  rozvody7: [`
Pravidla jsou pořád stejná: *citlivý tón nahoru, septima dolů*. Podle toho, který tón je v basu, se pak pozná, kam bas půjde a jestli tónika vyjde úplná.

Po klamném spoji D⁷ → Tp je v akordu dvakrát tercie. To je správně.`, `
Rozvod D⁷ určují dva vázané tóny tritónu: citlivý tón (tercie) stoupá, septima klesá. Úplný D⁷ v základním tvaru vede do neúplné tóniky (ztrojený základ, bez kvinty), protože kvinta dominanty jde do tóniky; neúplný D⁷ bez kvinty se zdvojeným základem vede do úplné tóniky. V obratech je akord obvykle úplný a rozvádí se do úplné tóniky: D⁶₅ (bas stoupá o půltón), D⁴₃ (bas krokem dolů do T, nahoru do T⁶), D² (bas klesá do T⁶). Klamný rozvod D⁷ → Tp zachovává pravidla obou vázaných tónů, bas stoupá o sekundu a cílový akord má zdvojenou tercii.`],
  vedl7: [`
Septakord se dá postavit na kterémkoli stupni. Nejčastěji uslyšíte kromě D⁷ septakord *II. stupně* (v C dur d – f – a – c) před dominantou. Septima se i v něm rozvádí o krok dolů.`, `
*Vedlejší septakordy* stojí na jiných stupních než V. Nejčastější je septakord II. stupně (Sp⁷, malý mollový), obvykle v obratu Sp⁶₅ s basem na IV. stupni, který spojuje subdominantu s dominantou; jeho septima (I. stupeň) se připravuje a klesá do citlivého tónu nebo leží do K⁶₄. Septakord VII. stupně v dur je malý zmenšený (polozmenšený, h – d – f – a), funkčně neúplný D⁹ bez základního tónu, a rozvádí se do tóniky. Septakordy ostatních stupňů (velký septakord IV. stupně apod.) se uplatní hlavně ve sekvencích, kde septima vzniká a rozvádí se v řetězci. Pro všechny platí: septima se připravuje a klesá o stupeň.`],
});
VY.add('h-vedlejsi', {
  pouziti: [`
Vedlejší funkce dělají harmonii barevnější:
- *Sp* (II. stupeň) je výborný místo subdominanty před dominantou,
- *Tp* (VI. stupeň) přijde po dominantě jako překvapení, nebo propojí tóniku se subdominantou,
- *Dp* (III. stupeň) je vzácnější.

Ve vedlejších kvintakordech v základním tvaru zdvojujte základní tón.`, `
Vedlejší kvintakordy zastupují hlavní funkce, se kterými mají dva společné tóny, a obohacují harmonický sled o terciové vztahy. *Sp* (II.) je nejčastější předdominantní akord, zvlášť jako sextakord s basem na IV. stupni; *Tp* (VI.) se objevuje v klamném spoji, jako most T – Tp – S (bas klesá po terciích) a v sekvencích; *Dp* (III.) má dvojznačnou povahu (tercie tóniky a citlivý tón) a uplatní se hlavně ve sekvencích a mezi T a Tp. Kvintakord VII. stupně je neúplná dominanta, užívá se jako sextakord se zdvojenou tercií. V základním tvaru se zdvojuje základní tón, u VI. stupně po dominantě tercie.`],
});
VY.add('h-moll', {
  stupnice: [`
Moll má tři podoby a harmonie si z každé bere něco jiného:
- *přirozená* moll má mollovou dominantu bez citlivého tónu, zní starobyle,
- *harmonická* moll dá durovou dominantu s citlivým tónem; ve cvičeních ji používáme nejčastěji,
- *melodická* moll pomůže melodii vyhnout se nezpěvnému kroku o zvětšenou sekundu.`, `
Klasická mollová harmonie vychází z harmonické moll: zvýšený VII. stupeň dává durovou dominantu, D⁷ a zmenšený septakord VII. stupně, tedy citlivý tón a silný závěr. Přirozená moll dodává mollovou dominantu °D a durový VII. stupeň (v a moll G dur), které se objevují v sekvencích, v modální a lidové hudbě a ve sestupných melodických postupech. Melodická moll zvyšuje i VI. stupeň, takže melodie vystoupí k citlivému tónu bez zvětšené sekundy (fis – gis – a) a vzniká durová subdominanta (d – fis – a), užívaná při vzestupném vedení hlasu. Ve čtyřhlasu se pak hlídá, aby zvýšený a nezvýšený tón nezazněly v různých hlasech těsně po sobě (nepravý vztah).`],
  pikardska: [`
Skladba v moll někdy skončí *durovou* tónikou. Tercie se zvýší (v a moll c → cis) a konec se rozjasní. Říká se tomu *pikardská tercie*. Najdete ji často v barokní hudbě.`, `
*Pikardská tercie* je durová tónika na konci mollové skladby nebo věty: tercie tóniky se chromaticky zvýší (a moll: a – cis – e). Užívala se hojně v renesanci a baroku (Bachovy chorály a preludia), protože durový souzvuk byl pokládán za stabilnější závěr. Zvýšená tercie se zavádí jako tón, který vychází z citlivého tónu dominanty nebo z kvinty dominanty krokem, a nezdvojuje se.`],
});
VY.add('h-modulace', {
  pribuznost: [`
Tóniny jsou si tím bližší, čím víc mají společných tónů. Pozná se to podle předznamenání: když se liší o jednu posuvku, jsou si nejblíž (*příbuzné v 1. stupni*). Do takových tónin se moduluje nejsnáz.`, `
Příbuznost tónin se určuje podle počtu společných tónů, prakticky podle rozdílu předznamenání. V *1. stupni* jsou příbuzné tóniny, jejichž předznamenání se liší nejvýše o jednu posuvku: paralelní, dominantová a subdominantová a jejich paralelní (pro C dur a moll, G dur, e moll, F dur, d moll). Jejich tóniky jsou kvintakordy výchozí tóniny, a proto mezi nimi existuje společný akord pro diatonickou modulaci. Ve 2. stupni se předznamenání liší o dvě posuvky, ve 3. o tři. Stejnojmenná moll (C dur – c moll) je podle předznamenání vzdálená ve 3. stupni, přesto ji harmonie běžně využívá přes mixturu dur–moll.`],
  vyboceni: [`
*Vybočení* je krátká odbočka: vedlejší dominanta na chvíli zdůrazní jiný akord, ale hned se vrátíte. *Modulace* je přestěhování: nová tónina se potvrdí celou kadencí a hudba v ní zůstane.`, `
Rozdíl mezi *vybočením* (tonikalizací) a *modulací* je v trvání a potvrzení. Vybočení zdůrazní některý stupeň výchozí tóniny jeho vedlejší dominantou, ale výchozí tónina zůstává platná a nová není potvrzena kadencí. Modulace vede k ustálení nové tóniny, potvrzené úplnou kadencí; v rozsáhlejších formách se nová tónina drží celý formový úsek (vedlejší téma sonátové formy). Hranice není ostrá: delší vybočení s vlastní kadencí bývá označováno jako přechodná modulace.`],
});
VY.add('h-alterace', {
  prehledalt: [`
Všechny alterované akordy z této kapitoly na jednom místě. U každého je důležité vědět, *který tón je alterovaný a kam jde*: zvýšený nahoru, snížený dolů.`, `
Přehled alterovaných a přejatých akordů s funkcí a rozvodem. Společná pravidla: alterovaný tón pokračuje ve směru alterace o půltón, nezdvojuje se a chromatický postup k němu zůstává v jednom hlase. Subdominantní akordy (°S, N⁶, zvětšené sextakordy) vedou k dominantě nebo k kadenčnímu kvartsextakordu, dominantní (zmenšený septakord, alterované dominanty) do tóniky.`],
});
VY.add('h-melodicke', {
  vsazbe: [`
Melodické tóny sazbu ozdobí, ale nesmějí ji pokazit. Když je v duchu odstraníte, musí zůstat správný čtyřhlas: bez paralel a se všemi rozvody.`, `
Melodické tóny se posuzují vůči kostře sazby: po jejich odstranění musí zůstat správné vedení hlasů. Paralelní kvinty a oktávy se melodickým tónem neomlouvají (ani když je mezi nimi průchod, ani když jsou na lehkých dobách); průtah se připravuje ve stejném hlase, stojí na těžké době a rozvádí se krokem; tón rozvodu nemá současně znít v jiném horním hlase. Současné průchody ve dvou hlasech postupují v terciích nebo sextách. Vázané tóny (citlivý tón, septima) si zachovávají svůj rozvod, ozdoba ho jen oddálí.`],
});
VY.add('h-melodie', {
  priklad: [`
Postup na jednoduché melodii. Nejdřív u každého tónu vypíšete funkce, které ho obsahují. Pak vyberete tak, aby to šlo T → S → D → T a končilo dominantou a tónikou. Nakonec doplníte hlasy.`, `
Řešený příklad ukazuje oba kroky: rozbor tónů melodie (u tónů I. a V. stupně je volba mezi dvěma funkcemi) a výběr sledu. První řešení používá jen hlavní funkce, druhé vedlejší funkce a D⁷; tón c² nad VI. stupněm vytvoří klamný spoj a melodie e – d – c tím získá nový význam. Obě řešení končí autentickým závěrem s tónikou v sopránu.`],
});
VY.add('h-sekvence', {
  kvintsled: [`
V kvintovém sledu jdou základní tóny akordů vždycky o kvintu dolů (nebo o kvartu nahoru): C – F – h – e – a – d – G – C. Projde se tak celá stupnice a skončí se v tónice. V moll se uprostřed použije přirozený VII. stupeň.`, `
Diatonický kvintový sled prochází všemi stupni tóniny v kvintovém vztahu (I – IV – VII – III – VI – II – V – I); bas se střídá v sestupné kvintě a vzestupné kvartě, horní hlasy tvoří opakující se model. V dur obsahuje kvintakord VII. stupně v základním tvaru a krok basu IV – VII o zmenšenou kvintu, které se ve sekvenci díky setrvačnosti modelu připouštějí. V moll se ve sledu užívá přirozený VII. stupeň (a moll: G dur), který vede kvintově do III. stupně (C dur); citlivý tón přichází až v závěrečné dominantě.`],
});
