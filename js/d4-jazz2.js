/* Díl IV – Jazz a populární hudba: kapitoly 9–13 (voicingy, groove, improvizace, dějiny, přijímačky KJJ) */
'use strict';

/* ============ IV.9 Voicingy ============ */
Chapters.push({
  id: 'j-voicing', part: 4, n: 9, title: 'Voicingy a aranžování', short: 'těsná, dropy, shell voicings, bez základu, kvarty, trojzvuky ve vrchní struktuře',
  lead: 'Voicing je konkrétní rozložení tónů akordu. Rozhoduje o zvuku, hratelnosti i vedení hlasů.',
  quizzes: ['j-drop', 'j-shell-tvar', 'j-shell-dal', 'j-ust', 'j-approach'],
  render(b) {
    const w = (() => {
      let r = T.P(0, 0, 4), q = 'maj7', inv = 0, d = 'drop 2'; const sw = h('div', {}), out = h('div', { class: 'wout' }); let cur = [];
      const upd = () => { cur = J.drop(J.close(T.P(r.step, r.alt, 4), q, inv), J.DROPS[d]); sw.innerHTML = ''; if (!J.okT(cur.map(p => p || { alt: 9 })) && !cur.every(Boolean)) return; const s = h('div', { class: 'qstaff' }); s.append(Staff.draw({ staves: [{ clef: 'g' }, { clef: 'f' }], fit: true, minWidth: 240, scale: 1.3, items: [{ t: 'n', d: 'w', ps: J.close(T.P(r.step, r.alt, 4), q, inv), lab: 'těsná' }, { t: 'n', d: 'w', ps: cur, lab: d, color: 'var(--accent)' }], spacing: 8 })); sw.append(s); out.innerHTML = `<b>${J.sym(r, q)}</b> ${d}: ${J.spelled(cur)} (zdola nahoru)`; };
      const S = (l, arr, f) => h('label', {}, l, h('select', { onchange: e => { f(e.target.value); upd(); } }, ...arr.map(([v, t]) => h('option', { value: v, selected: String(v) === d }, t))));
      upd();
      return Wid('Těsná poloha a dropy', h('div', { class: 'wctl' }, S('Akord', ['maj7', '7', 'mi7', 'hd', 'dim7', '6'].map(k => [k, 'C' + J.suf(k)]), v => { q = v; }), S('Obrat', [[0, 'základní tvar'], [1, '1. obrat'], [2, '2. obrat'], [3, '3. obrat']], v => { inv = +v; }), S('Úprava', Object.keys(J.DROPS).map(k => [k, k]), v => { d = v; }), PlayBtn('Přehrát', () => { Snd.stopAll(); Snd.chord(J.close(T.P(r.step, r.alt, 4), q, inv).map(T.midi), 0, 1.2); Snd.chord(cur.map(T.midi), 1.4, 1.6); })), sw, out);
    })();
    b.append(Sec('dropy', 'Těsná, rozšířená a široká harmonie', h('ul', {}, h('li', { html: '<b>těsná</b>: všechny hlasy v rozsahu oktávy,' }), h('li', { html: '<b>drop 2 / drop 3</b>: druhý / třetí hlas <b>shora</b> o oktávu níž,' }), h('li', { html: '<b>drop 2+4</b>: druhý a čtvrtý hlas shora o oktávu níž,' }), h('li', { html: '<b>double lead</b>: melodie zdvojená o oktávu níž.' })), w));
    b.append(Sec('klavir', 'Klavírní voicingy', Tbl(['Typ', 'Tóny', 'Příklad', ''], [['skořápka (shell)', '1–3–7 nebo 1–7–3', 'C7: C E Bb / C Bb E', ''], ['bez základu A', '3–5–7–9', 'Cmaj7: E G B D', ''], ['bez základu B', '7–9–3–5', 'Cmaj7: B D E G', ''], ['dominanta bez základu', '3–13–7–9', 'C7: E A Bb D', ''], ['kvartový', 'kvarty nad sebou', 'Dmi7: D G C F A', ''], ['klastr', 'převážně sekundy', 'Cmaj7: B C D E', '']]),
      h('div', { class: 'row2' }, PlayBtn('shell C7', () => Snd.chord([48, 52, 58])), PlayBtn('A: Cmaj7', () => { Snd.note(36, 0, 1.8); Snd.chord([52, 55, 59, 62]); }), PlayBtn('B: Cmaj7', () => { Snd.note(36, 0, 1.8); Snd.chord([59, 62, 64, 67]); }), PlayBtn('C7 (3–13–7–9)', () => { Snd.note(36, 0, 1.8); Snd.chord([52, 57, 58, 62]); }), PlayBtn('kvarty Dmi7', () => Snd.chord([50, 55, 60, 65, 69])), PlayBtn('klastr Cmaj7', () => { Snd.note(36, 0, 1.8); Snd.chord([59, 60, 62, 64]); }))));
    b.append(SH.section());
    const UST = [['II', 'v2', 'maj', '9, #11, 13'], ['bIII', 'm3', 'maj', '#9, 5, b7'], ['bV', 'zm5', 'maj', 'b5 (#11), b7, b9'], ['bVI', 'm6', 'maj', 'b13, 1, #9'], ['VI', 'v6', 'maj', '13, b9, 3']];
    b.append(Sec('ust', 'Trojzvuky ve vrchní struktuře', P_('Nad tercií a septimou dominanty (levá ruka) zní durový trojzvuk, který přináší tenze:'), Tbl(['Trojzvuk nad C7', 'Tóny', 'Tenze'], UST.map(([d, iv, q, t]) => { const r = T.up(T.P(0, 0, 4), iv); return [`${d} – ${J.sym(r, q)}`, J.spelled(J.tones(r, q)), t]; })), h('div', { class: 'row2' }, ...UST.map(([d, iv]) => PlayBtn(d + ' nad C7', () => { const r = T.midi(T.up(T.P(0, 0, 4), iv)); Snd.chord([36, 52, 58, r, r + 4, r + 7]); })))));
    b.append(Sec('approach', 'Melodické tóny a approach notes', P_('Při vícehlasé harmonizaci melodie dostanou <b>akordické tóny a tenze</b> voicing daného akordu. Krátké <b>approach</b> tóny (přístupové) se harmonizují zvlášť:'), Tbl(['Přístup', 'Jak'], [['chromatický', 'všechny hlasy půltónem do cílového voicingu'], ['diatonický', 'akord sousedního stupně'], ['dominantní', 'dominanta k cílovému akordu'], ['paralelní', 'stejný voicing posunutý ve všech hlasech'], ['reharmonizační', 'jiný akord podle funkce'], ['nezávislý (independent), lineární', 'hlasy se pohybují samostatně, rozhodují linky']])));
    b.append(Sec('cviceni', 'Cvičení',
      Ex({ id: 'j-drop', title: 'Těsná, nebo drop?', gen: () => { let ps, d, r, q; do { r = J.root(4, true); q = pick(['maj7', '7', 'mi7']); d = pick(Object.keys(J.DROPS)); ps = J.drop(J.close(r, q, rnd(4)), J.DROPS[d]); } while (!J.okT(ps)); return { html: `<b>${J.sym(r, q)}</b>: jaká je to úprava?`, staff: { staves: [{ clef: 'g' }, { clef: 'f' }], items: [{ t: 'n', d: 'w', ps }], minWidth: 200 }, choices: Object.keys(J.DROPS), answer: d, solutionPlay: () => Snd.chord(ps.map(T.midi)), explain: `${d}: ${J.spelled(ps)}` }; } }),
      Ex(SH.podoba), Ex(SH.dal),
      Ex({ id: 'j-ust', title: 'Vrchní struktura: jaké tenze?', gen: () => { const x = pick(UST); let r, t; do { r = J.root(4, true); t = T.up(r, x[1]); } while (!t || !J.okT(J.tones(t, 'maj').map(p => p || { alt: 9 }))); return { html: `Trojzvuk <b>${J.n(t)}</b> nad <b>${J.sym(r, '7')}</b> přináší…`, choices: makeChoices(x[3], UST.map(y => y[3]), 4), answer: x[3], solutionPlay: () => { const m = T.midi(r) % 12 + 48; Snd.chord([m - 12, m + 4, m + 10, ...J.tones(t, 'maj').map(T.midi)]); }, explain: `${J.spelled(J.tones(t, 'maj'))} = ${x[3]}` }; } }),
      Ex(JX.terms('j-approach', 'Aranžérské pojmy', [['drop 2', 'druhý hlas shora o oktávu níž'], ['drop 2+4', 'druhý a čtvrtý hlas shora o oktávu níž'], ['double lead', 'melodie zdvojená o oktávu níž'], ['klastr', 'harmonizace převážně v sekundách'], ['kvartový voicing', 'akord stavěný převážně po kvartách'], ['chromatický approach', 'všechny hlasy jdou půltónem do cílového voicingu'], ['shell', 'základ, tercie a septima'], ['vrchní struktura', 'trojzvuk tenzí nad tercií a septimou']]))));
  }
});

