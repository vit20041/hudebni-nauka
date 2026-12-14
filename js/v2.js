/* Dvojí výklad – Díl II */
'use strict';
VY.add('h-uvod', {
  pojem: [`
*Harmonie* se zabývá akordy a tím, jak jdou za sebou. Má dva pohledy: *svisle* (které tóny znějí najednou) a *vodorovně* (kam se každý hlas posune dál).

Představte si ji jako příběh: někde začneme v klidu, vznikne napětí a nakonec se zase uvolní.`, `
*Harmonie* je nauka o akordech, tedy souzvucích tří a více tónů, a o zákonitostech jejich spojování. Má rozměr *vertikální* (stavba akordu) a *horizontální* (vedení hlasů, vznik a uvolňování napětí). Historicky vyrůstá z vícehlasu a generálbasu, jako samostatná teorie se prosazuje od 18. století (Rameau); funkční výklad T – S – D pochází od Riemanna. Vývoj shrnuje tabulka.`],
  zanry: [`
Klasika, jazz, rock i folk používají tytéž akordy, ale zacházejí s nimi jinak. Co je v jednom stylu chyba, může být v jiném základ: rocková kytara staví na kvintách vedle sebe, které se ve školní čtyřhlasé sazbě zakazují.

Proto je dobré vědět, *podle jakých pravidel* se zrovna hraje. Tabulka ukazuje typické znaky.`, `
Harmonické normy jsou stylově podmíněné. Klasicko-romantická harmonie vychází z funkčního směřování a samostatného vedení hlasů, jazz z rozšířených akordů, jejich substitucí a vztahu akord–stupnice, modální hudba z barvy modu bez dominantního tahu, rock a pop z modelů a paralelních struktur. Pravidla čtyřhlasé sazby v tomto dílu proto platí pro klasicko-romantický sloh. Typické znaky jednotlivých oblastí jsou v tabulce.`],
  systemy: [`
Většina akordů, které znáte, se staví z *tercií*: tón, ob jeden, ob jeden. Ale jde to i jinak: skládat na sebe *kvarty*, *sekundy* nebo *kvinty*. Každý způsob má svou barvu a poznáte ho i poslechem. Pusťte si ukázky.`, `
Podle stavebního intervalu se rozlišují akordické systémy: *terciový* (základ klasické a většiny jazzové harmonie), *kvartový*, *kvintový* a *sekundový* (klastry), případně *smíšené*. Neterciové systémy se uplatňují v hudbě 20. století a v moderním jazzu; jejich akordy nemají jednoznačný základní tón v riemannovském smyslu, a proto se hůř funkčně určují. Přehled je v tabulce.`],
  znaceni: [`
Stejný akord můžete zapsat trojím způsobem:
- *značkou* (C, Am, G⁷): řekne, co hrát,
- *římskou číslicí* (I, vi, V⁷): řekne, na kterém stupni stojí,
- *funkcí* (T, S, D): řekne, jakou má úlohu.

Značka slouží ke hraní, číslice a funkce k rozboru. Kolečko u písmena znamená moll (°T, °S).`, `
- *Akordová značka*: základní tón a druh akordu, nezávisle na tónině.
- *Římská číslice*: stupeň v tónině; velká = dur, malá = moll, ° = zmenšený, + = zvětšený.
- *Funkční značka*: úloha v tónině.

Názvy funkcí jsou v dur i moll stejné, mollovou funkci označuje kolečko: °T, °S, °D. U dvojitých značek patří kolečko vlevo k první funkci a vpravo ke druhé; VI. stupeň moll stojí mezi mollovou subdominantou a mollovou tónikou a nese kolečka obě. V harmonické moll je dominanta durová, proto se D i přeškrtnuté D píšou bez kolečka a citlivý tón má náhodnou posuvku.`],
});
VY.add('h-sazba', {
  hlasy: [`
*Čtyřhlasá sazba* je jako malý sbor: soprán, alt, tenor a bas. Každý má svůj rozsah, do kterého se musíte vejít.

Dvě praktická pravidla: horní tři hlasy držte blízko u sebe (sousedé nejvýš *oktávu*), jen mezi tenorem a basem smí být větší mezera. A hlasy se *nekříží*: alt nesmí být nad sopránem.`, `
Sazba napodobuje smíšený sbor: soprán a alt v houslové osnově, tenor a bas v basové. Rozsahy v tabulce jsou pro cvičení závazné.

Vzdálenost sousedních horních hlasů (soprán–alt, alt–tenor) nepřesahuje oktávu; mezi tenorem a basem smí být větší, obvykle nejvýše duodecima. *Křížení hlasů* (například alt nad sopránem) se nepřipouští a omezuje se i překročení polohy sousedního hlasu z předchozího akordu.`],
  poloha: [`
Akord má tři tóny, hlasy jsou čtyři, takže jeden tón zazní *dvakrát*. Nejlépe ten základní, když to nejde, kvinta. Tercii raději nezdvojujte a *citlivý tón nikdy*: oba hlasy by chtěly jít stejně a vznikla by chyba.

Když jsou horní hlasy co nejblíž u sebe, je to *těsná* poloha; když by se mezi ně vešel další tón akordu, *široká*.`, `
V základním tvaru se zdvojuje přednostně základní tón, méně často kvinta, tercie jen výjimečně. *Citlivý tón* (tercie dominanty) se nezdvojuje, protože by vznikly paralelní oktávy nebo by se jeden z hlasů nerozvedl.
- *Těsná poloha*: soprán až tenor co nejblíž, mezi sopránem a tenorem nejvýše oktáva.
- *Široká poloha*: mezi sousední horní hlasy by se dal vložit další akordický tón.
- *Melodická poloha* podle tónu v sopránu: oktávová (základní tón), terciová, kvintová.`],
  pravidla: [`
Základní myšlenka je prostá: každý hlas je *samostatná melodie*, kterou musí jít pohodlně zazpívat. Takže co nejmenší kroky a žádné velké skoky.

Aby si hlasy zůstaly samostatné, nesmějí dva z nich jít spolu v *paralelních kvintách* ani *oktávách*; splynuly by v jeden. Dobrá pojistka je *protipohyb*: když bas stoupá, ostatní klesají.`, `
Hlasy se vedou co nejplynuleji, nejlépe krokem. Pohyb je *přímý* (stejný směr), *protipohyb* (opačný směr), nebo *boční* (jeden hlas leží). *Paralelní* pohyb je přímý pohyb ve stejném intervalu.

Zakázané jsou paralelní čisté kvinty, oktávy a primy, protože ruší samostatnost hlasů; opatrně se zachází se skrytými paralelami v krajních hlasech, se zvětšenými a velkými skoky a s nepravými vztahy. Úplný přehled s hodnocením je v tabulce a ve stejném duchu kontroluje i editor.`],
});
VY.add('h-funkce', {
  funkce: [`
Tři akordy, tři role:
- *tónika* (I. stupeň): doma, klid,
- *subdominanta* (IV.): vycházíme ven,
- *dominanta* (V.): napětí, chceme domů.

Dohromady obsahují všechny tóny stupnice, takže jimi podložíte skoro každou jednoduchou melodii.`, `
Kvintakordy I., IV. a V. stupně obsahují všechny tóny stupnice a v dur jsou všechny durové.
- *Tónika (T)*: klid, střed tóniny.
- *Subdominanta (S)*: odklon od tóniky, směřuje k dominantě (nebo se vrací plagálně).
- *Dominanta (D)*: napětí; obsahuje citlivý tón, který se rozvádí do tóniky.

T a S, stejně jako T a D, mají společný tón; S a D žádný, a proto se spojují jinak (viz dál). Funkční pojetí pochází od Huga Riemanna.`],
  spojovani: [`
Když mají dva akordy *společný tón*, nechte ho ležet ve stejném hlase a ostatní posuňte co nejblíž. To je *přísný spoj*.

Když společný tón nemají (S → D), pošlete horní hlasy *proti basu*: bas nahoru, ostatní dolů. To je *melodický spoj* a ochrání vás před paralelami.`, `
*Přísný spoj*: společný tón zůstává ve stejném hlase, ostatní hlasy jdou nejkratší cestou (T → S, T → D, S → T, D → T).

*Melodický spoj*: akordy bez společného tónu (S → D). Horní tři hlasy postupují protipohybem k basu do nejbližších tónů, jinak vzniknou paralelní kvinty a oktávy. Bas postupuje o sekundu. Oba způsoby platí pro kvintakordy v základním tvaru; obraty a *volný spoj* dovolují další řešení.`],
  kadence: [`
*Kadence* je hudební interpunkce.
- D → T: *tečka* (celý závěr),
- S → T: taky tečka, ale měkčí, „amen“ (plagální závěr),
- končí na D: *otázka*, čeká se pokračování (poloviční závěr),
- D → jinam než do T: *překvapení* (klamný závěr).`, `
*Kadence* je harmonický závěr, který člení hudební větu a potvrzuje tóninu. Rozlišuje se závěr *autentický* (D–T), *plagální* (S–T), *poloviční* (končí na D, případně na S), *klamný* (D → VI. stupeň) a *úplná kadence* T–S–D–T, která vystaví všechny funkce. Nejsilnější je autentický závěr se základními tvary a tónikou v sopránu na těžké době. Jednotlivé druhy jsou v tabulce a na ukázkách.`],
});
VY.add('h-spoje', {
  spolecne: [`
Dva akordy za sebou mají často některý tón stejný. Tomu se říká *společný tón*. Kolik jich mají, poznáte podle vzdálenosti jejich základních tónů:

- o kvartu nebo kvintu (T – S, T – D): *jeden* společný tón,
- o tercii nebo sextu (T – Tp, S – Sp): *dva* společné tóny,
- o sekundu (S – D): *žádný* společný tón.

Podle toho pak vyberete spoj.`, `
Vztah dvou kvintakordů se posuzuje podle intervalu jejich základních tónů. Ve *vztahu kvintovém* (kvarta/kvinta) mají akordy jeden společný tón, ve *vztahu terciovém* (tercie/sexta) dva, ve *vztahu sekundovém* (sekunda/septima) žádný. Kvintový vztah je nejsilnější a tvoří páteř funkční harmonie (T – S, D – T); terciový je nejměkčí, protože se mění jen jeden tón (proto Tp tónice dobře zastupuje); sekundový nemá spojnici ve společném tónu a hrozí v něm paralely.

Počet společných tónů určuje, kolik hlasů musí v přísném spoji ležet: v kvintovém vztahu jeden, v terciovém dva. Pravidlo platí pro kvintakordy v základním tvaru. U obratů a septakordů se společné tóny počítají stejně, ale zdvojení a rozvody mohou vynutit jiné vedení.`],
  prisny: [`
*Přísný spoj* je základní způsob, jak akordy spojovat:

- společný tón nechte ležet ve stejném hlase,
- ostatní horní hlasy posuňte krokem do nejbližšího tónu nového akordu,
- bas jde ze základního tónu na základní tón.

Hlasy se tak skoro nehýbou a sazba zní klidně a souvisle. U kvintakordů v základním tvaru v něm paralely nevzniknou.`, `
*Přísný spoj* (v některých učebnicích *harmonický spoj*): společné tóny zůstávají ve stejném hlase jako ležící tóny, ostatní horní hlasy postupují nejkratší cestou, tedy krokem, do nejbližších tónů následujícího akordu. Bas v základním tvaru postupuje mezi základními tóny skokem kvarty či kvinty (kvintový vztah) nebo tercie (terciový vztah).

Přísný spoj zaručuje plynulé vedení hlasů a v kvintovém a terciovém vztahu vylučuje paralelní kvinty a oktávy, protože se aspoň jeden hlas nehýbe a ostatní jdou krokem. Melodická poloha se při něm mění sama: v průběhu T – S – D – T se soprán pohybuje nejvýš o tercii. Nevýhodou je, že se hlasy při delším průběhu mohou postupně posunout k okraji rozsahu a soprán je málo zpěvný. Proto se přísný spoj střídá s volným.

U akordů bez společného tónu přísný spoj nejde. Tam platí spoj melodický (viz dál) a ve cvičeních „spojujte přísně“ se považuje za jeho součást.`],
  melodicky: [`
Když akordy nemají žádný společný tón (S → D), nic nemůže ležet. Bas jde o krok nahoru a horní tři hlasy jdou *opačným směrem*, dolů, každý do nejbližšího tónu.

Jen *citlivý tón* jde vždycky nahoru do tóniky, i když by měl podle pravidla jít dolů. Proto má v klamném spoji D → Tp nový akord zdvojenou tercii.`, `
*Melodický spoj* se užívá u akordů v sekundovém vztahu (S → D, D → Tp, T → Sp). Horní hlasy postupují *protipohybem k basu* do nejbližších tónů následujícího akordu. Kdyby šly přímým pohybem s basem, vznikly by mezi basem a některým hlasem paralelní kvinty nebo oktávy, protože bas jde o sekundu a oba akordy mají stejnou intervalovou stavbu.

V moll chrání protipohyb i před zvětšenou sekundou: ve spoji °S → D v a moll by krok f – gis v jednom hlase byl zvětšenou sekundou, protipohybem jde f dolů na e a gis přijde shora z a.

Výjimkou je *klamný spoj* D → Tp. Citlivý tón musí stoupnout do tóniky, ostatní dva horní hlasy klesají proti basu. Tónika (a v C dur tón c) se tak zdvojí a Tp má zdvojenou tercii, což je tu správně.`],
  volny: [`
*Volný spoj* je volnější: společný tón ležet nemusí a některý hlas smí skočit. Hlasy se tím přeskupí do jiné polohy.

Hodí se, když:
- chcete, aby soprán zněl jako opravdová melodie,
- se hlasy dostaly moc nízko nebo vysoko,
- chcete přejít z těsné polohy do široké nebo naopak.

Pozor: i ve volném spoji platí všechna pravidla. Nesmí vzniknout paralelní kvinty ani oktávy a citlivý tón i septima se rozvádějí.`, `
*Volný spoj*: společný tón se neváže (přejde do jiného hlasu nebo zmizí ze sazby) a jeden či více horních hlasů postupuje skokem. Mění se melodická poloha, popřípadě těsná poloha přechází v širokou. Volný spoj je potřeba hlavně při harmonizaci zadaného sopránu, kde melodie vede skokem, při změně polohy v delších průbězích a tam, kde by přísný spoj vedl k nevhodnému zdvojení.

Omezení: skoky v horních hlasech nejvýš o sextu (oktáva jen výjimečně a v sopránu), nikdy o zvětšený interval; po větším skoku se hlas vrací krokem opačným směrem. Zvlášť je potřeba hlídat paralelní kvinty a oktávy a skryté kvinty a oktávy mezi krajními hlasy, kterým se přísný spoj vyhýbá sám. Rozvod citlivého tónu v sopránu a septimy dominantního septakordu platí beze změny.

Za volný se v této učebnici považuje i spoj akordů bez společného tónu, ve kterém horní hlasy nejdou všechny proti basu.`],
  stejny: [`
Když se akord *opakuje*, nemusí se nic rozvádět. Hlasy se mohou přeskupit, bas může skočit o oktávu nebo do obratu. Je to nejlepší místo pro změnu polohy.`, `
Opakování akordu (T – T, T – T⁶, D – D⁷) je spoj se všemi tóny společnými. Pravidla přísného spoje tu nemají smysl, a proto je to přirozené místo pro *změnu polohy*: horní hlasy mohou skočit, prostřední hlasy si vyměnit tóny, bas může jít o oktávu nebo do obratu. I tady platí zákaz paralel (při výměně tónů mezi hlasy snadno vzniknou paralelní oktávy) a pravidla zdvojení.`],
});

