# Hudební nauka a harmonie

Interaktivní učebnice hudební nauky a harmonie pro studium na konzervatoři: výklad s živými ukázkami,
sluchová výchova a cvičení s odpovídáním výběrem, hrou na klaviaturu / MIDI klávesy, zápisem do osnovy
nebo zpěvem do mikrofonu.

**Menu je rozdělené podle předmětů** společného odborného základu ŠVP Hudba KJJ (kap. 7.6) a nahoře je záložka
**Maturita** (zkoušky profilové části, 20 témat z hudební teorie se skladbami a odkazy, 20 témat z dějin hudby).
Záložka **Přijímačky** je příprava k talentové zkoušce na KJJ (přijímací řízení 2027/2028): termíny, obsah hudebně
teoretické zkoušky a požadavky všech zaměření s odkazy na dokumenty školy, cvičení podle zkušebního testu KJJ
(intervaly, akordy, značky, stupnice s akordem, doplnění rytmu), ústní část a cvičný test se stejným složením (`js/prijimacky.js`).
Každý předmět začíná přehledem: cíl předmětu, ročníky a hodiny podle zaměření, maturitní témata, tematické celky
po ročnících s výsledky vzdělávání a učivem a s odkazy na kapitoly. Přeřazení kapitol a přehledy jsou v `js/predmety.js`,
osnovy vytažené z PDF ŠVP v `js/svp-data.js`. Kapitoly se dál definují v souborech `d1`–`d8` se starým číslem dílu
v `part`; `predmety.js` ho uloží do `c.dil` a do `part` dá pořadí předmětu. Adresy kapitol se nezměnily.
Díly odpovídají předmětům takto:

- **Díl I – Hudební nauka** (hotovo): tón a notový zápis, rytmus a takt, posuvky, intervaly, stupnice a tóniny,
  akordy, tempo / dynamika / přednes, formy, nástroje a hlasy.
- **Díl II – Harmonie**: úvod a školní značení (přeškrtnuté funkce, °T °S; v Nastavení lze přepnout na Riemanna nebo stupně), čtyřhlasá sazba s automatickou kontrolou vedení hlasů a vzorovým řešením, T–S–D a kadence, obraty a K⁶₄, D⁷, vedlejší funkce a klamný spoj, mollová harmonie, vedlejší dominanty a modulace, alterace (N⁶, mollová subdominanta, zmenšený septakord, zvětšené sextakordy, D⁹, alterovaná dominanta), melodické tóny, generálbas, harmonizace melodie, sekvence a chromatická i enharmonická modulace.
- **Díl III – Hudební formy**: stavba hudební myšlenky, písňové formy, menuet, variace, rondo, sonátová forma, polyfonie, cykly, vokální formy, 19. a 20. století; poslech vygenerovaných skladeb ve formách (`js/formgen.js`).
- **Díl IV – Jazz a populární hudba**: žánrová harmonie podle osnov KJJ (značky, akordické stupnice, diatonika, dominanta, mimotonální funkce, výpůjčky, blues a formy, modální harmonie, voicingy a shell voicings), groove, improvizace s kapelou, dějiny, cvičný test k přijímačkám (`js/jazz.js`, `js/d4-*.js`).
- **Díl V – Intonace, rytmus a sluch**: rytmické, melodické a harmonické diktáty se zápisem do not, zpěv z listu (`js/dikt.js`, `js/d5-sluch.js`).
- **Díl VI – Kontrapunkt**: cantus firmus, druhy kontrapunktu s kontrolou sazby, imitace, fuga (`js/d6-kontrapunkt.js`).
- **Díl VII – Dějiny hudby**: všech 20 maturitních témat KJJ (seznam 2027), časová osa, losování, cvičení, mapa maturity z hudební teorie (`js/d7-*.js`).
- **Díl VIII – Nauka o nástrojích**: atlas rozsahů, transpozice, akustika, skupiny nástrojů podle osnov KJJ, tělesa, partitura, poznávání zvuku (`js/zvuky.js`, `js/d8-*.js`). Simulace nástrojů (řezy, mechanismy, cesta vzduchu, hmaty) jsou v `js/d8-sim1.js` a `js/d8-sim2.js`.
- **Dvojí výklad**: u každého oddílu teorie přepínač Základ / Do hloubky (`js/vyklad.js`, texty `js/v1.js`–`js/v8.js`).
- **Testy**: test sestavený z libovolných cvičení a vlastních otázek, procvičování nebo zkouška, sdílení odkazem (`js/testy.js`).