/* ============ IV.10 Groove ============ */
const J_GROOVE = { id: 'j-groove', title: 'Poznej styl podle bicích', gen: () => { const k = pick(Object.keys(J.GROOVE)), g = J.GROOVE[k]; return { html: 'Který styl hraje?', play: () => Band.groove(k), choices: Object.values(J.GROOVE).map(x => x.n), answer: g.n, explain: `${g.n}: ${g.txt}` }; } };
Chapters.push({
  id: 'j-groove-kap', part: 4, n: 10, title: 'Rytmus, groove a styly', short: 'swing, shuffle, backbeat, bossa, clave, funk, reggae',
  lead: 'Styl se pozná hlavně podle rytmu: dělení dob, přízvuků a souhry basového bubnu se snare.',
  quizzes: ['j-groove', 'j-styly'],
  render(b) {
    const w = (() => {
      let k = 'swing'; const g = h('div', { class: 'dgrid' }), out = h('div', { class: 'wout' });
      const upd = () => { const G = J.GROOVE[k]; g.innerHTML = ''; g.style.setProperty('--st', G.st); Object.entries(G.p).forEach(([d, arr]) => { g.append(h('b', {}, { ride: 'ride', hat: 'hi-hat', open: 'otevřená hi-hat', snare: 'snare', ghost: 'ghost noty', kick: 'basový buben', rim: 'rim', clave: 'clave' }[d])); for (let i = 0; i < G.st; i++) g.append(h('i', { class: (arr.includes(i) ? 'on' : '') + (i % (G.st / G.len) === 0 ? ' bt' : '') })); }); out.innerHTML = `<b>${G.n}</b> (♩ = ${G.bpm}): ${G.txt}`; };
      upd(); return Wid('Rytmická mřížka', h('div', { class: 'wctl' }, h('label', {}, 'Styl', h('select', { onchange: e => { k = e.target.value; Snd.stopAll(); upd(); } }, ...Object.entries(J.GROOVE).map(([a, x]) => h('option', { value: a }, x.n)))), PlayBtn('Přehrát', () => Band.groove(k, 4)), h('button', { class: 'btn sm ghost', onclick: () => Snd.stopAll() }, '■ Stop')), h('div', { class: 'qstaff' }, g), out);
    })();
    b.append(Sec('groove', 'Základní grooves', P_('Vzorky jsou zjednodušené základní podoby. <b>Swingové osminy</b> jsou přibližně triolové (dlouhá – krátká), <b>rovné osminy</b> (straight) jsou stejně dlouhé. <b>Backbeat</b> je přízvuk na 2. a 4. době.'), w));
    b.append(Sec('pojmy', 'Pojmy', Tbl(['Pojem', 'Význam'], [['swing feel', 'nerovné osminy, přízvuk na lehké části'], ['straight', 'rovné osminy'], ['backbeat', 'přízvuk 2. a 4. doby'], ['clave', 'dvoutaktový klíčový rytmus afrokubánské hudby (3–2 nebo 2–3)'], ['half time / double time', 'pocitově poloviční / dvojnásobné tempo'], ['ghost notes', 'velmi tiché noty mezi hlavními údery'], ['laid back / on top', 'hra mírně za dobou / na přední hraně doby'], ['walking bass', 'basa ve čtvrťových notách po akordech'], ['comping', 'rytmický doprovod akordy'], ['anticipace', 'předražení doby, obvykle o osminu']])));
    b.append(Sec('cviceni', 'Cvičení', Ex(J_GROOVE), Ex(JX.terms('j-styly', 'Rytmické pojmy', [['backbeat', 'přízvuk na 2. a 4. době'], ['shuffle', 'triolové osminy na všech dobách'], ['clave', 'dvoutaktový klíčový rytmus afrokubánské hudby'], ['ghost note', 'velmi tichá nota mezi hlavními údery'], ['walking bass', 'basa hraje čtvrťové noty po akordech'], ['comping', 'rytmický doprovod akordy'], ['straight', 'rovné osminy'], ['one drop', 'reggae rytmus s úderem na 3. době'], ['laid back', 'hra mírně za dobou']]))));
  }
});

