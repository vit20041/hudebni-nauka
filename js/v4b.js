/* Dvojí výklad – rozšíření Žánrové harmonie (oddíly z d4-rozsireni.js) */
'use strict';
VY.add('j-znacky', {
  varianty: [`
Stejný akord se v různých zpěvnících a partech zapisuje různě. Velký septakord najdete jako *Cmaj7*, *CΔ7* nebo *Cj7*, malý mollový jako *Cmi7*, *Cm7* nebo *C-7*.

Naučte se poznat všechny běžné zápisy, ale sám piš jednotně a srozumitelně. Na této stránce se používá zápis, který si zvolíte v nastavení.`, `
Jednotný systém zápisu neexistuje; americká praxe (Real Book) užívá Δ, -, ø a °, evropské školy spíš maj7, mi7 a m7(b5), v německé oblasti se objevuje j7. Doporučuje se: alterace a tenze v závorce v pořadí od nejnižší (C7(b9 #11)), polozmenšený raději jako mi7(b5) než ø, protože ø v rukopisu splývá s °. Značka *add9* (bez septimy) se liší od *9* (se septimou) a *sus2* (bez tercie); značka *C2* je v pop music nejednoznačná.`],
  hybridy: [`
Lomený akord má za lomítkem tón v basu. Když je ten tón součástí akordu, jde jen o *obrat* (C/E). Když do akordu nepatří, vznikne *hybrid*: nový zvuk, který by se jinak zapisoval složitě. Například Bb/C zní jako C9sus4.

*Polychord* jsou dva celé akordy nad sebou. Zapisují se pod sebe s vodorovnou čarou, ne s lomítkem.`, `
Hybrid (slash chord) vymezuje akord bez tercie, a tedy bez jasné funkce: Bb/C i F/G jsou průtažné dominanty, D/C lydický a Db/C frygický zvuk. Praktický význam: hráč čte jednoduchý trojzvuk a basista samostatný tón. *Polychord* (horní trojzvuk nad celým akordem, D nad C7) je v podstatě trojzvuk ve vrchní struktuře; zápis vodorovnou čarou ho odlišuje od lomeného akordu. U obratů se značka C/E používá jen tam, kde je vedení basu důležité.`],
});
VY.add('j-stupnice', {
  melmoll: [`
Na každém stupni melodické moll (vzestupné podoby) leží akord a k němu stupnice. Tyto akordy se ale nepoužívají v jedné tónině za sebou jako u dur. Melodická moll má čtyři akordy dominantní povahy, dvě tóniky a jednu subdominantu, a proto netvoří funkční systém.

Její stupnice se proto uplatňují jinde: hlavně u dominant (lydická dominantní, alterovaná, mixolydická b13) a u mollové tóniky.`, `
Mody melodické moll: I melodická moll (Imi(maj7), tónika), II dórská b2 (sus7(b9)), III lydická zvětšená (maj7(#5)), IV lydická dominantní (7(#11): IV7 v moll, subV7, nedominantní dominanty), V mixolydická b13 (dominanta do moll), VI lokrická #2 (mi7(b5) s velkou nonou, IImi7(b5) v moll), VII alterovaná (superlokrická, V7alt). Prakticky se tyto stupnice volí k jednotlivým akordům podle funkce, ne podle tóniny skladby: k G7alt se hraje As melodická moll, k Db7(#11) také As melodická moll.`],
  symetrie: [`
Symetrická stupnice se opakuje po stejném intervalu. *Celotónová* má jen celé tóny, *zmenšená* střídá půltón a celý tón. Protože se opakují, mají jen několik různých podob: celotónová dvě, zmenšená tři.

Zmenšená stupnice začínající půltónem se hraje na dominantě s b9, začínající celým tónem na zmenšeném septakordu.`, `
Počet transpozic odpovídá intervalu symetrie: celotónová (osa po velké sekundě) má 2 transpozice, zmenšená (po malé tercii) 3, zvětšená (po velké tercii) 4, chromatická 1. Celotónovou a zmenšenou stupnici zařadil O. Messiaen mezi *modi s omezenou transpozicí*. V jazzu: celotónová k 7(#5) s 9 a #11; půltón–tón k 7(b9) s #9, #11, 13 (stejné tenze mají i dominanty o malou tercii vzdálené, proto je zmenšená dominanta zaměnitelná za G7, Bb7, Db7 i E7); tón–půltón k dim7, jehož tenze leží o celý tón nad akordickými tóny.`],
});
VY.add('j-diatonika', {
  zavery: [`
Závěr uzavírá frázi. *Autentický* vede z dominanty do tóniky, *plagální* ze subdominanty do tóniky. *Klamný* závěr skončí místo tóniky na jiném akordu, nejčastěji na VI. stupni.

V jazzu se závěry obměňují. Dominantu můžete nahradit tritónovou substitucí, subdominantu mollovou subdominantou nebo akordem bVII7.`, `
Autentický závěr se rozšiřuje na II–V–I a obohacuje substitucemi (subV7, IImi7–subV7), alterací dominanty nebo výpůjčkou dominantního jádra z moll (IImi7(b5)–V7(b9)). Plagální závěr má varianty IVmi6–I, IVmi7–bVII7–I (backdoor) a bIImaj7–I. Klamný závěr V–VI se v jazzu rozšiřuje o V–bVI, V–IIImi7 či V–subV7/II. Půlzávěr na dominantě se v jazzových formách objevuje na konci prvního A dílu, kde turnaround vede zpět na začátek.`],
  rozbor: [`
Při rozboru postupujte od celku k detailu. Nejdřív zjistěte formu a tóninu, potom každý akord označte římskou číslicí. Pak hledejte dominanty a dvojice II–V a zjistěte, kam vedou.

Nakonec ke každému akordu určete stupnici podle jeho funkce a podívejte se, jaké tóny k němu má melodie.`, `
Rozbor standardu se zapisuje nad značky: římská číslice vůči tónině nebo dočasnému centru, závorky nebo šipky pro II–V a jejich cíle (šipka pro dominantní rozvod, přerušovaná pro subV), označení výpůjček. Pro každý akord se určí akordická stupnice podle funkce a zkontroluje se s melodií: tón melodie musí být akordickým tónem nebo tenzí, jinak je třeba stupnici změnit. Rozbor vede i k vlastní reharmonizaci a k výběru materiálu pro improvizaci.`],
});
VY.add('j-dominanta', {
  cil: [`
Tenze na dominantě se volí podle toho, kam dominanta míří. Před durovým akordem se hodí 9 a 13, před mollovým b9 a b13. Dominanty, které se nerozvádějí o kvintu dolů (subV7, IV7, bVII7), mají obvykle 9, #11 a 13.

Alterovaná dominanta se může použít kdekoli, nejčastěji před mollovou tónikou.`, `
Pravidlo: tenze mimotonální dominanty odpovídají tónům tóniny, do které vede, tedy diatonice cílového akordu. V7/II v C dur (A7 do Dmi) má tenze b9 (bb) a b13 (f), protože patří do d moll; V7/IV (C7 do F) má 9 a 13 z F dur. U dominant bez kvintového rozvodu (subV7, IV7 v blues, bVII7) je přirozená lydická dominantní stupnice (#11 nahrazuje avoid 11). Alterovaná stupnice (b9, #9, #11, b13) zvyšuje napětí; zmenšená půltón–tón kombinuje b9 a #9 s čistou 13.`],
  sus: [`
V průtažném akordu je místo tercie kvarta. Dominanta C7sus4 tak nemá tercii a zní měkčeji. Často nahrazuje celou dvojici II–V: C7sus4 obsahuje tóny akordu Gmi7 nad basem c.

V moderním jazzu se sus akordy používají i samostatně jako plochy, které se nikam nerozvádějí.`, `
Sus akord spojuje IImi7 a V7 v jeden zvuk (Gmi7/C ≈ C9sus4 ≈ Bb/C); proto se v moderní harmonii zapisuje místo dvojice II–V. Kvarta zde není avoid, protože chybí tercie, se kterou by tvořila malou nonu. Frygický sus7(b9) (II. stupeň melodické moll) má temnější zvuk a často předchází dominantu do moll. Řady sus akordů bez funkčních vazeb tvoří konstantní strukturu (Maiden Voyage); jiným typem je sus akord jako pedálová plocha v modálních vampech.`],
});
VY.add('j-251', {
  retezy: [`
Dominanty se dají řadit za sebe. Každá se rozvede do další dominanty o kvintu níž, až poslední dojde do tóniky: E7 – A7 – D7 – G7 – C. Takový řetěz najdete například v bridgi rhythm changes.

Před každou dominantu můžete přidat její II, nebo každou druhou nahradit tritónovou substitucí. Pak bas klesá po půltónech.`, `
Řetěz postupných dominant opouští tóninu: každý akord je dominantou následujícího, takže funkce se posouvá a tonální centrum se ustálí až na konci. Varianty: řetěz II–V (IImi7–V7 o celý tón níž), střídání V7 a subV7 (chromaticky klesající bas, vodicí tóny se posouvají po půltónech), řetěz samotných II–V bez rozvodu. Turnaround I–VI–II–V a jeho substituce (například I–bIII7–II–bII7) zakončují chorus a vedou zpět na začátek formy.`],
  modulace: [`
V jazzu se často mění tónina, a to i uvnitř krátkých forem. Nejběžnější cesta je II–V nové tóniny: stačí dva akordy a jste v nové tónině.

Ve skladbě All the Things You Are se tónina mění několikrát a v Giant Steps se tóniny střídají po velkých terciích.`, `
Jazzová modulace bývá krátká a nepřipravená: místo společného akordu se použije II–V cílové tóniny. Rozlišují se tonální centra (dočasné tóniky v rámci jedné skladby, například Ab – C – Eb – G – E – Ab v All the Things You Are) a skutečná modulace s ustálením nové tóniny. Modulace společným akordem (pivot) je běžná v klasické harmonii, v jazzu ji umožňuje mnohoznačnost mollových septakordů (Ami7 je VI v C i II v G). V pop music je častá přímá modulace o půltón nebo celý tón výš v posledním refrénu. Symetrické dělení oktávy (Coltrane changes) představuje modulaci jako stavební princip.`],
});
VY.add('j-vypujcky', {
  klise: [`
*Line cliché* je postup, kde akord zůstává stejný a jen jeden hlas klesá nebo stoupá po půltónech. Například v a moll: a – gis – g – fis nad stálým akordem.

*Pedál* je naopak držený tón v basu, nad kterým se akordy mění. Akordy nad pedálem se zapisují lomeně.`, `
Line cliché vzniká z chromatického hlasu uvnitř akordu: v moll obvykle klesá od základního tónu (1 – 7 – b7 – 6), v dur stoupá od kvinty (5 – #5 – 6 – b7). Značky Ami – Ami(maj7) – Ami7 – Ami6 pak popisují vedení hlasu, ne funkci. Pedál (tónický, dominantní) drží bas pod měnícími se funkcemi; vznikají hybridy a lomené akordy. Dominantní pedál před reprízou nebo závěrem zvyšuje napětí, tónický pedál bývá v intru a kódě.`],
  postup: [`
Při reharmonizaci začněte od melodie. Najděte dlouhé a důležité tóny a pro každý vyberte akord, se kterým dobře zní: tón melodie má být akordickým tónem nebo tenzí.

Konce frází zachovejte, nebo je změň záměrně. Nakonec zkontrolujte bas a vedení hlasů a celou úpravu si zahrajte.`, `
Reharmonizace vychází z analýzy: určí se cílové tóny melodie a jejich možné vztahy k akordům (tón e lze harmonizovat jako 3 v Cmaj7, 9 v Dmi9, 5 v Ami7, 13 v G13, #11 v Bb7(#11) atd.). Volí se podle funkce (zástupci, výpůjčky, substituce), podle basu (chromatický, krokový, pedál) nebo podle struktury (konstantní struktura, planing). Hustota změn se přizpůsobuje tempu a charakteru. Vodicí tóny (3 a 7) mají navazovat krokem; kontrolní otázka: nese melodie stále svůj význam a zní závěry frází jako závěry?`],
});
VY.add('j-blues', {
  parker: [`
Charlie Parker upravil dvanáctitaktové blues tak, že do něj vložil mnoho dvojic II–V. Začíná na Fmaj7, ne na F7, a v taktech 2 až 4 i 6 až 8 klesá po dvojicích II–V.

Říká se mu Parker blues nebo Bird blues. Známá skladba je Blues for Alice.`, `
Parker blues zachovává opěrné body blues (tónika v t. 1, subdominanta v t. 5, II–V v t. 9–10, turnaround v t. 11–12), ale mezi nimi vede řetězy II–V: t. 2–4 sestupují po celých tónech (Emi7(b5)–A7, Dmi7–G7, Cmi7–F7) k Bb7, t. 6–8 chromaticky (Bbmi7–Eb7, Ami7–D7, Abmi7–Db7) ke Gmi7. Tónika je durová Fmaj7, ne bluesová F7; funkce blues tedy přechází do funkční harmonie bebopu. Modelem je Parkerova skladba Blues for Alice.`],
  rhythm: [`
*Rhythm changes* je harmonie písně I Got Rhythm od George Gershwina. Má formu AABA o 32 taktech. Díly A se točí kolem tóniky (Bb, G7, Cmi7, F7), bridge je řetěz dominant D7 – G7 – C7 – F7, každá dva takty.

Na tuto harmonii vzniklo mnoho bebopových skladeb s novou melodií, například Anthropology nebo Oleo.`, `
Díl A je založen na turnaroundu I–VI–II–V (Bb–G7–Cmi7–F7) s variantou v t. 5–6 (Bb7–Eb–Edim7 nebo Eb–Ebmi, výpůjčka mollové subdominanty); existuje mnoho reharmonizací (subV, IIImi7 místo I, Coltrane substituce). Bridge je kvintový řetěz III7–VI7–II7–V7, často rozšířený na II–V dvojice (Ami7–D7, Dmi7–G7, Gmi7–C7, Cmi7–F7). Skladby s novou melodií na cizí harmonii se nazývají *kontrafakty*; rhythm changes je po blues nejčastější jazzová forma (Anthropology, Oleo, Cotton Tail, Moose the Mooche).`],
});
VY.add('j-modalni', {
  kvarty: [`
Kvartový voicing staví tóny po kvartách. Nezní jasně jako dur ani moll a hodí se k modální hudbě.

Známý je akord ze skladby So What Milese Davise: tři čisté kvarty a nahoře velká tercie (e – a – d – g – h). Posouvá se po tónech dórského modu.`, `
Kvartový voicing neobsahuje výraznou tercii nad basem, proto oslabuje funkční vztahy a zdůrazňuje modus. Akord So What (Bill Evans na albu Kind of Blue, 1959) tvoří tři čisté kvarty a velká tercie; nad basem d dává tóny 9, 5, 1, 11 a 13 dórského modu. Posunem po tónech modu (diatonický planing) vzniká harmonie bez funkcí. McCoy Tyner v kvartetu Johna Coltrana rozvinul kvartové voicingy s kvintou v levé ruce; podobné struktury používají kytaristé a aranžéři v modálním jazzu a fusion.`],
  konstantni: [`
*Konstantní struktura* znamená, že se opakuje stejný typ akordu na různých tónech, například samé sus akordy. Akordy na sebe nenavazují funkčně, ale svým zvukem.

*Planing* je posun celého akordu rovnoběžně nahoru nebo dolů. Používal ho už Claude Debussy.`, `
Konstantní struktura posouvá stejný typ akordu bez ohledu na diatoniku; souvislost zajišťuje zvuk, melodie nebo vedení basu, ne funkce (Maiden Voyage: řada sus akordů). Planing může být chromatický nebo diatonický (posun po tónech modu). Další nefunkční postupy: pedál s volně se měnícími akordy, symetrické posuny po malých či velkých terciích, akordy odvozené z melodie (každý tón melodie jako vrchol stejného voicingu). Tyto techniky představují přechod od funkční harmonie k atonálnímu myšlení, o kterém mluví ŠVP.`],
});
VY.add('j-voicing', {
  spread: [`
*Spread voicing* je rozložení akordu do široké polohy. Levá ruka hraje základní tón a septimu (nebo tercii), pravá ruka zbylé tóny a tenze.

Dole držte větší vzdálenosti mezi tóny, nahoře mohou být tóny blíž u sebe. Tak akord zní čistě.`, `
Spread voicing (rozložená, široká harmonie) staví nad basem s velkým intervalem (1–7, 1–10, 1–5) horní strukturu z akordických tónů a tenzí, obvykle v kvartách a terciích. Hluboko se drží jen široké intervaly; tercie a sekundy patří do střední a vyšší polohy. V big bandu a u smyčců se tak rozkládá akord přes několik oktáv; při harmonizaci melodie je nejvyšším tónem melodie a ostatní hlasy se volí z akordické stupnice.`],
  techniky: [`
Každý druh voicingu má svá pravidla. *Double lead* zdvojí melodii o oktávu níž a mezi oba hlasy vloží tóny akordu. *Kvartový* voicing staví tóny po kvartách. *Klastr* skládá tóny těsně vedle sebe, po sekundách.

Ve všech případech vybíráte tóny z akordické stupnice, aby nevznikl tón avoid.`, `
Double lead (zdvojení melodie v oktávě) se užívá hlavně v saxofonové sekci; mezi hlasy se vyhýbá malé noně (kromě b9 nad základem dominanty), tóny avoid melodie se harmonizují approach technikou. Kvartové voicingy vycházejí z kvart akordické stupnice pod melodií; tercie se připouští tam, kde čistá kvarta není ve stupnici. Klastry jsou nejúčinnější ve střední poloze a s tóny akordické stupnice bez avoidů. Trojzvuky ve vrchní struktuře a spread voicings doplňují repertoár; volba závisí na obsazení, poloze melodie a stylu.`],
});
VY.add('j-improvizace', {
  bebop: [`
Bebopová stupnice má osm tónů: k běžné stupnici se přidá jeden chromatický průchod. Když hrajete v osminách od akordického tónu, padají pak na doby akordické tóny.

Nejčastější je dominantní bebopová stupnice: mixolydická s přidanou velkou septimou.`, `
Bebopové stupnice přidávají k sedmitónové stupnici chromatický průchod tak, že v osminovém pohybu od akordického tónu dolů zaznívají na doby tóny septakordu (dominantní: mixolydická + 7; durová: jónská + #5; dórská: dórská + v3). Nejde o pevné pravidlo, ale o model: při změně směru nebo začátku na jiném tónu se průchody přesouvají. Bebopová linka kombinuje stupnici s rozloženými akordy, obkroužením a chromatickými přístupy.`],
  obkrouzeni: [`
K cílovému tónu se dá přijít několika způsoby. Nejjednodušší je přijít půltónem zespodu. *Obkroužení* znamená zahrát tón nad cílem, tón pod cílem a teprve potom cíl.

Cílem bývá akordický tón, nejlépe tercie nebo septima, na přízvučné době.`, `
Chromatické přístupy (approach notes) a obkroužení (enclosure) zdůrazňují cílový tón tím, že ho oddalují. Typické podoby: diatonický tón shora + chromatický zdola, dvojitý chromatický přístup, obkroužení s více tóny (shora diatonicky, zdola chromaticky, nebo naopak). Cílový tón se umisťuje na přízvučnou dobu, přístupové tóny na nepřízvučné. Spolu s vodicími tóny (3 a 7) a bebopovými stupnicemi tvoří základ jazzového melodického slovníku.`],
});
