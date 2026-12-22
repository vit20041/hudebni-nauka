/* Novinky: přehled úprav a aktualizací s datem (#/novinky). Nový záznam přidat na začátek pole N. */
'use strict';
const Novinky = (() => {
  const N = [
    ['2026-12-22', [
      'Nový vzhled celé učebnice v teplých barvách, světlý i tmavý režim. Nová úvodní stránka s klaviaturou a přehledem předmětů, v dlouhých kapitolách na širokém monitoru obsah po straně.',
      '3D simulace (v menu položka 3D): housle, kytara, trubka, trombon, klarinet, flétna, křídlo a tympán. Modely se dají otáčet a přiblížit, části mají popisky a většinu nástrojů lze rozložit.',
      'Simulace nástrojů v kapitolách: přepínač 2D nákres / 3D model.',
      '3D akustika a harmonie: kmitání struny, chvění blány, šíření zvuku v sále, kvintová spirála a síť příbuzných akordů.',
      'Orchestr na pódiu: 73 hráčů, americké a německé rozsazení, ukázka zvuku každé skupiny po klepnutí.',
      '3D dechové nástroje: proud vzduchu je dobře vidět i při stisknutých ventilech a zvýrazněné části. Nově u trubky, trombonu, klarinetu a flétny také tlak ve vzduchovém sloupci (stojatá vlna) pro různé přirozené tóny.',
      '3D modely: věrnější kovy, dřevo a klapky, celý nástroj v záběru i po rozložení a plynulejší otáčení na slabších zařízeních.',
      '2D nákresy nástrojů: kov, dřevo, blány a tkáně mají světlo, stín a kresbu, rámečky méně ruší. Nově překreslený theremin, reproduktor Leslie, jazýčky, snímač, Rhodes, mbira a tympán.',
      'Nákresy trubky, rohu, tuby a trombonu reagují rychleji, popisky hmatů jsou na mobilu větší.',
      'Jak vzniká tón: nově zpracované rty v nátrubku, jednoduchý plátek na hubičce, dvojitý plátek strojku a lámání proudu vzduchu o hranu. Jeden kmit je rozdělený na čtyři fáze, které lze krokovat, s grafem otvoru a tlaku a nastavitelnou silou dechu.',
    ]],
    ['2026-12-14', [
      'Zápis not do osnovy (tón, interval, akord – ve cvičeních i testech): odpověď se vyhodnotí až tlačítkem Potvrdit nebo Enterem. Zapsanou notu jde klepnutím vybrat a posunout šipkami, změnit jí posuvku nebo ji smazat; dále Zpět, Smazat vše a klávesy Delete/Backspace.',
      'Celá učebnice teď vyká (výklady, zadání cvičení, testy, asistent).',
      'Rytmus – čtení, paměť a dvojhlas: popis toho, co zazní před ťukáním, řádek s fázemi (předehra, poslech, ťukání) a volba předehry 1 nebo 2 takty, tlačítko Poslechnout předehru.',
      'Rytmus: časová osnova, po které jede čára podle dob; předehra je v ní šedý takt s čísly dob a každý ťuk se hned zapíše jako nota (zelená včas, oranžová mírně vedle, červená vedle, čárkovaně chybějící).',
      'Cvičení: správně zodpovězený příklad se během cvičení nevrací, dokud nepřijdou ostatní; chybný přijde znovu po 3 až 5 dalších; stejný příklad nikdy dvakrát za sebou.',
    ]],
    ['2026-12-07', [
      'Každé cvičení jde otevřít samostatně bez menu na adrese #/cviceni/<id cvičení>, třeba pro sdílení se spolužáky.',
      'Intonace: nové cvičení Řetěz akordů nahoru a dolů – zazní tón, zpívá se akord nahoru, z jeho horního tónu další dolů a tak dál (4 až 10 akordů, střídavě nebo náhodně, zadání postupně nebo celé předem, na konci počet správných).',
      'Intonace: nové cvičení Zazpívejte stupeň po kadenci (dur, moll, mody, jeden stupeň nebo řada, i alterované stupně).',
      'Nová stránka Novinky s přehledem úprav.',
      'Intonace: nové cvičení Zazpívejte akord a jeho obraty – druhy akordů (durový, mollový, zmenšený, zvětšený kvintakord, septakordy) i obraty si vyberete tlačítky, víc najednou; zazní nejnižší nebo jiný tón akordu.',
    ]],
    ['2026-12-05', [
      'Odstraněn předmět Sborový zpěv.',
      'Nauka o nástrojích: 20 nových oddílů (repertoár, péče a údržba, strojky, dusítka, zvláštní způsoby hry smyčců, dynamika, rozbor partitury) a 4 cvičení.',
      'IRSA: 20 nových oddílů (rytmické slabiky, polyrytmus, stupně, mody, modulace, chromatika, čistá intonace, kánon, soudobá hudba…) a 8 cvičení.',
      'Žánrová harmonie: 20 nových oddílů (sus akordy, řetězy dominant, reharmonizace, Parker blues, rhythm changes, voicingy, bebopové stupnice…) a 10 cvičení.',
      'Přijímačky: nová záložka s přípravou k talentové zkoušce na KJJ – termíny, teoretická zkouška, požadavky zaměření, ústní část a cvičný test.',
      'Dějiny popu a jazzu: 20 nových oddílů, nové osobnosti, pojmy a cvičení Styly jazzu a populární hudby.',
      'Dějiny hudby: 19 nových oddílů, nové osobnosti a pojmy, cvičení Chronologie děl.',
      'Kontrapunkt: 13 nových oddílů (mody, klauzule, trojhlas a čtyřhlas, kánony, invence, rozbor fugy…) a 8 cvičení.',
      'Všeobecná nauka: 14 nových oddílů (notopis, ladění, hemiola, akordové značky, ozdoby…) a 10 cvičení.',
      'Hudební formy: 20 nových oddílů (tematická věta, tóninové plány, sonátová forma, koncert, opera, mše…) a 6 cvičení.',
      'Harmonie: 20 nových oddílů (pohyb hlasů, paralely, zdvojení, závěry, kvartsextakordy, alterace…) a 6 cvičení; nová kapitola Spojování akordů se sedmi cvičeními.',
      'Maturita z hudební teorie: výklad ke všem 20 tématům, rozbor skladeb a cvičení.',
      'Pro testery: přezdívka, připomínky ke stránce, hodnocení cvičení a 37 nových cvičení.',
    ]],
    ['2026-12-03', ['Menu podle předmětů ŠVP a záložka Maturita.']],
    ['2026-12-01', ['Anonymní statistika návštěv.']],
    ['2026-11-30', [
      'Nové kapitoly Lidský hlas a Dech a dýchání se simulacemi, měřením rozsahu a časovačem.',
      'Asistent: rady ke stránce, průvodci, plán cvičení a hledání v učebnici (klávesa ?).',
      'Simulace nástrojů v měřítku: dechové, klávesové, strunné, bicí a světové nástroje, ovládání klepnutím a tažením, zvukové vlny ve vrtání.',
      'Dvojí výklad Základ / Do hloubky ve všech dílech.',
      'Testy: vlastní test z libovolných cvičení, zkouška a sdílení odkazem.',
      'Nauka o nástrojích: atlas, akustika, skupiny, partitura, poznávání zvuku a nahrávky skutečných nástrojů.',
      'Věcné opravy obsahu a kvízů.',
    ]],
    ['2026-11-29', [
      'Dějiny hudby (20 maturitních témat), Kontrapunkt, Intonace a sluch s diktáty, Jazz a populární hudba.',
      'Úpravy pro telefony; zvuk se nikdy nespustí sám.',
    ]],
    ['2026-11-27', ['První verze učebnice: Všeobecná nauka, Harmonie a Hudební formy.']],
  ];
  const datum = d => { const [y, m, dd] = d.split('-'); return `${+dd}. ${+m}. ${y}`; };
  function render(main) {
    const art = h('article', { class: 'chap' });
    art.append(h('header', { class: 'chead' }, h('div', { class: 'kick' }, 'Učebnice'), h('h1', {}, 'Novinky a úpravy'),
      h('p', { class: 'lead' }, 'Co se na stránce změnilo, od nejnovějšího.')));
    N.forEach(([d, items]) => art.append(h('section', { class: 'sec' }, h('h2', {}, datum(d)), h('ul', {}, ...items.map(t => h('li', {}, t))))));
    main.append(art);
  }
  return { N, render, posledni: () => datum(N[0][0]) };
})();