/* ============ IV.11 Improvizace ============ */
Chapters.push({
  id: 'j-improvizace', part: 4, n: 11, title: 'Improvizace', short: 'doprovod kapely, akordické stupnice, vodicí tóny, bluesová stupnice, motiv',
  lead: 'Kapela hraje, ty improvizuješ na MIDI, klávesnici nebo nástroji. Stránka ukazuje akordické tóny a stupnici k právě znějícímu akordu.',
  quizzes: ['j-impro-stup', 'j-cil'],
  render(b) {
    /* klaviatura s tóny k aktuálnímu akordu */
    const pw = h('div', { class: 'qpiano' }), now = h('div', { class: 'wout' }, 'Spusť kapelu. Plně vyznačené jsou akordické tóny, světlejší stupnice.'); let pi = null, mode = 'sc';
    const SCQ = { maj7: 'ion', 6: 'ion', maj: 'ion', mi7: 'dor', mi6: 'dor', mi: 'aio', mimaj7: 'mel', 7: 'mix', '7b9': 'mixb9b13', '7alt': 'alt', hd: 'lok', dim7: 'dimsc' };
    const show = c => {
      const key = /^subV/.test(c.lab) || /^(bVII7|IV7|bVI7)$/.test(c.lab) ? 'lydb7' : SCQ[c.q] || 'ion'; const lydian = c.lab === 'IVmaj7' || /^b(VI|II)maj7/.test(c.lab) ? 'lyd' : key;
      const ton = mode === 'blues' ? null : lydian; pi.unmark('mark'); pi.unmark('want'); const r = T.midi(c.root) % 12; const ch = J.Q[c.q].iv.map(iv => (r + J.semi(iv)) % 12);
      const put = (m, k) => pi.svg.querySelector(`[data-m="${m}"]`).classList.add(k); // bez posunu klaviatury pod prsty
      for (let m = 48; m <= 84; m++) { if (ch.includes(m % 12)) put(m, 'want'); else if (ton && J.SC[ton][1].some(iv => (r + J.semi(iv)) % 12 === m % 12)) put(m, 'mark'); }
      now.innerHTML = `<b>${c.sym}</b> (${c.lab})${ton ? ` – ${J.SC[ton][0]}` : ' – jen akordické tóny'}`;
    };
    const mSel = h('label', {}, 'Ukazovat', h('select', { onchange: e => { mode = e.target.value; } }, h('option', { value: 'sc' }, 'akordické tóny a stupnici'), h('option', { value: 'blues' }, 'jen akordické tóny')));
    b.append(Sec('kapela', 'Hraj s kapelou', JX.band('Doprovod', [{ n: 'II–V–I dur', bars: ['IImi7', 'V7', 'Imaj7', 'Imaj7'], bpm: 120 }, { n: 'II–V–I moll', bars: ['IIhd', 'V7b9', 'Imi6', 'Imi6'], bpm: 110 }, { n: 'blues', bars: BLUES.zaklad, bpm: 110 }, { n: 'jazzové blues', bars: BLUES.jazz, bpm: 140 }, { n: 'bossa', bars: ['Imaj7', 'Imaj7', 'IImi7', 'V7', 'IIImi7', 'V7/II', 'IImi7', 'V7'], style: 'bossa', bpm: 130 }, { n: 'modální (dórský)', bars: ['Imi7', 'Imi7', 'Imi7', 'Imi7'], bpm: 130 }, { n: 'pop', bars: ['VImi', 'IV', 'I', 'V'], style: 'rock', bpm: 100 }], { onChord: show, extra: h('div', {}, h('div', { class: 'wctl' }, mSel), now, pw) })));
    pi = Piano.create(pw, { from: 48, to: 84 });
    b.append(Sec('material', 'Materiál', Tbl(['Nástroj', 'Použití'], [['akordické tóny (arpeggia)', 'jistý základ, hlavně tercie a septima na těžké době'], ['vodicí tóny (3 a 7)', 'spojují akordy krokem, kostra sóla'], ['akordická stupnice', 'podle funkce akordu (kapitola 2)'], ['bluesová stupnice, pentatonika', 'přes celé blues nebo rockovou plochu'], ['bebopová stupnice', 'přidaný průchodný tón, akordické tóny vyjdou na doby'], ['approach tóny, obal (enclosure)', 'cílový tón se obehraje shora a zdola'], ['motiv', 'opakuj, posouvej, obměňuj (viz práce s motivem v Dílu III)']]),
      h('div', { class: 'row2' }, ...['blues', 'pentm', 'bebop', 'alt'].map(s => PlayBtn(J.SC[s][0], () => { Snd.stopAll(); Snd.melody([...J.SC[s][1].map(iv => 60 + J.semi(iv)), 72], 0.28, 0.26); }))),
      Box('tip', '<p>Postup cvičení: 1. jen základní tóny, 2. tercie a septimy, 3. akordy rozloženě v osminách, 4. stupnice, 5. volně s motivem a pauzami.</p>')));
    b.append(Sec('cviceni', 'Cvičení',
      Ex({ id: 'j-impro-stup', title: 'Stupnice pro situaci', gen: () => { const [q, a] = pick([['IImi7 v dur', 'dor'], ['V7 → Imaj7, diatonicky', 'mix'], ['V7 → Imi (moll)', 'mixb9b13'], ['subV7', 'lydb7'], ['IVmaj7', 'lyd'], ['IImi7(b5)', 'lok'], ['V7alt', 'alt'], ['bVII7 v dur (backdoor)', 'lydb7'], ['VImi7 v dur', 'aio'], ['Imi(maj7)', 'mel'], ['dim7', 'dimsc'], ['V13(b9)', 'hw'], ['V7(#5) bez alterované nony', 'cel']]); return { html: `Základní volba stupnice na <b>${q}</b>?`, choices: makeChoices(J.SC[a][0], ['dor', 'mix', 'mixb9b13', 'lydb7', 'lyd', 'lok', 'alt', 'aio', 'mel', 'dimsc', 'hw', 'cel'].map(x => J.SC[x][0]), 5), answer: J.SC[a][0], explain: J.SC[a][0] }; } }),
      Ex({ id: 'j-cil', title: 'Vedení vodicích tónů', desc: 'Kam krokem (nebo ležením) vede vodicí tón v II–V–I?', gen: () => { const t = J.tonic(); const c = ['IImi7', 'V7', 'Imaj7'].map(x => J.realize(x, t)); const i = rnd(2), k = pick([1, 3]); const a = J.tones(c[i].root, c[i].q), d = J.tones(c[i + 1].root, c[i + 1].q); const right = d[k === 3 ? 1 : 3]; return { html: `${k === 1 ? 'Tercie' : 'Septima'} akordu <b>${c[i].sym}</b> je <b>${J.n(a[k])}</b>. Kam vede v <b>${c[i + 1].sym}</b>?`, choices: makeChoices(J.n(right), d.map(J.n).concat(J.n(a[0])), 4), answer: J.n(right), explain: k === 3 ? `septima ${J.n(a[3])} klesá do tercie ${J.n(right)}` : `tercie ${J.n(a[1])} zůstává jako septima ${J.n(right)}` }; } })));
  }
});