VY.add('h-obraty', {
  sextakordy: [`
*Sextakord* má dole tercii. Je lehčí než základní tvar a hlavně díky němu může bas jít *po krocích* místo skákání, třeba c – a – g přes T – S⁶ – D.

Se zdvojením pozor: v durovém sextakordu nezdvojujte tón v basu (tercii), zdvojte základní tón nebo kvintu. V mollovém to nevadí.`, `
V *sextakordu* je v basu tercie. V durovém sextakordu se basový tón (tercie) nezdvojuje, zdvojuje se základní tón nebo kvinta; v mollovém je zdvojení tercie možné. V D⁶ leží v basu citlivý tón, který postupuje do tóniky.

Sextakordy umožňují krokové vedení basu (T – S⁶ – D: c – a – g), střídání poloh téže funkce a oslabují závěrový účinek, takže se hodí uvnitř věty.`],
  kvartsextakordy: [`
*Kvartsextakord* má dole kvintu a zní vratce, proto se používá jen někdy:
- *kadenční*: těsně před dominantou na konci, oznamuje blízký závěr,
- *průchodný*: cestou, když bas jde po krocích,
- *střídavý*: bas stojí, dva hlasy se nadzvednou a vrátí,
- *následný*: bas poskočí, jako v doprovodu valčíku.

Zdvojuje se tón v basu.`, `
Kvartsextakord je nestabilní kvůli kvartě nad basem. Zdvojuje se basový tón. Užívá se čtyřmi způsoby:
- *kadenční* (K⁶₄ – D): tóny tónického kvintakordu nad dominantním basem na těžké době; sexta a kvarta klesají o stupeň do kvinty a tercie dominanty. Jde o dvojitý průtah, proto má dominantní funkci,
- *průchodný*: na lehké době mezi dvěma polohami téže funkce při krokovém basu (T – D⁶₄ – T⁶),
- *střídavý (prodlevový, sousední)*: na lehké době nad ležícím basem (T – S⁶₄ – T),
- *následný*: na lehké době, akord leží a bas odskočí ze základního tónu na kvintu (T – T⁶₄).`],
});
VY.add('h-d7', {
  stavba: [`
*D⁷* je dominanta s přidanou septimou, v C dur g–h–d–f. Dva jeho tóny mají jasný směr: *h nahoru* do c a *f dolů* do e. Když tam postoupí, jste v tónice.

Pozor na úplnost: když má D⁷ všechny čtyři tóny, tónika po něm vyjde bez kvinty. Když v D⁷ kvintu vynecháte, bude tónika úplná. Obojí je v pořádku.`, `
*Dominantní septakord* (D⁷) je durový kvintakord V. stupně s malou septimou, v C dur g–h–d–f. Tritón mezi tercií (citlivý tón h) a septimou f má jednoznačný rozvod:
- citlivý tón stoupá do tóniky,
- septima klesá o stupeň do tercie tóniky,
- kvinta dominanty jde do tóniky, ostatní nejkratší cestou.

*Úplný* D⁷ se v základním tvaru rozvádí do *neúplné* tóniky (ztrojený základní tón, bez kvinty), *neúplný* D⁷ (bez kvinty, zdvojený základ) do tóniky *úplné*. Septima se zavádí nejlépe ze společného tónu, krokem shora nebo průchodem.`],
  obraty: [`
D⁷ má čtyři tóny, takže může dole ležet kterýkoli z nich. Pravidla zůstávají stejná: citlivý tón nahoru, septima dolů.

Nejnápadnější je *sekundakord* (septima v basu): bas musí klesnout, takže po něm přijde *T⁶*.`, `
Obraty D⁷: *kvintsextakord* ⁶₅ (v basu citlivý tón, stoupá do tóniky), *terckvartakord* ⁴₃ (v basu kvinta, krok do tóniky nebo do tercie), *sekundakord* ² (v basu septima, klesá, proto se rozvádí do T⁶). V obratech bývá akord úplný a rozvádí se do úplné tóniky. V ⁴₃ může při postupu basu vzhůru do T⁶ septima výjimečně stoupat. Jednotlivé rozvody ukazuje tabulka.`],
});
VY.add('h-vedlejsi', {
  paralely: [`
Kromě T, S a D jsou tu ještě akordy na II., III. a VI. stupni. V dur jsou *mollové* a každý se podobá některému hlavnímu: má s ním dva společné tóny. Proto ho může *zastoupit*. Místo tóniky C zkuste a moll, místo subdominanty F zkuste d moll.

Na VII. stupni je akord zmenšený. Nejlépe zní jako sextakord a chová se jako dominanta.`, `
Kvintakordy II., III. a VI. stupně dur jsou mollové; s hlavní funkcí o tercii vedle mají dva společné tóny, a proto ji zastupují. Školní značka se přeškrtává: přeškrtnuté S je neúplná subdominanta, přeškrtnuté D neúplná dominanta, dvojitá značka označuje stupeň mezi dvěma funkcemi.

Kvintakord *VII. stupně* se užívá hlavně jako sextakord: v basu je tercie a tu je dobré zdvojit, citlivý tón se nezdvojuje a stoupá. Kvintakord *II. stupně* se často objevuje jako sextakord s basem na IV. stupni a patří k nejběžnějším akordům před dominantou.`],
  klamny: [`
Dominanta slibuje tóniku. Když místo ní přijde *VI. stupeň*, očekávání se nesplní: je to *klamný spoj*. Skladatel jím oddálí konec.

Při psaní: citlivý tón pořád nahoru, bas o krok výš a ostatní hlasy proti němu dolů. V cílovém akordu tak vyjde dvakrát tercie a *tady to nevadí*.`, `
*Klamný spoj* (závěr) je postup dominanty na VI. stupeň (V → vi). Oddaluje závěr tím, že splní rozvod citlivého tónu, ale ne basu.
- Citlivý tón jde do tóniky, ať je v kterémkoli hlase.
- Bas stoupá o sekundu, ostatní hlasy protipohybem klesají.
- V cílovém akordu je proto zdvojená *tercie* (tónika tóniny); tady je to správné řešení a kontrola ho neoznačí.

V moll vede klamný spoj na durový VI. stupeň. Po klamném spoji zpravidla následuje nová, úplná kadence.`],
});
VY.add('h-moll', {
  funkce: [`
V moll jsou tónika a subdominanta *mollové*, ale dominanta se většinou dělá *durová*. Proto se zvýší sedmý stupeň: v a moll se z g stane *gis* a dominanta E dur pak zřetelně směřuje do tóniky.

Dejte pozor na krok z VI. na zvýšený VII. stupeň (f–gis). Je nezpěvný a v žádném hlase nemá být. Klamný spoj tu vede do *durového* akordu na VI. stupni.`, `
Mollová tónika (°T) a subdominanta (°S) jsou mollové kvintakordy. Dominanta pochází z harmonické moll, takže je durová (D bez kolečka) a obsahuje citlivý tón, psaný náhodnou posuvkou. Mollová dominanta aiolské stupnice se značí °D.

Na II. stupni je *zmenšený kvintakord*, neúplná subdominanta, užívaný nejčastěji jako sextakord před dominantou. Při spoji mollové subdominanty s dominantou nesmí žádný hlas postoupit přímo z VI. na zvýšený VII. stupeň (zvětšená sekunda); řešením je protipohyb k basu. Klamný spoj vede na VI. stupeň, durový kvintakord se zdvojenou tercií.

Opačným směrem se do dur přejímá mollová subdominanta (v C dur f – as – c).`],
});
VY.add('h-modulace', {
  vedlejsi: [`
Dominanta táhne do tóniky. Ale co kdyby každý akord mohl mít *svou vlastní dominantu*? Může: chcete-li zdůraznit G dur v tónině C, dejte před něj D dur (d–fis–a). Na okamžik to zní, jako by G bylo doma. Říká se jí *vedlejší dominanta*.

Prozradí ji tón, který do tóniny nepatří (tady fis). Ten pak vede o půltón nahoru.`, `
*Vedlejší (mimotonální) dominanta* je dominanta nebo D⁷ k jinému akordu tóniny než k tónice. Značí se v závorce před cílem: (D), (D⁷), (D⁶₅); stupňově V⁷/IV.
- Její citlivý tón se rozvádí o půltón nahoru do základního tónu cíle, septima o stupeň dolů.
- Chromatický krok (f → fis, c → cis) má zůstat v jednom hlase; změna v jiném hlase tvoří *nepravý vztah*, který kontrola hlásí jako upozornění.

Nejčastější je *dvojitá dominanta* (dominanta dominanty, v C dur d–fis–a), po níž často následuje kadenční kvartsextakord. Přehled je v tabulce.`],
  modulace: [`
*Modulace* je přechod do nové tóniny. Krátké vybočení nestačí; nová tónina se musí *potvrdit kadencí*.

Nejhladší cesta vede přes akord, který patří *do obou tónin*. Akord a moll je v C dur šestý stupeň a v G dur druhý. Stačí ho začít vnímat po novu, zahrát novou dominantu a potvrdit ji závěrem.`, `
*Modulace* je trvalý přechod do nové tóniny potvrzený kadencí; krátké *vybočení*, které se hned vrací, modulací není. *Diatonická modulace* využívá společný akord s dvojí funkcí (a moll: v C dur VI., v G dur II. stupeň). Postup:
- potvrzení výchozí tóniny (T – S – D),
- společný akord s funkcí staré i nové tóniny,
- modulační akord: dominanta nové tóniny, nejlépe D⁷ s novým citlivým tónem,
- kadence v nové tónině.

Nejsnáz se moduluje do tónin příbuzných v 1. stupni. Při krátké modulaci se předznamenání nemění, nové tóny mají náhodné posuvky.`],
});
VY.add('h-alterace', {
  princip: [`
*Alterovat* akord znamená posunout některý jeho tón o půltón, aby víc směřoval dál. Zvýšený tón chce dál *nahoru*, snížený dál *dolů*. Akord se tím obarví a napětí vzroste.

Jiný zdroj barvy je půjčovat si akordy ze *stejnojmenné* tóniny: v C dur si vypůjčit něco z c moll.`, `
*Alterace* je chromatická změna akordického tónu o půltón. Zvýšený tón získává povahu citlivého tónu vzestupného, snížený sestupného; pokračují ve směru alterace a zpravidla se nezdvojují. Alterované akordy si zachovávají funkci (subdominantní nebo dominantní). Druhým zdrojem chromatiky je přejímání ze stejnojmenné tóniny, *mixtura dur–moll*.`],
  sm: [`
V dur máte subdominantu F dur (f–a–c). Zkuste místo ní *f moll* (f–as–c). Zvuk najednou potemní. Snížený tón (as) pak klesne o půltón dolů do g.`, `
*Mollová subdominanta v dur* je přejatá ze stejnojmenné moll: v C dur f – as – c, značka °S. Snížená tercie as klesá o půltón do g (kvinty tóniky nebo základního tónu dominanty). Často navazuje na durovou subdominantu chromatickým postupem a – as – g v jednom hlase.`],
  neapol: [`
*Neapolský sextakord* je durový akord na sníženém druhém stupni, v c moll *des dur*, s tónem f v basu. Zní vážně a trochu překvapivě a přichází před závěrem místo subdominanty.

Zdvojuje se bas (f). Snížený tón des chce dolů, k h, někdy přes c.`, `
*Neapolský sextakord* (N⁶) je durový kvintakord na sníženém II. stupni v prvním obratu; v c moll i C dur des – f – as s basem f. Má funkci subdominanty.
- Zdvojuje se basový tón (tercie f), snížený základní tón se nezdvojuje.
- Tón des klesá přímo k citlivému tónu h (melodická zmenšená tercie), nebo přes c v kadenčním kvartsextakordu.
- V postupu N⁶ → D je přípustný nepravý vztah des – d; kontrola ho tu nehlásí.`],
  zmensene: [`
*Zmenšený septakord* se skládá ze samých malých tercií (h–d–f–as). Je napjatý, dramatický a táhne do tóniky jako dominanta.

Protože je úplně pravidelný, může ukázat kamkoli: každý ze čtyř tónů se dá vzít jako citlivý. Skladatelé ho proto používají k přechodu do vzdálených tónin.`, `
Na zvýšeném VII. stupni harmonické moll stojí *zmenšený septakord* (v a moll gis – h – d – f), složený ze tří malých tercií. Funkčně je to dominantní nónový akord bez základního tónu, značí se přeškrtnutým D⁹. Citlivý tón stoupá, septima klesá a akord se rozvádí do tóniky.

V dur se používá se sníženou septimou (v C dur h – d – f – as). Protože dělí oktávu na stejné díly, je enharmonicky shodný s třemi dalšími (existují jen tři zvukově různé), a proto slouží k enharmonické modulaci.`],
  zvetsene: [`
Vezměte v c moll basový tón *as* a nad ním *fis*. Ty dva tóny chtějí od sebe: as dolů a fis nahoru, až se oba sejdou na *g*, na dominantě. To je *zvětšená sexta* a patří k nejsilnějším tahům před závěrem.

Podle toho, co je mezi nimi, se akordům říká italský, francouzský a německý.`, `
Základem je zvětšená sexta mezi sníženým VI. stupněm v basu (as) a zvýšeným IV. stupněm (fis); oba se rozbíhají do oktávy na dominantě g. Podle dalších tónů: *italský* (as–c–fis), *francouzský* (as–c–d–fis) a *německý* (as–c–es–fis). Tóny zvětšené sexty se nezdvojují, v italském se zdvojuje I. stupeň.

Německý by při přímém rozvodu do D vytvořil paralelní kvinty, proto se vede přes kadenční kvartsextakord. Je enharmonicky shodný s dominantním septakordem, což využívá enharmonická modulace.`],
  dominanta: [`
Dominanta se dá ještě rozšířit. Přidejte *nonu* (v C dur a) a máte pětitónový akord D⁹; ve čtyřech hlasech se kvinta vynechá. Nona pak klesne o krok.

Nebo pohněte kvintou: *zvýšená* (dis) vede nahoru do e, *snížená* (des) dolů do c.`, `
*Dominantní nónový akord* (D⁹) má pět tónů; ve čtyřhlasu se vynechává kvinta. Nona leží nejméně o nonu nad základním tónem, nejlépe nad tercií, a rozvádí se o stupeň dolů stejně jako septima. V dur je velká (v C dur a), v moll malá (v c moll as).

*Alterovaná kvinta dominanty*: zvýšená (g – h – dis) stoupá do tercie tóniky, snížená (g – h – des – f) klesá do základního tónu tóniky. Alterovaný tón se nezdvojuje. D⁷ se sníženou kvintou v basu je stavbou shodný s francouzským zvětšeným sextakordem.`],
});
VY.add('h-melodicke', {
  prehled: [`
Melodie obvykle nepoužívá jen tóny akordů. Mezi ně se proto vkládají tóny *cizí*: projdou kolem, opožďují se nebo předbíhají. Poznáte je podle dvou otázek: *odkud přišly* a *kam odešly*. A pak podle toho, jestli stojí na těžké, nebo lehké době.`, `
*Melodické (neakordické) tóny* nepatří do znějícího akordu. Třídí se podle příchodu (krokem, ležením, skokem), odchodu a metrické polohy: průchod, střídavý tón, průtah, anticipace, volné a únikové tvary. Přehled je v tabulce; v ukázkách jsou akordické tóny prázdné hlavičky a melodický tón červený.`],
  pruchod: [`
*Průchod* je krůček mezi dvěma tóny akordu: c – *d* – e. *Střídavý tón* jen odbočí k sousednímu tónu a vrátí se: c – *d* – c. Oba bývají na lehké době, takže nejsou nápadné.`, `
*Průchod* vyplňuje krokem vzdálenost (zpravidla tercii) mezi dvěma akordickými tóny ve stejném směru. *Střídavý tón*, svrchní nebo spodní, se od akordického tónu odchýlí o krok a vrátí se; spodní se často chromaticky přibližuje na půltón. Pravidelné tvary stojí na lehké době, nepravidelné na těžké.`],
  prutah: [`
*Průtah* je zpoždění: akord se změní, ale jeden hlas zůstane na starém tónu a postoupí až potom. Tak vzniká výrazné napětí, které se hned uvolní.

*Anticipace* je opak: hlas předběhne a zahraje tón dalšího akordu o kousek dřív.`, `
*Průtah* má tři fáze: *přípravu* (tón patří předchozímu akordu), *vlastní průtah* (zůstane na těžké době v novém akordu, kam nepatří) a *rozvod* krokem. Označuje se intervaly nad basem: 4–3, 7–6, 9–8. *Volný průtah* nastupuje bez přípravy. Rozvodný tón nemá současně znít v jiném horním hlase.

*Anticipace* předjímá na lehké době tón následujícího akordu, typicky v sopránu před závěrečnou tónikou.`],
  druhy: [`
Tady jsou všechny druhy pohromadě s příklady. Když určujete, projděte tyto otázky: Jde hlas přes tón dál (*průchod*), nebo se vrací (*střídavý*)? Zůstal z předchozího akordu (*průtah*), nebo předběhl (*anticipace*)? A nepatří ten tón náhodou přece jen do akordu? Pak je to *následný* tón.

U anticipace se předjatý tón v dalším akordu obvykle zopakuje.`, `
Každý druh se dál určuje podle směru, počtu hlasů (jednoduchý, dvojitý, trojitý), tónového materiálu (diatonický, chromatický), metrické polohy a nástupu.

U *anticipace* se předjatý tón v následujícím akordu obvykle opakuje ve stejném hlase; u *opuštěné* anticipace z něj hlas odskočí na jiný tón nového akordu. *Následný tón* je další tón téhož akordu, na který hlas skočí, zatímco akord zní dál; není disonantní, takže do melodických tónů v užším smyslu nepatří. Dělení na pravidelné a nepravidelné je odvozené ze školních příkladů.`],
  prodleva: [`
*Prodleva* je tón, který se drží dlouho, zatímco se nad ním mění akordy. Nejčastěji leží v basu. Na *tónice* potvrzuje konec skladby, na *dominantě* naopak stupňuje napětí před závěrem.`, `
*Prodleva* je dlouze držený tón, nejčastěji tónika nebo dominanta v basu. Začíná a končí jako akordický tón, mezitím může být vůči akordům cizí. *Tónická* potvrzuje závěr (kódy), *dominantní* stupňuje napětí, typicky před reprízou sonátové formy. Může ležet i ve středním nebo horním hlase.`],
});
VY.add('h-generalbas', {
  cislice: [`
*Generálbas* je barokní zkratka: napíše se jen bas a pod něj čísla. Číslo říká, *jak daleko nad basem* máte tón zahrát. Co je samozřejmé, se nepíše, takže bas bez čísel znamená obyčejný kvintakord.

Posuvka bez čísla patří vždycky k *tercii*.`, `
Číslice udávají intervaly nad basem v tónině podle předznamenání; samozřejmé se vynechávají (přehled v tabulce).
- Samotná posuvka (♯, ♭, ♮) platí pro tercii nad basem.
- Posuvka u číslice platí pro daný interval (6♯ = zvýšená sexta).
- Na oktávě nezáleží, interval může ležet i o oktávu výš.
- Po kadenčním ⁶₄ se píše ⁵₃, aby byl zřejmý pohyb hlasů.

Vodorovné čárky prodlužují platnost předchozích číslic.`],
  ukazky: [`
Nejlépe to pochopíte na příkladu. Podívejte se na bas, přečtěte číslo, představte si akord a teprve pak ho napište tak, aby se horní hlasy hýbaly co nejmíň. Na konci zkontrolujte kvinty a oktávy.`, `
Realizace generálbasu není jednoznačná: předepsané jsou intervaly, ne oktávová poloha ani zdvojení. Postup: určit základní tón podle číslice, stanovit znějící tóny, spojit je s předchozím akordem nejkratší cestou a zkontrolovat paralely, rozvod citlivého tónu a septim. V dobové praxi se realizace improvizovala a zdobila.`],
});
VY.add('h-melodie', {
  postup: [`
Máte melodii a chcete k ní akordy. Jak na to:
- Začněte a skončete tónikou a vymyslete, jak to na konci uzavřete.
- U každého tónu si vypište, *které akordy ho obsahují*.
- Vyberte je tak, aby šly směrem T → S → D → T.
- Přidejte bas, který jde pokud možno proti melodii.

Jen jedno se nedělá: po dominantě nejde subdominanta.`, `
- *Závěr a rámec*: začátek i konec na tónice, před koncem zvolit závěr (D–T, S–T, K⁶₄–D–T).
- *Možnosti*: ke každému tónu vypsat akordy, které ho obsahují; zvážit, zda není tón melodický.
- *Sled*: směřování T → S → D → T; po dominantě zpravidla nenásleduje subdominanta.
- *Bas*: plynulý, v protipohybu k sopránu, s využitím obratů.
- *Vázané tóny*: citlivý tón a septima musí mít kam jít (h → c, f → e nad D⁷).

Řešení bývá víc; kontrola posuzuje obsah tónu v akordu, začátek, závěr a sled funkcí, ne shodu se vzorem.`],
});
VY.add('h-sekvence', {
  sekvence: [`
*Sekvence* je, když se kousek hudby zopakuje, ale od jiného tónu. Totéž zazní například o stupeň níž. Nejslavnější je *kvintový sled*: akordy klesají po kvintách až k tónice.

Když zůstanete v tónině, akordy se trochu mění (dur, moll). Když všechno posouváte přesně, dostanete se do jiných tónin.`, `
*Harmonická sekvence* opakuje krátký model od jiného stupně. *Diatonická (tonální)* zůstává v tónině, druh akordů se přizpůsobuje; *modulující (reálná)* zachovává intervaly přesně a tóniny mění.

Nejčastější je sestupný kvintový sled (základní tóny po kvintách dolů nebo kvartách nahoru): C – F – h zm. – e – a – d – G – C. Setrvačnost modelu dovoluje výjimky, jinde chybné: kvintakord VII. stupně v základním tvaru, zdvojený citlivý tón, skok basu o zmenšenou kvintu.`],
  chrom: [`
Při *chromatické modulaci* není společný akord. Jeden tón se posune o půltón a s ním nastoupí nová tónina. Nejčastěji se tím vytvoří nová dominanta se septimou, která hned ukáže, kam se jde. Ten půltónový krok nechte *v jednom hlase*.`, `
*Chromatická modulace* nemá společný diatonický akord; nová tónina nastupuje chromatickým krokem, nejčastěji do jejího dominantního septakordu. Chromatický postup má zůstat v jednom hlase, jinak vznikne nepravý vztah. Je rychlejší a výraznější než diatonická a umožňuje dosáhnout i tónin nepříbuzných.`],
  enh: [`
Některé akordy znějí stejně, ale dají se *číst dvojím způsobem*. Zahrajete akord, posluchač čeká jednu cestu, a vy ho rozvedete jinam. To je *enharmonická modulace*.

Nejčastěji se k tomu hodí zmenšený septakord a D⁷, který zní stejně jako německý zvětšený sextakord.`, `
*Enharmonická modulace* využívá akord zvukově shodný v obou tóninách, ale jinak zapsaný a rozvedený:
- *zmenšený septakord* dělí oktávu na čtyři malé tercie; každý tón může být citlivý, takže vede do čtyř dur a čtyř moll tónin,
- *dominantní septakord* se shoduje s německým zvětšeným sextakordem: as – c – es – ges (D⁷ v Des dur) = as – c – es – fis (v c moll a C dur),
- *zvětšený kvintakord* dělí oktávu na tři velké tercie a vede podobně do více tónin.

Rozhoduje, který tón se po přehodnocení stane citlivým.`],
});
