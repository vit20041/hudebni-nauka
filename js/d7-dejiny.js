/* Díl VII – Dějiny hudby: kapitoly podle maturitních témat, časová osa, losování */
'use strict';
/* chronologické pořadí kapitol: číslo maturitního tématu → období (řadí se podle začátku látky) */
const DH_OBD = { 1: 'celé dějiny', 3: '4.–14. století', 5: '15.–16. století', 7: '1600–1750', 9: '1750–1820', 11: '1. polovina 19. století a novoromantismus', 13: '19. století', 15: 'konec 19. století a kolem 1900', 2: '19. století – 1917', 17: '1900–1945', 4: '20. léta', 6: '20. léta a Osvobozené divadlo', 8: '30. léta', 10: '40. léta', 12: '40. a 50. léta', 19: 'od 1945', 14: '50. a 60. léta', 16: '60. léta', 18: '70. léta', 20: '70.–90. léta' };
const DH_ORD = [1, 3, 5, 7, 9, 11, 13, 15, 2, 17, 4, 6, 8, 10, 12, 19, 14, 16, 18, 20];
DH.sort((a, b) => DH_ORD.indexOf(a.n) - DH_ORD.indexOf(b.n));
const DH_SK = d => d.kind === 'k' ? 'artificiální' : 'jazz a populární';
const D7 = (() => {
  const SRC_DH = 'https://www.kjj.cz/site/files/maturita/2027/Maturitni_temata_DH_2027.pdf';
  const SRC_HT = 'https://www.kjj.cz/site/files/maturita/2027/Maturitni_temata_HT_2027.pdf';
  const strip = s => s.replace(/<[^>]+>/g, '');
  /* autor → první dílo jako otázka; díla, která má v tématu víc lidí, se vynechají */
  const works = list => { const o = []; list.forEach(([n, , , w]) => w.split('; ').forEach(x => { if (x && x.length > 3) o.push([x, n]); })); return o.filter(([x]) => o.filter(y => y[0] === x).length === 1); };
  /* rok pro řazení tabulky osobností (př. n. l. záporně, století = jeho střed, bez data na konec) */
  const rok = s => { const st = /(\d{1,2})\.(?:\D{0,12}\d{1,2}\.)?[^\d]*stol/.exec(s), m = /\d{3,4}/.exec(s); if (/př\. n/.test(s)) return st ? -(+st[1] * 100 - 50) : m ? -m[0] : -500; if (m) return +m[0]; return st ? +st[1] * 100 - 50 : 9999; };
  const people = d => Tbl(['Osobnost', 'Data', 'Význam', 'Díla a nahrávky'], d.who.map((x, i) => [x, rok(x[1]), i]).sort((a, c) => a[1] - c[1] || a[2] - c[2]).map(([[n, y, t, w]]) => [`<b>${n}</b>`, y, t, w || '–']));
  function outline(d) {
    return `<ol>${d.secs.map(s => `<li>${s[0]}</li>`).join('')}</ol><p><b>Jména, která musí zaznít:</b> ${d.who.slice(0, 8).map(x => x[0]).join(', ')}.</p><p><b>Pojmy:</b> ${d.terms.slice(0, 8).map(x => x[0]).join(', ')}.</p>`;
  }
  function chapter(d, order) {
    const extra = [workQ(d), alienQ(d), dataQ(d)].filter(Boolean);
    const ids = [...['autor', 'kdo', 'pojmy', 'qa'].map(k => `dh${d.n}-${k}`), ...extra.map(q => q.id)];
    Chapters.push({
      id: 'dh-' + d.n, part: 7, n: order, title: d.t, short: `${DH_OBD[d.n]} · ${d.s}`, lead: d.intro, quizzes: ids,
      render(b) {
        b.append(Box('tip', `<p>Období: <b>${DH_OBD[d.n]}</b> (${DH_SK(d)} hudba). Maturitní téma <b>č. ${d.n}</b> z předmětu Dějiny hudby (KJJ, seznam pro rok 2027).</p>`));
        d.secs.forEach(([t, html], i) => b.append(Sec(`o${i}`, t, h('div', { class: 'dhtext', html: html.replace(/<table class="tbl">/g, '<div class="tblw"><table class="tbl">').replace(/<\/table>/g, '</table></div>') }))));
        b.append(Sec('osobnosti', 'Osobnosti a díla', people(d), P_('Roky bez pomlčky (<b>*1930</b>) uvádějí jen narození.')));
        b.append(Sec('pojmy', 'Pojmy', Tbl(['Pojem', 'Význam'], d.terms.map(([a, c]) => [`<b>${a}</b>`, c]))));
        b.append(Sec('poslech', 'Poslech', F3.listen(d.listen)));
        b.append(Sec('osnova', 'Osnova odpovědi', h('div', { class: 'box', html: outline(d) })));
        b.append(Sec('cviceni', 'Cvičení', Ex(authorQ(d)), Ex(whoQ(d)), Ex(JX.terms(`dh${d.n}-pojmy`, 'Pojmy', d.terms)), Ex(JX.qa(`dh${d.n}-qa`, 'Kontrolní otázky', d.qa)), ...extra.map(q => Ex(q))));
      }
    });
  }
  const authorQ = d => { const W = works(d.who); return { id: `dh${d.n}-autor`, title: 'Dílo a autor', gen: () => { const [w, a] = pick(W); return { html: `Kdo je autorem / interpretem díla <b>${w}</b>?`, choices: makeChoices(a, d.who.map(x => x[0]), 4), answer: a, explain: `${w} – ${a}` }; } }; };
  const whoQ = d => ({ id: `dh${d.n}-kdo`, title: 'Osobnost a význam', gen: () => { const [n, y, t] = pick(d.who.filter(x => d.who.filter(z => z[2] === x[2]).length === 1)); return { html: `<b>${t}</b>${y ? ` (${y})` : ''}`, choices: makeChoices(n, d.who.map(x => x[0]), 4), answer: n, explain: `${n}: ${t}` }; } });

  /* dílo k autorovi: jen díla, která v tématu patří jediné osobnosti */
  const GENERIC = /^(Requiem|Klavírní koncert|Houslový koncert|Suita op. 25|Symfonie op. 21|Symfonie č. 4|Písně beze slov)$/; // bez jména autora nic neurčují
  const workQ = d => { const W = works(d.who).filter(x => !GENERIC.test(x[0])); if (W.length < 6 || new Set(W.map(x => x[1])).size < 3) return null; return { id: `dh${d.n}-dilo`, title: 'Osobnost a její dílo', gen: () => { const [w, a] = pick(W); const pool = W.filter(x => x[1] !== a).map(x => x[0]); return { html: `Které dílo nebo nahrávka patří k osobnosti <b>${a}</b>?`, choices: makeChoices(w, pool, 4), answer: w, explain: `${w} – ${a}` }; } }; };
  /* kdo do tématu nepatří: cizí jméno z časově vzdáleného tématu, které se v textu tématu nevyskytuje */
  const surname = n => n.replace(/\(.*?\)/g, '').trim().split(' ').pop().slice(0, 5);
  const alienQ = d => { const txt = JSON.stringify(d), i = DH.indexOf(d); if (d.who.length < 5 || d.n === 1) return null; const al = DH.filter((x, j) => x.n !== 1 && Math.abs(j - i) >= 4).flatMap(x => x.who.map(w => [w[0], x.t])).filter(([n]) => !txt.includes(surname(n))); if (al.length < 5) return null; return { id: `dh${d.n}-neni`, title: 'Kdo do tématu nepatří?', gen: () => { const [n, t] = pick(al); return { html: 'Kdo z nich do tohoto tématu nepatří?' + `<br><b>${d.t}</b>`, choices: shuffle([n, ...shuffle(d.who.map(x => x[0])).slice(0, 3)]), answer: n, explain: `${n} patří k tématu ${t}` }; } }; };
  const dataQ = d => { const L = d.who.filter(x => /^\d{4}–\d{4}$/.test(x[1])); if (L.length < 5) return null; return { id: `dh${d.n}-data`, title: 'Životní data', gen: () => { const x = pick(L), pool = L.filter(y => y[1] !== x[1]).map(y => y[0]); return { html: `Kdo žil v letech <b>${x[1]}</b>?`, choices: makeChoices(x[0], pool, 4), answer: x[0], explain: L.map(y => y[0] === x[0] ? `<b>${y[0]}</b> (${y[1]})` : `${y[0]} (${y[1]})`).slice(0, 8).join(', ') }; } }; };

  /* časová osa: rok narození z textu */
  const year = s => { const m = /(\d{4})/.exec(s); return m && !/stol/.test(s) ? +m[1] : null; };
  const persons = kind => DH.filter(d => kind === 'v' || (kind === 'k' ? d.kind === 'k' : d.kind !== 'k')).flatMap(d => d.who.map(w => ({ n: w[0], y: w[1], t: w[2], b: year(w[1]), d }))).filter(x => x.b && /^(asi )?\*?\d{4}/.test(x.y) && !/^(od|The )/.test(x.y));
  const solo = persons('v').filter(p => !/^(The |Queen|ABBA|Bee Gees|Genesis|Led Z|Deep P|Weather|Olympic|Pink|Plastic|Sex|Run|Public|Nirvana|Metallica|Iron|Radiohead|Lucie|Sly|Pražský)/.test(p.n));
  function timeline() {
    let f = 'k'; const box = h('div', { class: 'tlwrap' });
    const draw = () => {
      box.innerHTML = ''; const L = solo.filter(p => f === 'v' || (f === 'k' ? p.d.kind === 'k' : p.d.kind !== 'k')).sort((a, c) => a.b - c.b);
      const list = h('ol', { class: 'tline' }); L.forEach(p => list.append(h('li', {}, h('b', {}, p.y), h('a', { href: '#/dh-' + p.d.n }, p.n), h('span', { class: 'mut' }, ' – ' + p.t)))); box.append(list);
    };
    draw();
    return Wid('Časová osa osobností', h('div', { class: 'wctl' }, h('label', {}, 'Zobrazit', h('select', { onchange: e => { f = e.target.value; draw(); } }, h('option', { value: 'k' }, 'artificiální hudba'), h('option', { value: 'j' }, 'jazz a populární hudba'), h('option', { value: 'v' }, 'vše')))), box);
  }
  /* losování maturitního tématu */
  function draw20() {
    const box = h('div', { class: 'draw20' }); let T0 = null, t = 0, iv = 0;
    const res = h('div', { class: 'wout' }), det = h('div', {}), clock = h('b', { class: 'clock' }, '');
    const stop = () => { clearInterval(iv); iv = 0; };
    const btnT = h('button', { class: 'btn', onclick: () => { if (iv) { stop(); btnT.textContent = 'Pokračovat'; return; } iv = setInterval(() => { if (!box.isConnected) return stop(); t++; clock.textContent = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; }, 1000); btnT.textContent = 'Zastavit'; } }, 'Spustit měření');
    const go = () => { stop(); t = 0; clock.textContent = '0:00'; btnT.textContent = 'Spustit měření'; T0 = pick(DH); res.innerHTML = `<b>${T0.n}. ${T0.t}</b> <span class="mut">– ${T0.s}</span>`; det.innerHTML = ''; };
    const show = h('button', { class: 'btn ghost', onclick: () => { if (!T0) return; det.innerHTML = outline(T0); det.append(h('p', {}, h('a', { href: '#/dh-' + T0.n }, 'Otevřít celé téma'))); } }, 'Ukázat osnovu');
    box.append(h('div', { class: 'row2' }, h('button', { class: 'btn primary', onclick: go }, 'Vylosovat téma'), btnT, clock, show), res, det, P_('Zkuste nejdřív bez pomoci mluvit podle vlastní osnovy, pak si ji porovnejte. Délku přípravy a zkoušení si ověřte u školy.'));
    return box;
  }
  return { SRC_DH, SRC_HT, chapter, works, solo, timeline, draw20, outline, strip };
})();