/* ============ IV.12 Dějiny jazzu a populární hudby ============ */
const HIST = [
  ['2. pol. 19. stol.', 'spirituál, work song, blues', 'kořeny v afroamerické hudbě jihu USA'], ['kolem 1900', 'ragtime', 'Scott Joplin (Maple Leaf Rag); synkopovaný klavír, vliv pochodu'], ['1900–1920', 'New Orleans', 'Buddy Bolden, King Oliver, Jelly Roll Morton, Sidney Bechet; kolektivní improvizace'], ['20. léta', 'Chicago, sólista', 'Louis Armstrong (Hot Five, Hot Seven), Bessie Smith'], ['30. léta', 'swing a big bandy', 'Fletcher Henderson, Duke Ellington, Count Basie, Benny Goodman'], ['40. léta', 'bebop', 'Charlie Parker, Dizzy Gillespie, Thelonious Monk, Bud Powell; malé kombo, rychlá tempa, alterace'], ['kolem 1950', 'cool jazz, West Coast', 'Miles Davis (Birth of the Cool), Gerry Mulligan, Chet Baker, Dave Brubeck'], ['50. léta', 'hard bop', 'Art Blakey a Jazz Messengers, Horace Silver, Clifford Brown; vliv blues a gospelu'], ['1959', 'modální jazz', 'Miles Davis: Kind of Blue'], ['kolem 1960', 'free jazz', 'Ornette Coleman, později John Coltrane, Albert Ayler'], ['kolem 1970', 'jazz rock / fusion', 'Miles Davis (Bitches Brew), Weather Report, Mahavishnu Orchestra, Return to Forever'],
];
const HPOP = [['50. léta', 'rhythm and blues, rock\'n\'roll', 'Chuck Berry, Little Richard, Elvis Presley'], ['60. léta', 'soul, Motown', 'Ray Charles, Aretha Franklin, Stevie Wonder'], ['60. léta', 'britská vlna', 'The Beatles, The Rolling Stones; britské blues (John Mayall)'], ['konec 60. let', 'psychedelie, hard rock', 'Jimi Hendrix, Pink Floyd, Led Zeppelin'], ['70. léta', 'art rock, funk, disco, reggae, punk', 'Genesis, James Brown, Bee Gees, Bob Marley, Sex Pistols'], ['80. léta', 'synth-pop, hip hop, heavy metal', 'Depeche Mode, Run-DMC, Iron Maiden'], ['90. léta', 'grunge, britpop, elektronická taneční hudba', 'Nirvana, Oasis, The Prodigy']];
const HCZ = [['20.–30. léta', 'Osvobozené divadlo', 'Jaroslav Ježek, Jiří Voskovec, Jan Werich'], ['30. léta', 'taneční orchestry', 'R. A. Dvorský a jeho Melody Boys'], ['30.–40. léta', 'český swing', 'Karel Vlach, Kamil Běhounek, Emil Ludvík'], ['od 1959', 'Semafor', 'Jiří Suchý a Jiří Šlitr'], ['60. léta', 'bigbít a pop', 'Olympic, Matadors, Golden Kids (Marta Kubišová, Helena Vondráčková, Václav Neckář)'], ['60. léta', 'moderní jazz', 'SHQ Karla Velebného, Gustav Brom'], ['po 1968', 'jazzmani v zahraničí', 'Jan Hammer, Miroslav Vitouš, Jiří (George) Mráz'], ['70. léta', 'jazz rock', 'Jazz Q (Martin Kratochvíl), Energit (Luboš Andršt)']];
Chapters.push({
  id: 'j-dejiny', part: 4, n: 12, title: 'Dějiny jazzu a populární hudby', short: 'styly, osobnosti, česká scéna',
  lead: 'Přehled stylů a osobností podle osnovy předmětu Dějiny popu a jazzu. Podrobně je v <a href="#/dh-prehled">Dílu VII</a>.',
  quizzes: ['j-h-styl', 'j-h-osoba', 'j-h-cz', 'j-h-rad'],
  render(b) {
    const ul = L => Tbl(['Období', 'Styl', 'Osobnosti a znaky'], L);
    b.append(Sec('jazz', 'Jazz', ul(HIST), F3.listen([['Scott Joplin', 'Maple Leaf Rag', 'ragtime'], ['Louis Armstrong', 'West End Blues', 'Hot Five'], ['Duke Ellington', 'Take the A Train', 'swing, skladba Billyho Strayhorna'], ['Charlie Parker', 'Ko-Ko', 'bebop'], ['Art Blakey', 'Moanin\'', 'hard bop'], ['Miles Davis', 'So What', 'modální jazz'], ['Ornette Coleman', 'Lonely Woman', 'free jazz'], ['Weather Report', 'Birdland', 'fusion']])));
    b.append(Sec('pop', 'Populární hudba', ul(HPOP)));
    b.append(Sec('cz', 'Česká scéna', ul(HCZ), F3.listen([['Jaroslav Ježek', 'Bugatti Step', ''], ['Semafor Suchý Šlitr', 'Klokočí', ''], ['Olympic', 'Želva', ''], ['Jazz Q', 'Symbiosis', '']])));
    const all = [...HIST, ...HPOP];
    const PEOPLE = [['Scott Joplin', 'ragtime'], ['Buddy Bolden', 'New Orleans'], ['King Oliver', 'New Orleans'], ['Jelly Roll Morton', 'New Orleans'], ['Benny Goodman', 'swing a big bandy'], ['Count Basie', 'swing a big bandy'], ['Duke Ellington', 'swing a big bandy'], ['Charlie Parker', 'bebop'], ['Dizzy Gillespie', 'bebop'], ['Bud Powell', 'bebop'], ['Gerry Mulligan', 'cool jazz, West Coast'], ['Chet Baker', 'cool jazz, West Coast'], ['Art Blakey', 'hard bop'], ['Horace Silver', 'hard bop'], ['Ornette Coleman', 'free jazz'], ['Weather Report', 'jazz rock / fusion'], ['Mahavishnu Orchestra', 'jazz rock / fusion']];
    b.append(Sec('cviceni', 'Cvičení',
      Ex({ id: 'j-h-styl', title: 'Styl podle znaků', gen: () => { const [o, s, t] = pick(HIST.slice(1)); return { html: `${t}`.replace(/^/, 'Který styl? <b>') + '</b>', choices: makeChoices(s, HIST.map(x => x[1]), 4), answer: s, explain: `${s} (${o})` }; } }),
      Ex({ id: 'j-h-osoba', title: 'Osobnost a styl', gen: () => { const [p, s] = pick(PEOPLE); return { html: `Se kterým stylem je spojen/a <b>${p}</b>?`, choices: makeChoices(s, PEOPLE.map(x => x[1]), 4), answer: s, explain: `${p} – ${s}` }; } }),
      Ex({ id: 'j-h-cz', title: 'Česká scéna', gen: () => { const [o, s, p] = pick(HCZ); return { html: `<b>${p}</b>`, choices: makeChoices(s, HCZ.map(x => x[1]), 4), answer: s, explain: `${s} (${o})` }; } }),
      Ex({ id: 'j-h-rad', title: 'Co bylo dřív?', gen: () => { let i = rnd(HIST.length), j; do { j = rnd(HIST.length); } while (Math.abs(i - j) < 2 || [i, j].every(x => x >= 6 && x <= 7)); const f = Math.min(i, j); return { html: 'Který styl je starší?', choices: shuffle([HIST[i][1], HIST[j][1]]), answer: HIST[f][1], explain: `${HIST[f][1]} (${HIST[f][0]}), ${HIST[Math.max(i, j)][1]} (${HIST[Math.max(i, j)][0]})` }; } })));
  }
});