## Spuštění

Statická stránka bez sestavování – stačí otevřít `index.html` přes webový server
(mikrofon vyžaduje `https` nebo `localhost`):

```
powershell -File tools/serve.ps1     # http://localhost:8765/
```

## Struktura

- `js/theory.js` – tóny, intervaly, stupnice, akordy, české názvosloví
- `js/staff.js` – vlastní notová sazba (SVG, font Bravura/SMuFL)
- `js/audio.js` – zvuk (vzorky Salamander Grand Piano, náhradní syntéza; bicí z nahrávek ve `zvuky/drums`, kapela hraje na nahraný kontrabas nebo baskytaru)
- `js/io.js` – klaviatura, klávesnice počítače, Web MIDI, detekce výšky tónu z mikrofonu
- `js/quiz.js` – rámec cvičení a ukládání pokroku (localStorage)
- `js/app.js` – navigace, laboratoř, nastavení, přehled pokroku
- `js/navstevy.js` – počítání návštěv přes GoatCounter (`KOD` je jméno účtu, prázdný = vypnuto), stránka `#/navstevy`
- `js/tester.js` – testeři: přezdívka, tlačítko Připomínka, 👍/👎 u každého cvičení, stránky `#/pripominky` (tester vidí své
  připomínky a odpovědi) a `#/sprava` (správce odpovídá, mění stav, exportuje CSV). Data v Supabase: nastavení v
  `tools/supabase.md`, tabulky a pravidla v `tools/supabase.sql`; dokud `SB_URL`/`SB_KEY` chybí, připomínky čekají v prohlížeči.
- `js/cv-*.js` – cvičebnice s generovanými příklady: nauka a nástroje (`cv-nauka.js`, i společné pomůcky `CV`), harmonie,
  sluch, dějiny a maturitní trenažér. Kapitola nese předmět v `subj`, takže ji `predmety.js` nepřeřazuje podle dílu.
- `js/prijimacky.js` – záložka Přijímačky (předmět `pz`, bez přehledu `p-pz`): přehled podle dokumentů KJJ, cvičení `pz-*`,
  cvičný test podle vzoru školy (Quiz.mount v režimu zkoušky); načítá se před `predmety.js`.
- `js/harm.js` – funkce, kontrola čtyřhlasu, řešitel (dynamické programování), generátor zadání
- `js/satb.js` – editor čtyřhlasé sazby
- `js/d1-*.js`, `js/d2-*.js`, `js/d3-*.js` – kapitoly jednotlivých dílů

Zdroje třetích stran: font Bravura (SIL OFL, Steinberg) přes jsDelivr; klavírní vzorky Salamander Grand Piano
(CC-BY 3.0, Alexander Holm) z tonejs.github.io; zvuky nástrojů ve složce `zvuky/` jsou
zkrácené a převedené nahrávky VSCO 2 CE a VCSL (CC0, Versilian Studios), MTG Solo Saxophones (CC BY 4.0, MTG / kinwie), jRhodes3d
(CC BY 4.0, Jeffrey Learman, https://github.com/sfzinstruments/jlearman.jRhodes3d), Karoryfer, Ganjo, FreePats a Virtuosity Drums (CC0), jSteelDrum (Unlicense);
nástroje bez nahrávky hrají z FluidR3 GM (CC BY 3.0, Frank Wen, gleitz.github.io). Vše se načítá až po kliknutí. Rozsahy nástrojů podle databáze
MuseScore a Wikipedie. Výklad a příklady jsou vlastní.

Při každém nasazení zvyš číslo `?v=` u skriptů a stylů v `index.html` (GitHub Pages ukládá soubory 10 minut do mezipaměti).
