/* Díl VIII – dech a dýchání: kapitola, cvičení a odkazy z kapitol dechových nástrojů (výklad ve v8-dech.js) */
'use strict';
(() => {
  const qa = F3.qa, a = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`, sim = (id, t) => `<a href="#/ni-dech/sim-${id}">${t}</a>`;
  const Q1 = qa('n8-dech-qa', 'Dech: svaly a objemy', [
    ['Který sval je hlavní nádechový?', 'bránice', ['břišní svaly', 'prsní svaly', 'jazyk']], ['Co dělá bránice při nádechu?', 'stáhne se a klesne', ['stáhne se a stoupne', 'povolí a klesne', 'zůstane v klidu']],
    ['Které svaly jsou hlavní výdechové?', 'břišní', ['bránice', 'svaly krku', 'vnější mezižeberní']], ['Proč se při hlubokém nádechu vyklene břicho?', 'bránice posune útroby', ['vzduch jde do břicha', 'stáhnou se břišní svaly', 'zvednou se ramena']],
    ['Co je vitální kapacita?', 'nejvíc vzduchu, kolik jde vydechnout po největším nádechu', ['všechen vzduch v plicích', 'objem klidného dechu', 'vzduch, který v plicích zůstane']], ['Co je zbytkový (reziduální) objem?', 'vzduch, který v plicích zůstane i po největším výdechu', ['objem klidného nádechu', 'vzduch v ústech', 'rozdíl mezi nádechem a výdechem']],
    ['Kolik vzduchu zhruba zůstane v plicích po největším výdechu?', 'asi 1 litr', ['nic', 'asi 3 litry', 'asi 6 litrů']], ['Jaká je obvyklá vitální kapacita dospělých?', 'asi 3–5 litrů', ['asi 0,5 litru', 'asi 1 litr', 'asi 10 litrů']],
    ['Kdy pružnost těla vytváří největší výdechový tlak?', 's plnými plícemi', ['s prázdnými plícemi', 'v klidové poloze', 'je stále stejná']], ['Co dělá opora na začátku tiché dlouhé fráze?', 'nádechové svaly brzdí výdech', ['břišní svaly tlačí naplno', 'hlasivky se rozevřou', 'bránice tlačí vzduch ven']],
    ['Který dech zvedá ramena a vejde se při něm nejmíň vzduchu?', 'klíčkový', ['břišní', 'vyvážený', 'žádný']], ['Co se má stát s břišními svaly při nádechu?', 'povolit', ['stáhnout se', 'nic', 'zatlačit bránici nahoru']],
  ]);
  const Q2 = qa('n8-dech-nastroje', 'Dech: nástroje a technika', [
    ['Který nástroj potřebuje nejmenší průtok vzduchu?', 'hoboj', ['tuba', 'příčná flétna', 'trombon']], ['Proč je hra na hoboj dechově namáhavá?', 'vysoký tlak a malý průtok, vzduch zůstává v plicích', ['velký průtok', 'nízký tlak', 'hluboká poloha']], ['Který nástroj má velký průtok a malý tlak?', 'tuba', ['hoboj', 'trubka ve výšce', 'anglický roh']],
    ['Jak dlouho se obvykle zahraje na jeden dech na flétnu?', 'asi 20 sekund nebo méně', ['přes minutu', 'asi 2 sekundy', 'asi 3 minuty']], ['Jaký tlak roste u trubky s výškou tónu?', 'zhruba dvojnásobný na oktávu', ['stále stejný', 'klesá', 'desetinásobný na půltón']], ['Jaké tlaky se při hře obvykle měří?', 'asi 1–10 kPa', ['asi 0,01 kPa', 'asi 100 kPa', 'asi 1000 kPa']],
    ['Čím se při cirkulačním dechu tlačí vzduch během nádechu?', 'tvářemi a jazykem', ['bránicí', 'břišními svaly', 'nosem']], ['Kudy se při cirkulačním dechu nadechuje?', 'nosem', ['koutky úst', 'nástrojem', 'průdušnicí zvenku']], ['Co oddělí ústa od hltanu při cirkulačním dechu?', 'zadní část jazyka s měkkým patrem', ['hlasivky', 'rty', 'příklopka']],
    ['Co udržuje tlak při staccatu?', 'dech pokračuje, tóny odděluje jazyk', ['dech se po každém tónu zastaví', 'nádech mezi tóny', 'hlasivky']], ['Jaké slabiky se používají pro dvojité staccato?', 'ta-ka', ['ma-na', 'la-ra', 'hu-hu']], ['Kdy má být připravený tlak?', 'než se odtáhne jazyk', ['až po odtažení jazyka', 'na konci tónu', 'nezáleží na tom']],
    ['Co je střídavé dýchání v sekci?', 'každý nadechuje jinde, zvuk se nepřeruší', ['všichni nadechují zároveň', 'nádech jen nosem', 'hra na střídačku po taktech']], ['Co dělat při závrati při cvičení dechu?', 'přestat a dýchat klidně', ['dýchat rychleji', 'zadržet dech', 'hrát hlasitěji']],
  ]);
  const ORD = ['jazyk nahoru a dozadu', 'měkké patro dolů a dopředu', 'jazyk s patrem dopředu', 'měkké patro nahoru a dozadu', 'jazyk zpět'];
  const Q3 = { id: 'n8-dech-cirkul', title: 'Cirkulační dech: pořadí kroků', gen: () => { const i = rnd(4); return { html: `Co následuje po kroku <b>${ORD[i]}</b>?`, choices: makeChoices(ORD[i + 1], ORD.filter((_, k) => k !== i), 4), answer: ORD[i + 1], explain: `Pořadí: ${ORD.join(' → ')}.` }; } };
  const Q4 = { id: 'n8-dech-vypocet', title: 'Jak dlouho vystačí dech?', desc: 'Doba = použitelný objem děleno průtok.', gen: () => { const V = pick([2, 3, 4, 5]), f = pick([4, 6, 8, 10, 12, 15, 20, 30]), t = Math.round(V / f * 60); const w = [...new Set([t * 2, Math.round(t / 2), t + 15, Math.max(2, t - 10), t * 3])].filter(x => x !== t && x > 0); return { html: `Máte <b>${V} l</b> vzduchu a průtok <b>${f} l za minutu</b>. Jak dlouho tón vydrží?`, choices: makeChoices(`${t} s`, w.map(x => `${x} s`), 4), answer: `${t} s`, explain: `${V} : ${f} × 60 = ${t} s` }; } };
  const QS = [Q1, Q2, Q3, Q4];
  const num = x => String(x).replace('.', ',');
  const ROW = DECH.NA.map(n => [n[0], `${n[1]}–${n[2]} cm (${num(Math.round(n[1] * .98) / 10)}–${num(Math.round(n[2] * .98) / 10)} kPa)`, n[3] ? `${num(n[3])}–${num(n[4])} l/min` : 'nedoloženo', ({ řeč: 'Zhang 2016: typicky 8 cm', zpěv: 'orientačně; s výškou a hlasitostí roste', 'příčná flétna': 'přehled UNSW; průtok z objemu 4 l a doby do 20 s', klarinet: 'Fuks a Sundberg 1996', altsaxofon: 'Fuks a Sundberg 1996', hoboj: 'tlak Fuks a Sundberg; průtok A. Jacobs', fagot: 'Fuks a Sundberg 1996', trubka: 'Fletcher a Tarnopolsky 1999; nejvyšší hodnota 25 kPa', tuba: 'tlak i průtok A. Jacobs (jeden hráč)' })[n[0]]]);

  const render = b => b.append(
    Sec('jak', 'Jak se dýchá', P_(' '), Box('tip', `<p>Vyzkoušejte: ${sim('dech-trup', 'hrudník, bránice a břicho')}.</p>`)),
    Sec('objemy', 'Kolik vzduchu', P_(' '), Tbl(['Pojem', 'Význam', 'Přibližně'], [['dechový objem', 'jeden klidný nádech', '0,5 l'], ['vitální kapacita', 'největší možný výdech po největším nádechu', '3–5 l'], ['zbytkový objem', 'zůstane v plicích vždycky', '1–1,2 l'], ['celková kapacita', 'vitální kapacita a zbytkový objem', 'asi 6 l'], ['klidová poloha', 'stav po klidném výdechu, svaly nepracují', 'asi třetina vitální kapacity']])),
    Sec('opora', 'Opora a tlak', P_(' '), Box('tip', `<p>Vyzkoušejte: ${sim('dech-tlak', 'pružnost, svaly a tlak')}. Zvolte nástroj a nechte přehrát frázi.</p>`)),
    Sec('nastroje', 'Zpěv a nástroje: tlak a průtok', P_(' '), Fig(DECH.presFig(), 'Tlak pod hlasivkami (řeč, zpěv) a v ústech (nástroje). Stupnice je logaritmická: každé stejné zvětšení znamená stejný násobek.'), Tbl(['', 'Tlak', 'Průtok', 'Zdroj'], ROW), P_('<span class="mut">Měření jsou na malém počtu hráčů, většinou na dvou až třech od nástroje, a u jednotlivců se liší. Pro lesní roh, trombon a další nástroje jsme spolehlivá čísla nenašli.</span>')),
    Sec('nadech', 'Nádech', P_(' ')),
    Sec('fraze', 'Vedení dechu ve frázi', P_(' ')),
    Sec('nasazeni', 'Nasazení, jazyk a vibrato', P_(' '), Box('tip', `<p>Vyzkoušejte: ${sim('dech-nasazeni', 'dech a jazyk')}.</p>`)),
    Sec('cirkulace', 'Cirkulační dech', P_(' '), Box('tip', `<p>Vyzkoušejte: ${sim('dech-cirkul', 'cirkulační dech krok za krokem')}.</p>`)),
    Sec('cviky', 'Cviky', P_(' '), DECH.trainer(), DECH.longTone()),
    Sec('psani', 'Na co myslet při psaní', P_(' ')),
    Sec('bezpecnost', 'Bezpečně', P_(' '), Box('pozor', '<p>Závrať, mžitky nebo mravenčení znamenají přestat. Bolest, dušnost nebo opakované motání hlavy patří lékaři. Kapitola lékaře ani učitele nenahrazuje.</p>')),
    Sec('zdroje', 'Zdroje', h('ul', {}, ...[
      `L. Fuks, J. Sundberg: ${a('https://www.speech.kth.se/music/publications/leofuks/thesis/paper1/ifuks4.html', 'Blowing pressures in reed woodwind instruments')} (KTH 1996)`,
      `J. Wolfe, UNSW: ${a('https://newt.phys.unsw.edu.au/jw/air-speed.html', 'Air speed and blowing pressure')}; ${a('https://www.phys.unsw.edu.au/jw/reprints/Wind-Instrument-Overview.pdf', 'přehled o hře na dechové nástroje')}`,
      `N. Fletcher: ${a('https://www.acoustics.asn.au/journal/2000/2000_28_2_Fletcher.pdf', 'The physiological demands of wind instrument performance')} (2000); Fletcher, Tarnopolsky: trubka (JASA 1999)`,
      `${a('https://pmc.ncbi.nlm.nih.gov/articles/PMC1501025/', 'největší výdechový tlak podle objemu plic')} (2006); ${a('https://pmc.ncbi.nlm.nih.gov/articles/PMC9220962/', 'pohyb bránice v ultrazvuku')}`,
      `StatPearls: ${a('https://www.ncbi.nlm.nih.gov/books/NBK541029/', 'plicní objemy a kapacity')}`,
      `I. Cossette a kol.: ${a('https://doi.org/10.1016/j.resp.2007.09.009', 'svaly při hře na flétnu')} (2008)`,
      `Peng a kol.: ${a('https://radiology.weill.cornell.edu/research/publications/mechanics-circular-breathing-wind-musicians-using-cine-magnetic-resonance', 'cirkulační dech v magnetické rezonanci')} (Laryngoscope 2015)`,
      'J. Sundberg, R. Leanderson a kol.: dech při zpěvu (KTH 1992)',
      `A. Jacobs: ${a('https://windsongpress.com/?p=34705', 'údaje o průtoku a tlaku')} (výpovědi jednoho hráče)`,
      `O velikosti plic hráčů: ${a('https://pubmed.ncbi.nlm.nih.gov/19382523/', 'studie 1')}, ${a('https://pubmed.ncbi.nlm.nih.gov/16624650/', 'studie 2')}, ${a('https://pmc.ncbi.nlm.nih.gov/articles/PMC6195392', 'studie 3')}; únik vzduchu nosem: ${a('https://mdpi.com/2075-4426/13/10/1477', 'přehled 2023')}`].map(t => h('li', { html: t })))),
    Sec('cviceni', 'Cvičení', ...QS.map(q => Ex(q))));
  const i = Chapters.findIndex(c => c.id === 'ni-hlas');
  Chapters.splice(i, 0, { id: 'ni-dech', part: 8, n: 0, title: 'Dech a dýchání', short: 'zpěv a dechové nástroje: bránice, opora, tlak, cirkulační dech', lead: 'Dech je základ zpěvu i hry na dechové nástroje. Ukazuje se, které svaly pracují, kolik vzduchu a jaký tlak je potřeba a jak to cvičit.', quizzes: QS.map(q => q.id), render });
  SIM.EXTRA.push('dech-trup', 'dech-tlak', 'dech-cirkul', 'dech-nasazeni');

  /* odkaz v kapitolách dechových nástrojů */
  const LINK = {
    'ni-hranove': 'Flétny potřebují malý tlak a velký průtok: v ústech asi 2–25 cm vodního sloupce, na jeden dech zpravidla nejvýš kolem 20 sekund.',
    'ni-jednoplatkove': 'V ústech se naměřilo asi 20–55 cm vodního sloupce u klarinetu a 15–80 cm u altsaxofonu.',
    'ni-dvouplatkove': 'Hoboj má nejmenší průtok a vysoký tlak: naměřeno 35–124 cm vodního sloupce. U fagotu 12–90 cm. Na konci dlouhé fráze je potřeba vydechnout starý vzduch a teprve pak se nadechnout.',
    'ni-natrubkove': 'U trubky se tlak s každou oktávou zhruba zdvojí a v nejvyšší poloze ve fortissimu dosahuje 200 cm vodního sloupce i víc. Tuba má naopak malý tlak a velký průtok.',
    'ni-vicehlase': 'Zpravidla dodává vzduch měch, u foukací harmoniky a dud však hráč.',
  };
  Object.entries(LINK).forEach(([id, t]) => { const c = Chapters.find(x => x.id === id); if (!c) return; const old = c.render; c.render = b => { old(b); const s = b.querySelector('section.sec'); if (s) s.append(Box('tip', `<p><b>Dech.</b> ${t} Podrobně: <a href="#/ni-dech">Dech a dýchání</a>.</p>`)); }; });
})();
