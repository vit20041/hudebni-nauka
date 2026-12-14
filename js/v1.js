/* Dvojí výklad – Díl I */
'use strict';
VY.add('ton', {
  vlastnosti: [`
Když něco kmitá pravidelně, slyšíte *tón* a dokážete ho zazpívat. Když kmitá nepravidelně (bouchnutí dveří, šustění papíru), slyšíte *hluk*.

O každém tónu se dají říct čtyři věci:
- *výška*: jak rychle kmitá. Rychleji znamená výš.
- *délka*: jak dlouho zní.
- *síla*: jak moc se kmitající věc rozkmitala.
- *barva*: podle ní poznáte housle od klarinetu, i když hrají totéž.

Za barvu může to, že v jednom tónu zní potichu ještě spousta vyšších tónů. Říká se jim *alikvotní*. Pusťte si jejich řadu v ukázce a uslyšíte v ní i durový akord.`, `
*Tón* je zvuk s periodickým průběhem, takže mu lze přiřadit výšku; *hluk* periodický není. Vlastnosti tónu odpovídají fyzikálním veličinám:
- *výška* závisí na kmitočtu (frekvenci). Ladicím tónem je *komorní a* (a¹ = 440 Hz). Oktáva je poměr kmitočtů 2 : 1.
- *délka* (trvání) se zapisuje rytmickými hodnotami.
- *síla* (hlasitost) závisí na rozkmitu (amplitudě) a v notách ji vyjadřuje dynamika.
- *barva* závisí na tom, které alikvotní tóny zní a jak silně.

*Alikvotní (vyšší harmonické) tóny* mají kmitočty v celočíselných násobcích základního tónu: 2×, 3×, 4× a tak dál. Z jejich řady se dají odvodit nejjednodušší intervaly (oktáva 1 : 2, kvinta 2 : 3, kvarta 3 : 4, velká tercie 4 : 5) i akord: 4., 5. a 6. alikvot tvoří durový kvintakord (c¹–e¹–g¹). Přirozené alikvoty se přitom s temperovaným laděním úplně nekryjí, viz poznámka pod ukázkou.`],
  osnova: [`
Noty se píší na pět linek, kterým se říká *osnova*. Mezi linkami jsou čtyři mezery a obojí se počítá *zdola*. Čím výš nota leží, tím výš zní.

Když se tón na osnovu nevejde, přikreslí se mu krátká *pomocná linka* nahoře nebo dole.

Nota má *hlavičku* a většinou i *nožičku*. Nožička míří tam, kde je víc místa: u nízkých not nahoru, u vysokých dolů.`, `
*Notová osnova* má pět linek a čtyři mezery, číslované zdola nahoru. Sousední linka a mezera odpovídají sousedním kmenovým tónům. Tóny mimo osnovu se zapisují na *pomocné linky* nad ní nebo pod ní.

Nota se skládá z *hlavičky* a podle hodnoty z *nožičky* a *praporce* nebo *trámce*. Noty pod 3. linkou mají nožičku nahoru a po pravé straně hlavičky, noty od 3. linky výš dolů a po levé straně. Posuvky, tečky a artikulační značky se vztahují vždy k hlavičce.`],
  klice: [`
Samotných pět linek ještě neříká, jak se který tón jmenuje. To prozradí *klíč* na začátku: ukáže na jednu linku a řekne její jméno. Ostatní si dopočítáte.

Houslový klíč ukazuje na g¹ (2. linka), basový na f (4. linka). Různé klíče existují proto, aby noty nemusely mít hodně pomocných linek: hluboké nástroje čtou v basovém, vysoké v houslovém.

Na obrázcích je čtyřikrát *stejný tón c¹*, pokaždé v jiném klíči.`, `
Osnova výšku neurčuje, určuje ji teprve *klíč*, který pojmenuje jednu linku. Rozlišují se podle označeného tónu:
- *klíč g* (houslový) určuje g¹ na 2. lince,
- *klíč f* (basový) určuje f na 4. lince,
- *klíč c* určuje c¹; na 3. lince je to klíč altový (viola), na 4. lince tenorový (vyšší polohy violoncella, fagotu a trombonu).

Volba klíče omezuje počet pomocných linek v rozsahu daného hlasu nebo nástroje. Obrázky ukazují týž tón c¹ ve čtyřech klíčích.`],
  oktavy: [`
Základních tónů je jen sedm: c, d, e, f, g, a, h. Pak se jména opakují, jen v jiné výšce. Každému takovému opakování říkáme *oktáva* a každá má jméno.

Zápis vám rovnou napoví, kde jste: *velká písmena* jsou hluboko (C), *malá* výš (c) a čísla nahoře znamenají čárky (c¹, c², c³). Uprostřed klavíru je c¹.

Nová oktáva začíná vždycky u tónu *c*.`, `
Řada sedmi *kmenových tónů* c d e f g a h se opakuje v oktávách. Hranice oktávy je vždy mezi h a c; tón h tedy patří ještě k nižší oktávě.

Česká (německá) praxe zapisuje subkontra, kontra a velkou oktávu velkým písmenem (C₂, C₁, C), malou malým písmenem (c) a čárkované oktávy malým písmenem s číslem nahoře (c¹ až c⁵). Klavír sahá od A₂ do c⁵. Anglický a MIDI zápis čísluje jinak, převod je v rámečku.`],
});
VY.add('rytmus', {
  hodnoty: [`
Tvar noty říká, jak dlouho se drží. Funguje to jako půlení dortu: z celé noty jsou dvě půlové, z půlové dvě čtvrťové, ze čtvrťové dvě osminové a tak dál.

Krátké noty mají *praporek*. Když jich je víc vedle sebe, spojí se *trámcem*, aby bylo hned vidět, co patří k jedné době.

Ticho se píše taky: ke každé notě existuje stejně dlouhá *pomlka*. Půlová pomlka leží na lince, celá pod linkou visí.`, `
*Rytmická hodnota* udává poměrnou délku; každá je polovinou předchozí: 1 celá = 2 půlové = 4 čtvrťové = 8 osminových = 16 šestnáctinových. Pokračují hodnoty dvaatřicetinové a čtyřiašedesátinové, na druhé straně *brevis* (dvojcelá). Skutečné trvání určí teprve tempo.

Hodnoty od osminové mají *praporce*; ve skupinách je nahrazují *trámce*, které respektují rozdělení na doby.

*Pomlky* mají stejné hodnoty jako noty. Celá visí pod 4. linkou, půlová leží na 3. lince. Celá pomlka zároveň znamená ticho po celý takt bez ohledu na taktové označení.`],
  tecka: [`
*Tečka* za notou ji prodlouží o polovinu. Půlová má dvě doby, s tečkou tři. *Druhá tečka* přidá ještě polovinu toho, co přidala první.

Když má tón znít přes taktovou čáru, napíšou se dvě stejné noty a spojí se obloučkem. To je *ligatura*: zahrajete jen první a držíte po dobu obou.

Pozor, stejný oblouček mezi *různými* tóny znamená něco jiného: hrajte vázaně (*legato*).`, `
*Tečka* prodlužuje hodnotu noty nebo pomlky o polovinu (koeficient 1½), *dvojtečka* o tři čtvrtiny (1¾): čtvrťová se dvěma tečkami = čtvrťová + osminová + šestnáctinová.

*Ligatura* spojuje noty *téže výšky* v jeden tón se součtem hodnot. Je nutná přes taktovou čáru a tam, kde délku nelze zapsat jedinou notou (například pět osmin), a používá se i uvnitř taktu, aby zůstaly vidět doby. Oblouk mezi notami různé výšky je *legato*, případně označuje frázi.`],
  takt: [`
Poslechněte si pochod: *prá*-vá, *le*-vá. Některé doby jsou těžké, jiné lehké, a pravidelně se střídají. Jeden takový celek je *takt* a v notách ho odděluje svislá čára.

Na začátku jsou dvě čísla nad sebou. *Horní* říká, kolik dob takt má, *dolní*, která nota trvá jednu dobu. 3/4 jsou tedy tři čtvrťové doby.

Písnička může začít i kouskem taktu, třeba jedinou notou před první těžkou dobou. To je *předtaktí* a ten kousek pak obvykle chybí v posledním taktu.`, `
*Takt* (metrum) je pravidelné střídání přízvučných a nepřízvučných dob, v zápisu oddělené taktovými čarami. Skladbu uzavírá dvojitá závěrečná čára. *Taktové označení* stojí za klíčem a předznamenáním: horní číslo je počet dob, dolní jejich hodnota. 𝄴 (C) znamená 4/4, přeškrtnuté C znamená 2/2 (*alla breve*).
- *Jednoduché takty* mají jedinou těžkou dobu: 2/4, 2/2, 3/4, 3/8.
- *Složené takty* vznikly spojením jednoduchých a mají i polotěžké doby: 4/4, 6/8, 9/8, 12/8.
- *Nepravidelné (smíšené) takty* spojují nestejné skupiny: 5/4 (3+2 nebo 2+3), 7/8.

*Předtaktí* je neúplný takt na začátku; bývá o něj zkrácený poslední takt. Rozdíl mezi 3/4 a 6/8 není v součtu hodnot, ale v členění: 3 × 2 osminy proti 2 × 3 osminám.`],
  skupiny: [`
*Triola* umístí tři stejné noty tam, kde by normálně byly dvě. Zkuste říkat „ja-ho-da“ na jeden krok.

*Synkopa* je přízvuk tam, kde ho nečekáte: nota začne na lehkou dobu a přetáhne se přes těžkou. Vzniká tím rytmické napětí, typické pro jazz a rock.

*Tempo* je rychlost. Značka ♩ = 80 znamená osmdesát čtvrťových dob za minutu.`, `
*Triola* jsou tři noty v čase dvou stejných hodnot; osminová triola vyplní čtvrťovou dobu. *Duola* jsou naopak dvě noty v čase tří (v taktech s trojdobým dělením), *kvintola* pět v čase čtyř.

*Synkopa* je přesun přízvuku na lehkou dobu nebo její lehkou část; nota trvá přes následující těžkou dobu a její přízvuk potlačí. Typický tvar je osminová – čtvrťová – osminová. Odlišujte ji od *kontratempa*, kde na těžké době stojí pomlka.

*Tempo* se udává slovně (italsky) nebo metronomicky: ♩ = 80 je 80 čtvrťových dob za minutu.`],
});
VY.add('posuvky', {
  posuvky: [`
Na klavíru je mezi většinou bílých kláves ještě jedna černá. Jen mezi *e–f* a *h–c* chybí; tam je vzdálenost nejmenší možná, *půltón*.

Jak se k černým klávesám dostat? *Křížek* ♯ posune tón o půltón nahoru (c → cis), *béčko* ♭ o půltón dolů (d → des). *Odrážka* ♮ to zase zruší.

Pamatujte si tři výjimky: e → *es*, a → *as*, h → *b*.`, `
Sousední kmenové tóny dělí celý tón, jen e–f a h–c půltón. *Posuvky* mění výšku kmenového tónu:
- *křížek* ♯ zvyšuje o půltón, přípona *-is* (cis, fis),
- *béčko* ♭ snižuje o půltón, přípona *-es* (des, ges) s výjimkami es, as a b,
- *dvojkřížek* 𝄪 zvyšuje o dva půltóny (cisis, fisis),
- *dvojbéčko* 𝄫 snižuje o dva půltóny (deses, eses, asas, heses),
- *odrážka* ♮ ruší předchozí posuvku.

Posuvky v předznamenání platí pro celou osnovu ve všech oktávách, náhodné jen do konce taktu a ve své oktávě.`],
  enharmonie: [`
Jedna klávesa může mít víc jmen. Černá mezi c a d je *cis* i *des*: záleží na tom, jestli k ní jdete zdola, nebo shora. Znějí stejně, jen se jinak jmenují.

Které jméno je správné? Ve stupnici se má každé písmeno objevit právě jednou. V D dur už g máte, a proto píšete *fis*, ne ges.`, `
V *rovnoměrně temperovaném ladění* je oktáva rozdělena na 12 stejných půltónů a tóny různého jména mohou splynout: cis = des, e = fes = disis, h = ces = aisis. Jsou *enharmonicky shodné* a záměna jejich zápisu se nazývá *enharmonická záměna*.

Správný zápis určuje souvislost: tónina (každý kmenový tón právě jednou), stavba akordu po terciích a směr rozvodu. Skutečná enharmonická záměna mění význam, například zmenšený septakord se po přejmenování tónu vykládá v jiné tónině; toho využívá modulace.`],
  pultony: [`
Půltón je půltón, ale zapsat se dá dvěma způsoby. Když zůstane stejné písmeno (*c–cis*), je *chromatický*: jako byste tentýž tón jen přibarvili. Když se písmeno změní (*c–des*), je *diatonický*: jdete k sousedovi.

Na klavíru mezi nimi rozdíl neuslyšíte, v notách ano.`, `
- *Chromatický půltón* je mezi tóny se stejným kmenovým názvem: c–cis, e–es, h–b. Intervalově je to zvětšená prima.
- *Diatonický půltón* je mezi sousedními kmenovými tóny: c–des, e–f, h–c. Intervalově je to malá sekunda.

V temperovaném ladění jsou shodné, v zápisu a funkci se liší: chromatický mění podobu téhož stupně, diatonický vede ke stupni sousednímu. Citlivý tón se proto do tóniky rozvádí vždy diatonickým půltónem.`],
});
VY.add('intervaly', {
  pojem: [`
*Interval* je vzdálenost dvou tónů. Pojmenujete ho ve dvou krocích.

*Velikost*: spočítejte písmena od spodního tónu k hornímu a počítejte oba krajní. Od c do e jsou c, d, e, tedy tři, a to je *tercie*. Názvy jdou po řadě: prima, sekunda, tercie, kvarta, kvinta, sexta, septima, oktáva.

*Druh*: stejně velké intervaly se můžou lišit o půltón. C–e je *velká* tercie, c–es *malá*. Prima, kvarta, kvinta a oktáva velké ani malé nebývají, říká se jim *čisté*.

Tóny po sobě dají interval *melodický*, tóny najednou *harmonický*.`, `
*Interval* je výškový vztah dvou tónů; melodický zní postupně, harmonický současně. Určuje ho *velikost* (počet kmenových tónů včetně obou krajních: prima 1, sekunda 2, tercie 3, kvarta 4, kvinta 5, sexta 6, septima 7, oktáva 8, nona 9, decima 10) a *druh* (přesný počet půltónů):
- *čisté* (č) jsou primy, kvarty, kvinty a oktávy,
- *velké* (v) a o půltón menší *malé* (m) jsou sekundy, tercie, sexty a septimy,
- *zvětšený* (zv) je o půltón větší než čistý nebo velký, *zmenšený* (zm) o půltón menší než čistý nebo malý,
- vzácně se vyskytují i intervaly *dvojzvětšené* a *dvojzmenšené*.

Velikost závisí jen na zápisu, ne na zvuku: c–dis je zvětšená sekunda, c–es malá tercie, i když znějí stejně.`],
  urcovani: [`
Postup, který funguje vždycky:
- Spočítejte písmena a zjistěte velikost. Posuvek si zatím nevšímejte.
- Představte si durovou stupnici od spodního tónu. Pokud v ní horní tón je, je interval *velký* nebo *čistý*.
- Pokud je horní tón o půltón níž, je z velkého *malý* (z čistého zmenšený). Pokud je o půltón výš, je *zvětšený*.

Příklad: e–c². E dur má cis, ale vy máte c, o půltón níž. Takže malá sexta.`, `
- *Velikost*: počet kmenových tónů bez ohledu na posuvky; e–c² = e f g a h c = 6, sexta.
- *Druh*: v durové stupnici od spodního tónu tvoří všechny stupně s tónikou velké nebo čisté intervaly. Horní tón se s ní porovná.
- *Posuvky*: o půltón níž se velký mění na malý a čistý na zmenšený, o půltón výš vzniká zvětšený. E dur obsahuje cis², takže e¹–c² je malá sexta.

Je-li spodní tón takový, že od něj durová stupnice není běžná (například dis), určí se interval bez posuvky a ta se potom započítá: zvýšení spodního tónu interval zmenšuje, snížení zvětšuje. Při stavbě se postupuje stejně: nejdřív kmenový tón, pak posuvka.`],
  obraty: [`
Vezměte spodní tón a dejte ho o oktávu výš. Z tercie c–e je najednou sexta e–c. To je *obrat*.

Platí jednoduchá pravidla: čísla dají dohromady *devět* (3 + 6, 2 + 7, 4 + 5), z velkého je malý a naopak, z čistého zůstane čistý. Díky tomu se velké intervaly dají určovat přes malé.

Intervaly větší než oktáva jsou vlastně „oktáva a něco“: nona je oktáva a sekunda, decima oktáva a tercie.`, `
*Obrat* vznikne přenesením spodního tónu o oktávu výš nebo horního o oktávu níž. Součet velikostí je 9 (tercie ↔ sexta, sekunda ↔ septima, kvarta ↔ kvinta) a součet půltónů 12. Velký se mění na malý, zvětšený na zmenšený, čistý zůstává čistý.

*Složené intervaly* přesahují oktávu: nona (oktáva + sekunda), decima (+ tercie), undecima (+ kvarta), duodecima (+ kvinta), tercdecima (+ sexta), kvartdecima (+ septima), kvintdecima (dvě oktávy). Druh přebírají od odpovídajícího jednoduchého intervalu.`],
  konsonance: [`
Některé dvojice tónů spolu souzní klidně, jiné třou a chtějí pokračovat. Klidným se říká *konsonance* (oktáva, kvinta, tercie, sexta), neklidným *disonance* (sekunda, septima, tritón).

Disonance není chyba. Je to napětí, které hudbu žene dopředu. Pusťte si ukázky a všimněte si, po kterých čekáte pokračování.`, `
*Konsonance* působí jako souzvuk v klidu, *disonance* jako napětí, které se v tradiční harmonii rozvádí. Dělení je v tabulce: dokonalé konsonance (prima, oktáva, kvinta), nedokonalé (tercie a sexty), disonance (sekundy, septimy, tritón a další zvětšené a zmenšené intervaly).

Zvláštní postavení má *čistá kvarta*: mezi vyššími hlasy je konsonantní, proti basu se v klasické sazbě posuzuje jako disonance. Akustickým podkladem je jednoduchost poměru kmitočtů, samo hodnocení se však historicky měnilo: tercie byly ve středověku dlouho nedokonalé a v závěrech nežádoucí.`],
});
VY.add('stupnice', {
  dur: [`
*Stupnice* je osm tónů seřazených jako schody. Prvnímu se říká *tónika* a je to domov, kam se melodie vrací. Schodům se říká *stupně* a číslují se římsky.

U *durové* stupnice jsou dva schody nízké: mezi *3. a 4.* a mezi *7. a 8.* stupněm je jen půltón. Všude jinde je celý tón. Na bílých klávesách od c do c to vyjde samo.

Když začnete jinde, musíte si půltóny na správná místa posunout křížky nebo béčky.`, `
*Stupnice* je řada tónů uspořádaná podle výšky od tóniky k její oktávě; *diatonická* obsahuje každý kmenový tón právě jednou. Stupně se označují I–VII.

*Durová stupnice* má půltóny mezi III.–IV. a VII.–VIII. stupněm, kroky 1 – 1 – ½ – 1 – 1 – 1 – ½. Tvoří ji dva shodné *tetrachordy* (1 – 1 – ½) oddělené celým tónem. Charakteristické jsou velká tercie nad tónikou a citlivý tón na VII. stupni. Horní tetrachord je zároveň dolním tetrachordem tóniny o kvintu výš, odtud kvintová příbuznost.`],
  moll: [`
*Mollová* stupnice zní temněji, protože třetí tón je o půltón níž než v dur. Existují tři podoby:
- *aiolská*: základní, jen tóny z předznamenání (a moll = bílé klávesy od a),
- *harmonická*: sedmý stupeň se zvýší, aby táhl do tóniky. Mezi šestým a sedmým vznikne široký krok, zvětšená sekunda.
- *melodická*: aby se ten krok lépe zpíval, zvýší se cestou nahoru i šestý stupeň. Dolů se hraje aiolská.`, `
Mollová stupnice má nad tónikou malou tercii.
- *Aiolská (přirozená)*: půltóny mezi II.–III. a V.–VI. stupněm, kroky 1 – ½ – 1 – 1 – ½ – 1 – 1. Chybí jí citlivý tón.
- *Harmonická*: zvýšený VII. stupeň vytvoří citlivý tón a durovou dominantu; mezi VI. a VII. stupněm vzniká zvětšená sekunda (1½).
- *Melodická*: vzestupně zvýšený VI. i VII. stupeň (odstraňuje zvětšenou sekundu), sestupně se vrací aiolská.

Zvýšené stupně nejsou v předznamenání, píší se jako náhodné posuvky. V jazzu se melodická moll užívá v obou směrech stejně (díl IV).`],
  predznamenani: [`
Aby se křížky a béčka nemusely psát u každé noty, napíšou se jednou na začátek řádku. To je *předznamenání* a pořadí posuvek je vždycky stejné.

Jak poznat tóninu:
- *křížky*: tónika dur je o půltón nad posledním křížkem,
- *béčka*: tónika dur je předposlední béčko (a F dur s jedním béčkem si zapamatujte),
- každá durová má *paralelní* mollovou o malou tercii níž se stejným předznamenáním (C dur – a moll).

Všechny tóniny se dají poskládat do *kvintového kruhu*: po směru hodin přibývá křížek, proti směru béčko. Sousedé si jsou nejpodobnější.`, `
*Předznamenání* shrnuje posuvky tóniny; pořadí křížků je fis cis gis dis ais eis his, béčka přibývají v opačném pořadí (b es as des ges ces fes).
- Křížkové durové tóniny po kvintách vzhůru: G (1), D, A, E, H, Fis, Cis (7). Tónika je malá sekunda nad posledním křížkem.
- Béčkové po kvintách dolů: F (1), B, Es, As, Des, Ges, Ces (7). Tónika je předposlední béčko (kromě F dur).
- *Paralelní* tóniny mají stejné předznamenání (C dur – a moll, Es dur – c moll), *stejnojmenné* stejnou tóniku (C dur – c moll: rozdíl tří béček).

Na dolní straně kruhu se tóniny enharmonicky překrývají: H = Ces, Fis = Ges, Cis = Des. Tóniny vzdálené o jeden krok sdílejí šest ze sedmi tónů (příbuznost 1. stupně), proto se mezi nimi moduluje nejsnáz.`],
  mody: [`
Zahrajte bílé klávesy od d místo od c. Tóny jsou stejné, ale domov je jinde a celé to zní jinak. Tak vznikají *mody*. Každý má jeden tón, podle kterého ho poznáte; je v tabulce.

Kromě nich existují stupnice úplně jiné:
- *pentatonika*: jen pět tónů a žádný půltón (hrajte samé černé klávesy),
- *celotónová*: samé celé tóny, bez půltónu a bez čisté kvinty,
- *chromatická*: všech dvanáct kláves po řadě.`, `
*Církevní (modální) stupnice* vznikají z téže řady diatonických tónů posunem základního tónu. Charakterizuje je odchylka od dur nebo moll: dórská (velká sexta v moll), frygická (malá sekunda), lydická (zvětšená kvarta v dur), mixolydická (malá septima v dur); iónská odpovídá dur, aiolská přirozené moll, lokrická má zmenšenou kvintu.
- *Pentatonika* (anhemitonická) má pět tónů bez půltónů: c d e g a, na černých klávesách fis gis ais cis dis.
- *Celotónová* má šest tónů po celých tónech; transpozicí vznikají jen dvě různé. Nemá čistou kvintu ani citlivý tón.
- *Chromatická* má všech dvanáct půltónů; zapisuje se obvykle vzestupně s křížky a sestupně s béčky, v tónině podle harmonie.`],
});
VY.add('akordy', {
  kvintakordy: [`
*Akord* jsou aspoň tři různé tóny najednou. Nejjednodušší je *kvintakord*: vezměte tón, jeden vynechte, vezměte další, jeden vynechte, vezměte další. Třeba c–e–g.

Rozhoduje, jak velké jsou ty dvě tercie na sobě:
- velká + malá = *durový* (veselý, pevný),
- malá + velká = *mollový* (temnější),
- malá + malá = *zmenšený* (napjatý),
- velká + velká = *zvětšený* (vznášející se).`, `
*Akord* je souzvuk nejméně tří různých tónů, v tradiční harmonii stavěný po terciích. *Kvintakord* tvoří základní tón, tercie a kvinta:
- durový: v3 + m3, krajní čistá kvinta,
- mollový: m3 + v3, krajní čistá kvinta,
- zmenšený: m3 + m3, krajní zmenšená kvinta,
- zvětšený: v3 + v3, krajní zvětšená kvinta.

Durový a mollový jsou *konsonantní*, protože obsahují jen konsonance. Zmenšený a zvětšený jsou *disonantní* kvůli své kvintě a vyžadují rozvedení. Zvětšený dělí oktávu na tři stejné díly, takže jsou enharmonicky jen čtyři různé.`],
  obraty: [`
Akord zůstane stejný, i když jeho tóny přeházíte. Důležité je jen to, *který je nejníž*.
- dole základní tón: *kvintakord* (c–e–g), nejpevnější,
- dole tercie: *sextakord* (e–g–c), lehčí,
- dole kvinta: *kvartsextakord* (g–c–e), neklidný, jako by čekal na pokračování.`, `
Přenesením spodních tónů o oktávu výš vznikají *obraty*; rozhoduje tón v basu:
- *kvintakord*: v basu základní tón (nad basem 5 a 3),
- *sextakord* ⁶: v basu tercie (6 a 3),
- *kvartsextakord* ⁶₄: v basu kvinta (6 a 4).

Názvy a číslice vycházejí z intervalů od basu, stejně jako v generálbasu. Kvartsextakord má nad basem kvartu, proto se v klasické sazbě používá jen v omezených situacích (kadenční, průchodný, střídavý).`],
  stupne: [`
Na každém stupni stupnice se dá postavit akord jen z jejích tónů. V dur vyjdou tři durové, tři mollové a jeden zmenšený.

Nejdůležitější jsou tři: na *I.* stupni *tónika* (doma), na *IV.* *subdominanta* (odcházíme) a na *V.* *dominanta* (chceme se vrátit). S těmi třemi doprovodíte většinu lidových písní.`, `
Kvintakordy z tónů durové stupnice: I, IV, V durové, II, III, VI mollové, VII zmenšený. Hlavními funkcemi jsou *tónika* (T, I), *subdominanta* (S, IV) a *dominanta* (D, V); dohromady obsahují všechny tóny tóniny.

V moll se pro harmonii vychází z harmonické stupnice: zvýšený VII. stupeň dává durovou dominantu s citlivým tónem. Na jejích stupních vznikají I a IV mollový, V a VI durový, II a VII zmenšený a III zvětšený kvintakord. Na hlavních funkcích stojí funkční harmonie (díl II).`],
  septakordy: [`
Přidejte na kvintakord ještě jednu tercii a máte čtyři tóny, *septakord*. Zní bohatěji a obvykle chce někam pokračovat.

Nejdůležitější je *dominantní septakord* na V. stupni (v C dur g–h–d–f). Zřetelně směřuje do tóniky.

Ještě jedna tercie navíc a je z toho *nónový akord* s pěti tóny.`, `
*Septakord* má čtyři tóny v terciích; určuje ho druh spodního kvintakordu a druh septimy (přehled v tabulce). *Dominantní septakord* D⁷ = durový kvintakord + malá septima, na V. stupni dur i harmonické moll (v C dur g–h–d–f). Obsahuje tritón mezi tercií a septimou (h–f), jehož rozvod (h → c, f → e) zakládá spoj D⁷–T.

Septakord má tři obraty: *kvintsextakord* ⁶₅, *terckvartakord* ⁴₃ a *sekundakord* ². *Nónový akord* přidává nonu (pět tónů); v harmonii se užívá hlavně dominantní, velký (velká nona, dur) a malý (malá nona, typicky moll).`],
});
VY.add('prednes', {
  tempo: [`
Tempo je rychlost skladby. Skladatelé ho píšou hlavně italsky: *largo* je velmi pomalu, *andante* krokem, *allegro* rychle a vesele, *presto* velmi rychle.

Slovo ale neříká jen rychlost, i náladu. Kdo chce přesnost, přidá číslo: ♩ = 96 znamená 96 dob za minutu.`, `
*Tempo* se udává italským názvoslovím, přesněji *metronomickým údajem* (♩ = 96 je 96 čtvrťových dob za minutu). Slovní označení nese i charakter: allegro znamená původně „vesele“. Metronomické rozsahy jednotlivých temp se v literatuře rozcházejí, uvedené hodnoty jsou jen orientační. Kromě základních temp se rozlišují postupné změny (accelerando, ritardando), návraty (a tempo, tempo primo) a uvolnění (rubato); přehled je ve slovníčku.`],
  dynamika: [`
*Dynamika* je hlasitost. Stačí znát dvě slova: *piano* (p) potichu a *forte* (f) nahlas. Když se písmeno zdvojí, platí víc (pp, ff), *mezzo* (m) znamená „středně“.

Postupné zesílení je *crescendo*, zeslabení *decrescendo*. Kreslí se taky jako otevírající se a zavírající se „vidlička“.`, `
*Dynamika* označuje sílu zvuku italskými zkratkami pod osnovou (u zpěvu obvykle nad ní, aby nevadila textu). Základní stupnice je pp – p – mp – mf – f – ff. Postupné změny: *crescendo*, *decrescendo* (diminuendo); náhlé a přízvukové: *sforzato* (sf), *fortepiano* (fp). Stupně jsou relativní: závisejí na nástroji, obsazení a souvislosti, ne na absolutní hlasitosti.`],
  prednes: [`
*Přednesová označení* říkají, jak má hudba působit: *cantabile* zpěvně, *dolce* sladce, *con fuoco* s ohněm. K nim se přidávají malá slovíčka: *poco* trochu, *molto* hodně, *più* víc, *meno* méně, *sempre* pořád.

Malé značky u not říkají, jak tón zahrát: *tečka* krátce, *čárka* podržet, *>* s důrazem. *Koruna* znamená: tady se zastavte.`, `
*Přednesová označení* upřesňují výraz, nejčastěji italsky, od 19. století i v dalších jazycích. Kombinují se s příslovci poco, molto, più, meno, sempre a dalšími (slovníček).

*Artikulace* je způsob nasazení a ukončení tónu: staccato (tečka), tenuto (vodorovná čárka), akcent (>), marcato (^), legato (oblouk). Značky se píší k hlavičce. *Koruna (fermata)* prodlužuje notu nebo pomlku nad rámec metra, délku určuje hráč podle slohu.`],
  zkratky: [`
Proč psát totéž dvakrát? Noty mají zkratky:
- *repetice* (dvojitá čára s tečkami): zopakujte,
- *volty*: poprvé zahrajte konec s jedničkou, podruhé s dvojkou,
- *D.C.*: zpátky na začátek, *D.S.*: zpátky ke značce 𝄋,
- *al Fine*: až ke slovu Fine, *al Coda*: u značky ⊕ přeskočte na kódu,
- *8va*: hrajte o oktávu výš, *simile*: pokračujte stejně.`, `
- *Repetice* |: … :| opakuje úsek; chybí-li levá značka, opakuje se od začátku.
- *Volty* 1. a 2. jsou různá zakončení při prvním a druhém průchodu.
- *D.C. (da capo)*: od začátku; *D.C. al Fine*: od začátku po Fine.
- *D.S. (dal segno)*: od znaménka 𝄋; *al Coda*: u značky ⊕ skok na kódu.
- *8va* nad notami: o oktávu výš, *8vb* pod notami: o oktávu níž, zrušení *loco*.
- *simile*: pokračovat stejným způsobem, například v artikulaci.

Při návratu D.C. a D.S. se repetice zpravidla vynechávají, pokud není předepsáno con repetizione.`],
});
VY.add('formy', {
  stavba: [`
Hudba se skládá podobně jako řeč. *Motiv* je jako slovo, *fráze* jako část věty, *věta* má obvykle čtyři takty.

Dvě věty, které k sobě patří jako otázka a odpověď, tvoří *periodu*. Otázka (*předvětí*) zůstane viset, odpověď (*závětí*) začne podobně a skončí doma.`, `
Nejmenší výrazný celek je *motiv* (1–2 takty). Z motivů vzniká *fráze*, z frází *věta* (zpravidla 4 takty). Dvě souvztažné věty tvoří *periodu* (zpravidla 8 taktů):
- *předvětí* končí otevřeně, nejčastěji polovičním závěrem na dominantě,
- *závětí* obvykle začíná shodně, ale uzavírá se celým závěrem na tónice.

Pravidelné členění 2 + 2 + 4 + 4 je vzor klasicismu; ve skutečných skladbách se rozšiřuje, zkracuje i překrývá (podrobně díl III).`],
  formy: [`
*Forma* je plán skladby. Označuje se písmeny: A je první myšlenka, B jiná. *A B A* znamená, že se začátek na konci vrátí; *rondo* A B A C A se k němu vrací pořád.

Největší plán je *sonátová forma*: dvě témata se představí, pomíchají a vrátí. Víc skladeb za sebou tvoří *cyklus*, třeba suitu, sonátu nebo symfonii.`, `
Základní formy (písňové, rondo, variace, sonátová, polyfonní) shrnuje tabulka. Označují se písmeny podle tematické shody a kontrastu dílů; rozhoduje také tonální plán.

Z vět vznikají *cykly*: *suita* (sled tanců – allemande, courante, sarabande, gigue a další) a *sonátový cyklus* (sonáta, smyčcový kvartet, symfonie, koncert pro sólový nástroj a orchestr), zpravidla třívětý až čtyřvětý s první větou v sonátové formě. Podrobně je rozebírá díl III.`],
  nastroje: [`
V orchestru jsou čtyři skupiny: *smyčce*, *dřeva*, *žestě* a *bicí*. K nim občas harfa, klavír nebo celesta. V partituře jsou dřeva nahoře a smyčce dole.

Některé nástroje hrají něco jiného, než mají napsáno. Trubka *in B* přečte c a zazní b. Dělá se to proto, aby hráč mohl na různě velkých nástrojích používat stejné hmaty.`, `
Symfonický orchestr se dělí na smyčcové, dřevěné dechové, žesťové a bicí nástroje, přistupují harfa, klavír, celesta. V partituře shora: dřeva, žestě, bicí, (harfa), smyčce.

*Transponující nástroje* znějí jinak, než jsou notovány; údaj *in B* znamená, že zapsané c zní jako b. Důvodem je jednotný prstoklad u rodiny nástrojů různé velikosti, u žesťů historicky i ladění přirozené řady. Nástroje in B znějí o velkou sekundu níž (basklarinet a tenorsaxofon zapsané v houslovém klíči o velkou nonu), in F (lesní roh, anglický roh) o kvintu níž, in Es se liší podle nástroje. Podrobně díl VIII.`],
  hlasy: [`
Ženské hlasy jsou od nejvyššího *soprán*, *mezzosoprán* a *alt*, mužské *tenor*, *baryton* a *bas*. Děti zpívají zhruba tam, kde soprán a alt.

Ve sboru se obvykle zpívá čtyřhlasně: soprán, alt, tenor, bas.`, `
Ženské hlasy: soprán, mezzosoprán, alt; mužské: tenor, baryton, bas; dětský hlas odpovídá přibližně sopránu a altu. Základní čtyřhlas (SATB) tvoří soprán, alt, tenor a bas; orientační rozsahy pro sazbu jsou na obrázku. Skutečné rozsahy cvičených hlasů jsou větší a obory se dělí i podle barvy a *tessitury* (polohy, v níž se part převážně pohybuje). Zápis tenoru v houslovém klíči s osmičkou zní o oktávu níž.`],
});
