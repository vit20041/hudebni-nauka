/* Asistent: průvodci (krok za krokem na stránce), návody a rady. Motor je v asistent.js */
'use strict';
const ASD = (() => {
  const live = id => () => { const q = $('#' + id); if (q && !q.classList.contains('live')) { const b = q.querySelector('.qbody > .btn.primary'); if (b) b.click(); } };
  const isLive = id => () => { const q = $('#' + id); return !!q && q.classList.contains('live'); };
  const btn = (root, re) => () => { const r = $(root); return r && $$('button', r).find(b => re.test(b.textContent)); };
  const D = id => '#/' + id;

  /* ---------- průvodci: go = stránka, el = prvek (selektor nebo funkce), pre = příprava, ok = poznání, že je krok splněný ---------- */
  const TOURS = [
    { id: 'zacatek', t: 'První kroky', d: 'kde co je a jak se stránka používá', s: [
      { go: '#/', el: '.home .chead', t: 'Úvod', x: 'Učebnice má osm dílů. Každá kapitola má výklad, živé ukázky a cvičení. Projdeme spolu, kde co najdete.' },
      { go: '#/', el: '.nsearch', t: 'Hledání', x: 'Sem napište, co hledáte, třeba „tercie“ nebo „sonáta“. Na háčcích, čárkách ani koncovkách nezáleží. Enter otevře první nález. Na telefonu se obsah otevírá tlačítkem ☰.' },
      { go: '#/', el: '.npart', t: 'Předměty', x: 'Menu je rozdělené podle předmětů ŠVP, nahoře je Maturita. Klepnutím na předmět se rozbalí jeho kapitoly; první je vždy přehled učiva po ročnících. Číslo vpravo je počet kapitol. U kapitoly, kde už máte zvládnutá cvičení, uvidíte zlomek nebo ✓.' },
      { go: '#/', el: '.nfoot', t: 'Nástroje', x: '<b>Sluch</b> jsou všechna poslechová cvičení, <b>Laboratoř</b> pojmenuje, co hrajete, v <b>Testech</b> si sestavíte vlastní test, <b>Pokrok</b> ukazuje úspěšnost a v <b>Nastavení</b> je zvuk, MIDI a mikrofon.' },
      { go: '#/', el: '#theme', t: 'Světlý a tmavý vzhled', x: 'Tímto tlačítkem se přepíná vzhled stránky. Volba se pamatuje.' },
      { go: '#/', el: '#asbtn', t: 'Asistent', x: 'Tady asistenta kdykoliv znovu otevřete. Na počítači stačí i klávesa <kbd>?</kbd>. Na každé stránce nabídne rady k tomu, co je na ní.' },
    ] },
    { id: 'kapitola', t: 'Jak číst kapitolu', d: 'úrovně výkladu, ukázky, obsah kapitoly', s: [
      { go: D('intervaly'), el: '.ctoc', t: 'Obsah kapitoly', x: 'Odkazy skočí rovnou na oddíl. Cvičení bývají na konci.' },
      { go: D('intervaly'), el: '.vysw', t: 'Základ a Do hloubky', x: '<b>Základ</b> vysvětluje jednoduše, <b>Do hloubky</b> přidává odborný výklad. Přepnutí platí pro celou učebnici a pamatuje se. Zkuste si ho.', ok: () => $$('.vysw button')[1] && $$('.vysw button')[1].classList.contains('on') },
      { go: D('intervaly'), el: () => $$('#main .sec .btn').find(b => /^▶/.test(b.textContent)), t: 'Ukázky', x: 'Tlačítko ▶ zahraje ukázku. Nic se nepřehrává samo, zvuk se ozve až po klepnutí. První přehrání může chvíli trvat, stahují se nahrávky.' },
      { go: D('intervaly'), el: '.pn', t: 'Další kapitola', x: 'Dole přejdete na předchozí nebo další kapitolu.' },
    ] },
    { id: 'cviceni', t: 'Jak cvičit', d: 'nastavení, způsoby odpovědi, co znamená zvládnuto', s: [
      { go: D('intervaly'), el: '#q-iv-urci', t: 'Cvičení', x: 'Každé cvičení je v takovém rámečku. Nahoře je zadání, vpravo vaše úspěšnost.' },
      { go: D('intervaly'), el: '#q-iv-urci .qopts', t: 'Obtížnost', x: 'Tady nastavíte, co se bude zkoušet. Začněte úzkým výběrem a rozšiřte ho, až bude úspěšnost kolem 90 %. Nastavení se pamatuje.' },
      { go: D('intervaly'), el: '#q-iv-urci .qbody', t: 'Začněte', x: 'Klepněte na <b>Začít cvičení</b>.', ok: isLive('q-iv-urci') },
      { go: D('intervaly'), el: '#q-iv-stavba .qmodes', pre: live('q-iv-stavba'), t: 'Způsob odpovědi', x: 'Ukázka z vedlejšího cvičení. Když jde odpovídat víc způsoby, vyberete si tady: výběr z možností, klaviatura nebo MIDI, zápis do osnovy, zpěv. Cvičení, která to neumožňují, tenhle řádek nemají.' },
      { go: D('intervaly'), el: '#q-iv-urci .qinput', pre: live('q-iv-urci'), t: 'Odpovězte', x: 'Zkuste odpovědět. Hned uvidíte, jestli je to správně, i se zdůvodněním.', ok: () => !!$('#q-iv-urci .qfb.good, #q-iv-urci .qfb.bad, #q-iv-urci .qfb.show') },
      { go: D('intervaly'), el: '#q-iv-urci .qctrl', pre: live('q-iv-urci'), t: 'Dál nebo řešení', x: 'Když nevíte, klepněte na <b>Ukázat řešení</b> (počítá se jako chyba). Po odpovědi pokračuje <b>Další příklad</b> nebo klávesa <kbd>Enter</kbd>.' },
      { go: D('intervaly'), el: '#q-iv-urci .qscore', t: 'Zvládnuto', x: 'Cvičení je zvládnuté, když má aspoň 20 posledních pokusů a z nich nejméně 90 % správně. Počítá se posledních 30 pokusů, starší chyby tedy časem vypadnou.' },
    ] },
    { id: 'zapis', t: 'Zápis do osnovy', d: 'jak zapisovat noty myší i prstem', s: [
      { go: D('intervaly'), el: '#q-iv-stavba', pre: live('q-iv-stavba'), t: 'Cvičení se zápisem', x: 'Třeba „Postavte interval“ jde řešit zápisem do osnovy.' },
      { go: D('intervaly'), el: '#q-iv-stavba .qmodes', pre: () => { live('q-iv-stavba')(); const b = btn('#q-iv-stavba .qmodes', /Zápis/)(); if (b && !b.classList.contains('on')) b.click(); }, t: 'Zápis do osnovy', x: 'Vyberte způsob <b>Zápis do osnovy</b>.' },
      { go: D('intervaly'), el: '#q-iv-stavba .altrow', t: 'Posuvka předem', x: 'Posuvku vyberte dřív, než notu zapíšete. V cvičeních s předznamenáním se bere v úvahu samo.' },
      { go: D('intervaly'), el: '#q-iv-stavba .qstaff.write', t: 'Zapište notu', x: 'Myší klepněte rovnou na místo v osnově. Prstem notu nejdřív umístíte, šipkami ▲ ▼ ji posunete o stupeň a potvrdíte tlačítkem <b>Zapsat</b>. Tlačítko <b>Zpět</b> poslední notu odebere.' },
    ] },
    { id: 'klavesy', t: 'Hraní: klaviatura, počítač, MIDI', d: 'tři způsoby, jak zahrát odpověď', s: [
      { go: D('lab'), el: '.qpiano', t: 'Klaviatura na obrazovce', x: 'Hrajte myší nebo prsty, na dotykové obrazovce i víc tóny najednou. Na telefonu se klaviatura posouvá do strany.' },
      { go: D('lab'), el: '.labout', t: 'Co hraju', x: 'Laboratoř pojmenuje tón, interval nebo akord i s obratem. Zkuste zahrát c, e a g.', ok: () => !/Zahrajte/.test(($('.labout .lname') || {}).textContent || '') },
      { go: D('lab'), el: '.labctl', t: 'Podržet tóny', x: 'Myší nejde držet víc kláves, proto zapněte <b>Podržet tóny po puštění</b> a naklikejte akord postupně.' },
      { go: D('nastaveni'), el: '#pc', t: 'Klávesnice počítače', x: '<kbd>A</kbd> až <kbd>K</kbd> jsou bílé klávesy, <kbd>W</kbd> <kbd>E</kbd> <kbd>T</kbd> <kbd>Z</kbd> <kbd>U</kbd> černé. <kbd>Q</kbd> posune o oktávu dolů, <kbd>X</kbd> nahoru. Dá se to tu i vypnout.' },
      { go: D('nastaveni'), el: '#midi', t: 'MIDI klávesy', x: 'Připojte klávesy USB kabelem a klepněte na <b>Povolit MIDI</b>. Prohlížeč se zeptá na povolení. Funguje v Chromu a Edgi, Safari MIDI nepodporuje. Až bude připojeno, rozsvítí se nahoře kontrolka MIDI.' },
    ] },
    { id: 'zpev', t: 'Zpěv do mikrofonu a ladička', d: 'povolení, sluchátka, jak se tón uzná', s: [
      { go: D('nastaveni'), el: '#mic', t: 'Mikrofon', x: 'Zapněte mikrofon a povolte ho v okně prohlížeče. Zpívejte nebo hrajte po jednom tónu, akord z mikrofonu rozpoznat nejde. Se sluchátky mikrofon neslyší zvuk stránky.' },
      { go: D('nastaveni'), el: '#mic .tuner', t: 'Ladička', x: 'Ukazuje tón a odchylku v centech. Zeleně je odchylka menší než 15 centů; 100 centů je půltón.' },
      { go: D('intervaly'), el: '#q-iv-zpev', pre: live('q-iv-zpev'), t: 'Cvičení se zpěvem', x: 'Tón se uzná, když ho držíte asi půl vteřiny s odchylkou do 40 centů. Na oktávě nezáleží, zpívejte v té, která vám sedí.' },
      { go: D('intervaly'), el: btn('#q-iv-zpev', /Zahrát tón/), pre: live('q-iv-zpev'), t: 'Když potřebujete slyšet tón', x: 'Tlačítko zahraje tón, který máte zpívat. Zkuste to nejdřív bez něj.' },
    ] },
    { id: 'sluch', t: 'Sluchová výchova', d: 'poslechová cvičení na jednom místě', s: [
      { go: D('sluch'), el: '#main .chead', t: 'Všechna poslechová cvičení', x: 'Stránka zahraje ukázku a vy určujete, co slyšíte. Ukázku spouští vždy až tlačítko ▶ Přehrát a můžete si ji pustit vícekrát.' },
      { go: D('sluch'), el: '#main .ctoc, #main section.sec', t: 'Okruhy', x: 'Cvičení jsou rozdělená po okruzích: intervaly, stupnice, akordy, funkce, formy, jazz, diktáty, nástroje.' },
      { go: D('s-diktat'), el: '#postup', t: 'Diktáty', x: 'Melodické, rytmické a harmonické diktáty jsou v předmětu Intonace, rytmus a sluchová analýza i s postupem, jak je psát.' },
      { go: D('s-plan'), el: '#rocniky', t: 'Plán podle ročníků', x: 'Tady je, co se podle osnov KJJ učí v kterém ročníku, s odkazy na cvičení.' },
    ] },
    { id: 'test', t: 'Sestavit a sdílet test', d: 'výběr látky, vlastní otázky, odkaz pro spolužáky', s: [
      { go: D('testy'), el: '#t-rychle', t: 'Rychlé sestavy', x: 'Jedním klepnutím vyberete celý díl, dějiny, jen sluch nebo úplně všechno.' },
      { go: D('testy'), el: '#t-obsah', t: 'Přesný výběr', x: 'Zaškrtněte díl, kapitoly nebo jednotlivá cvičení. Díl rozbalíte klepnutím na řádek, kapitolu klepnutím na její název.' },
      { go: D('testy'), el: '#t-vlastni', t: 'Vlastní otázky', x: 'Každá otázka na jeden řádek: otázka, správná odpověď a aspoň jedna špatná, oddělené svislou čárou. Odpovědi se v testu zamíchají.' },
      { go: D('testy'), el: '#t-nast', t: 'Nastavení', x: 'V <b>procvičování</b> vidíte správnou odpověď hned, ve <b>zkoušce</b> až na konci. Můžete přidat časový limit a vybrat, jak se bude odpovídat.' },
      { go: D('testy'), el: '.tgo', t: 'Spustit, uložit, poslat', x: 'Uložený test zůstane v tomto prohlížeči. <b>Zkopírovat odkaz</b> vytvoří odkaz, ve kterém je celé zadání včetně vlastních otázek. Kdo ho otevře, uvidí stejné složení testu; otázky z cvičení se pokaždé losují.' },
    ] },
    { id: 'simulace', t: 'Simulace nástrojů', d: 'klepání a tažení v obrázku, detaily, zvuk', s: [
      { go: D('ni-natrubkove'), el: '#sim-trubka .simbox', t: 'Celek', x: 'Nahoře je nástroj v měřítku. Barva v trubici ukazuje tlak vzduchu, číslované části jsou vysvětlené pod obrázkem.' },
      { go: D('ni-natrubkove'), el: '#sim-trubka .simbox', t: 'Červeně tečkované plochy', x: 'Na tečkovaná místa se klepe, některá se dají táhnout. Zkuste klepnout na píst.', ok: () => $$('#sim-trubka .chip.on').some(b => /píst$/.test(b.textContent)) },
      { go: D('ni-natrubkove'), el: '#sim-trubka .simbox .wctl', t: 'Detaily v řezu', x: 'Tady nebo klepnutím na modrý rámeček přepnete zvětšený detail.' },
      { go: D('ni-natrubkove'), el: () => $$('#sim-trubka button').find(b => /přehrát/.test(b.textContent)), t: 'Zvuk', x: 'Zvuk pustí ▶. Když zapnete „hrát při každé změně“, zazní tón po každém stisku.' },
      { go: D('ni-simulace'), el: '#prehled', t: 'Všechny simulace', x: 'Přehled všech simulací podle skupin nástrojů. Pod ním je napsáno, co je v nich zjednodušené.' },
    ] },
    { id: 'ctyrhlas', t: 'Čtyřhlasá sazba', d: 'zápis hlasů a kontrola chyb', s: [
      { go: D('h-sazba'), el: '#hlasy', t: 'Rozsahy hlasů', x: 'Než začnete psát, podívejte se na rozsahy sopránu, altu, tenoru a basu.' },
      { go: D('h-sazba'), el: '#pravidla', t: 'Pravidla', x: 'Podle těchto pravidel editor kontroluje váš zápis.' },
      { go: D('h-sazba'), el: () => { const b = $$('#main button').find(x => /^S – soprán/.test(x.textContent)); return b && (b.closest('.sec') || b); }, t: 'Editor', x: 'Vyberte hlas (S, A, T, B), posuvku a klepněte do osnovy. <b>Zkontrolovat</b> vypíše chyby, <b>Vzorové řešení</b> ukáže jednu z možností; správných řešení bývá víc.' },
    ] },
    { id: 'kapela', t: 'Hraní s kapelou', d: 'doprovod k improvizaci', s: [
      { go: D('j-improvizace'), el: '#kapela .wid', t: 'Doprovod', x: 'Vyberte postup, tóninu, styl a tempo a klepněte na <b>▶ Hrát s kapelou</b>. Začněte pomalu.' },
      { go: D('j-improvizace'), el: '#material', t: 'Z čeho hrát', x: 'Tady si poslechnete stupnice, které se hodí k jednotlivým akordům.' },
    ] },
    { id: 'dejiny', t: 'Dějiny k maturitě', d: 'témata, losování, osnovy odpovědí', s: [
      { go: D('dh-prehled'), el: '#temata', t: 'Dvacet témat', x: 'Přehled zveřejněných maturitních témat s odkazy na kapitoly.' },
      { go: D('dh-prehled'), el: '#losovani', t: 'Losování', x: 'Vylosujte si téma, pusťte měření a mluvte nahlas. Osnovu si ukažte až potom.' },
      { go: D('dh-9'), el: '#osnova', t: 'Osnova odpovědi', x: 'Každé téma má osnovu, osobnosti a díla, pojmy a tipy k poslechu.' },
      { go: D('ht-maturita'), el: '#priprava', t: 'Hudební teorie', x: 'Jak rozebírat skladbu u maturity z hudební teorie.' },
    ] },
    { id: 'prijimacky', t: 'Příprava na přijímačky KJJ', d: 'cvičný písemný test a ústní část', s: [
      { go: D('kjj'), el: '#o', t: 'Jak zkouška vypadá', x: 'Přehled písemné a ústní části. Aktuální podmínky si vždycky ověřte u školy.' },
      { go: D('kjj'), el: '#test', t: 'Cvičný písemný test', x: 'Dvacet otázek z celé látky, výsledek až po odevzdání.' },
      { go: D('kjj'), el: '#ustni', t: 'Ústní část', x: 'Intonace a rytmus, které se zkoušejí ústně.' },
    ] },
    { id: 'pokrok', t: 'Sledování pokroku', d: 'kde vidíte úspěšnost a co procvičit', s: [
      { go: D('pokrok'), el: '#main .tbl', t: 'Tabulky', x: 'U každého cvičení je úspěšnost z posledních 30 pokusů. Klepnutím na název ho otevřete.' },
      { go: D('pokrok'), el: '#main .chead', t: 'Kde se to ukládá', x: 'Pokrok je jen v tomto prohlížeči na tomto zařízení. Nikam se neodesílá, ale ani se nepřenese na jiný počítač a smaže se spolu s daty stránek.' },
    ] },
  ];

  /* ---------- návody (odpovědi na otázky k ovládání) ---------- */
  const G = [
    { t: 'Nic neslyším', k: 'zvuk nehraje neslysim ticho hlasitost iphone tichy rezim reproduktor sluchatka nejde', a: 'Stránka sama nic nehraje, klepněte na ▶. Zkontrolujte hlasitost zařízení a v Nastavení hlasitost stránky. Na iPhonu vypněte tichý režim (přepínač na boku). První přehrání může chvíli trvat, protože se stahují nahrávky. Bez internetu hraje jen jednoduchá syntéza.', b: [['Nastavení zvuku', '#/nastaveni/zvuk'], ['Zastavit, co hraje', 'do:stop']] },
    { t: 'Nejde mi MIDI', k: 'midi klavesy piano pripojit nefunguje nejde usb chrome edge safari firefox ipad iphone', a: 'MIDI funguje v Chromu a Edgi na počítači a na Androidu. Safari ho nepodporuje, Firefox potřebuje doplněk. Připojte klávesy dřív, než klepnete na Povolit MIDI, a potvrďte dotaz prohlížeče. Když se nic nestane, klávesy odpojte, připojte a zkuste to znovu. Jiný hudební program může zařízení blokovat, zavřete ho.', b: [['Povolit MIDI', 'do:midi'], ['Nastavení MIDI', '#/nastaveni/midi']] },
    { t: 'Mikrofon nerozpoznává tón', k: 'mikrofon zpev zpivat ladicka nerozpozna nepovolen povolit intonace hlas nejde', a: 'Povolte mikrofon v prohlížeči (ikona vlevo od adresy). Zpívejte jeden tón rovně a bez vibrata, v tiché místnosti, nejlépe se sluchátky. Akord z mikrofonu rozpoznat nejde. Stránka musí být otevřená přes https.', b: [['Vyzkoušet ladičku', '#/nastaveni/mic'], ['Průvodce zpěvem', 'tour:zpev']] },
    { t: 'Hraní z klávesnice počítače', k: 'klavesnice pocitace pismena zkratky hrat oktava qwertz', a: 'Bílé klávesy jsou <kbd>A</kbd> až <kbd>K</kbd>, černé <kbd>W</kbd> <kbd>E</kbd> <kbd>T</kbd> <kbd>Z</kbd> <kbd>U</kbd>. <kbd>Q</kbd> posune o oktávu dolů, <kbd>X</kbd> nahoru. Nehraje to, když píšete do políčka.', b: [['Zkusit v Laboratoři', '#/lab'], ['Vypnout nebo zapnout', '#/nastaveni/pc']] },
    { t: 'Klávesové zkratky', k: 'zkratky klavesy enter esc otaznik', a: '<kbd>?</kbd> otevře asistenta, <kbd>Esc</kbd> zavře asistenta, průvodce nebo obsah. <kbd>Enter</kbd> jde na další příklad v cvičení. Písmena hrají na klaviaturu.', b: [['Klávesnice počítače', '#/nastaveni/pc']] },
    { t: 'Co znamená „zvládnuto“', k: 'zvladnuto hvezdicka procenta uspesnost pokrok fajfka hotovo', a: 'Cvičení má aspoň 20 posledních pokusů a nejméně 90 % z nich správně. Počítá se posledních 30 pokusů. Odpovědi v testech se započítávají taky.', b: [['Můj pokrok', '#/pokrok']] },
    { t: 'Kam se ukládá pokrok', k: 'pokrok ulozit ukladani prenest jiny pocitac telefon ztratil smazal ucet prihlaseni synchronizace', a: 'Jen do tohoto prohlížeče. Stránka nemá účty a nic neodesílá. Na jiném zařízení začínáte od nuly a smazáním dat prohlížeče o pokrok přijdete.', b: [['Můj pokrok', '#/pokrok']] },
    { t: 'Smazat pokrok', k: 'smazat vymazat reset pokrok znovu od zacatku', a: 'Tlačítko je úplně dole na stránce Můj pokrok. Smazání nejde vrátit.', b: [['Můj pokrok', '#/pokrok']] },
    { t: 'Jak sestavit test', k: 'test sestavit vytvorit kviz zkouska otazky vlastni znamka casovy limit', a: 'Na stránce Testy vyberte látku, případně přidejte vlastní otázky, nastavte počet a způsob vyhodnocení a klepněte na Spustit test. Známka ve zkoušce je orientační.', b: [['Průvodce testem', 'tour:test'], ['Testy', '#/testy'], ['Test z této kapitoly', 'do:testkap']] },
    { t: 'Jak poslat test spolužákům', k: 'sdilet poslat odkaz test spoluzak kopirovat', a: 'Na stránce Testy klepněte dole na Zkopírovat odkaz a pošlete ho. V odkazu je celé zadání, nic se nikam nenahrává. Výsledky spolužáků se vám nevrátí, vidí je jen oni.', b: [['Testy', '#/testy']] },
    { t: 'Jak psát vlastní otázky', k: 'vlastni otazky test svisla cara napsat pridat', a: 'Na každý řádek jedna: <b>otázka | správná odpověď | špatná | špatná</b>. Svislá čára je na české klávesnici pravý Alt + W.', b: [['Vlastní otázky', '#/testy']] },
    { t: 'Základ a Do hloubky', k: 'vyklad zaklad hloubka uroven jednoduchy odborny prepnout', a: 'U oddílů výkladu přepínáte mezi jednoduchým a odborným textem. Volba platí všude a pamatuje se.', b: [['Přepnout výklad', 'do:vyklad'], ['Ukázat na kapitole', 'tour:kapitola']] },
    { t: 'Světlý a tmavý vzhled', k: 'tmavy svetly vzhled rezim barva noc dark', a: 'Přepíná se tlačítkem ◐ vpravo nahoře.', b: [['Přepnout vzhled', 'do:vzhled']] },
    { t: 'Značení harmonických funkcí', k: 'znaceni funkce riemann stupne tonika t s d akordove znacky c-7 cmi7 nastaveni', a: 'V Nastavení zvolíte školní značky, Riemannovy značky, stupně, nebo školní značky i stupně. U jazzu tam vyberete i zápis mollových akordů (Cmi7, Cm7, C-7).', b: [['Nastavit značení', '#/nastaveni/znaceni']] },
    { t: 'Jak zapisovat noty do osnovy', k: 'zapis noty osnova posuvka krizek becko dotyk prst zapsat', a: 'Nejdřív vyberte posuvku, pak klepněte do osnovy. Prstem notu umístíte, posunete šipkami a potvrdíte tlačítkem Zapsat.', b: [['Průvodce zápisem', 'tour:zapis']] },
    { t: 'Jak psát diktát', k: 'diktat melodicky rytmicky harmonicky psat postup sluch', a: 'Postup pro každý druh diktátu je na začátku příslušné kapitoly v předmětu Intonace, rytmus a sluchová analýza, pod ním jsou cvičení.', b: [['Melodický', '#/s-diktat'], ['Rytmický', '#/s-rytmus'], ['Harmonický', '#/s-harmonie']] },
    { t: 'Jak ovládat simulace', k: 'simulace nastroj pist ventil snizec klapka kliknout tahnout animace rez detail', a: 'Klepejte a táhněte na červeně tečkovaných místech. Modrý rámeček přepne detail, čísla pojmenují části. Zvuk pustí ▶. Když obrázek zdržuje slabší telefon, klepněte na „zastavit vlny“.', b: [['Průvodce simulací', 'tour:simulace'], ['Všechny simulace', '#/ni-simulace']] },
    { t: 'Lidský hlas a jeho rozsah', k: 'hlas zpev hlasivky samohlasky rozsah obor sopran alt tenor bas dech opora rejstrik', a: 'Kapitola Lidský hlas má simulace dechu, hlasivek, hrtanu a samohlásek. Mikrofonem si můžete změřit svůj rozsah; stránka nic nenahrává.', b: [['Lidský hlas', '#/ni-hlas'], ['Změřit rozsah', '#/ni-hlas/obory'], ['Samohlásky v řezu', '#/ni-hlas/sim-hlas-rez']] },
    { t: 'Dech: opora, výdrž, cirkulační dech', k: 'dech dychani nadech vydech branice opora vydrz cirkulacni tlak vzduch fletna klarinet saxofon hoboj trubka tuba zpev cviky', a: 'Kapitola Dech a dýchání platí pro zpěv i dechové nástroje. Má simulace, dechový časovač bez zvuku a měření dlouhého tónu mikrofonem.', b: [['Dech a dýchání', '#/ni-dech'], ['Cviky a měření', '#/ni-dech/cviky'], ['Opora podle nástroje', '#/ni-dech/sim-dech-tlak']] },
    { t: 'Hraní s kapelou', k: 'kapela doprovod improvizace backing podklad blues jam', a: 'Doprovod je v kapitolách jazzu. Zvolte postup, tóninu, styl a tempo.', b: [['Improvizace', '#/j-improvizace/kapela'], ['II–V–I', '#/j-251']] },
    { t: 'Kontrola čtyřhlasu', k: 'ctyrhlas satb sazba kontrola paralelni kvinty oktavy editor', a: 'V editoru zapište hlasy a klepněte na Zkontrolovat. Vypíše se, kde je která chyba.', b: [['Průvodce editorem', 'tour:ctyrhlas'], ['Čtyřhlasá sazba', '#/h-sazba']] },
    { t: 'Příprava k maturitě z dějin hudby', k: 'maturita dejiny hudby temata losovani osnova priprava', a: 'Dvacet témat má vlastní kapitoly s osnovou odpovědi. Učte se po jednom, pak losujte a mluvte nahlas bez pomoci.', b: [['Průvodce dějinami', 'tour:dejiny'], ['Vylosovat téma', '#/dh-prehled/losovani']] },
    { t: 'Příprava k maturitě z hudební teorie', k: 'maturita hudebni teorie rozbor skladby', a: 'Kapitola má mapu témat s odkazy a postup rozboru skladby.', b: [['Maturita z teorie', '#/ht-maturita']] },
    { t: 'Příprava na přijímačky', k: 'prijimacky prijimaci zkouska kjj test pisemny ustni', a: 'Cvičný písemný test má dvacet otázek, ústní část je hned pod ním.', b: [['Přijímačky KJJ', '#/kjj'], ['Průvodce', 'tour:prijimacky']] },
    { t: 'Co se učí v kterém ročníku', k: 'rocnik osnovy plan kjj tema', a: 'Každý předmět má v menu jako první kapitolu přehled učiva po ročnících podle ŠVP. Plán sluchové výchovy je navíc v předmětu Intonace, rytmus a sluchová analýza.', b: [['Plán podle ročníků', '#/s-plan'], ['Přehled: Harmonie', '#/p-har']] },
    { t: 'Obsah na telefonu', k: 'menu obsah telefon mobil kapitoly kde najdu hledat', a: 'Klepněte na ☰ vlevo nahoře. V obsahu se dá i hledat, zavře se klepnutím vedle.', b: [['Prohlídka stránky', 'tour:zacatek']] },
    { t: 'Učení bez internetu', k: 'offline bez internetu stahnout aplikace tisk vytisknout pdf', a: 'Stránka potřebuje internet, aplikace ke stažení není. Kapitolu můžete vytisknout nebo uložit do PDF tiskem z prohlížeče; vytisknou se obě úrovně výkladu.', b: [] },
    { t: 'Našla se chyba v učebnici', k: 'chyba nahlasit spatne oprava autor kontakt zdroje', a: 'Zdroje jsou uvedené u kapitol, kde se z nich čerpá. U simulací je vždy napsáno, co je zjednodušené nebo odhad.', b: [['Co je v simulacích zjednodušené', '#/ni-simulace/meze'], ['Zdroje údajů o nástrojích', '#/ni-atlas/zdroj']] },
    { t: 'Je asistent umělá inteligence?', k: 'asistent umela inteligence ai chat gpt robot kdo jsi soukromi data', a: 'Není. Hledá v návodech a v textu této učebnice a vybírá rady podle stránky a vašeho pokroku. Všechno běží v prohlížeči, dotazy se nikam neposílají.', b: [] },
    { t: 'Co dnes cvičit', k: 'plan cvicit dnes doporucit rozvrh co mam delat procvicit minut', a: 'V záložce Rady si nechte sestavit plán. Vezme slabá cvičení, dlouho neprocvičená a něco nového.', b: [['Otevřít plán', 'do:plan']] },
  ];

  /* ---------- rady k učení ---------- */
  const TIPS = [
    ['Krátce a často', 'Stejný čas rozložený do více dnů dá víc než jedno dlouhé cvičení.'],
    ['Nejdřív si vzpomeňte', 'Než si znovu přečtete výklad, zkuste cvičení nebo test. Vybavování z paměti patří spolu s rozložením učení do více dnů mezi nejlépe doložené postupy <span class="mut">(Dunlosky a kol., <i>Psychological Science in the Public Interest</i>, 2013)</span>.'],
    ['Jedna věc navíc', 'V nastavení cvičení přidávejte po jedné možnosti, třeba k velké a malé tercii čistou kvartu. Další přidejte při úspěšnosti kolem 90 %.'],
    ['Zpívejte, co slyšíte', 'U sluchových cvičení si ukázku nejdřív zazpívejte a teprve pak odpovězte.'],
    ['Střídejte způsoby odpovědi', 'Když jde totéž cvičení řešit výběrem, hrou i zápisem, procvičte všechny.'],
    ['Vysvětlete chybu', 'Po špatné odpovědi si přečtěte zdůvodnění a řekněte si ho vlastními slovy, pak teprve pokračujte.'],
    ['Zkoušejte se nanečisto', 'Před zkouškou si sestavte test v režimu zkouška s časovým limitem.'],
  ];
  return { TOURS, G, TIPS };
})();
