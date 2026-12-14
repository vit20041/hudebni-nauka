/* Dvojí výklad – rozšíření Všeobecné hudební nauky (oddíly z d1-rozsireni.js) */
'use strict';
VY.add('ton', {
  notopis: [`
Noty se píšou podle pravidel, aby se daly rychle přečíst. Nožička jde od prostřední linky ven: nízké noty ji mají nahoru, vysoké dolů. Krátké noty se spojují *trámcem* tak, aby bylo vidět, kde začíná každá doba.

Když jsou na jedné osnově dva hlasy, horní má nožičky nahoru a spodní dolů. Hned poznáte, která nota patří komu.`, `
Notopis (notační praxe) se řídí čitelností. Směr nožičky určuje poloha vůči 3. lince, ve skupině s trámcem nota od ní nejvzdálenější; při dvou hlasech na osnově rozhoduje hlas, ne poloha. Trámce a pomlky musí zachovat viditelnost dob (v 4/4 se nespojuje přes polovinu taktu). Na začátku každé řádky stojí klíč a předznamenání, taktové označení jen na začátku a při změně. Osnovy jednoho nástroje spojuje *akoláda*, skupiny nástrojů a sbor *hranatá závorka*. Moderní standard shrnuje E. Gould: Behind Bars (2011).`],
  ladeni: [`
Aby spolu nástroje ladily, dohodli se hudebníci na jednom tónu: *komorní a* (a¹) kmitá 440krát za sekundu, tedy 440 Hz. O oktávu výš je to dvakrát víc (880 Hz), o oktávu níž polovina (220 Hz).

Klavír je naladěný tak, že všech dvanáct půltónů v oktávě je stejně velkých. Tomu se říká *rovnoměrně temperované ladění*. Díky němu se dá hrát ve všech tóninách, ale intervaly nejsou úplně čisté. Porovnejte v ukázce temperovanou a čistou velkou tercii: čistá zní klidněji.`, `
Ladicí tón a¹ = 440 Hz je mezinárodní norma (ISO 16); orchestry ladí často 442–443 Hz, barokní praxe 415 Hz. Kmitočty dalších tónů v *rovnoměrně temperovaném ladění* jsou f = 440 · 2^((n − 69) / 12) pro MIDI číslo n.

Čisté (přirozené) ladění vychází z poměrů alikvotní řady: oktáva 2 : 1, kvinta 3 : 2, kvarta 4 : 3, velká tercie 5 : 4, malá tercie 6 : 5. Intervaly se měří v *centech*: temperovaný půltón má 100 centů, oktáva 1200. Dvanáct čistých kvint přesahuje sedm oktáv o *pythagorejské koma* (asi 23,5 centu), proto čisté ladění nelze použít ve všech tóninách. Temperované ladění rozkládá tuto odchylku rovnoměrně: kvinta je o 2 centy užší, velká tercie o 14 centů širší než čistá. Historicky se užívala i středotónová a nerovnoměrná ladění (Werckmeister), v nichž měly tóniny odlišný charakter.`],
});
VY.add('rytmus', {
  psani: [`
Stejný rytmus se dá zapsat různě, ale správný zápis ukazuje doby. Muzikant pak na první pohled vidí, kde je která doba, a nemusí počítat.

V 6/8 se proto osminy spojují po třech, ve 4/4 se dlouhá nota přes polovinu taktu rozdělí ligaturou. Prázdný takt má vždycky celou pomlku.`, `
Zásadou rytmického zápisu je, že *metrum zůstává viditelné*: trámce, ligatury a pomlky se řídí dobami a jejich skupinami. V jednoduchých taktech se nota nemá vést přes hranici dob bez ligatury, ve 4/4 nikdy přes polovinu taktu (s ustálenou výjimkou synkopy čtvrťová – půlová – čtvrťová). Ve složených taktech s trojdobým dělením (6/8, 9/8, 12/8) se seskupuje po třech osminách; zápis 3 × 2 osminy v 6/8 by naznačoval takt 3/4. Pomlky se doplňují podle dob, celá pomlka značí celý prázdný takt v libovolném metru.`],
  nepravidelne: [`
Kromě trioly existují i další skupiny, které se do doby „nevejdou“ normálně: kvintola (pět not místo čtyř), sextola nebo duola. Nad skupinou je vždycky napsané číslo.

*Hemiola* je postup barokních skladatelů: dva takty na tři se na konci fráze zahrají, jako by to byly tři takty na dvě. Přízvuky se posunou a hudba se tím zpomalí do závěru.`, `
*Nepravidelné rytmické skupiny* dělí dobu jinak, než předepisuje metrum; počet not se píše nad skupinu, případně jako poměr (5 : 4). Pro výběr hodnoty platí, že se užije nejbližší nižší pravidelná hodnota (kvintola v čase čtvrťové = šestnáctiny).

*Hemiola* (z řeckého poměru 3 : 2) přeskupuje dva trojdobé takty do tří dvojdobých jednotek; je typická pro barokní kadence a tance (couranta, menuet), u Brahmse prostupuje celé úseky. *Polyrytmie* je současné různé dělení doby (3 proti 2), *polymetrie* současné různé takty, jako ve finále 1. jednání Mozartova Dona Giovanniho, kde tři orchestry hrají menuet ve 3/4, kontradanc ve 2/4 a německý tanec ve 3/8.`],
});
VY.add('posuvky', {
  platnost: [`
Posuvka napsaná u noty platí do konce taktu, ale jen pro tón ve stejné výšce. V dalším taktu už neplatí. Aby se hráč nespletl, píše se tam často připomínací posuvka, někdy v závorce.

Výjimka: když je nota převázaná ligaturou přes taktovou čáru, posuvka platí i pro převázanou notu.`, `
*Náhodná posuvka* platí od místa zápisu do konce taktu pro tóny téže výšky (téže oktávy), *posuvka v předznamenání* pro všechny oktávy až do změny předznamenání. Přes taktovou čáru ji přenáší jen ligatura, a to pouze na převázanou notu. *Výstražné (připomínací) posuvky* ničeho nemění, jen předcházejí omylu; píší se v následujícím taktu, v jiné oktávě nebo v jiném hlase. Návrat z dvojité posuvky k jednoduché se dnes zapisuje jen jednoduchou posuvkou (starší ♮♯). Změna předznamenání stojí za dvojitou taktovou čarou; odrážky u rušených posuvek jsou podle zvyklosti nakladatele.`],
  jazyky: [`
V akordových značkách a v zahraničních notách se tóny jmenují anglicky. Je to skoro stejné jako česky, jen pozor na *h a b*: anglické B je naše h, naše b je B♭ (B flat). Křížek se řekne *sharp*, béčko *flat*.

Italové a Francouzi zpívají tóny jako *do, re, mi, fa, sol, la, si*.`, `
Česká terminologie přebírá německé názvy (c d e f g a h, přípony -is a -es). Anglosaská praxe označuje h jako B a české b jako B♭ (B flat), posuvky slovy sharp, flat, natural; dur a moll jsou major a minor. Románské jazyky užívají *solmizační slabiky* do (dříve ut), re, mi, fa, sol, la, si s přívlastky diesis/dièse a bemolle/bémol. Rozdíl mezi B a H je nejčastějším zdrojem omylu při čtení akordových značek; v jazzové a populární hudbě se u nás používá anglický zápis.`],
});
VY.add('intervaly', {
  velikosti: [`
Každý interval má určitý počet půltónů. Malá tercie má tři, velká čtyři, čistá kvinta sedm, oktáva dvanáct.

Některé intervaly znějí na klavíru stejně, i když se jmenují jinak: zvětšená kvarta a zmenšená kvinta mají obě šest půltónů. Jméno vám řekne, jak je interval zapsaný, počet půltónů, jak zní.`, `
Počet půltónů určuje zvukovou velikost intervalu, název jeho zápis. Intervaly se stejným počtem půltónů a různým zápisem jsou *enharmonicky shodné* (zv4 = zm5 = 6 půltónů, tzv. *tritón*). Při obratu se počet půltónů doplňuje do 12 (m3 = 3 → v6 = 9). Tabulka ukazuje ke každému počtu obvyklý název a nejčastější enharmonický ekvivalent.`],
  vestupnici: [`
V durové stupnici je jediný tritón, mezi IV. a VII. stupněm (v C dur f–h). Právě on táhne dominantu do tóniky.

Harmonická moll má navíc *zvětšenou sekundu* mezi VI. a VII. stupněm (v a moll f–gis). Zní trochu orientálně a ve zpěvu se jí melodická moll vyhýbá.`, `
Diatonická stupnice obsahuje jediný tritón (IV.–VII. stupeň dur, II.–VI. aiolské moll); jeho rozvod (citlivý tón nahoru, IV. stupeň dolů) je základem dominantního napětí. Harmonická moll přidává charakteristické intervaly vzniklé zvýšením VII. stupně: zvětšenou sekundu VI.–VII. a její obrat zmenšenou septimu, zvětšenou kvintu III.–VII. a zmenšenou kvartu VII.–III. Zmenšená septima VII.–VI. je kostrou zmenšeného septakordu.`],
});
VY.add('stupnice', {
  nazvy: [`
Stupně stupnice mají kromě čísla i jméno. *Tonika* je I., *dominanta* V. a *subdominanta* IV. stupeň. *Citlivý tón* je VII. stupeň o půltón pod tonikou, který do ní táhne.

Medianta (III.) leží uprostřed mezi tonikou a dominantou, submedianta (VI.) uprostřed mezi tonikou a subdominantou dole.`, `
Názvy stupňů vycházejí z polohy vůči tónice: *dominanta* (V.) kvintu nad ní, *subdominanta* (IV.) kvintu pod ní, *medianta* (III.) a *submedianta* (VI.) uprostřed mezi tónikou a dominantou nahoru, resp. subdominantou dolů. *Supertonika* je II. stupeň. VII. stupeň o půltón pod tónikou je *citlivý tón*; v přirozené moll, kde je o celý tón níž, se nazývá *subtonika*. Stejné názvy se užívají pro akordy na těchto stupních.`],
  dalsi: [`
Vedle dur, moll a modů existují stupnice, které zní exoticky. *Cikánská moll* má dvě zvětšené sekundy a zní jako z maďarské lidové hudby. *Zmenšená* stupnice střídá celý tón a půltón a má osm tónů. Pusťte si je u notových ukázek.`, `
Tabulka uvádí stupnice, které se v ŠVP probírají vedle církevních modů a pentatoniky. *Cikánská moll* (harmonická moll se zvýšeným IV. stupněm) a *dvojitá harmonická* stupnice mají dvě zvětšené sekundy. *Durová harmonická* vysvětluje mollovou subdominantu v dur. *Zmenšená (oktatonická)* stupnice střídá celý tón a půltón; existují jen tři různé transpozice a Messiaen ji uvádí jako 2. modus s omezenou transpozicí. *Akustická* stupnice odpovídá alikvotní řadě (zvýšená kvarta, malá septima) a je 4. modem melodické moll.`],
});
VY.add('akordy', {
  znacky: [`
V popu a jazzu se akordy nepíšou notami, ale *značkou*. Velké písmeno je základní tón, za ním je, jaký je to akord: samotné C je C dur, Cm c moll, C7 dominantní septakord, Cmaj7 velký septakord.

Lomítko říká, který tón je v basu: C/E znamená C dur s tónem e dole.`, `
*Akordové značky* (chord symbols) zapisují základní tón anglicky a druh akordu příponou. Varianty zápisu se liší podle tradice: m / mi / −, maj7 / Δ, m7♭5 / ø, dim / °, + / aug. Číslice nad 7 (9, 11, 13) zahrnují i septimu, *add* přidává tón bez septimy, *sus* nahrazuje tercii. *Lomená značka* (C/E) určuje basový tón. Podrobněji se značkami pracuje žánrová harmonie.`],
  jine: [`
Ne každý akord se staví po terciích. Ve 20. století se objevují akordy z *kvart*, *klastry* (shluky sousedních tónů, třeba zahrané celou dlaní) nebo dva různé akordy najednou.`, `
Netertiová stavba se rozšířila ve 20. století. *Kvartové akordy* (Schönberg, Komorní symfonie op. 9; jazzové modální voicingy) nemají jednoznačný základní tón. *Klastr* je souzvuk sousedních sekund (Cowell, Penderecki). *Polyakord* spojuje dva samostatné akordy (petruškovský akord C dur + Fis dur). *Akordy s přidanými tóny* (sixte ajoutée, add9) obohacují kvintakord bez změny funkce. Skrjabinův *mystický akord* je stavěný z kvart různého druhu.`],
});
VY.add('prednes', {
  ozdoby: [`
*Ozdoby* jsou krátké tóny kolem hlavní noty, které melodii zdobí. Píšou se malými notami nebo značkou nad notou.

Nejčastější: *příraz* (malá nota před hlavní), *nátryl* (rychle nahoru a zpět), *mordent* (rychle dolů a zpět), *obal* (kolem dokola) a *trylek* (rychlé střídání se sousedním tónem).`, `
*Melodické ozdoby* (ornamenty) se zapisují malými notami nebo zkratkovými značkami. Provedení závisí na slohu: barokní trylek a příraz nastupují na dobu a začínají horním tónem, od 19. století začíná trylek spíš hlavním tónem a krátký příraz se hraje před dobou. *Dlouhý příraz* (appoggiatura) přebírá část hodnoty hlavní noty a vytváří přízvučnou disonanci; *krátký příraz* (acciaccatura) je přeškrtnutý a co nejkratší. Barokní ozdoby vysvětlují tabulky skladatelů (J. S. Bach: Explication ve Klavírní knížce pro W. F. Bacha; F. Couperin).`],
});