/* ============ IV.13 Příprava na přijímačky KJJ ============ */
const KJ_POCET = { id: 'kj-pocet', title: 'Kolik tónů zní?', gen: () => { const n = 1 + rnd(4); let ms; do { ms = [...new Set(Array.from({ length: n }, () => 55 + rnd(20)))].sort((a, b) => a - b); } while (ms.length < n || ms.some((m, i) => i && m - ms[i - 1] < 3)); return { html: 'Kolik různých tónů zní současně?', play: () => Snd.chord(ms, 0, 2.4), choices: [1, 2, 3, 4], answer: n, solutionPlay: () => Snd.melody(ms, 0.6), explain: ms.map(m => T.name(T.spellMidi(m))).join(', ') }; } };
const KJ_TON = { id: 'kj-ton', title: 'Zopakuj zahraný tón', desc: 'Zazní tón v libovolné poloze, zazpívej ho ve své (oktáva nezáleží). Potřebuješ mikrofon.', gen: () => { const m = 43 + rnd(36); return { html: 'Zopakuj tón.', play: () => Snd.note(m, 0, 1.6), sing: { notes: [m], labels: ['tón'] }, explain: T.name(T.spellMidi(m)) }; } };
const KJ_HORNI = {
  id: 'kj-horni', title: 'Zazpívej tón ze souzvuku', desc: 'Zazní interval nebo kvintakord. Zazpívej požadovaný tón.', options: [{ key: 's', label: 'Souzvuk', values: [['iv', 'interval'], ['tri', 'kvintakord a obraty']] }],
  gen: o => { const b = 52 + rnd(10); let ms, names; if (o.s === 'iv') { ms = [b, b + pick([3, 4, 5, 7, 8, 9, 12])]; names = ['spodní', 'vrchní']; } else { ms = T.chord(T.spellMidi(b), pick(['dur', 'moll']), rnd(3)).map(T.midi); names = ['spodní', 'prostřední', 'vrchní']; } const i = rnd(ms.length); return { html: `Zazpívej <b>${names[i]}</b> tón.`, play: () => Snd.chord(ms, 0, 2.2), sing: { notes: [ms[i]], labels: [names[i]] }, solutionPlay: () => { Snd.chord(ms, 0, 1.5); Snd.note(ms[i], 1.7, 1.4); }, explain: ms.map(m => T.name(T.spellMidi(m))).join(' – ') }; }
};
const KJ_RYT = {
  id: 'kj-rytmus', title: 'Zopakuj rytmus', desc: 'Zazní počítání a jeden takt rytmu. V dalším taktu ho hned zopakuj (mezerník, klepnutí, klávesa).', options: [{ key: 'lv', label: 'Obtížnost', values: [[1, 'lehká'], [2, 'střední'], [3, 'těžká']] }, { key: 'bpm', label: 'Tempo', values: [[60, '60'], [72, '72'], [88, '88']], def: 72 }],
  gen: o => {
    const g = RH.gen(4, o.lv), r = RH.items(g), sp = 60 / o.bpm / 4 * 1000;
    const q = { html: 'Poslechni si rytmus a v dalším taktu ho zopakuj.', explain: '', solutionPlay: () => RH.play(g, 4, o.bpm, { metro: true }),
      custom: (host, finish, onClean) => {
        const zone = h('div', { class: 'tapzone', tabindex: 0 }, 'Stiskni Start'), res = h('div', { class: 'tapres' }); let taps = null, t0 = 0, timer = 0, tm2 = 0;
        const start = h('button', { class: 'btn primary', onclick: () => {
          const ctx = Snd.ensure(); Snd.stopAll(); const p = RH.play(g, 4, o.bpm, { metro: true }); const bar = 16 * sp / 1000;
          for (let i = 0; i < 4; i++) Snd.click(p.start + bar + i * 4 * sp / 1000, i === 0);
          const lat = ((ctx.outputLatency || 0) + (ctx.baseLatency || 0)) * 1000; t0 = performance.now() + (p.start + bar) * 1000 + lat; taps = []; res.innerHTML = ''; start.disabled = true; zone.textContent = 'Poslouchej…';
          tm2 = setTimeout(() => { zone.textContent = 'Teď ťukej!'; }, (p.start + bar) * 1000 - 120); timer = setTimeout(evalT, (p.start + bar * 2) * 1000 + lat + 400);
        } }, 'Start');
        const tap = () => { if (!taps) return; const t = performance.now() - t0; if (t < -sp * 2) return; taps.push(t); zone.classList.add('hit'); setTimeout(() => zone.classList.remove('hit'), 80); };
        const evalT = () => { const ex = r.onsets.map(x => x * sp), gaps = ex.slice(1).map((x, i) => x - ex[i]), tol = Math.min(130, 0.45 * Math.min(...gaps, 4 * sp)); const used = new Set(); let good = 0; ex.forEach(e => { let bi = -1, bd = 1e9; taps.forEach((t, i) => { if (!used.has(i) && Math.abs(t - e) < bd) { bd = Math.abs(t - e); bi = i; } }); const ok = bi >= 0 && bd <= tol; if (ok) { used.add(bi); good++; } res.append(h('span', { class: ok ? 'g' : 'b' }, bi < 0 ? 'chybí' : Math.round(taps[bi] - e) + ' ms')); }); const extra = taps.length - used.size; if (extra > 0) res.append(h('span', { class: 'b' }, `${extra}× navíc`)); zone.textContent = `${good}/${ex.length} úderů`; taps = null; const w = h('div', { class: 'qstaff' }); w.append(RH.draw(g, 4)); res.after(w); finish(good === ex.length && extra === 0); };
        const key = e => { if (e.code === 'Space' && taps) { e.preventDefault(); tap(); } }; zone.addEventListener('pointerdown', e => { e.preventDefault(); tap(); }); addEventListener('keydown', key); const off = Bus.on('on', tap); onClean(() => { removeEventListener('keydown', key); off(); clearTimeout(timer); clearTimeout(tm2); });
        host.append(h('div', { class: 'row2' }, start), zone, res);
      } };
    return q;
  }
};
const KJ_FCE = { id: 'kj-funkce', title: 'Hlavní harmonické funkce', gen: () => { const k = pick(T.KEYS.filter(x => x.mode === 'dur' && Math.abs(x.acc) <= 5)), f = pick([['tónika', 'č1'], ['subdominanta', 'č4'], ['dominanta', 'č5']]); const ch = iv => T.chord(T.up(k.tonic, iv), 'dur').map(p => T.name(p, { oct: false })).join(' – '); return { html: `<b>${f[0]}</b> v <b>${k.name}</b>?`, choices: makeChoices(ch(f[1]), ['č1', 'č4', 'č5', 'v2', 'v6'].map(ch), 4), answer: ch(f[1]), explain: ch(f[1]) }; } };
const KJ_ZN = { id: 'kj-znacky', title: 'Základní akordové značky', gen: () => { let r, q, ps; do { r = J.root(4, true); q = pick(['maj', 'mi', 'dim', 'aug', '7', 'maj7', 'mi7']); ps = J.tones(r, q); } while (!J.okT(ps)); const s = x => J.tones(r, x); return { html: `Tóny akordu <b style="font-size:24px">${J.sym(r, q)}</b> (mezinárodní názvy)?`, choices: makeChoices(J.spelled(ps), ['maj', 'mi', 'dim', 'aug', '7', 'maj7', 'mi7'].filter(x => J.Q[x].iv.length === ps.length || true).map(s).filter(J.okT).map(J.spelled), 4), answer: J.spelled(ps), explain: `${J.sym(r, q)} = ${J.spelled(ps)}` }; } };
/* cvičný písemný test */
function kjTest() {
  const box = h('div', { class: 'kjtest' });
  const need = ['cteni-g', 'cteni-f', 'iv-urci', 'iv-kons', 'ak-druh', 'ak-obrat', 'st-predzn', 'st-posuvky'];
  const ready = () => { if (!need.every(id => ALL_QUIZZES[id])) Chapters.filter(c => ['ton', 'intervaly', 'akordy', 'stupnice'].includes(c.id)).forEach(c => c.render(h('div'))); };
  const PLAN = [['Notopis v G-klíči', 'cteni-g', { r: 'ext' }, 2], ['Notopis v F-klíči', 'cteni-f', { r: 'ext' }, 2], ['Intervaly', 'iv-urci', { acc: 1, shape: 'h' }, 4], ['Kvintakordy', 'ak-druh', { inv: 1 }, 2], ['Obraty a dominantní septakord', 'ak-obrat', { s: 0 }, 2], ['Akordové značky', KJ_ZN, {}, 3], ['Stupnice: předznamenání', 'st-posuvky', { n: 7 }, 2], ['Stupnice: tóniny', 'st-predzn', { n: 7, m: 'mix' }, 1], ['Harmonické funkce', KJ_FCE, {}, 2]];
  function build() {
    ready(); Snd.stopAll(); box.innerHTML = ''; const qs = [];
    PLAN.forEach(([t, d, o, n]) => { for (let i = 0; i < n; i++) qs.push({ t, q: (typeof d === 'string' ? ALL_QUIZZES[d] : d).gen(o) }); });
    const ans = qs.map(() => null);
    qs.forEach(({ t, q }, i) => {
      const c = h('div', { class: 'kjq' }, h('div', { class: 'wt' }, `${i + 1}. ${t}`), h('div', { class: 'qtext', html: q.html }));
      if (q.staff) { const s = h('div', { class: 'qstaff' }); s.append(Staff.draw({ scale: 1.3, ...q.staff })); c.append(s); }
      const ch = h('div', { class: 'choices' }); q.choices.forEach(x => { const v = typeof x === 'object' ? x.value : x, l = typeof x === 'object' ? x.label : x; ch.append(h('button', { class: 'choice', 'data-v': String(v), onclick: e => { if (box.dataset.done) return; ans[i] = v; $$('.choice', ch).forEach(b => b.classList.remove('sel')); e.currentTarget.classList.add('sel'); prog.textContent = `zodpovězeno ${ans.filter(a => a != null).length}/${qs.length}`; } }, String(l))); });
      c.append(ch); box.append(c);
    });
    const prog = h('span', { class: 'hint' }, `zodpovězeno 0/${qs.length}`); const out = h('div', { class: 'wout', 'aria-live': 'polite' });
    delete box.dataset.done;
    const sub = h('button', { class: 'btn primary', onclick: () => {
      if (box.dataset.done) return; box.dataset.done = 1; sub.disabled = true; let pts = 0; const by = {};
      qs.forEach(({ t, q }, i) => { const ok = ans[i] === q.answer; if (ok) pts++; by[t] = by[t] || [0, 0]; by[t][1]++; if (ok) by[t][0]++; const c = $$('.kjq', box)[i]; $$('.choice', c).forEach(b => { if (b.dataset.v === String(q.answer)) b.classList.add('right'); else if (b.classList.contains('sel')) b.classList.add('bad'); b.disabled = true; }); c.append(h('div', { class: 'hint', html: (ok ? '✓ ' : '✗ ') + dslash(q.explain || '') })); });
      out.innerHTML = `<b>${pts} / ${qs.length} bodů</b><br>` + Object.entries(by).map(([t, [a, n]]) => `${t}: ${a}/${n}`).join(' · ');
      const L = store.get('kjtest', []); L.push([Date.now(), pts]); store.set('kjtest', L.slice(-20)); out.scrollIntoView({ block: 'center' });
    } }, 'Odevzdat test');
    box.append(h('div', { class: 'row2' }, sub, prog), out, h('div', { class: 'row2' }, h('button', { class: 'btn ghost', onclick: () => { build(); box.scrollIntoView(); } }, 'Nový test')));
  }
  const L = store.get('kjtest', []);
  box.append(h('button', { class: 'btn primary', onclick: build }, 'Začít cvičný test'), L.length ? h('p', { class: 'hint' }, 'Poslední výsledky: ' + L.slice(-5).map(x => x[1] + '/20').join(', ')) : null);
  return box;
}
Chapters.push({
  id: 'kjj', part: 4, n: 13, title: 'Přijímačky a osnovy KJJ', short: 'cvičný test, ústní část, co se kde učí',
  lead: 'Hudebně teoretická část přijímací zkoušky Konzervatoře Jaroslava Ježka a přehled, kde v učebnici najdeš látku jednotlivých předmětů.',
  quizzes: ['kj-znacky', 'kj-funkce', 'kj-pocet', 'kj-ton', 'kj-horni', 'kj-rytmus'],
  render(b) {
    b.append(Sec('o', 'Jak zkouška vypadá', P_('Podle zveřejněných kritérií pro školní rok <b>2024/2025</b> má teoretická část <b>40 bodů</b>: písemná 20 a ústní 20 (intonace 7, rytmus 6, hudební nauka 7). K úspěchu je potřeba aspoň 20 bodů. <b>Vždy si ověř aktuální kritéria</b> na <a href="https://www.kjj.cz" target="_blank" rel="noopener">kjj.cz</a>.'),
      Box('pozor', '<p>Rozdělení bodů v ústní části je v dokumentu zapsané nepřehledně, ber ho orientačně. Otázky zde jsou vlastní, škola své testy nezveřejňuje.</p>')));
    b.append(Sec('test', 'Cvičný písemný test', P_('Dvacet otázek po jednom bodu ze všech šesti okruhů písemné části. Výsledek se ukáže až po odevzdání.'), kjTest()));
    b.append(Sec('ustni', 'Ústní část: intonace a rytmus', Ex(KJ_TON), Ex(KJ_HORNI), Ex(KJ_POCET), Ex(KJ_RYT), P_('Určování intervalů a akordů sluchem: <a href="#/sluch">Sluchová výchova</a>. Čtení rytmu ze zápisu: <a href="#/rytmus">kapitola Rytmus</a>.')));
    b.append(Sec('pis', 'Písemná část po okruzích', Ex(KJ_ZN), Ex(KJ_FCE)));
    const a = (id, t) => `<a href="#/${id}">${t}</a>`;
    b.append(Sec('osnovy', 'Osnovy KJJ a tato učebnice', P_('Předměty a ročníky podle školního vzdělávacího programu Hudba (hodiny se u jednotlivých zaměření liší):'), Tbl(['Předmět', 'Ročník', 'Kde'], [
      ['Všeobecná hudební nauka', '1.', 'Díl I'], ['Intonace, rytmus a sluchová analýza', '1.–4.', 'Díl V – ' + a('s-plan', 'plán podle ročníků')], ['Harmonie', '2.–3.', 'Díl II'], ['Žánrová harmonie', '3.–4.', 'Díl IV, kapitoly 1–9'], ['Hudební formy a analýza skladeb', '1.–4. podle zaměření', 'Díl III'], ['Dějiny popu a jazzu', '3.–4.', a('j-dejiny', 'kapitola 12')], ['Improvizace', 'od 2. ročníku podle zaměření', a('j-improvizace', 'kapitola 11')], ['Instrumentace a aranžování', 'podle zaměření', a('j-voicing', 'kapitola 9') + ', ' + a('ni-partitura', 'VIII.16')], ['Kontrapunkt', '3.–4. podle zaměření', 'Díl VI'], ['Nauka o nástrojích', '1. (případně 2.) podle zaměření', 'Díl VIII – ' + a('ni-atlas', 'atlas a kapitoly')], ['Dějiny hudby', '1.–4.', 'Díl VII – ' + a('dh-prehled', 'maturitní témata')], ['Maturita z hudební teorie', '4.', a('ht-maturita', 'mapa témat')]]),
      P_('Žánrová harmonie – 3. ročník: ' + [a('j-znacky', 'značky'), a('j-stupnice', 'tenze a avoid'), a('j-diatonika', 'diatonika'), a('j-dominanta', 'dominanta, subV'), a('j-251', 'mimotonální funkce'), a('j-vypujcky', 'výpůjčky z moll')].join(', ') + '. 4. ročník: ' + [a('j-blues', 'nedominantní dominanty'), a('j-modalni', 'modální a nefunkční harmonie'), a('j-voicing', 'voicingy')].join(', ') + '.')));
  }
});
App.EarSets.push(['Přijímačky KJJ a groove', [KJ_POCET, KJ_TON, KJ_HORNI, KJ_RYT, J_GROOVE]]);