Chapters.push({
  id: 'dh-prehled', part: 7, n: 1, title: 'Jak se učit dějiny hudby', short: 'přehled maturitních témat, losování, časová osa', lead: 'Dějiny hudby jsou maturitní předmět. Tato část pokrývá všech dvacet zveřejněných témat: artificiální hudbu i jazz a populární hudbu.',
  quizzes: ['dh-poradi', 'dh-rada', 'dh-rok', 'dh-stoleti', 'dh-vse', 'dh-dilo', 'dh-pojem-tema', 'dh-pojmy', 'dh-kontrola'],
  render(b) {
    b.append(Sec('temata', 'Dvacet témat', P_(`Podle zveřejněného seznamu <a href="${D7.SRC_DH}" target="_blank" rel="noopener">Maturitní témata – Dějiny hudby 2027</a> (Konzervatoř Jaroslava Ježka). <b>Seznam si vždy ověřte pro svůj rok.</b> Škola témata čísluje střídavě: lichá jsou artificiální hudba, sudá jazz a populární hudba. Tady jsou seřazena <b>chronologicky</b> podle začátku probírané látky, číslo maturitního tématu je v posledním sloupci.`),
      Tbl(['Období', 'Téma', 'Obsah', 'Maturitní č.'], DH.map(d => [DH_OBD[d.n], `<a href="#/dh-${d.n}">${d.t}</a>`, d.s + (d.kind === 'k' ? '' : ' <span class="mut">(jazz a populární hudba)</span>'), d.n]))));
    b.append(Box('pozor', '<p>Texty jsou vlastní shrnutí, ne školní materiál. V listopadu 2026 byla data života osobností porovnána s Wikidaty a díla, premiéry, vydání a události s Wikipedií, českou scénu zčásti i s dalšími zdroji. Výklad slohů a hodnocení významu ověřené po větách nejsou. Data starých mistrů jsou přibližná. Najdete-li chybu nebo se liší výklad vašeho učitele, platí učitel.</p>'));
    b.append(Sec('losovani', 'Vylosujte si téma', D7.draw20()));
    b.append(Sec('osa', 'Časová osa', D7.timeline()));
    const all0 = DH.flatMap(d => D7.works(d.who).map(([w, a]) => [w, a, d])), all = all0.filter(x => all0.filter(y => y[0] === x[0]).length === 1);
    const live = D7.solo.map(p => { const m = /^(\d{4})–(\d{4})$/.exec(p.y); return m && { ...p, a: +m[1], z: +m[2] }; }).filter(Boolean).filter((p, i, L) => L.findIndex(q => q.n === p.n) === i);
    const terms0 = DH.flatMap(d => d.terms.map(t => [...t, d])), terms1 = terms0.filter(t => terms0.filter(u => u[0] === t[0]).length === 1 && terms0.filter(u => u[1] === t[1]).length === 1);
    b.append(Sec('cviceni', 'Cvičení ze všech témat',
      Ex({ id: 'dh-rada', title: 'Seřaďte podle narození', gen: () => { let s; do s = shuffle(D7.solo).slice(0, 3).sort((x, y) => x.b - y.b); while (s[1].b - s[0].b < 12 || s[2].b - s[1].b < 12 || new Set(s.map(x => x.n)).size < 3); const f = o => o.map(i => s[i].n).join(' → '), a = f([0, 1, 2]); return { html: 'Které pořadí je od nejstaršího po nejmladšího?', choices: shuffle([a, ...shuffle([[0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]).slice(0, 3).map(f)]), answer: a, explain: s.map(x => `${x.n} (${x.y})`).join(', ') }; } }),
      Ex({ id: 'dh-rok', title: 'Kdo už (nebo ještě) nežil?', gen: () => { let y, al, de; do { y = 1600 + 10 * rnd(40); al = live.filter(p => p.a < y - 2 && p.z > y + 2); de = live.filter(p => (p.z < y - 5 && p.z > y - 120) || (p.a > y + 5 && p.a < y + 120)); } while (al.length < 3 || !de.length); const x = pick(de); return { html: `Kdo v roce <b>${y}</b> nežil?`, choices: shuffle([x.n, ...shuffle(al).slice(0, 3).map(p => p.n)]), answer: x.n, explain: `${x.n} (${x.y})` }; } }),
      Ex({ id: 'dh-pojem-tema', title: 'Pojem a téma', gen: () => { const [p, v, d] = pick(terms1); return { html: `Ke kterému tématu patří pojem <b>${p}</b>?`, choices: makeChoices(d.t, DH.filter(x => Math.abs(DH.indexOf(x) - DH.indexOf(d)) > 2).map(x => x.t), 4), answer: d.t, explain: `${p} – ${v} (téma ${d.n})` }; } }),
      Ex(JX.terms('dh-pojmy', 'Pojmy ze všech témat', terms1.map(t => [t[0], t[1]]))),
      Ex(JX.qa('dh-kontrola', 'Kontrolní otázky ze všech témat', DH.flatMap(d => d.qa))),
      Ex({ id: 'dh-poradi', title: 'Kdo se narodil dřív?', gen: () => { let a, c; do { a = pick(D7.solo); c = pick(D7.solo); } while (Math.abs(a.b - c.b) < 20 || a.n === c.n); const f = a.b < c.b ? a : c; return { html: 'Kdo se narodil dřív?', choices: shuffle([a.n, c.n]), answer: f.n, explain: `${a.n} (${a.y}), ${c.n} (${c.y})` }; } }),
      Ex({ id: 'dh-stoleti', title: 'Století narození', gen: () => { const p = pick(D7.solo.filter(x => x.b > 1300 && x.b % 100 > 5 && x.b % 100 < 96)); const c = x => `${x}. století`, s = Math.floor(p.b / 100) + 1; return { html: `Ve kterém století se narodil/a <b>${p.n}</b>?`, choices: makeChoices(c(s), [s - 2, s - 1, s, s + 1].map(c), 4), answer: c(s), explain: `${p.n}: ${p.y}` }; } }),
      Ex({ id: 'dh-vse', title: 'Osobnost a téma', gen: () => { const p = pick(D7.solo); return { html: `Do kterého okruhu patří <b>${p.n}</b> (${p.t})?`, choices: makeChoices(p.d.t, DH.map(d => d.t), 4), answer: p.d.t, explain: `Téma ${p.d.n}: ${p.d.t}` }; } }),
      Ex({ id: 'dh-dilo', title: 'Dílo a autor – mix', gen: () => { const x = pick(all), pool = DH.filter(d => d.kind === x[2].kind).flatMap(d => d.who.map(w => w[0])); return { html: `Autor nebo interpret: <b>${x[0]}</b>`, choices: makeChoices(x[1], pool, 4), answer: x[1], explain: `${x[0]} – ${x[1]} (téma ${x[2].n})` }; } })));
  }
});
DH.forEach((d, i) => D7.chapter(d, i + 2));

/* maturitní témata z Hudební teorie: kde látku najdete */
Chapters.push({
  id: 'ht-maturita', part: 7, n: DH.length + 2, title: 'Maturita z hudební teorie', short: 'mapa 20 témat na kapitoly učebnice', lead: 'Druhý maturitní předmět: ke každému tématu kapitoly, kde se látka procvičuje.',
  quizzes: [],
  render(b) {
    const L = (...x) => x.map(([id, t]) => `<a href="#/${id}">${t}</a>`).join(', ');
    b.append(Sec('mapa', 'Mapa témat', P_(`Podle seznamu <a href="${D7.SRC_HT}" target="_blank" rel="noopener">Maturitní témata – Hudební teorie 2027</a>. Skladba u tématu je k rozboru: obstarejte si noty, v učebnici je jen látka.`),
      Tbl(['Č.', 'Téma', 'Skladba', 'Kde'], [
        [1, 'Diatonická funkční harmonie dur a moll', 'E. Garner – Misty', L(['j-diatonika', 'diatonika'], ['j-znacky', 'značky'])],
        [2, 'Dominanta, alterace, mimotonální dominanty, tritónová substituce', 'A. C. Jobim – The Girl from Ipanema', L(['j-dominanta', 'dominanta'], ['j-251', 'mimotonální funkce'])],
        [3, 'Modální záměna, (re)harmonizace', 'C. Porter – Night and Day', L(['j-vypujcky', 'výpůjčky'], ['j-voicing', 'reharmonizace a voicingy'])],
        [4, 'Dominantní septakordy s nedominantním rozvodem', 'A. C. Jobim – Dindi', L(['j-blues', 'blues a nedominantní dominanty'])],
        [5, 'Blues a Parker Blues, Rhythm Changes, modulace', 'Ch. Parker – Blues for Alice', L(['j-blues', 'blues'], ['h-modulace', 'modulace'])],
        [6, 'Zmenšený akord, rozvody, zmenšené stupnice', 'J. Kern – All the Things You Are', L(['j-251', 'zmenšené akordy'], ['h-alterace', 'zmenšený septakord'], ['j-stupnice', 'akordické stupnice'])],
        [7, 'Coltrane Changes, technika Drop', 'J. Coltrane – Giant Steps', L(['j-voicing', 'dropy'], ['dh-12', 'rok 1959 a Coltrane'])],
        [8, 'Vokální kontrapunkt a jeho formy', 'G. P. da Palestrina – Missa Papae Marcelli (Agnus Dei)', L(['k-cf', 'vokální kontrapunkt'], ['k-11', 'dvojhlas'], ['k-imitace', 'imitace'], ['dh-5', 'renesance'])],
        [9, 'Instrumentální kontrapunkt a jeho formy', 'J. S. Bach – Fuga C dur', L(['k-fuga', 'fuga'], ['dh-7', 'baroko'])],
        [10, 'Stupnicový a intervalový systém', 'B. Smetana – Jiřinková polka', L(['stupnice', 'stupnice'], ['intervaly', 'intervaly'])],
        [11, 'Akordický systém, značky a symboly', 'J. Ježek – Ezop a brabenec', L(['akordy', 'akordy'], ['j-znacky', 'značky'])],
        [12, 'Základní harmonické pojmy a pravidla', 'L. van Beethoven – Pro Elišku', L(['h-sazba', 'sazba'], ['h-funkce', 'funkce'], ['h-obraty', 'obraty'])],
        [13, 'Septakordy a nónové akordy', 'L. Janáček – Zdenčiny variace', L(['h-d7', 'D⁷'], ['h-alterace', 'alterace a D⁹'])],
        [14, 'Chromatická harmonie', 'J. Ježek – Bugatti Step', L(['h-alterace', 'alterace'], ['h-sekvence', 'chromatická modulace'])],
        [15, 'Modulace', 'S. Joplin – The Entertainer', L(['h-modulace', 'modulace'], ['h-sekvence', 'chromatická a enharmonická modulace'])],
        [16, 'Malé a velké formy', 'A. Dvořák – Humoreska op. 101 č. 7', L(['f-stavba', 'stavba'], ['f-pisnove', 'písňové formy'], ['f-velka', 'složené formy'])],
        [17, 'Variace', 'W. A. Mozart – Sonáta A dur, 1. věta', L(['f-variace', 'variace'])],
        [18, 'Rondo', 'R. Schumann – Arabeska', L(['f-rondo', 'rondo'])],
        [19, 'Sonátová forma', 'J. Haydn – Sonáta D dur, 1. věta', L(['f-sonata', 'sonátová forma'])],
        [20, 'Cyklické formy', 'L. van Beethoven – Sonáta op. 13 Patetická, 2. věta', L(['f-cykly', 'cykly'])],
      ])));
    b.append(Sec('priprava', 'Jak rozebírat skladbu', h('ol', {}, ...['tónina, takt, tempo, obsazení a sloh; zařazení do dějin,', 'forma: díly, periody, předvětí a závětí, kadence,', 'melodika a motivy: čím začíná, jak se obměňuje,', 'harmonie: funkce nebo stupně, mimotonální dominanty, modulace, zvláštní akordy,', 'sazba a rytmus: homofonie, imitace, vrstvy, groove,', 'souvislost s tématem: ukázat v notách přesně to, o čem se mluví.'].map(x => h('li', {}, x)))));
  }
});
