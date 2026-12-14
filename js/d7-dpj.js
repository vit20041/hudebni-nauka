/* Dějiny popu a jazzu – rozšíření sudých maturitních témat: další oddíly, osobnosti, pojmy, otázky, poslech
   a cvičení Styly jazzu a populární hudby. Oddíly se připojují na konec d.secs, texty Základ / Do hloubky jsou ve v7g.js. */
'use strict';
const DPJ = (() => {
  const T_ = (head, rows) => `<table class="tbl"><tr>${head.map(x => `<th>${x}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
  const P = s => `<p>${s}</p>`;
  const ADD = {
    2: {
      secs: [
        ['Africké kořeny', T_(['Prvek', 'Co to je', 'Kde ho slyšíte dnes'], [['call and response', 'předzpěvák a sbor (nebo dva nástroje) si odpovídají', 'gospel, blues, big band (sekce si odpovídají)'], ['polyrytmie', 'několik rytmických vrstev současně', 'bicí v jazzu, latinská hudba'], ['blue notes', 'snížená tercie, septima (a kvinta) proti durovému doprovodu', 'blues, jazz, rock'], ['improvizace', 'tvorba při provedení', 'jazzové sólo'], ['zabarvení hlasu', 'chraplavost, falzet, glissanda, growl', 'blues, soul, dechové nástroje s dusítkem'], ['Congo Square', 'náměstí v New Orleans, kde se v 19. století o nedělích scházeli otroci k tanci a hudbě', 'symbol afrického dědictví města']])],
        ['Minstrel show a populární hudba 19. století', T_(['Jev', 'Co vědět'], [['minstrel show', 'od 40. let 19. století; běloši (později i černoši) s načerněnými tvářemi parodovali černošský život; zábava dnes vnímaná jako rasistická, ale šířila banjo, cakewalk a písně'], ['Stephen Foster', 'nejoblíbenější písničkář 19. století: Oh! Susanna, Old Folks at Home'], ['John Philip Sousa', '„král pochodu“: The Stars and Stripes Forever (1896); dechové kapely, z nichž vyšly marching bands'], ['Tin Pan Alley', 'čtvrť newyorských nakladatelů populárních písní (od 80. let 19. století)'], ['cakewalk', 'tanec s parodií na chůzi bělošských pánů, předchůdce ragtimu']])],
      ],
      who: [['Stephen Foster', '1826–1864', 'písničkář 19. století', 'Oh! Susanna; Old Folks at Home'], ['John Philip Sousa', '1854–1932', 'skladatel pochodů', 'The Stars and Stripes Forever'], ['W. C. Handy', '1873–1958', '„otec blues“, vydavatel bluesových písní', 'St. Louis Blues; Memphis Blues']],
      terms: [['call and response', 'střídání předzpěváka a sboru'], ['minstrel show', 'varietní představení s parodií černošského života'], ['Tin Pan Alley', 'newyorská čtvrť vydavatelů populárních písní'], ['cakewalk', 'tanec, předchůdce ragtimu'], ['Congo Square', 'místo v New Orleans, kde otroci tančili a hráli']],
      qa: [['Ve kterém městě je Congo Square?', 'v New Orleans', ['v Chicagu', 'v Memphisu', 've Washingtonu']], ['Kdo napsal Oh! Susanna?', 'Stephen Foster', ['Scott Joplin', 'W. C. Handy', 'John Philip Sousa']], ['Co je Tin Pan Alley?', 'čtvrť newyorských vydavatelů populárních písní', ['jazzový klub v Harlemu', 'tanec', 'druh bluesového schématu']], ['Kdo napsal St. Louis Blues?', 'W. C. Handy', ['Bessie Smith', 'Jelly Roll Morton', 'Scott Joplin']]],
      listen: [['Sousa', 'The Stars and Stripes Forever', ''], ['W. C. Handy', 'St. Louis Blues', '']],
    },
    4: {
      secs: [
        ['Blues ve 20. letech', T_(['Proud', 'Znaky', 'Osobnosti'], [['classic blues', 'zpěvačky s jazzovou kapelou, vaudeville, nahrávky „race records“ pro černošské publikum', 'Mamie Smith (Crazy Blues, 1920), Ma Rainey, Bessie Smith („císařovna blues“)'], ['country (delta) blues', 'muž s kytarou, venkov na jihu, volnější forma, slide', 'Charley Patton, Blind Lemon Jefferson, Son House, Robert Johnson (nahrávky 1936–1937)'], ['piano blues', 'klavír v barech a na večírcích (rent parties)', 'předchůdci boogie-woogie']])],
        ['Bílí hudebníci a symfonický jazz', T_(['Rok', 'Událost'], [['1917', 'Original Dixieland Jass Band nahrává první jazzovou desku'], ['1922', 'Louis Armstrong přichází do Chicaga ke King Oliverovi (Creole Jazz Band)'], ['1924', 'koncert Paula Whitemana v Aeolian Hall: premiéra Rhapsody in Blue, „symfonický jazz“'], ['1924–1925', 'Armstrong v big bandu Fletchera Hendersona v New Yorku'], ['1927', 'Bix Beiderbecke: Singin’ the Blues; Duke Ellington začíná hrát v Cotton Clubu']])],
      ],
      who: [['Bessie Smith', '1894–1937', '„císařovna blues“', 'St. Louis Blues; Nobody Knows You When You’re Down and Out'], ['Bix Beiderbecke', '1903–1931', 'bělošský kornetista chicagského stylu', 'Singin’ the Blues; In a Mist'], ['Paul Whiteman', '1890–1967', '„král jazzu“, symfonický jazz', 'objednal Rhapsody in Blue'], ['Fletcher Henderson', '1897–1952', 'průkopník big bandu v New Yorku', 'Sugar Foot Stomp'], ['Robert Johnson', '1911–1938', 'legenda delta blues', 'Cross Road Blues; Sweet Home Chicago']],
      terms: [['classic blues', 'blues zpěvaček 20. let s jazzovou kapelou'], ['country blues', 'venkovské blues zpěváka s kytarou'], ['race records', 'nahrávky určené černošskému publiku'], ['symfonický jazz', 'jazz v úpravě pro velký taneční orchestr (Whiteman)']],
      qa: [['Kdo natočil první jazzovou desku (1917)?', 'Original Dixieland Jass Band', ['King Oliver’s Creole Jazz Band', 'Louis Armstrong Hot Five', 'Paul Whiteman']], ['Která zpěvačka se nazývala „císařovna blues“?', 'Bessie Smith', ['Ma Rainey', 'Mamie Smith', 'Billie Holiday']], ['Kde měla premiéru Rhapsody in Blue (1924)?', 'v Aeolian Hall na koncertě Paula Whitemana', ['v Carnegie Hall s Bennym Goodmanem', 'v Cotton Clubu', 'v Savoy Ballroom']], ['Ke kterému proudu patří Robert Johnson?', 'country (delta) blues', ['classic blues', 'chicagský jazz', 'swing']]],
      listen: [['Bessie Smith', 'St. Louis Blues', 's Louisem Armstrongem'], ['Robert Johnson', 'Cross Road Blues', ''], ['Bix Beiderbecke', 'Singin’ the Blues', '']],
    },
    6: {
      secs: [
        ['Rozhlas, gramofon a zvukový film v ČSR', T_(['Rok', 'Událost'], [['1923', 'začíná vysílat Radiojournal, první pravidelný rozhlas ve střední Evropě'], ['20. léta', 'gramofonové desky zahraničních firem, taneční hudba z desek a rádia'], ['1930', 'nástup zvukového filmu; filmové šlágry se stávají nejpopulárnějšími písněmi'], ['30. léta', 'domácí gramofonové firmy (Ultraphon, Esta) nahrávají taneční orchestry a zpěváky']])],
        ['Taneční hudba a první jazzmani', P('Do kaváren a tančíren přicházejí módní tance z Ameriky: <b>shimmy</b>, <b>foxtrot</b>, <b>charleston</b>, <b>tango</b>.') +
          T_(['Osobnost nebo jev', 'Co vědět'], [['E. F. Burian', 'avantgardista, autor knihy Jazz (1928), divadlo D 34'], ['R. A. Dvorský', 'kapelník Melody Boys, zpěvák, nakladatel populárních písní'], ['Karel Hašler', 'kabaretiér, autor pražských písní a filmových šlágrů'], ['salonní orchestry', 'hrály v kavárnách a hotelech, do repertoáru přibíraly jazzové skladby']])],
      ],
      who: [['E. F. Burian', '1904–1959', 'avantgarda, kniha Jazz', 'Jazz (1928); Vojna'], ['R. A. Dvorský', '1899–1966', 'kapelník Melody Boys', 'Melody Boys']],
      terms: [['shimmy', 'americký tanec 20. let s třesením ramen'], ['charleston', 'rychlý americký tanec 20. let'], ['Radiojournal', 'první československý rozhlas (od 1923)']],
      qa: [['Kdy začal vysílat Radiojournal?', '1923', ['1918', '1930', '1945']], ['Kdo napsal knihu Jazz (1928)?', 'E. F. Burian', ['Jaroslav Ježek', 'Jiří Voskovec', 'Karel Hašler']], ['Jak se jmenoval orchestr R. A. Dvorského?', 'Melody Boys', ['Gramoklub', 'Blue Boys', 'Rytmus 34']]],
      listen: [['Karel Hašler', 'Ta naše písnička česká', '']],
    },
    8: {
      secs: [
        ['Kansas City a riffový swing', T_(['Pojem', 'Co to je'], [['Kansas City', 'v době prohibice město nočních klubů s volným nočním hraním a jam sessions'], ['riff', 'krátký opakovaný motiv, který si sekce podávají (call and response)'], ['head arrangement', 'aranžmá domluvené zpaměti, bez not'], ['Count Basie Orchestra', 'lehká rytmika „All-American Rhythm Section“ (Basie, Freddie Green, Walter Page, Jo Jones); One O’Clock Jump'], ['Lester Young', 'tenorsaxofonista s lehkým tónem, předchůdce cool jazzu']])],
        ['Zpěváci swingové éry', T_(['Zpěvák', 'Co vědět'], [['Bing Crosby', 'crooner: díky mikrofonu zpíval tiše a důvěrně; White Christmas'], ['Billie Holiday', 'frázování po vzoru nástrojů, spolupráce s Lesterem Youngem; Strange Fruit (1939)'], ['Ella Fitzgerald', 'objevena u Chicka Webba: A-Tisket, A-Tasket (1938), později mistryně scatu'], ['Frank Sinatra', 'zpěvák orchestru Tommyho Dorseyho (1940–1942), pak sólová hvězda']])],
      ],
      who: [['Count Basie', '1904–1984', 'kapelník, Kansas City swing', 'One O’Clock Jump; Jumpin’ at the Woodside'], ['Lester Young', '1909–1959', 'tenorsaxofonista', 'Lester Leaps In'], ['Bing Crosby', '1903–1977', 'crooner', 'White Christmas'], ['Billie Holiday', '1915–1959', 'jazzová zpěvačka', 'Strange Fruit; God Bless the Child'], ['Ella Fitzgerald', '1917–1996', '„první dáma jazzu“, scat', 'A-Tisket, A-Tasket; How High the Moon']],
      terms: [['riff', 'krátký opakovaný motiv v big bandu'], ['head arrangement', 'aranžmá vytvořené zpaměti'], ['crooner', 'zpěvák, který zpívá tiše do mikrofonu'], ['scat', 'improvizovaný zpěv beze slov']],
      qa: [['Kdo vedl orchestr s „All-American Rhythm Section“?', 'Count Basie', ['Benny Goodman', 'Duke Ellington', 'Glenn Miller']], ['Kdo nazpíval Strange Fruit (1939)?', 'Billie Holiday', ['Ella Fitzgerald', 'Bessie Smith', 'Sarah Vaughan']], ['Co je riff?', 'krátký opakovaný motiv, který si sekce podávají', ['improvizované sólo', 'druh bicí soupravy', 'zpěv beze slov']], ['U kterého kapelníka začínala Ella Fitzgerald?', 'u Chicka Webba', ['u Counta Basieho', 'u Bennyho Goodmana', 'u Duka Ellingtona']]],
      listen: [['Count Basie', 'One O’Clock Jump', ''], ['Billie Holiday', 'Strange Fruit', ''], ['Ella Fitzgerald', 'A-Tisket, A-Tasket', '']],
    },
    10: {
      secs: [
        ['Bebop: hudební prostředky', T_(['Prostředek', 'Co to je'], [['tempo a linie', 'rychlá tempa, dlouhé osminové linie s chromatikou'], ['tenze', 'nóna, undecima, tercdecima; snížená kvinta (flatted fifth) jako typický zvuk'], ['contrafact', 'nová melodie na harmonii známého standardu (Ornithology na How High the Moon)'], ['rhythm changes', 'harmonie Gershwinovy I Got Rhythm, základ mnoha bebopových témat'], ['bicí', 'pulz na činelu ride, nepravidelné akcenty velkého bubnu („bombs“, Kenny Clarke)'], ['obsazení', 'malá skupina: trubka, saxofon, klavír, kontrabas, bicí; unisono téma, sóla, téma'], ['Minton’s Playhouse', 'harlemský klub, kde se na jam sessions bebop rodil']])],
        ['Swing za války a jump blues', T_(['Jev', 'Co vědět'], [['V-Disc', 'gramofonové desky nahrávané pro vojáky (1943–1949), i během stávky hudebníků'], ['Glenn Miller', 'orchestr armádního letectva; Miller zmizel v prosinci 1944 při letu nad kanálem La Manche'], ['jump blues', 'malá skupina se saxofony, shuffle rytmus, humor; Louis Jordan: Caldonia (1945)'], ['vokální skupiny', 'Ink Spots, Mills Brothers; předchůdci doo-wopu'], ['zpěváci', 'konec big bandů, nástup sólových zpěváků (Sinatra, Nat King Cole)']])],
      ],
      who: [['Kenny Clarke', '1914–1985', 'bebopový bubeník', 'Salt Peanuts (s Gillespiem)'], ['Bud Powell', '1924–1966', 'bebopový klavírista', 'Un Poco Loco'], ['Louis Jordan', '1908–1975', 'jump blues, předchůdce R&B', 'Caldonia; Choo Choo Ch’Boogie'], ['Nat King Cole', '1919–1965', 'jazzový klavírista a zpěvák', 'Straighten Up and Fly Right; Mona Lisa']],
      terms: [['contrafact', 'nová melodie na harmonii známé písně'], ['rhythm changes', 'harmonický sled písně I Got Rhythm'], ['flatted fifth', 'snížená kvinta, typický zvuk bebopu'], ['jump blues', 'tanečně rytmizované blues malých skupin 40. let'], ['V-Disc', 'desky pro americké vojáky']],
      qa: [['Na harmonii které písně je postavena Parkerova Ornithology?', 'How High the Moon', ['I Got Rhythm', 'Cherokee', 'Body and Soul']], ['Ve kterém klubu se na jam sessions rodil bebop?', 'v Minton’s Playhouse', ['v Cotton Clubu', 'v Savoy Ballroom', 'v Birdlandu']], ['Kdo nahrál Caldonia (1945)?', 'Louis Jordan', ['Count Basie', 'Charlie Parker', 'Nat King Cole']], ['Co je contrafact?', 'nová melodie na harmonii známého standardu', ['improvizace bez harmonie', 'zpěv beze slov', 'bluesové schéma']]],
      listen: [['Charlie Parker', 'Ornithology', ''], ['Louis Jordan', 'Caldonia', ''], ['Bud Powell', 'Un Poco Loco', '']],
    },
    12: {
      secs: [
        ['Third stream a evropský jazz', T_(['Jev', 'Co vědět'], [['third stream', 'spojení jazzu a artificiální hudby; termín Gunthera Schullera (1957)'], ['Modern Jazz Quartet', 'John Lewis: komorní jazz s fugami a barokními formami (Django, Vendome)'], ['Django Reinhardt', 'romský kytarista, Quintette du Hot Club de France se Stéphanem Grappellim (od 1934)'], ['Skandinávie a Německo', 'evropská jazzová scéna se po válce osamostatňuje; později firma ECM']])],
        ['Gramofonové firmy a LP deska', T_(['Rok', 'Událost'], [['1939', 'Alfred Lion zakládá firmu Blue Note (později hard bop)'], ['1948', 'Columbia uvádí dlouhohrající desku LP (33⅓ ot./min.)'], ['1949', 'RCA Victor uvádí singl (45 ot./min.); vzniká Prestige'], ['50. léta', 'zvukový technik Rudy Van Gelder nahrává většinu desek Blue Note a Prestige'], ['1959', 'Kind of Blue (Columbia) a Time Out (Dave Brubeck) se stávají bestsellery LP']])],
      ],
      who: [['Gunther Schuller', '1925–2015', 'third stream, hornista a skladatel', 'Transformation'], ['John Lewis', '1920–2001', 'pianista, vedoucí Modern Jazz Quartet', 'Django; Vendome'], ['Django Reinhardt', '1910–1953', 'romský jazzový kytarista', 'Minor Swing; Nuages'], ['Dave Brubeck', '1920–2012', 'cool jazz, liché takty', 'Time Out; Take Five']],
      terms: [['third stream', 'spojení jazzu s artificiální hudbou'], ['LP', 'dlouhohrající deska 33⅓ ot./min. (1948)'], ['Blue Note', 'jazzová gramofonová firma založená 1939']],
      qa: [['Kdo zavedl termín third stream?', 'Gunther Schuller', ['John Lewis', 'Miles Davis', 'Leonard Bernstein']], ['Kdo hrál s Djangem Reinhardtem v Quintette du Hot Club de France?', 'Stéphane Grappelli', ['Joe Venuti', 'Jean-Luc Ponty', 'Stuff Smith']], ['Která firma uvedla LP desku (1948)?', 'Columbia', ['RCA Victor', 'Blue Note', 'Decca']], ['Na kterém albu je Take Five?', 'Time Out (Dave Brubeck)', ['Kind of Blue', 'Giant Steps', 'Birth of the Cool']]],
      listen: [['Modern Jazz Quartet', 'Django', ''], ['Django Reinhardt', 'Minor Swing', ''], ['Dave Brubeck', 'Take Five', '']],
    },
    14: {
      secs: [
        ['Memphis, Sun Records a country', T_(['Jev', 'Co vědět'], [['Sun Records', 'firma Sama Phillipse v Memphisu; 1954 první nahrávka Elvise Presleyho That’s All Right'], ['rockabilly', 'spojení country a rhythm and blues: Carl Perkins (Blue Suede Shoes), Jerry Lee Lewis, Johnny Cash'], ['Million Dollar Quartet', 'improvizované setkání Presleyho, Perkinse, Lewise a Cashe v Sun Studiu (1956)'], ['Nashville', 'centrum country; rozhlasový pořad Grand Ole Opry (od 1925)'], ['Hank Williams', 'nejvlivnější zpěvák country 40. a 50. let: Your Cheatin’ Heart']])],
        ['ČSSR: jazz v 60. letech', T_(['Jev', 'Co vědět'], [['uvolnění', 'jazz už není zakázaný, vycházejí desky Supraphonu, vznikají festivaly'], ['Mezinárodní jazzový festival Praha', 'od roku 1964, hostily ho světové hvězdy'], ['Jazz Q', 'skupina Martina Kratochvíla a Jiřího Stivína (1964), později jazzrock'], ['Junior Trio', 'Jan Hammer, Miroslav a Alan Vitoušovi; Hammer a M. Vitouš po roce 1968 uspěli v USA'], ['další osobnosti', 'Karel Krautgartner, Karel Velebný (SHQ), Laco Déczi, Luděk Hulan']])],
      ],
      who: [['Sam Phillips', '1923–2003', 'majitel Sun Records', 'objevil Elvise Presleyho'], ['Johnny Cash', '1932–2003', 'country a rockabilly', 'I Walk the Line; Folsom Prison Blues'], ['Hank Williams', '1923–1953', 'zpěvák country', 'Your Cheatin’ Heart'], ['Miroslav Vitouš', '*1947', 'český kontrabasista, Weather Report', 'Infinite Search'], ['Jan Hammer', '*1948', 'klávesista, Mahavishnu Orchestra', 'Miami Vice Theme']],
      terms: [['rockabilly', 'spojení country a R&B v 50. letech'], ['Grand Ole Opry', 'nashvillský rozhlasový pořad country (od 1925)'], ['Sun Records', 'memphiská firma, která objevila Elvise']],
      qa: [['Kdo založil Sun Records?', 'Sam Phillips', ['Berry Gordy', 'Ahmet Ertegun', 'Alan Freed']], ['Která píseň byla první nahrávkou Elvise u Sun Records (1954)?', 'That’s All Right', ['Heartbreak Hotel', 'Hound Dog', 'Love Me Tender']], ['Od kterého roku se konal Mezinárodní jazzový festival Praha?', '1964', ['1948', '1956', '1977']], ['Ve které skupině hrál Miroslav Vitouš v USA?', 'Weather Report', ['Mahavishnu Orchestra', 'Return to Forever', 'Modern Jazz Quartet']]],
      listen: [['Elvis Presley', 'That’s All Right', 'Sun Records 1954'], ['Johnny Cash', 'I Walk the Line', ''], ['Hank Williams', 'Your Cheatin’ Heart', '']],
    },
    16: {
      secs: [
        ['Motown, Stax a soul', T_(['Firma', 'Co vědět', 'Hvězdy'], [['Motown (Detroit, 1959)', 'Berry Gordy, „Hitsville U.S.A.“; uhlazený pop-soul pro bílé i černé publikum, domácí skladatelé a studiová kapela', 'The Supremes, The Temptations, Stevie Wonder, Marvin Gaye, Jackson 5'], ['Stax (Memphis)', 'syrovější jižanský soul, dechová sekce', 'Otis Redding, Sam & Dave, Booker T. & the M.G.’s'], ['Atlantic', 'R&B a soul', 'Aretha Franklin (Respect, 1967), Ray Charles'], ['James Brown', 'rytmus na první době („on the one“), předzvěst funku', 'Papa’s Got a Brand New Bag']])],
        ['Festivaly a kontrakultura', T_(['Rok', 'Událost'], [['1965', 'Bob Dylan hraje na Newportském folkovém festivalu s elektrickou kytarou'], ['1967', 'festival v Monterey (Jimi Hendrix, Janis Joplin, Otis Redding); „léto lásky“; Beatles: Sgt. Pepper’s Lonely Hearts Club Band'], ['1969', 'Woodstock (15.–18. srpna), asi 400 000 lidí; koncert v Altamontu končí násilím'], ['1970', 'festival na ostrově Wight; rozpad Beatles']])],
      ],
      who: [['Berry Gordy', '*1929', 'zakladatel Motown', 'Hitsville U.S.A.'], ['Otis Redding', '1941–1967', 'soul, firma Stax', '(Sittin’ On) The Dock of the Bay'], ['Aretha Franklin', '1942–2018', '„královna soulu“', 'Respect; Think'], ['Marvin Gaye', '1939–1984', 'Motown, soul', 'I Heard It Through the Grapevine; What’s Going On'], ['James Brown', '1933–2006', '„kmotr soulu“, předchůdce funku', 'Papa’s Got a Brand New Bag; I Got You (I Feel Good)']],
      terms: [['Motown', 'detroitská firma uhlazeného soulu (1959)'], ['Stax', 'memphiská firma jižanského soulu'], ['kontrakultura', 'hnutí mládeže proti hodnotám konzumní společnosti'], ['koncepční album', 'album jako celek s jednotícím nápadem (Sgt. Pepper)']],
      qa: [['Kdo založil firmu Motown?', 'Berry Gordy', ['Sam Phillips', 'Jerry Wexler', 'Phil Spector']], ['Kdy se konal festival Woodstock?', '1969', ['1965', '1967', '1972']], ['Kdo nazpíval Respect (1967)?', 'Aretha Franklin', ['Diana Ross', 'Janis Joplin', 'Tina Turner']], ['Na kterém festivalu Bob Dylan poprvé hrál s elektrickou kytarou (1965)?', 'na Newportském folkovém festivalu', ['ve Woodstocku', 'v Monterey', 'na ostrově Wight']]],
      listen: [['Aretha Franklin', 'Respect', ''], ['Marvin Gaye', 'I Heard It Through the Grapevine', ''], ['Otis Redding', 'The Dock of the Bay', '']],
    },
    18: {
      secs: [
        ['Elektronické nástroje a studio', T_(['Nástroj nebo technika', 'Co vědět', 'Příklad'], [['syntezátor Moog', 'modulární, od 1970 přenosný Minimoog', 'W. Carlos: Switched-On Bach (1968); Emerson, Lake & Palmer'], ['Mellotron', 'klávesy přehrávající pásky se záznamem nástrojů', 'King Crimson, Moody Blues'], ['Fender Rhodes', 'elektrické piano', 'Miles Davis, Weather Report'], ['vícestopý záznam', '16 a 24 stop, album jako studiové dílo', 'Pink Floyd: The Dark Side of the Moon (1973)'], ['elektronický pop', 'syntezátory a automaty', 'Kraftwerk: Autobahn (1974); Tangerine Dream']])],
        ['ČSSR: jazz a jazzová sekce v 70. letech', T_(['Jev', 'Co vědět'], [['Jazzová sekce', 'založena 1971 při Svazu hudebníků; pořádala Pražské jazzové dny a vydávala edici Jazzpetit; rozpuštěna 1984, vedení zatčeno 1986'], ['jazzrock', 'Jazz Q (Martin Kratochvíl), Energit, Impuls'], ['osobnosti', 'Jiří Stivín, Emil Viklický, Karel Růžička, Rudolf Dašek'], ['Československý rozhlas', 'Taneční orchestr Čs. rozhlasu (Josef Vobruba, Kamil Hála)']])],
      ],
      who: [['Wendy Carlos', '*1939', 'průkopnice syntezátoru', 'Switched-On Bach'], ['Kraftwerk', 'od 1970', 'elektronický pop', 'Autobahn; Trans-Europe Express'], ['Emil Viklický', '*1948', 'jazzový pianista a skladatel', 'Okno']],
      terms: [['Minimoog', 'přenosný monofonní syntezátor (1970)'], ['Mellotron', 'klávesový nástroj s páskovými záznamy'], ['Jazzová sekce', 'organizace podporující jazz a nezávislou kulturu (1971–1984)']],
      qa: [['Kdy byla založena Jazzová sekce?', '1971', ['1964', '1977', '1984']], ['Které album Kraftwerk vyšlo v roce 1974?', 'Autobahn', ['Computer World', 'The Dark Side of the Moon', 'Oxygène']], ['Na jakém nástroji je nahrané album Switched-On Bach?', 'na syntezátoru Moog', ['na Mellotronu', 'na Hammondových varhanách', 'na Fender Rhodes']]],
      listen: [['Kraftwerk', 'Autobahn', ''], ['Pink Floyd', 'Money', 'The Dark Side of the Moon'], ['Jazz Q', 'Symbiosis', '']],
    },
    20: {
      secs: [
        ['MTV, CD a digitální technika', T_(['Rok', 'Událost'], [['1980', 'bicí automat Roland TR-808, základ zvuku hip-hopu a elektronické hudby'], ['1981', '1. srpna začíná vysílat MTV, první klip Video Killed the Radio Star (The Buggles)'], ['1982', 'kompaktní disk (CD); Michael Jackson: Thriller, nejprodávanější album historie'], ['1983', 'standard MIDI spojuje nástroje a počítače; syntezátor Yamaha DX7'], ['1999', 'Napster: sdílení hudby ve formátu MP3 otřásá hudebním průmyslem']])],
        ['Elektronická taneční hudba', T_(['Styl', 'Kde a kdy', 'Znaky a jména'], [['house', 'Chicago, 80. léta', 'čtyřdobý kopák, disco a soul; Frankie Knuckles'], ['techno', 'Detroit, 80. léta', 'strojový zvuk, syntezátory; Juan Atkins, Derrick May, Kevin Saunderson'], ['acid house', 'Chicago a Británie, konec 80. let', 'basový syntezátor Roland TB-303, rave party'], ['drum and bass', 'Británie, 90. léta', 'rychlé breakbeaty, hluboký bas'], ['trip hop', 'Bristol, 90. léta', 'pomalé rytmy, samply; Massive Attack, Portishead']])],
      ],
      who: [['Madonna', '*1958', '„královna popu“ 80. let', 'Like a Virgin; Like a Prayer'], ['Frankie Knuckles', '1955–2014', '„kmotr house“', 'Your Love'], ['Juan Atkins', '*1962', 'průkopník detroitského techna', 'Clear (Cybotron)'], ['Massive Attack', 'od 1988', 'trip hop', 'Unfinished Sympathy; Teardrop']],
      terms: [['MTV', 'hudební televize (od 1981)'], ['MIDI', 'standard pro propojení elektronických nástrojů (1983)'], ['house', 'taneční hudba z Chicaga 80. let'], ['techno', 'elektronická taneční hudba z Detroitu'], ['trip hop', 'pomalá elektronická hudba z Bristolu']],
      qa: [['Který klip zahájil vysílání MTV (1981)?', 'Video Killed the Radio Star', ['Thriller', 'Money for Nothing', 'Billie Jean']], ['Ze kterého města pochází techno?', 'z Detroitu', ['z Chicaga', 'z Bristolu', 'z Berlína']], ['Které album je nejprodávanějším v historii?', 'Michael Jackson: Thriller', ['Pink Floyd: The Dark Side of the Moon', 'AC/DC: Back in Black', 'Madonna: Like a Virgin']], ['Ve kterém roce vznikl standard MIDI?', '1983', ['1975', '1990', '1969']]],
      listen: [['Frankie Knuckles', 'Your Love', ''], ['Massive Attack', 'Teardrop', ''], ['Michael Jackson', 'Billie Jean', '']],
    },
  };
  DH.forEach(d => {
    const a = ADD[d.n]; if (!a) return;
    const has = (arr, k) => arr.some(x => x[0] === k);
    a.secs.forEach(s => { if (!has(d.secs, s[0])) d.secs.push(s); });
    a.who.forEach(w => { if (!d.who.some(x => x[0] === w[0])) d.who.push(w); });
    a.terms.forEach(t => { if (!has(d.terms, t[0])) d.terms.push(t); });
    a.qa.forEach(q => { if (!has(d.qa, q[0])) d.qa.push(q); });
    a.listen.forEach(l => d.listen.push(l));
  });

  /* styly: [styl, desetiletí, místo, představitel, rok pro řazení] */
  const ST = [
    ['New Orleans jazz', '1910–1920', 'New Orleans', 'King Oliver', 1910], ['chicagský jazz', '20. léta', 'Chicago', 'Bix Beiderbecke', 1925], ['swing', '30. léta', 'New York a Kansas City', 'Benny Goodman', 1935],
    ['bebop', '40. léta', 'New York (Harlem)', 'Charlie Parker', 1944], ['cool jazz', 'konec 40. a 50. léta', 'New York a Kalifornie', 'Chet Baker', 1950], ['hard bop', '50. léta', 'New York', 'Art Blakey', 1955],
    ['modální jazz', '1959', 'New York', 'Miles Davis: Kind of Blue', 1959], ['free jazz', '1959 a 60. léta', 'New York', 'Ornette Coleman', 1960], ['jazzrock (fusion)', 'konec 60. a 70. léta', 'USA', 'Weather Report', 1970],
    ['rock’n’roll', '50. léta', 'Memphis', 'Elvis Presley', 1955], ['soul', '60. léta', 'Detroit a Memphis', 'Aretha Franklin', 1965], ['funk', 'konec 60. a 70. léta', 'USA', 'James Brown', 1969],
    ['reggae', '70. léta', 'Jamajka', 'Bob Marley', 1973], ['punk', '1976–1977', 'Londýn a New York', 'Sex Pistols', 1977], ['disco', '70. léta', 'New York', 'Donna Summer', 1976],
    ['hip-hop', 'od 70. let', 'New York (Bronx)', 'DJ Kool Herc', 1978], ['house', '80. léta', 'Chicago', 'Frankie Knuckles', 1985], ['techno', '80. léta', 'Detroit', 'Juan Atkins', 1986], ['grunge', 'začátek 90. let', 'Seattle', 'Nirvana', 1991],
  ];
  const styly = {
    id: 'dpj-styly', title: 'Styly jazzu a populární hudby', desc: 'Kdy a kde styl vznikl, kdo ho představuje a který je starší. Devatenáct stylů od New Orleans po grunge.',
    options: [{ key: 't', label: 'Otázky', values: [['mix', 'náhodně'], ['k', 'kdy'], ['m', 'kde'], ['p', 'představitel'], ['s', 'který dřív']] }],
    gen: o => {
      const t = o.t === 'mix' ? pick(['k', 'm', 'p', 's']) : o.t;
      const s = pick(t === "m" ? ST.filter(x => x[2] !== "USA") : ST);
      if (t === 'k') return { html: `Kdy vznikl a vrcholil styl <b>${s[0]}</b>?`, choices: makeChoices(s[1], [...new Set(ST.filter(x => Math.abs(x[4] - s[4]) >= 8).map(x => x[1]))], 4), answer: s[1], explain: `${s[0]}: ${s[1]}, ${s[2]}, ${s[3]}` };
      if (t === 'm') return { html: `Kde vznikl styl <b>${s[0]}</b>?`, choices: makeChoices(s[2], [...new Set(ST.map(x => x[2]).filter(x => x !== s[2] && x !== "USA" && !x.includes(s[2]) && !s[2].includes(x)))].concat(s[2]), 4), answer: s[2], explain: `${s[0]}: ${s[2]} (${s[1]})` };
      if (t === 'p') return { html: `Kdo je typickým představitelem stylu <b>${s[0]}</b>?`, choices: makeChoices(s[3], ST.map(x => x[3]), 4), answer: s[3], explain: `${s[0]}: ${s[3]}` };
      let b; do { b = pick(ST); } while (Math.abs(b[4] - s[4]) < 6);
      const ans = s[4] < b[4] ? s[0] : b[0];
      return { html: 'Který styl vznikl <b>dřív</b>?', choices: [s[0], b[0]], answer: ans, explain: `${s[0]}: ${s[1]}; ${b[0]}: ${b[1]}` };
    }
  };
  const c = Chapters.find(x => x.id === 'dh-2');
  if (c) {
    c.quizzes.push(styly.id);
    const r = c.render;
    c.render = function (b) { const o = r.call(this, b); const cv = [...b.children].find(x => x.id === 'cviceni'); (cv || b).append(Ex(styly)); return o; };
  }
  return { ADD, ST };
})();
