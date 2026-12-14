/* Dvojí výklad – rozšíření Kontrapunktu (oddíly z d6-rozsireni.js) */
'use strict';
VY.add('k-cf', {
  mody: [`
Ve staré hudbě se nepoužívalo jen dur a moll, ale osm *církevních modů*. Každý má svůj *závěrečný tón* (finálu), na kterém melodie končí, a *recitační tón* (repercussu), kolem kterého se často drží.

Mody jsou ve dvojicích. *Autentický* sahá od finály o oktávu výš. *Plagální* (s předponou hypo-) má stejnou finálu, ale leží níž: od kvarty pod finálou po kvintu nad ní.

Zpěváci si v závěrech zvyšovali některé tóny, aby melodie lépe dosedla do finály. Tomu se říká *musica ficta*.`, `
Středověká teorie rozlišuje osm modů ve čtyřech dvojicích podle finály (d, e, f, g); autentický a plagální modus sdílí finálu, liší se *ambitem* a *repercussou* (tenorem). Repercussa autentického modu je zpravidla kvinta nad finálou (u frygického c místo h), plagálního obvykle tercie pod repercussou autentického (výjimkou je hypomixolydický s tenorem c). Glarean (Dodekachordon, 1547) doplnil modus aiolský (a) a jónský (c) a jejich plagální podoby.

*Musica ficta* označuje posuvky, které v pramenech často chybějí a zpěváci je doplňovali podle pravidel: citlivý tón v klauzulích (cis, fis, gis), b místo h kvůli tritónu (una nota super la semper est canendum fa). Z ní vychází i *pikardská tercie* v závěru mollového modu.`],
  rytmus: [`
Ve vokální polyfonii se rytmus řídí dechem a slovy. Melodie začíná klidně dlouhými notami, pak se rozběhne a ke konci zase zpomalí. Krátké noty jdou jen po krocích a po nich se neskáče.

Důležitá slabika slova patří na *těžkou dobu* nebo na *delší notu*, stejně jako když slovo vyslovíte s důrazem.`, `
Rytmus palestrinovského slohu vychází z menzurální notace; v moderní transkripci jsou základními hodnotami celá a půlová nota (semibrevis, minima), čtvrťové (semiminimy) se užívají krokem a v krátkých skupinách, osminové jen jako dvojice v ozdobných figurách. Pohyb se rozbíhá a zklidňuje, kratší hodnota nemá předcházet delší přes taktovou čáru bez ligatury a velký skok přichází z delší hodnoty.

*Přízvučnost* znamená soulad metra a textu: přízvučná slabika připadá na těžkou dobu nebo delší hodnotu, melisma obvykle na přízvučnou slabiku, poslední slabika na poslední tón. Rozlišuje se *sylabický* zpěv (slabika – tón) a *melismatický* (více tónů na slabiku).`],
});
VY.add('k-11', {
  zavery: [`
Konec fráze se ve staré hudbě dělá vždycky podobně. Každý hlas má svůj typický krok do závěrečného tónu: soprán jde o půltón nahoru (*cantizans*), tenor o krok dolů (*tenorizans*) a bas skočí z kvinty (*bassizans*). Pusťte si ukázku: přesně tak končí renesanční moteta.

Ve frygickém modu je to naopak: o půltón dolů jde spodní hlas.`, `
*Klauzule* jsou ustálené závěrečné kroky hlasů. Dvojhlasou kostru tvoří *cantizans* (VII → I, citlivý tón zvýšený posuvkou) a *tenorizans* (II → I), které se pohybují protipohybem ze sexty do oktávy (pod CF z tercie do primy). Ve vícehlasu přistupuje *bassizans* (V → I), z něhož vznikne harmonický krok dominanta – tónika, a *altizans*. *Frygický závěr* obrací poměr: tenorizans klesá půltónem (f → e), cantizans stoupá celým tónem (d → e); ve vícehlasu v něm bas nemůže jít kvintou, proto se frygický závěr v tonální hudbě uplatňuje jako polovičný závěr v moll (IV⁶ → V).`],
  vicehlas: [`
Ve trojhlase a čtyřhlase se snažíte, aby v každém souzvuku zněl celý akord: základní tón, tercie a kvinta. Paralelní kvinty a oktávy se nesmějí objevit mezi žádnými dvěma hlasy. Nejvíc se hlídají krajní hlasy, soprán a bas.`, `
Ve vícehlasé sazbě 1 : 1 se usiluje o úplný kvintakord (nebo sextakord), kvartsextakord se nepoužívá. Zdvojuje se nejlépe základní tón, citlivý tón nikdy. Kvarta mezi horními hlasy je konsonance, proti basu disonance. Paralelní dokonalé konsonance jsou chybou mezi kteroukoli dvojicí hlasů, skryté paralely se posuzují přísně mezi krajními hlasy. Volnější zacházení se zdvojením a neúplným souzvukem je přípustné tam, kde by jinak trpělo melodické vedení; v závěru často chybí tercie nebo zní pikardská.`],
});
VY.add('k-21', {
  figury: [`
Když se kontrapunkt rozhýbe, objeví se mezi konsonancemi i neladící tóny. Vždycky ale podle jasného vzorce: *průchod* jde po krocích dál, *střídavý tón* odbočí o krok a vrátí se. Zvláštností je *cambiata*: z neladícího tónu se skočí o tercii dolů a pak se jde krokem nahoru.`, `
Disonance v nestejném kontrapunktu je vždy melodicky podmíněná. *Průchodný tón* spojuje krokem dvě konsonance téhož směru, *střídavý tón* se vrací ke stejnému tónu. *Nota cambiata* (Fux) je pětitónová figura, v níž disonance na lehké době odchází skokem o tercii dolů a teprve další krok nahoru ji „rozvede“; jde o jedinou dovolenou výjimku ze zásady, že disonance odchází krokem. *Anticipace* (portamento) předjímá závěrečný tón. Tabulka shrnuje, které figury jsou v kterém poměru možné.`],
});
VY.add('k-syn', {
  prutahy: [`
Ne každý průtah zní dobře. V horním hlase jsou nejlepší *7–6* a *4–3*, ve spodním *2–3*. Průtahy, které se rozvádějí do oktávy nebo primy (*2–1*, *7–8*), zní prázdně a nepoužívají se.`, `
Hodnota průtahu závisí na intervalu rozvodu: rozvod do nedokonalé konsonance (6, 3, 10) je nejlepší, do dokonalé (8, 5) méně vhodný, do primy nebo oktávy po přímém pohybu nevhodný. Horní hlas: 7–6 a 4–3 dobré, 9–8 řidší, 2–1 nevhodný. Spodní hlas: 2–3 a 4–5 dobré, 9–10 jako 2–3, 7–8 nevhodný. Řetězec průtahů 7–6 je typickou barokní i renesanční sekvencí.`],
  kvetnaty: [`
V *květnatém* kontrapunktu smícháte všechno, co už umíte: dlouhé noty, půlové, čtvrťové i průtahy. Melodie má být pestrá a zpěvná. Hlídejte, aby se nikdy nepohybovala ve stejném rytmu jako cantus firmus.`, `
*Smíšený (květnatý, floridus)* kontrapunkt je syntézou předchozích druhů a blíží se skutečné vokální polyfonii. Rytmus střídá hodnoty od celé po čtvrťovou, osminy jen v ozdobných dvojicích na lehké části doby, ligatury přinášejí průtahy i konsonantní synkopy. Platí zásady melodiky (vrchol, vyrovnávání skoků) a rytmizace (rozběh, zklidnění, žádná kratší hodnota před delší přes čáru). Závěr bývá ozdobený průtahem a anticipací.`],
});
VY.add('k-imitace', {
  kanon: [`
*Kánon* znáte z písniček typu Bratře Kubo: všichni zpívají totéž, jen každý začne později. Skladatelé ale používali i složitější kánony. Druhý hlas může zpívat od jiného tónu, obráceně, pomaleji, nebo dokonce pozpátku.`, `
Kánon je nejpřísnější forma imitace a provází polyfonii od středověku (rondellus, caccia) po 20. století. Nizozemští mistři 15. století rozvinuli *menzurální kánon*, v němž hlasy čtou tutéž melodii v různých menzurách (Ockeghem), a *záhadný kánon*, zapsaný jedním hlasem s hádankou. Bach shrnul kánonické techniky v Goldbergových variacích a Hudební obětině, kde jsou kánony račí, zrcadlové, augmentační i modulující.`],
  vokformy: [`
Nejdůležitější formy renesanční polyfonie jsou *moteto* (duchovní skladba, kde každá věta textu dostane vlastní imitaci), *mše* a světský *madrigal*. Ve mších si skladatelé často vypůjčili cizí melodii a postavili na ní celou skladbu.`, `
*Moteto* 16. století je řadou imitačních úseků, každý zhudebňuje jednu frázi textu a končí klauzulí, která se překrývá s nástupem dalšího. *Mše* se dělí podle práce s předlohou: *cantus firmus mše* má převzatou melodii v tenoru v dlouhých hodnotách, *parafrázová* ji zdobí a rozvádí do všech hlasů, *parodická* přebírá celou vícehlasou sazbu, volně komponovaná předlohu nemá. *Madrigal* hledá výraz textu (madrigalismy, chromatika u Gesualda) a vede od polyfonie k monodii.`],
});
VY.add('k-fuga', {
  invence: [`
Bach napsal *invence* pro své žáky jako cvičení. Každá stojí na jednom krátkém motivu, který si hlasy podávají. V Invenci C dur se motiv nejdřív představí, pak hudba odejde do G dur, potom do a moll a nakonec se vrátí domů.`, `
*Dvouhlasé invence* BWV 772–786 a *tříhlasé sinfonie* BWV 787–801 vznikly jako výukový cyklus (předmluva z roku 1723 mluví o „cantabile“ hře a o dobrých nápadech, inventiones). Stavba vychází z motivické práce: expozice motivu v obou hlasech, sekvence, inverze, a z tóninového plánu tří úseků (T → D, D → Tp, návrat do T). Invence se tak blíží malé fuze bez pevné expozice.`],
  triova: [`
*Triová sonáta* má tři hlasy, ale hrají ji obvykle čtyři lidé: dva melodické nástroje (třeba dvoje housle) a basovou linku spolu hraje violoncello a cembalo. Chrámová sonáta střídá pomalé a rychlé věty, komorní se skládá z tanců.`, `
Triová sonáta je hlavní komorní formou baroka: dva rovnocenné vrchní hlasy v imitaci a basso continuo. Corelli ustálil *sonata da chiesa* (pomalá – rychlá – pomalá – rychlá, fugované rychlé věty) a *sonata da camera* (tanečního charakteru). Z obsazení triové sonáty vychází concertino *concerta grossa*. Bach přenesl princip tří samostatných hlasů na varhany (dva manuály a pedál).`],
  passacaglia: [`
*Passacaglia* a *ciacona* stojí na krátkém úseku basu nebo harmonie, který se pořád opakuje. Nad ním skladatel píše stále nové variace.`, `
*Passacaglia* a *ciacona* (chaconne) jsou variace nad *ostinátním basem* nebo harmonickým modelem, obvykle v trojdobém taktu a často na sestupném tetrachordu. Rozlišení obou pojmů v praxi kolísá; častěji se uvádí, že passacaglia staví na basovém tématu a ciacona na harmonickém sledu. Anglická obdoba je *ground*. Forma prochází od baroka (Purcell, Biber, Bach) po romantismus (Brahms) a 20. století (Britten, Šostakovič).`],
  rozbor: [`
Při rozboru fugy postupujte od tématu: kde začíná a končí, jak na něj odpovídá druhý hlas, v jakém pořadí nastupují hlasy. Pak hledejte mezivěty a další nástupy tématu a všímejte si, v jakých tóninách zazní. Tabulka je postup krok za krokem.`, `
Rozbor fugy sleduje téma a jeho tóninové prostředí: vymezení tématu (hlava, tělo, závěr), druh odpovědi, stavbu expozice (pořadí hlasů, kontrasubjekt, přebytečný nástup), motivický původ mezivět, tóninový plán dalších nástupů a závěrečné prostředky (stretto, prodleva, kóda). Maturitní Fuga C dur BWV 846 je výjimečná téměř úplnou absencí mezivět a hustotou strett.`],
});
