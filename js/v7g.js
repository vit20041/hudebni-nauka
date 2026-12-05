/* Dvojí výklad – rozšíření Dějin popu a jazzu (oddíly z d7-dpj.js). Klíče oddílů se dopočítají podle názvu. */
'use strict';
(() => {
  const V = {
    2: {
      'Africké kořeny': [`
Otroci přivezení z Afriky si s sebou nesli hudbu: zpěv, kdy jeden předzpívá a ostatní odpovídají, složité rytmy hrané najednou a tóny, které jsou „mezi“ durem a mollem. Z toho později vyrostlo blues, gospel i jazz. V New Orleans se otroci směli o nedělích scházet na *Congo Square* a hrát tam.`, `
Africké dědictví v americké hudbě se projevuje především v principu *call and response*, v *polyrytmii* a důrazu na lehké doby, v intonaci *blue notes* (mikrotónově snížená tercie, septima a kvinta), v improvizaci a v práci s barvou hlasu (growl, falzet, glissando). Tyto prvky se v Americe spojily s evropskou harmonií, hymnami a pochody. New Orleans s Congo Square a kreolskou kulturou je místem, kde se setkání obou tradic projevilo nejvýrazněji.`],
      'Minstrel show a populární hudba 19. století': [`
V 19. století byla v Americe nejoblíbenější zábavou *minstrel show*: herci s načerněnými tvářemi zpívali a tančili a zesměšňovali černochy. Dnes je to považováno za rasistické, ale díky ní se rozšířilo banjo a nové písně. Vedle toho hrály dechové kapely pochody *Johna Philipa Souse*.`, `
*Minstrel show* (od 40. let 19. století) byla první masovou formou americké populární zábavy; její stereotypy jsou dnes chápány jako rasistické, hudebně však šířila synkopovanou melodiku, banjo a tance (cakewalk). Písně Stephena Fostera tvoří první americký populární repertoár. Z newyorské *Tin Pan Alley* vychází od 80. let 19. století průmysl populární písně (notové vydání, song pluggers). Dechové kapely (Sousa) daly vzor obsazení i pochodové formě, z nichž vyšly marching bands a raný jazz.`],
    },
    4: {
      'Blues ve 20. letech': [`
Ve 20. letech se blues začalo nahrávat na desky. Ve městech zpívaly hlavně *ženy* s jazzovou kapelou, nejslavnější byla *Bessie Smith*. Na venkově na jihu zpívali *muži s kytarou*, třeba Robert Johnson. Jejich písně později převzali rockoví hudebníci.`, `
Úspěch nahrávky Crazy Blues (Mamie Smith, 1920) otevřel trh *race records*. *Classic blues* zpěvaček (Ma Rainey, Bessie Smith) vychází z vaudevillu a nahrává se s jazzovými sólisty (Armstrong). *Country (delta) blues* je improvizovanější, s volnou formou a technikou slide (Patton, Son House, Robert Johnson); jeho nahrávky se staly v 60. letech zdrojem britského bluesrocku. Klavírní blues barů a rent parties vede k boogie-woogie.`],
      'Bílí hudebníci a symfonický jazz': [`
První jazzovou desku nenatočili černí hudebníci, ale bělošská kapela *Original Dixieland Jass Band* (1917). Ve 20. letech se jazz dostal do velkých sálů: *Paul Whiteman* hrál jazz s velkým orchestrem a na jeho koncertě zazněla poprvé Rhapsody in Blue.`, `
Jazz se šíří nahrávkami a migrací z New Orleans do Chicaga a New Yorku. Bělošští hudebníci (ODJB, chicagští Austin High Gang, Bix Beiderbecke) přebírají a stylizují černošský jazz, Paul Whiteman vytváří komerčně úspěšný *symfonický jazz* s notovanými aranžmá. V New Yorku Fletcher Henderson a Duke Ellington zakládají formát big bandu; Armstrongův pobyt u Hendersona přenesl do aranžované hudby sólistické pojetí, které vedlo ke swingu.`],
    },
    6: {
      'Rozhlas, gramofon a zvukový film v ČSR': [`
Ve 20. letech přišlo do Československa rádio a gramofon. Lidé si poprvé mohli doma pustit taneční hudbu z Ameriky. Od roku 1930 se ve filmech zpívalo a písničky z filmů zpívala celá republika.`, `
Pravidelné vysílání *Radiojournalu* (1923) a rozšíření gramofonu změnily poslech: populární hudba se šíří rychle a celostátně. Zvukový film po roce 1930 vytváří filmový šlágr, na němž se podílejí skladatelé populární hudby (Ježek, Hašler, Kmoch v dechovce) a hvězdy (Burian, Plachta). Domácí firmy Ultraphon a Esta nahrávají taneční orchestry, zahraniční koncerny (His Master’s Voice, Odeon) mají v Praze pobočky.`],
      'Taneční hudba a první jazzmani': [`
Po roce 1918 se v Praze tančily módní americké tance: shimmy, foxtrot a charleston. V kavárnách hrály salonní orchestry a začaly hrát i jazz. *E. F. Burian* o jazzu napsal knihu a *R. A. Dvorský* vedl populární kapelu Melody Boys.`, `
Jazz přichází do ČSR ve 20. letech jako módní taneční hudba a zároveň jako podnět avantgardy (Devětsil, E. F. Burian, Schulhoff). Salonní a taneční orchestry kaváren a hotelů přebírají foxtroty a šimmy v notových úpravách, improvizace je zprvu vzácná. R. A. Dvorský spojil roli kapelníka, zpěváka a nakladatele, Karel Hašler navazoval na pražský kabaret. Teprve Ježkův orchestr a swingové soubory 30. let přinášejí jazz v užším smyslu.`],
    },
    8: {
      'Kansas City a riffový swing': [`
V *Kansas City* se ve 30. letech hrálo celou noc. Kapely tam nepotřebovaly noty: dechové sekce si podávaly krátké opakované motivy (*riffy*) a nad nimi improvizovali sólisté. Nejslavnější byl orchestr *Counta Basieho* s lehkou, houpavou rytmikou.`, `
Kansas City jazz vznikl v prostředí tolerovaném politickou mašinérií T. Pendergasta: noční kluby, jam sessions a soutěže sólistů. Charakteristické jsou *head arrangements*, bluesová forma, riffové pozadí a lehká rovnoměrná rytmika (čtyři doby na kontrabas a činel hi-hat) Basieho „All-American Rhythm Section“. Lester Young přinesl uvolněné frázování a lehký tón, které připravily cool jazz; z prostředí vzešel i Charlie Parker.`],
      'Zpěváci swingové éry': [`
Díky mikrofonu se zpěváci nemuseli překřikovat orchestr. Mohli zpívat potichu a osobně, jako by mluvili k jednomu posluchači. Tak zpíval *Bing Crosby*. Jazzové zpěvačky *Billie Holiday* a *Ella Fitzgerald* frázovaly jako nástroj.`, `
Elektrický mikrofon a rozhlas umožnily *crooning*, intimní styl zpěvu (Crosby, později Sinatra), který se stal hlavním proudem populární písně. Zpěváci big bandů postupně předstihli kapelníky a po válce se z nich staly sólové hvězdy. Billie Holiday rozvinula nástrojové frázování a výrazovou práci s textem (Strange Fruit jako protest proti lynčování), Ella Fitzgerald dokonalou intonaci a scat.`],
    },
    10: {
      'Bebop: hudební prostředky': [`
Bebop je hudba pro poslech, ne pro tanec. Hraje se rychle a melodie jsou plné krátkých not. Muzikanti si často vzali harmonii známé písně a vymysleli k ní novou, složitou melodii. Bubeník udržuje rytmus na činelu a velkým bubnem dává nečekané údery.`, `
Bebop proměňuje jazzový jazyk: harmonický rytmus se zhušťuje (vkládané II–V, substituce), sólista vychází z tenzí a chromatických obchvatů, typická je snížená kvinta. *Contrafacts* (Ornithology, Anthropology, Donna Lee) dávají tvůrcům vlastní témata bez autorských poplatků za melodii. Rytmika se uvolňuje: pulz drží činel ride a kontrabas, velký buben a malý buben dávají nepravidelné akcenty (Kenny Clarke), klavír komping (Bud Powell, Monk). Forma je téma unisono – sóla – téma.`],
      'Swing za války a jump blues': [`
Za války hrály big bandy pro vojáky, ale po válce byly příliš drahé. Místo nich nastoupily malé skupiny a zpěváci. *Louis Jordan* hrál s malou kapelou rychlé, veselé blues se saxofony. Z něj se brzy vyvinul rhythm and blues a rock’n’roll.`, `
Válka a následná hospodářská situace (daň ze zábavy, nedostatek benzínu na turné, stávka hudebníků) oslabily big bandy. Glenn Miller se stal symbolem válečného swingu, V-Disky zásobovaly armádu nahrávkami i během stávky. *Jump blues* malých skupin (Louis Jordan, Tympany Five) s shuffle rytmem a saxofonem je přímým předchůdcem rhythm and blues; vokální skupiny vedou k doo-wopu. Zpěváci (Sinatra, Nat King Cole) se stávají hlavním proudem.`],
    },
    12: {
      'Third stream a evropský jazz': [`
Někteří hudebníci chtěli spojit jazz s klasickou hudbou. *Modern Jazz Quartet* hrál jazz s fugami jako komorní soubor. V Evropě mezitím vznikl vlastní jazz, třeba romský kytarista *Django Reinhardt* v Paříži.`, `
*Third stream* (Schuller, 1957) usiluje o syntézu jazzu a evropské artificiální hudby: notované formy, kontrapunkt, symfonický orchestr a improvizace (Schuller, John Lewis, J. J. Johnson). Modern Jazz Quartet vytvořil komorní jazz s barokními formami. Evropa přispívá vlastními osobnostmi už od 30. let (Reinhardt a Grappelli, gypsy jazz) a po válce si buduje samostatnou scénu, která v 70. letech vyústí v estetiku ECM.`],
      'Gramofonové firmy a LP deska': [`
V roce 1948 přišla *dlouhohrající deska* (LP). Místo tří minut se na jednu stranu vešlo asi dvacet. Jazzmani mohli nahrát delší sóla a vznikla *alba* jako celek. Specializované firmy jako *Blue Note* nahrávaly hlavně jazz.`, `
LP (Columbia, 1948) a singl (RCA Victor, 1949) rozdělily trh: singl pro populární hit a jukebox, LP pro delší hudbu a album jako celek. Nezávislé jazzové firmy (Blue Note, Prestige, Riverside, Contemporary) dokumentovaly hard bop a cool jazz, zvukový technik Rudy Van Gelder vytvořil typický zvuk 50. let. LP umožnilo dlouhé improvizace i koncepční alba (Kind of Blue, Time Out).`],
    },
    14: {
      'Memphis, Sun Records a country': [`
V Memphisu měl *Sam Phillips* malé studio Sun Records. Hledal bělocha, který by zpíval jako černí zpěváci, a našel *Elvise Presleyho*. Na Sunu začínali i Johnny Cash a Jerry Lee Lewis. Jejich styl se jmenuje *rockabilly*: country smíchané s rhythm and blues.`, `
*Rockabilly* vzniklo v Memphisu ze spojení bělošského country a hillbilly s černošským rhythm and blues; Sun Records Sama Phillipse je jeho kolébkou (Presley, Perkins, Lewis, Cash, Orbison). Country mělo vlastní průmysl v Nashvillu (Grand Ole Opry, nashvillský sound) a hvězdy jako Hank Williams. Rock’n’roll vznikl prolnutím těchto proudů a díky rozhlasu a televizi oslovil celou generaci bílé mládeže.`],
      'ČSSR: jazz v 60. letech': [`
V 60. letech se v Československu politicky uvolnilo a jazz se mohl hrát svobodněji. Konaly se festivaly a vznikaly nové skupiny. Někteří mladí jazzmani, jako *Jan Hammer* a *Miroslav Vitouš*, odešli po roce 1968 do Ameriky a hráli tam se světovými hvězdami.`, `
Uvolnění 60. let přineslo jazzu oficiální přijetí: Supraphon vydává jazzové desky, vzniká Mezinárodní jazzový festival Praha (1964) a amatérské festivaly. Scéna se diferencuje od swingu přes moderní jazz (SHQ Karla Velebného, Krautgartnerův kvintet) po experimenty Jazz Q. Emigrace po roce 1968 vynesla Hammera a Vitouše do čela světového jazzrocku (Mahavishnu Orchestra, Weather Report).`],
    },
    16: {
      'Motown, Stax a soul': [`
V Detroitu založil *Berry Gordy* firmu *Motown*. Fungovala jako továrna na hity: měla vlastní skladatele, kapelu i učitele vystupování. Její zpěváci, třeba *Stevie Wonder* nebo *The Supremes*, se líbili černým i bílým posluchačům. V Memphisu firma *Stax* nahrávala drsnější soul.`, `
*Soul* spojuje gospelovou vokalitu s rhythm and blues. Motown (Detroit, 1959) vytvořil uhlazený, orchestrálně aranžovaný pop-soul pro integrované publikum (autorský tým Holland–Dozier–Holland, studiová kapela Funk Brothers). Jižanský soul firem Stax a Atlantic (Otis Redding, Aretha Franklin) je syrovější a bližší gospelu. James Brown posunul důraz na rytmus a „one“, čímž položil základ funku. Soul byl spjat s hnutím za občanská práva.`],
      'Festivaly a kontrakultura': [`
Ve druhé polovině 60. let se mladí lidé bouřili proti válce ve Vietnamu a proti zvykům rodičů. Hudba byla jejich hlasem. Na festivalech jako *Woodstock* (1969) se sešly statisíce lidí. Album Beatles *Sgt. Pepper* ukázalo, že rocková deska může být umělecké dílo.`, `
*Kontrakultura* (hippies, protest proti válce ve Vietnamu, občanská práva) učinila z rocku generační manifest. Dylanův přechod k elektrické kytaře (Newport 1965) spojil folkovou angažovanost s rockem, festival v Monterey (1967) představil Hendrixe a Joplin, Woodstock (1969) se stal symbolem generace, zatímco Altamont ukázal jeho temnou stránku. Koncepční album (Sgt. Pepper, 1967) a studiová práce posunuly rock k uměleckým ambicím art rocku.`],
    },
    18: {
      'Elektronické nástroje a studio': [`
V 70. letech přišly do pop music *syntezátory*. Dokázaly vytvořit úplně nové zvuky. Studio se stalo nástrojem samo o sobě: kapely nahrávaly na mnoho stop a skládaly desky jako obraz. Němečtí *Kraftwerk* dělali hudbu skoro jen z elektroniky.`, `
Napěťově řízený analogový syntezátor (Moog, ARP, Minimoog 1970) přechází ze studií elektronické hudby do rocku a jazzu. Mellotron a elektrická piana rozšiřují barvy, vícestopý záznam z alba činí studiovou kompozici (Pink Floyd, Mike Oldfield). Německý krautrock a Kraftwerk vytvářejí elektronický pop s automaty, z nějž vychází synthpop, techno i hip-hop. Fusion využívá elektrické klávesy (Herbie Hancock, Joe Zawinul).`],
      'ČSSR: jazz a jazzová sekce v 70. letech': [`
V době normalizace byla nezávislá kultura hlídaná. *Jazzová sekce* pořádala koncerty a vydávala knížky o umění, které se jinde nesměly vydávat. Režimu to vadilo, a tak ji v roce 1984 zrušil a její vedení zavřel. Na koncertech se hrál jazzrock, třeba skupina *Jazz Q*.`, `
*Jazzová sekce* Svazu hudebníků (1971) se z organizace jazzových příznivců stala centrem nezávislé kultury: Pražské jazzové dny, edice Jazzpetit a Situace (výtvarné umění, underground, literatura). Po rozpuštění (1984) následovalo zatčení a odsouzení vedení (1986–1987), které vyvolalo mezinárodní protesty. Oficiální scénu reprezentovaly rozhlasové orchestry, jazzrock (Jazz Q, Energit) a osobnosti jako Stivín, Viklický nebo Dašek.`],
    },
    20: {
      'MTV, CD a digitální technika': [`
V 80. letech začala vysílat *MTV*, televize, kde běžely jen hudební klipy. Najednou bylo důležité, jak zpěvák vypadá a jak umí tančit. Hvězdami se stali *Michael Jackson* a *Madonna*. Ve stejné době přišlo *CD* a hudební nástroje se začaly propojovat s počítači.`, `
MTV (1981) učinila z videoklipu hlavní propagační médium a upřednostnila vizuální image (Michael Jackson, Madonna, Duran Duran). Digitální technika mění výrobu i distribuci: CD (1982), samplery, bicí automaty (TR-808) a digitální syntezátory (DX7), standard MIDI (1983) a počítačové sekvencery. Na konci 90. let MP3 a Napster narušily model prodeje nosičů a připravily éru streamování.`],
      'Elektronická taneční hudba': [`
V Chicagu a Detroitu vznikla v 80. letech nová taneční hudba ze syntezátorů a bicích automatů: *house* a *techno*. DJ pouštěl desky na party celou noc. V Británii se z toho staly obří *rave* party a v 90. letech další styly jako drum and bass.`, `
*House* (Chicago, kluby Warehouse a Music Box) navazuje na disco s bicím automatem a čtyřdobým kopákem; *techno* (Detroit, Atkins, May, Saunderson) spojuje afroamerický funk s evropskou elektronikou (Kraftwerk). Acid house s Roland TB-303 vyvolal v Británii rave kulturu (1988, „druhé léto lásky“). V 90. letech se scéna štěpí na drum and bass, trance, big beat a trip hop; DJ se stává tvůrcem a remix svébytnou formou.`],
    },
  };
  Object.keys(V).forEach(n => {
    const d = DH.find(x => x.n === +n); if (!d) return;
    const o = {};
    Object.keys(V[n]).forEach(t => { const i = d.secs.findIndex(s => s[0] === t); if (i >= 0) o['o' + i] = V[n][t]; });
    VY.add('dh-' + n, o);
  });
})();
