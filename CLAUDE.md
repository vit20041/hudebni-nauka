# Hudební nauka (KJJ) – výtah pro Claude

Statický web (index.html + js/*.js + css/style.css), GitHub Pages z větve main. ~2,4 MB JS: **nikdy nečíst celé soubory**, hledat Grep a číst jen výřezy (offset/limit). Velké: svp-data.js, d8-nastroje.js, d7-data1/2.js.

## Pravidla od Víta
- Česky, přirozeně; všude VYKAT (paní učitelka nechce tykání; od v=58 převedeno celé), bez žertů a obrazných rčení.
- Mobil 320/375 px. Zvuk nikdy nehrát sám.
- Verze: všech ~96 výskytů `?v=N` v index.html zvýšit o 1 při každém nasazení (teď v=63 → příště 64). Při nasazení přidat záznam s datem na začátek js/novinky.js (stránka #/novinky).
- Commit jen vlastní soubory (ne `git add -A`); v téže složce bývá souběžná session. Push = nasazení → před pushem se zeptat.
- Neověřitelná fakta neměnit, jen vypsat Vítovi.
- Terminologie: flétny „dřevěné ústní“; trubka/roh/tuba „ladicí cuk“, „snižec“ jen trombon; harmonie „spoj“ (ne spojení), poloha „terciová“; přísný spoj = společný tón leží, ostatní krokem; volný = neváže/skoky; melodický = bez společného tónu proti basu.
- Bash heredoc se složitou češtinou padá → Write + perl s `use utf8`.

## Architektura
- Menu: js/predmety.js (PRED.S 13 předmětů ŠVP, MAP celek→kapitoly, HT 20 maturitních témat, HT_KDE). Kapitola p-<klíč> = přehled předmětu; Maturita = p-mz, ht-maturita, dh-prehled. c.dil = starý díl I–VIII (adresy zůstávají), c.part = pořadí. Osnovy: js/svp-data.js (z PDF ŠVP Hudba 2022, kap. 7.6).
- Obsah dílů: d1 nauka, d2 harmonie (harm.js, satb.js), d3 formy, d4 jazz, d5 sluch (dikt.js), d6 kontrapunkt, d7 dějiny (d7-data1–3; d7-data3 posouvá čísla oddílů o0,o1…), d8 nástroje.
- Rozšíření předmětů: js/dN-rozsireni.js (oddíly S[id] před Cvičení, ADDQ cvičení) + texty js/vNb.js. Hotovo: d1 (NR), d2 (v2b), d3 (FR), d6 (KR, potřebuje F3), d7 (DHR + v7f, cvičení dh-chrono), dějiny popu a jazzu (js/d7-dpj.js DPJ + v7g, cvičení dpj-styly v dh-2), d4 žánrová harmonie (ZR + v4b), d5 IRSA (IR + v5b, cvičení s-ryt-nepr, s-polyrytmus, s-stupen, s-modulace a pojmy), d8 nástroje (D8R + v8b: repertoár, péče, dusítka, efekty smyčců, dynamika a rozbor partitury). Všechny předměty s kapitolami rozšířené; další kroky volí Vít.
- Dvojí výklad Základ / Do hloubky: js/vyklad.js (VY.add, klíč = id oddílu), texty v1–v8, v7a–g. Při změně dějin upravit i v7*.
- Maturita HT: js/ht-vyklad.js (HTV[n]), cvičení ht-*.
- Testy: js/testy.js (#/testy), Quiz.mount def.exam; tokeny p:<klíč>, staré d:N.
- Cvičebnice: js/cv-*.js. Testeři: js/tester.js (přezdívka, připomínky, #/pripominky, #/sprava), Supabase projekt qobsuyxslzkmlxelkgbo, SQL v tools/supabase.sql (nutné GRANTy). Návštěvy: js/navstevy.js (GoatCounter).
- Asistent: js/asistent.js + asistent-data.js (klávesa ?).
- Zvuky: zvuky/<id>/<midi>.mp3, js/zvuky.js, audio.js (Snd.when/ready, Snd.kit). Licence jen CC0/CC BY/Unlicense, ne Philharmonia ani GPL.
- Simulace nástrojů: d8-sim1–3 (SIM.REG), měřítko d8-mer*.js (MER), ovládání d8-mer-dotyk.js (HOT – nové simulace přidat), zapojení SIM.wire() na konci d8-mer-bici.js; vlny d8-vlny.js; materiály 2D nákresů d8-malba.js (třídy metal, metal2, wood, varn, spru, copp… dostanou vzor podle data-g, barvy = proměnné u svg.sim); tvorba tónu exc-* d8-tvorba.js (4 fáze kmitu, graf; načíst před d8-mer-bici); hlas d8-hlas*.js, dech d8-dech*.js.
- Vzhled od v=60: teplé barvy, světlý i tmavý. --brand/--onbrand = ovládací prvky; --accent (červená) a --accent2 (modrá) = barvy obsahu, na které výklady slovně odkazují (neměnit význam); písma --fh, --fb; blok „vzhled od v=60“ na konci css/style.css. Úvod: renderHome v js/app.js.
- 3D: js/t3.js (seznam scén, přepínač 2D/3D nad SIM.REG, karty v kapitolách, #/3d), js/t3-jadro.js (ES modul: ovládání, světla, materiály, geo), scény t3-struny, t3-dechy, t3-klavir, t3-akustika, t3-harmonie, t3-orchestr + t3-hraci (postavy a nástroje orchestru). Vzduch v dechových: vzduch() v t3-dechy (proud / tlak, čtvrtvlny). Stíny se počítají jen po c.dirty() nebo při pohybu modelu, pohled mění look(). Three.js 0.180 v js/vendor, načítá se až při otevření 3D.
- Lokální server: tools/serve.ps1.


## Neověřeno (nikdo odborně nečetl)
Nové výklady, simulace, 3D modely (proporce, popisky částí, rozsazení a držení nástrojů), hmaty, zvuky (nikdo neposlouchal), hlas a dech (lékař/učitel ne), fakta o skladbách HT psaná zpaměti, přiřazení celků ŠVP ke kapitolám. Bez kapitol: Zpracování nahrávky, Akustika, Management.
