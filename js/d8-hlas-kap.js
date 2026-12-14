/* Díl VIII – lidský hlas: kapitola a cvičení (simulace jsou v d8-hlas.js, výklad ve v8-hlas.js) */
'use strict';
(() => {
  const { V, tract, base, sing, OB, mName, M } = HLAS, qa = F3.qa;
  const a = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`, sim = (id, t) => `<a href="#/ni-hlas/sim-${id}">${t}</a>`;

  const Q1 = qa('n8-hlas-qa', 'Hlas: ústrojí', [
    ['Co je zdrojem zvuku při zpěvu?', 'kmitající hlasivky', ['jazyk', 'měkké patro', 'průdušnice']],
    ['Který sval hlasivky jako jediný rozevírá?', 'zadní prstencohlasivkový', ['prstencoštítný', 'štítohlasivkový', 'postranní prstencohlasivkový']],
    ['Který sval hlasivky hlavně natahuje a zvyšuje tón?', 'prstencoštítný', ['zadní prstencohlasivkový', 'mezihlasivkový', 'bránice']],
    ['Který sval tvoří tělo hlasivky?', 'štítohlasivkový', ['prstencoštítný', 'mezihlasivkový', 'zadní prstencohlasivkový']],
    ['Ke které chrupavce jsou hlasivky připojené vpředu?', 'ke štítné', ['k prstencové', 'k hlasivkové', 'k příklopce']],
    ['Ke které chrupavce jsou hlasivky připojené vzadu?', 'k hlasivkovým', ['ke štítné', 'k příklopce', 'k jazylce']],
    ['Jak se jmenuje prostor mezi hlasivkami?', 'hlasová štěrbina', ['hrtanová komůrka', 'hltan', 'jícen']],
    ['Jaký je hlavní nádechový sval?', 'bránice', ['břišní svaly', 'prstencoštítný sval', 'jazyk']],
    ['Co dělá bránice při nádechu?', 'klesá a zplošťuje se', ['stoupá a klene se', 'nehýbe se', 'stahuje průdušnici']],
    ['Co je subglotický tlak?', 'tlak vzduchu pod hlasivkami', ['tlak v ústech', 'tlak vzduchu kolem zpívajícího člověka', 'tlak krve v hrtanu']],
    ['Co dělají nádechové svaly na začátku dlouhé fráze s plnými plícemi?', 'brzdí příliš rychlý výdech', ['nepracují', 'zvyšují tlak nad hlasivkami', 'svírají hlasivky']],
    ['Co je slizniční vlna?', 'vlnění pokryvu hlasivky po jejím povrchu', ['proud hlenu v hltanu', 'kmit měkkého patra', 'stojaté vlnění v ústech']],
    ['Který okraj hlasivek se v mechanismu 1 otevírá dřív?', 'spodní', ['horní', 'oba zároveň', 'střídavě']],
    ['Co se stane, když klesne měkké patro?', 'otevře se cesta do nosu', ['zavřou se hlasivky', 'zkrátí se průdušnice', 'uzavře se jícen']],
  ]);
  const Q2 = qa('n8-hlas-barva', 'Hlas: výška, rejstříky a barva', [
    ['Co určuje samohlásku?', 'první dvě rezonance hlasového traktu', ['kmitočet hlasivek', 'délka průdušnice', 'hlasitost']],
    ['Co je formant?', 'zesílené pásmo kmitočtů způsobené rezonancí', ['nejsilnější alikvot struny', 'typ nasazení tónu', 'hranice rejstříků']],
    ['Co hlavně snižuje první formant?', 'zavřenější ústa a jazyk vysoko', ['otevřená čelist', 'vibrato', 'vyšší tón']],
    ['Co hlavně zvyšuje druhý formant?', 'jazyk posunutý dopředu', ['vysunuté rty', 'nižší hrtan', 'spuštěné měkké patro']],
    ['Kde leží pěvecký formant?', 'asi mezi 2 a 4 kHz', ['asi na 300 Hz', 'nad 10 kHz', 'přesně na zpívaném tónu']],
    ['K čemu je pěvecký formant?', 'hlas je slyšet i přes orchestr', ['zvyšuje tón', 'prodlouží dech', 'uleví hlasivkám od kmitání']],
    ['Co dělá sopranistka ve vysoké poloze, aby byl tón silný?', 'otevře ústa a naladí první rezonanci na tón', ['zavře ústa', 'spustí měkké patro', 'přejde do mechanismu 0']],
    ['Proč se na nejvyšších tónech špatně rozumí samohláskám?', 'základní tón je výš než první formant', ['hlasivky nekmitají', 'ústa jsou zavřená', 'dech je příliš krátký']],
    ['Kterému mechanismu odpovídá hrudní hlas?', 'mechanismu 1', ['mechanismu 0', 'mechanismu 2', 'mechanismu 3']],
    ['Kterému mechanismu odpovídá falzet a hlavový hlas?', 'mechanismu 2', ['mechanismu 0', 'mechanismu 1', 'mechanismu 3']],
    ['Co je vocal fry?', 'mechanismus 0, pulzní hlas', ['mechanismus 3', 'falzet', 'šepot']],
    ['Kolikrát za sekundu asi kmitá zpěvní vibrato?', '5 až 7krát', ['1 až 2krát', '15 až 20krát', '50krát']],
    ['Jaký je zvuk při nedovřených hlasivkách?', 'dyšný', ['stlačený', 'hvizdový', 'nosový']],
    ['Co se stane s hlasitostí při dvojnásobném tlaku pod hlasivkami?', 'vzroste asi o 9 dB', ['nezmění se', 'klesne o polovinu', 'vzroste asi o 40 dB']],
  ]);
  const Q3 = { id: 'n8-hlas-obor', title: 'Hlasové obory a rozsahy', desc: 'Orientační sólové rozsahy z této kapitoly.', gen: () => { const x = pick(OB), same = rnd(2); const t = o => `${mName(o[1])} – ${mName(o[2])}`; return same ? { html: `Který obor má orientační rozsah <b>${t(x)}</b>?`, choices: makeChoices(x[0], OB.map(o => o[0]), 4), answer: x[0], explain: `${x[0]}: ${t(x)}` } : { html: `Jaký je orientační sólový rozsah: <b>${x[0]}</b>?`, choices: makeChoices(t(x), OB.map(t), 4), answer: t(x), explain: `${x[0]}: ${t(x)}` }; } };
  const VL = ['i', 'e', 'a', 'o', 'u'];
  const Q4 = { id: 'n8-hlas-samohlaska', title: 'Poznejte samohlásku', desc: 'Syntetický zvuk s rezonancemi naměřených českých samohlásek. Klepněte na ▶ Přehrát.', gen: () => { const k = pick(VL), m = 43 + rnd(8), T1 = tract(base(k)), go = () => sing(T1, m); return { html: 'Která samohláska zní?', play: go, choices: VL.map(x => V[x].n), answer: V[k].n, explain: `${V[k].n}: formanty ${T1.F.slice(0, 2).map(f => Math.round(f / 10) * 10).join(' a ')} Hz`, solutionPlay: go }; } };
  const MEC = [['Hlasivky silné, kmitá celá délka, spodní okraj předbíhá horní.', 1], ['Hlasivky krátké, povolené a většinu kmitu zavřené.', 0], ['Kmitá menší hmota, okraje se pohybují společně.', 2], ['Hlasivky tenké a velmi napjaté, dotknout se nemusí.', 3]];
  const Q5 = { id: 'n8-hlas-mech', title: 'Hrtanové mechanismy', gen: () => { const [t, n] = pick(MEC), f = i => `${M[i].n} (${M[i].t})`; return { html: t, choices: [0, 1, 2, 3].map(f), answer: f(n), explain: M[n].x }; } };
  const QS = [Q1, Q2, Q3, Q4, Q5];

  const render = b => {
    b.append(
      Sec('jak', 'Jak hlas vzniká', P_(' '), Tbl(['Část', 'Co dělá', 'Čím se řídí'], [['plíce a dýchací svaly', 'dodávají vzduch pod tlakem', 'hlasitost, délka fráze'], ['hlasivky', 'mění proud vzduchu na zvuk', 'výška tónu, rejstřík, míra dechu ve zvuku'], ['hltan, ústa, nos', 'zesilují některé kmitočty', 'samohláska, barva, nosnost'], ['jazyk, rty, zuby, patro', 'tvoří souhlásky', 'srozumitelnost textu']]),
        Box('tip', '<p>Srovnání s dechovým nástrojem pomáhá jen zčásti. U klarinetu určuje tón hlavně trubice, u hlasu hlavně napětí hlasivek. Hlasový trakt je krátký a mění barvu.</p>')),
      Sec('dech', 'Dech a opora', P_(' '), P_(' '), Box('tip', `<p>Vyzkoušejte: ${sim('hlas-dech', 'dech a tlak')}. Nechte přehrát frázi a sledujte, kdy svaly brzdí a kdy přidávají. Podrobně, i pro dechové nástroje: <a href="#/ni-dech">Dech a dýchání</a>.</p>`)),
      Sec('hrtan', 'Hrtan a hlasivky', P_(' '), Tbl(['Sval', 'Činnost', 'Nerv'], [['zadní prstencohlasivkový', 'rozevírá hlasivky', 'zvratný hrtanový'], ['postranní prstencohlasivkový', 'přibližuje hlasivky', 'zvratný hrtanový'], ['mezihlasivkové', 'přitahují hlasivkové chrupavky k sobě', 'zvratný hrtanový'], ['prstencoštítný', 'natahuje a napíná hlasivky', 'vnější větev horního hrtanového'], ['štítohlasivkový', 'zkracuje a zesiluje hlasivky', 'zvratný hrtanový']]),
        Tbl(['', 'muži', 'ženy'], [['délka hlasivek (Zhang 2016)', '17–21 mm', '11–15 mm'], ['průměr podle CT', '18,4 mm', '15,3 mm'], ['úhel desek štítné chrupavky', '88°', '103°']]),
        P_(`<span class="mut">Čísla z různých měření se liší, protože se liší i způsob měření a vybraní lidé. Simulace: ${sim('hlas-hrtan', 'chrupavky a svaly')}, ${sim('hlas-hlasivky', 'kmitání hlasivek')}.</span>`)),
      Sec('rejstriky', 'Rejstříky a mechanismy', P_(' '), Tbl(['Mechanismus', 'Obvyklé názvy', 'Jak hlasivky kmitají'], [0, 1, 2, 3].map(i => [String(i), ['vocal fry, pulzní hlas', 'hrudní, modální hlas', 'hlavový hlas, falzet', 'hvizdový rejstřík'][i], M[i].x])),
        Box('pozor', '<p>Názvy rejstříků nejsou jednotné. „Hlavový hlas“ a „falzet“ označují v některých metodách totéž, jinde dva různé způsoby tvoření. Když se o tom mluví, upřesněte si, co kdo myslí.</p>')),
      Sec('samohlasky', 'Samohlásky a rezonance', P_(' '), Tbl(['Samohláska', 'první formant', 'druhý formant'], [['í', '280 Hz', '2260 Hz'], ['i', '410 Hz', '1940 Hz'], ['e, é', '570 Hz', '1550 Hz'], ['a, á', '670 Hz', '1250 Hz'], ['o, ó', '470 Hz', '1040 Hz'], ['u', '360 Hz', '940 Hz'], ['ú', '300 Hz', '770 Hz']]),
        P_('<span class="mut">Průměry českých mužských hlasů (Skarnitzl a Volín 2012), zaokrouhleno. U žen jsou formanty zhruba o 15–20 % výš.</span>'), P_(`<span class="mut">Zkuste si to v ${sim('hlas-rez', 'řezu hlasovým ústrojím')}.</span>`)),
      Sec('formant', 'Nosnost hlasu: pěvecký formant a ladění rezonancí', P_(' '), P_(`<span class="mut">Simulace: ${sim('hlas-zdroj', 'zdroj a filtr')}.</span>`)),
      Sec('obory', 'Hlasové obory a rozsahy', P_(' '), HLAS.rangeTool(), Box('pozor', '<p>Sólový rozsah není totéž co rozsah pro čtyřhlas. V <a href="#/h-sazba">harmonických cvičeních</a> platí užší meze: soprán c¹–g², alt g–d², tenor c–g¹, bas F–d¹.</p>')),
      Sec('zpusoby', 'Způsoby zpěvu', P_(' '), Tbl(['Způsob', 'Znaky'], [['klasický sólový zpěv', 'bez mikrofonu, velký dynamický rozsah, vyrovnané rejstříky, zpravidla vibrato'], ['sborový zpěv', 'splývání hlasů, sjednocené samohlásky, méně individuální barva'], ['belting', 'silný, výrazný tón v poloze nad běžným hrudním rozsahem; muzikál a pop'], ['popový a jazzový zpěv na mikrofon', 'blízko k řeči, tichý tón je možný, vibrato jako výrazový prostředek'], ['scat', 'improvizace na slabiky bez významu'], ['vocalese', 'nový text na zaznamenané instrumentální sólo'], ['rap', 'rytmizovaná mluva, výška tónu není hlavní'], ['beatbox', 'napodobení bicích a dalších zvuků ústy, hrtanem a dechem'], ['jódlování', 'záměrně slyšitelné střídání mechanismu 1 a 2'], ['alikvotní (hrdelní) zpěv', 'nad drženým základním tónem je slyšet zesílený alikvot'], ['Sprechgesang', 'přechod mezi řečí a zpěvem s předepsanou výškou']])),
      Sec('psani', 'Psaní pro hlas', P_(' '), Tbl(['Hlas', 'Klíč'], [['soprán, mezzosoprán, alt', 'houslový'], ['tenor', 'houslový s osmičkou (zní o oktávu níž), v dvouřádkové sazbě basový'], ['baryton, bas', 'basový']])),
      Sec('pece', 'Péče o hlas', P_(' '), Box('pozor', '<p>Při zpěvu nemá nic bolet. Chrapot, který trvá déle než tři až čtyři týdny, náhlou ztrátu hlasu nebo bolest patří ukázat lékaři; hlasem se zabývá foniatrie. Tahle kapitola lékaře ani učitele zpěvu nenahrazuje.</p>')),
      Sec('zdroje', 'Zdroje', h('ul', {}, ...[
        `${a('https://pmc.ncbi.nlm.nih.gov/articles/PMC5412481/', 'Z. Zhang: Mechanics of human voice production and control')} (JASA 2016)`,
        'B. Story: Mechanisms of Voice Production (Handbook of Speech Production, kap. 3)',
        `J. Wolfe a kol., University of New South Wales: ${a('https://newt.phys.unsw.edu.au/jw/voice.html', 'Voice acoustics')}, ${a('https://newt.phys.unsw.edu.au/jw/soprane.html', 'sopranos')}`,
        'B. Roubeau, N. Henrich, M. Castellengo: mechanismy hrtanu (SMAC 2003)',
        'R. Skarnitzl, J. Volín: referenční hodnoty vokalických formantů pro mladé dospělé mluvčí standardní češtiny (Akustické listy 18(1), 2012)',
        'J. Sundberg, R. Leanderson a kol.: dech a tlak při zpěvu (KTH STL-QPSR 1992)',
        `${a('https://pmc.ncbi.nlm.nih.gov/articles/PMC9220962/', 'pohyb bránice v ultrazvuku')}, ${a('https://pmc.ncbi.nlm.nih.gov/articles/PMC8995401/', 'přehled o vibratu')}, ${a('https://pubmed.ncbi.nlm.nih.gov/34175169/', 'úhel štítné chrupavky')}`,
        'Rozsahy oborů: Wikipedie podle hudebních slovníků; prameny se v krajních tónech liší'].map(t => h('li', { html: t })))),
      Sec('cviceni', 'Cvičení', ...QS.map(q => Ex(q))));
  };
  const i = Chapters.findIndex(c => c.id === 'ni-hranove');
  Chapters.splice(i, 0, { id: 'ni-hlas', part: 8, n: 0, title: 'Lidský hlas', short: 'dech, hrtan, rejstříky, samohlásky, hlasové obory', lead: 'Hlas tvoří dech, hlasivky a prostor nad nimi. Každou část si můžete rozpohybovat a poslechnout.', quizzes: QS.map(q => q.id), render });
  SIM.EXTRA.push('hlas-rez', 'hlas-hlasivky', 'hlas-hrtan', 'hlas-dech', 'hlas-zdroj');
})();
