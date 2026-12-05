/* Záložky podle předmětů společného odborného základu (ŠVP Hudba KJJ, kap. 7.6) a záložka Maturita.
   Kapitoly se definují v d1–d8 se starým číslem dílu v `part`; tady se přeřadí: c.dil = původní díl, c.part = pořadí předmětu v PARTS.
   Adresy kapitol (#/id) zůstávají, takže uložený pokrok i odkazy platí dál. */
'use strict';
const PRED = (() => {
  /* k: klíč do odkazů, n: zkratka v menu (podle ŠVP), svp: název osnovy v SVP_OSNOVY, mz: maturitní předmět, do kterého učivo patří */
  const S = [
    { k: 'mz', n: 'MZ', title: 'Maturita', sub: 'odborné předměty: hudební teorie a dějiny hudby, témata 2027' },
    { k: 'pz', n: 'PZ', title: 'Přijímačky', sub: 'talentová zkouška na KJJ 2027: požadavky, cvičení, cvičný test', noOv: 1 },
    { k: 'irsa', n: 'IRSA', title: 'Intonace, rytmus a sluchová analýza', svp: 'INTONACE, RYTMUS A SLUCHOVÁ ANALÝZA', sub: 'diktáty, intonace, rytmus, paměť' },
    { k: 'hn', n: 'HN', title: 'Všeobecná hudební nauka', svp: 'VŠEOBECNÁ HUDEBNÍ NAUKA', mz: 'ht', sub: 'zápis, intervaly, stupnice, akordy, terminologie' },
    { k: 'har', n: 'HAR', title: 'Harmonie', svp: 'HARMONIE', mz: 'ht', sub: 'funkční harmonie, čtyřhlas, modulace, alterace' },
    { k: 'zh', n: 'ZH', title: 'Žánrová harmonie', svp: 'ŽÁNROVÁ HARMONIE', mz: 'ht', sub: 'akordové značky, jazzová harmonie, voicingy' },
    { k: 'hf', n: 'HF', title: 'Hudební formy a analýza skladeb', svp: 'HUDEBNÍ FORMY A ANALÝZA SKLADEB', mz: 'ht', sub: 'stavba, písňové formy, variace, rondo, sonáta, cykly' },
    { k: 'cp', n: 'CP', title: 'Kontrapunkt', svp: 'KONTRAPUNKT', mz: 'ht', sub: 'vokální a instrumentální kontrapunkt, fuga' },
    { k: 'nan', n: 'NAN', title: 'Nauka o nástrojích', svp: 'NAUKA O NÁSTROJÍCH', sub: 'stavba, rozsahy, transpozice, tělesa, partitura' },
    { k: 'sbz', n: 'SBZ', title: 'Sborový zpěv', svp: 'SBOROVÝ ZPĚV', sub: 'sborová literatura od chorálu po 20. století' },
    { k: 'dh', n: 'DH', title: 'Dějiny hudby', svp: 'DĚJINY HUDBY', mz: 'dh', sub: 'artificiální hudba od starověku po současnost' },
    { k: 'dpj', n: 'DPJ', title: 'Dějiny popu a jazzu', svp: 'DĚJINY POPU A JAZZU', mz: 'dh', sub: 'jazz a populární hudba ve světě i u nás' },
    { k: 'zzn', n: 'ZZN', title: 'Zpracování zvukové nahrávky', svp: 'ZPRACOVÁNÍ ZVUKOVÉ NAHRÁVKY', sub: 'snímání, mix, mastering, distribuce' },
    { k: 'aku', n: 'AKU', title: 'Základy akustiky a zvukové techniky', svp: 'ZÁKLADY AKUSTIKY A ZVUKOVÉ TECHNIKY', sub: 'akustika, mikrofony, záznam zvuku, studio' },
    { k: 'zhm', n: 'ZHM', title: 'Základy hudebního managementu', svp: 'ZÁKLADY HUDEBNÍHO MANAGEMENTU', sub: 'soubory, marketing, dramaturgie' },
  ];
  const idx = k => S.findIndex(s => s.k === k) + 1;
  const SRC_SVP = 'https://www.kjj.cz';
  const MZ_NAME = { ht: 'Hudební teorie', dh: 'Dějiny hudby' };

  /* předmět kapitoly podle původního dílu (a u Dílu IV a VII podle id) */
  const DH_K = id => { const n = +id.slice(3); return n % 2 ? 'dh' : 'dpj'; };
  function subj(c) {
    if (c.id === 'ht-maturita' || c.id === 'dh-prehled') return 'mz';
    if (c.id === 'kjj') return 'pz';
    if (c.id === 'j-dejiny') return 'dpj';
    return { 1: 'hn', 2: 'har', 3: 'hf', 4: 'zh', 5: 'irsa', 6: 'cp', 8: 'nan' }[c.dil] || (c.dil === 7 ? DH_K(c.id) : 'hn');
  }
  /* pořadí v rámci předmětu: dějiny podle témat chronologicky (už seřazené v d7), jinak původní pořadí */
  const FIRST = { mz: ['p-mz', 'ht-maturita', 'dh-prehled'], pz: ['pz-prehled', 'pz-pisemna', 'pz-ustni', 'pz-test', 'kjj'], dpj: ['p-dpj', 'j-dejiny'] };

  /* tematický celek ze ŠVP → kapitoly učebnice (regulární výraz na název celku) */
  const MAP = {
    irsa: [[/Intonace hraných|Pamětné|kánonů|Syntéza/, ['s-intonace', 's-diktat']], [/stupnic|Pentatonika|Církevní|Celotónová|Bluesová|Modální a alterovaná/, ['s-akordy', 's-intonace']], [/Intervaly/, ['s-akordy', 's-intonace']], [/Kvintakordy|Septakordy|Tenze|akordické melodie/, ['s-akordy', 's-harmonie']], [/[Rr]ytm/, ['s-rytmus']], [/Modulace|Chromatika|Doškálné|Rozšířené akordické/, ['s-harmonie']], [/Jazzové melodie/, ['s-diktat', 's-rytmus']], [/Soudobá/, ['s-diktat']]],
    hn: [[/Základní hudební nauka/, ['ton', 'rytmus', 'posuvky']], [/Interval/, ['intervaly']], [/Stupnic/, ['stupnice']], [/Akordický systém/, ['akordy']], [/Italská/, ['prednes']], [/Akordické značky/, ['akordy', 'j-znacky']]],
    har: [[/Základní informace/, ['h-uvod']], [/Základní harmonické pojmy/, ['h-uvod', 'h-sazba']], [/Funkce v harmonii/, ['h-funkce', 'h-spoje']], [/Spojování kvintakordů/, ['h-sazba', 'h-spoje', 'h-obraty', 'h-vedlejsi']], [/Sekvence a závěry/, ['h-funkce', 'h-sekvence']], [/Dominantní, subdominantní/, ['h-d7']], [/Melodické tóny/, ['h-melodicke']], [/Nónové|Složitější akordy/, ['h-d7', 'h-alterace']], [/^Modulace/, ['h-modulace']], [/Úvod do chromatické|^Alterace/, ['h-alterace']], [/Pomocné funkce|Mimotonální akordy/, ['h-modulace']], [/Chromaticko-enharmonická/, ['h-sekvence']], [/Moderní modalita/, ['j-modalni']]],
    zh: [[/Akordické značky|Dvojznačky/, ['j-znacky']], [/Tenze|melodické moll/, ['j-stupnice']], [/Úprava akordu|Tóny v melodii|Aproach|voicings|Double lead|Klastry|Trojzvuky|Vícehlasé/, ['j-voicing']], [/Tonalita|Diatonika/, ['j-diatonika']], [/^Dominanta$|Substituce dominanty|Tritónová/, ['j-dominanta']], [/Mimotonální|#IVm7|Klamné|Postupné/, ['j-251']], [/Mollová subdominanta|Mollová tónika|Modální záměna|Reharmonizace/, ['j-vypujcky']], [/nedominantní/, ['j-blues']], [/Modální harmonie|Ne-funkční/, ['j-modalni']]],
    hf: [[/stavebné prvky|Drobné/, ['f-stavba']], [/Malé hudební/, ['f-pisnove']], [/Velké hudební/, ['f-velka']], [/Cykly|Suita|Rozsáhlé/, ['f-cykly']], [/Variac/, ['f-variace']], [/Sonátová/, ['f-sonata']], [/Rondo/, ['f-rondo']], [/XX\.|20\. století|Charakteristické|užité|Jevištní/, ['f-moderni']], [/populární a jazzové/, ['j-blues']], [/Lidský hlas/, ['f-vokalni']]],
    cp: [[/Vokální kontrapunkt|Kontrapunkt jako|Cantus firmus/, ['k-cf']], [/dvouhlasý|Dvojhlas ve vokálním|Přízvučnost/, ['k-11', 'k-21', 'k-syn']], [/Imitační|trojhlas|čtyř a pětihlas/, ['k-imitace']], [/Instrumentální kontrapunkt|Polyfonní|invence|triové|passacaglie|concerta/, ['f-polyfonie', 'k-fuga']], [/Fuga|fugy/, ['k-fuga']], [/Generální bas/, ['h-generalbas']]],
    nan: [[/akustiky/, ['ni-akustika']], [/Rozdělení/, ['ni-trideni', 'ni-atlas']], [/Bicí/, ['ni-bici']], [/Dechové/, ['ni-hranove', 'ni-jednoplatkove', 'ni-dvouplatkove', 'ni-natrubkove']], [/Strunné/, ['ni-smyccove', 'ni-drnkaci', 'ni-uderne']], [/těles/, ['ni-telesa', 'ni-partitura']]],
    sbz: [[/Lidov|Jednohlasý|Kánon/, ['s-intonace']]],
    dh: [[/Periodizace|pravěku/, ['dh-1']], [/Středověk|monodie|vícehlas/, ['dh-3']], [/renesance/, ['dh-5']], [/baroka/, ['dh-7']], [/klasicismu|vídeňská škola$/, ['dh-9']], [/romantismus/, ['dh-11']], [/Národní|České země|Opera a opereta/, ['dh-13']], [/syntéza|přelomu/, ['dh-15']], [/1\. poloviny|Expresionismus/, ['dh-17']], [/2\. polovin/, ['dh-19']]],
    dpj: [[/Afroamerická|Tradiční jazz/, ['dh-2']], [/big bandů/, ['dh-8']], [/ČSR do/, ['dh-6', 'dh-8']], [/40\. léta USA/, ['dh-10']], [/Československo 40/, ['dh-12', 'dh-14']], [/50\. léta USA/, ['dh-14']], [/ČSSR 1968/, ['dh-18']], [/po r\. 1959/, ['dh-12']], [/po r\. 1969/, ['dh-18', 'dh-20']], [/směry pop/, ['dh-16', 'dh-18', 'dh-20']]],
    aku: [[/hudební akustiky|fyzikální akustiky|fyziologické/, ['ni-akustika']], [/Hudební elektronika/, ['ni-elektro']]],
  };
  /* související kapitoly jiných předmětů (u předmětů bez vlastních kapitol) */
  const REL = { sbz: ['ni-hlas', 'ni-dech', 's-intonace', 'k-cf', 'f-vokalni'], aku: ['ni-akustika', 'ni-simulace', 'ni-elektro'], zzn: ['ni-akustika', 'ni-elektro'], zhm: ['ni-telesa'] };

  /* maturitní témata 2027 (pořadí podle školy) a předměty, ze kterých učivo je */
  const HT = [
    [1, 'Diatonická funkční harmonie dur a moll', 'E. Garner – Misty', ['zh']],
    [2, 'Dominantní akord, alterace, mimotonální dominanty a celá mimotonální dominantní jádra, tritónová substituce dur a moll', 'A. C. Jobim – The Girl from Ipanema', ['zh']],
    [3, 'Modální záměna, (re)harmonizace', 'C. Porter – Night and Day', ['zh']],
    [4, 'Dominantní septakordy s nedominantním rozvodem', 'A. C. Jobim – Dindi', ['zh']],
    [5, 'Blues vs. Parker Blues, Rhythm Changes, modulace', 'Ch. Parker – Blues for Alice', ['zh', 'har']],
    [6, 'Zmenšený akord a druhy rozvodů, zmenšené stupnice', 'J. Kern – All the Things You Are', ['zh', 'har']],
    [7, 'Coltrane Changes, úprava hlasů technikou „Drop“', 'J. Coltrane – Giant Steps', ['zh']],
    [8, 'Vokální kontrapunkt a jeho formy', 'G. P. da Palestrina – Missa Papae Marcelli (Agnus Dei)', ['cp']],
    [9, 'Instrumentální kontrapunkt a jeho formy', 'J. S. Bach – Fuga C dur', ['cp', 'hf']],
    [10, 'Stupnicový a intervalový systém', 'B. Smetana – Jiřinková polka', ['hn']],
    [11, 'Akordický systém, akordické značky a harmonické symboly', 'J. Ježek – Ezop a brabenec', ['hn', 'zh']],
    [12, 'Základní harmonické pojmy a pravidla', 'L. van Beethoven – Pro Elišku', ['har']],
    [13, 'Septakordy a nónové akordy (z hlediska harmonie)', 'L. Janáček – Zdenčiny variace', ['har']],
    [14, 'Chromatická harmonie', 'J. Ježek – Bugatti Step', ['har']],
    [15, 'Modulace', 'S. Joplin – The Entertainer', ['har']],
    [16, 'Malé a velké formy', 'A. Dvořák – Humoreska op. 101 č. 7', ['hf']],
    [17, 'Variace', 'W. A. Mozart – Sonáta A dur, 1. věta', ['hf']],
    [18, 'Rondo', 'R. Schumann – Arabeska', ['hf']],
    [19, 'Sonátová forma', 'J. Haydn – Sonáta D dur, 1. věta', ['hf']],
    [20, 'Cyklické formy', 'L. van Beethoven – Sonáta op. 13 „Patetická“, 2. věta', ['hf']],
  ];

  /* --- přeřazení kapitol --- */
  function apply() {
    PARTS.length = 0; S.forEach(s => PARTS.push(s));
    Chapters.forEach(c => { if (c.dil === undefined) { c.dil = c.part; c.k = c.subj || subj(c); } });
    S.forEach(s => {
      if (s.k === 'mz' || s.noOv || Chapters.some(c => c.id === 'p-' + s.k)) return;
      Chapters.push({ id: 'p-' + s.k, dil: 0, k: s.k, n: 0, title: 'Přehled předmětu', short: 'učivo po ročnících podle ŠVP, kapitoly, maturita', lead: '', quizzes: [], render: b => overview(s, b) });
    });
    if (!Chapters.some(c => c.id === 'p-mz')) Chapters.push({ id: 'p-mz', dil: 0, k: 'mz', n: 0, title: 'Maturita z odborných předmětů', short: 'zkoušky profilové části, co do nich patří, kde se připravit', lead: 'Zaměření Hudba: praktická zkouška z hlavního oboru a dvě ústní zkoušky, Hudební teorie a Dějiny hudby.', quizzes: [], render: maturita });
    const ord = c => { const f = FIRST[c.k] || ['p-' + c.k], i = f.indexOf(c.id); return i < 0 ? f.length : i; };
    const pos = new Map(Chapters.map((c, i) => [c, i]));
    Chapters.sort((a, b) => idx(a.k) - idx(b.k) || ord(a) - ord(b) || pos.get(a) - pos.get(b));
    const cnt = {};
    Chapters.forEach(c => { c.part = idx(c.k); c.n = c.id.startsWith('p-') ? '≡' : (cnt[c.k] = (cnt[c.k] || 0) + 1); });
    const dp = Chapters.find(c => c.id === 'dh-prehled'); if (dp) { dp.title = 'Maturita z dějin hudby'; dp.short = 'dvacet témat chronologicky, losování, časová osa, cvičení'; }
    const hm = Chapters.find(c => c.id === 'ht-maturita'); if (hm) { hm.short = 'dvacet témat, skladby k rozboru, kde je látka'; hm.render = htMaturita; hm.quizzes = ['ht-skladba', 'ht-kontrola', 'ht-pojmy', ...HT.map(([n]) => `ht${n}-qa`).filter((q, i) => HTV_(HT[i][0]))]; hm.short = 'dvacet témat s výkladem, rozbor skladeb, cvičení'; }
  }

  /* --- vykreslení --- */
  const chap = id => Chapters.find(c => c.id === id);
  const link = id => { const c = chap(id); return c ? `<a href="#/${id}">${c.title}</a>` : ''; };
  const subjLink = k => { const s = S[idx(k) - 1]; return `<a href="#/p-${k}">${s.title}</a>`; };
  const osnovy = s => (typeof SVP_OSNOVY === 'undefined' ? [] : SVP_OSNOVY.filter(o => o.nazev === s.svp));
  const ROC = ['', '1.', '2.', '3.', '4.', '5.', '6.'];
  const rocText = d => { const r = d.map((x, i) => x ? i + 1 : 0).filter(Boolean); return r.length ? (r.length > 1 ? `${r[0]}.–${r[r.length - 1]}.` : `${r[0]}.`) + ' ročník' : '–'; };
  const fmtCeleK = t => t.replace(/^§/, '');

  /* kapitoly k celku */
  function hits(k, name) { const L = (MAP[k] || []).filter(([re]) => re.test(name)).flatMap(([, ids]) => ids); return [...new Set(L)].filter(chap); }

  function rocBlock(s, o) {
    const wrap = h('div', { class: 'svproc' });
    o.rocniky.forEach(r => {
      const hod = o.dotace[r.r - 1];
      const box = h('section', { class: 'svpr' }, h('h3', {}, `${ROC[r.r]} ročník`, hod ? h('span', { class: 'mut' }, ` · ${hod} h týdně`) : null));
      let ul = h('ol', { class: 'svpc' });
      r.celky.forEach(([t, vys]) => {
        if (t.startsWith('§')) { if (ul.children.length) box.append(ul); box.append(h('div', { class: 'svpcast' }, fmtCeleK(t))); ul = h('ol', { class: 'svpc' }); return; } // část ročníku: nový číslovaný seznam
        const L = hits(s.k, t);
        const li = h('li', {}, h('b', {}, t || 'Výsledky vzdělávání'), L.length ? h('span', { class: 'svpk', html: ' → ' + L.map(link).join(', ') }) : null);
        if (vys.length) li.append(h('details', { class: 'svpd' }, h('summary', {}, 'Žák…'), h('ul', {}, ...vys.map(v => h('li', {}, v)))));
        ul.append(li);
      });
      box.append(ul);
      if (r.ucivo.length) box.append(h('details', { class: 'svpd svpu' }, h('summary', {}, `Učivo (${r.ucivo.length} bodů)`), h('ul', {}, ...r.ucivo.map(v => h('li', {}, v)))));
      wrap.append(box);
    });
    return wrap;
  }

  function overview(s, b) {
    const O = osnovy(s);
    const own = Chapters.filter(c => c.k === s.k && !c.id.startsWith('p-'));
    if (O.length) b.append(Sec('o', 'O předmětu', P_(O[0].cil),
      Tbl(['Zaměření', 'Ročník', 'Hodin týdně', 'Celkem'], O.map(o => [o.zam, rocText(o.dotace), o.dotace.filter(Boolean).join(' + '), o.hodin + ' h'])),
      O[0].charakter ? h('details', { class: 'svpd' }, h('summary', {}, 'Charakteristika učiva podle ŠVP'), P_(O[0].charakter)) : null));
    if (s.mz) {
      const T = s.mz === 'ht' ? HT.filter(t => t[3].includes(s.k)) : (typeof DH === 'undefined' ? [] : DH.filter(d => DH_K('dh-' + d.n) === s.k));
      b.append(Sec('maturita', 'Maturita', P_(`Učivo předmětu patří k maturitní zkoušce <b>${MZ_NAME[s.mz]}</b> (${s.mz === 'ht' ? link('ht-maturita') : link('dh-prehled')}).` + (T.length ? ' Témata 2027, ve kterých se uplatní:' : '')),
        T.length ? h('ul', {}, ...(s.mz === 'ht' ? T.map(t => h('li', { html: `<b>${t[0]}.</b> ${t[1]} <span class="mut">– ${t[2]}</span>` })) : T.map(d => h('li', { html: `<b>${d.n}.</b> <a href="#/dh-${d.n}">${d.t}</a> <span class="mut">– ${d.s}</span>` })))) : null));
    }
    if (O.length) {
      const sec = Sec('rocniky', 'Učivo po ročnících', P_('Tematické celky v pořadí, v jakém je uvádí ŠVP. U celku je odkaz na kapitolu učebnice, kde látku najdeš; pod „Žák…“ jsou výsledky vzdělávání, které škola požaduje.'));
      const body = h('div');
      const show = i => { body.innerHTML = ''; body.append(rocBlock(s, O[i])); if (tabs) $$('.chip', tabs).forEach((x, j) => x.classList.toggle('on', j === i)); };
      const def = Math.max(0, O.findIndex(o => /Hra na nástroj/.test(o.zam)));
      const tabs = O.length > 1 ? h('div', { class: 'wctl' }, h('span', { class: 'mut' }, 'Zaměření:'), ...O.map((o, i) => h('button', { class: 'chip', type: 'button', onclick: () => { store.set('svp-zam', o.zam); show(i); } }, o.zam))) : null;
      if (tabs) sec.append(tabs);
      sec.append(body); b.append(sec);
      const saved = O.findIndex(o => o.zam === store.get('svp-zam', '')); show(saved >= 0 ? saved : def);
    } else b.append(Box('pozor', '<p>Osnova předmětu se z dokumentu ŠVP nenačetla.</p>'));
    if (own.length) {
      const used = new Set((MAP[s.k] || []).flatMap(x => x[1]));
      b.append(Sec('kapitoly', 'Kapitoly v učebnici', h('div', { class: 'hgrid' }, ...own.map(c => card(c, used.has(c.id) ? '' : 'rozšíření nad ŠVP')))));
    } else {
      b.append(Sec('kapitoly', 'Kapitoly v učebnici', Box('tip', '<p>Předmět zatím nemá vlastní kapitoly. Přehled učiva výše je podle ŠVP, výklad a cvičení se připravují.</p>'),
        REL[s.k] ? h('div', {}, P_('Související kapitoly z jiných předmětů:'), h('div', { class: 'hgrid' }, ...REL[s.k].filter(chap).map(id => card(chap(id), S[chap(id).part - 1].title)))) : null));
    }
    b.append(P_(`<span class="mut">Zdroj: Školní vzdělávací program Hudba (82-44-M/01, 82-44-P/01), Konzervatoř a VOŠ Jaroslava Ježka, verze 2022, kap. 7.6 Společný odborný základ. Text osnovy je převzatý z PDF a může obsahovat drobné chyby v zalomení; platí původní dokument a pokyny vyučujícího.</span>`));
  }

  function card(c, note) {
    const qs = c.quizzes || [], m = qs.filter(id => Stats.mastered(id)).length;
    return h('a', { class: 'hcard', href: '#/' + c.id }, h('span', { class: 'hn' }, c.n), h('b', {}, c.title), h('span', { class: 'hs' }, (note ? note + ' · ' : '') + (c.short || '')),
      qs.length ? h('span', { class: 'hbar' }, h('i', { style: `width:${100 * m / qs.length}%` })) : null);
  }

  /* --- Maturita: přehled --- */
  function maturita(b) {
    b.append(Sec('zkousky', 'Zkoušky profilové části', P_('Podle ŠVP Hudba (kap. 3.6.2) skládá žák zaměření Hudba tyto povinné zkoušky profilové části:'),
      Tbl(['Zkouška', 'Forma', 'Co zahrnuje'], [
        ['<b>Výkon z hlavního oboru</b>', 'praktická, 15 minut před komisí', 'přednes repertoáru podle zaměření (skladba, dirigování nebo hra na nástroj), dramaturgie je volná; hodnotí se technická úroveň, zvuková představivost, výrazové prostředky pro daný styl, přesvědčivost a osobitost, soustředění'],
        [`<b><a href="#/ht-maturita">Hudební teorie</a></b>`, 'ústní před komisí', 'učivo předmětů ' + ['hn', 'har', 'zh', 'cp', 'hf'].map(subjLink).join(', ') + '; ke každému tématu skladba k rozboru'],
        [`<b><a href="#/dh-prehled">Dějiny hudby</a></b>`, 'ústní před komisí', 'učivo předmětů ' + ['dh', 'dpj'].map(subjLink).join(' a ')],
        ['Český jazyk a literatura, Anglický jazyk', 'písemná práce a ústní zkouška', 'jen pokud si je žák zvolil ve společné části (tam je didaktický test)'],
      ])));
    const card2 = (id, t, x) => h('a', { class: 'hcard', href: '#/' + id }, h('b', {}, t), h('span', { class: 'hs' }, x));
    b.append(Sec('priprava', 'Příprava', h('div', { class: 'hgrid' },
      card2('ht-maturita', 'Hudební teorie – 20 témat', 'ke každému tématu skladba, předmět a kapitoly s látkou'),
      card2('dh-prehled', 'Dějiny hudby – 20 témat', 'chronologicky, losování s měřením času, časová osa, cvičení'),
      card2('testy', 'Testy', 'sestav si zkoušku z libovolných kapitol a pošli ji spolužákům'))));
    b.append(Sec('predmety', 'Co do které zkoušky patří', Tbl(['Předmět', 'Ročník (hra na nástroj)', 'Zkouška'], S.filter(s => s.svp).map(s => {
      const o = osnovy(s), v = o.find(x => /Hra na nástroj/.test(x.zam)) || o[0];
      return [subjLink(s.k), v ? rocText(v.dotace) : '–', s.mz ? MZ_NAME[s.mz] : '<span class="mut">–</span>'];
    }))));
    b.append(Box('pozor', `<p>Seznamy témat jsou podle zveřejněných dokumentů školy pro rok 2027: <a href="${D7.SRC_HT}" target="_blank" rel="noopener">Hudební teorie</a>, <a href="${D7.SRC_DH}" target="_blank" rel="noopener">Dějiny hudby</a>. Délku přípravy a průběh zkoušky si ověř u školy, platí její aktuální pokyny.</p>`));
  }

  /* --- Maturita z hudební teorie: témata s podrobnostmi --- */
  const HT_KDE = {
    1: ['j-diatonika', 'j-znacky', 'j-stupnice'], 2: ['j-dominanta', 'j-251', 'j-stupnice'], 3: ['j-vypujcky', 'j-voicing'], 4: ['j-blues'], 5: ['j-blues', 'h-modulace'],
    6: ['j-251', 'h-alterace', 'j-stupnice'], 7: ['j-voicing', 'j-251', 'dh-12'], 8: ['k-cf', 'k-11', 'k-21', 'k-imitace', 'dh-5'], 9: ['k-fuga', 'f-polyfonie', 'dh-7'], 10: ['stupnice', 'intervaly'],
    11: ['akordy', 'j-znacky', 'h-uvod'], 12: ['h-uvod', 'h-sazba', 'h-funkce', 'h-spoje', 'h-obraty'], 13: ['h-d7', 'h-alterace'], 14: ['h-alterace', 'h-sekvence'], 15: ['h-modulace', 'h-sekvence'],
    16: ['f-stavba', 'f-pisnove', 'f-velka'], 17: ['f-variace'], 18: ['f-rondo'], 19: ['f-sonata'], 20: ['f-cykly'],
  };
  /* výklad k tématu z js/ht-vyklad.js */
  const HTV_ = n => (typeof HTV === 'undefined' ? null : HTV[n]);
  function vyklad(n) {
    const v = HTV_(n); if (!v) return [];
    return [
      h('h4', { class: 'htv' }, 'Co říct'), h('ol', { class: 'htco' }, ...v.co.map(x => h('li', { html: x }))),
      v.pojmy && v.pojmy.length ? h('details', { class: 'svpd' }, h('summary', {}, `Pojmy (${v.pojmy.length})`), Tbl(['Pojem', 'Význam'], v.pojmy.map(([a, c]) => [`<b>${a}</b>`, c]))) : null,
      h('h4', { class: 'htv' }, 'Rozbor skladby'), h('div', { class: 'htsk', html: v.skladba }),
      v.qa && v.qa.length ? h('details', { class: 'svpd' }, h('summary', {}, `Kontrolní otázky (${v.qa.length})`), Ex(JX.qa(`ht${n}-qa`, `Téma ${n} – otázky`, v.qa))) : null,
    ];
  }
  const qSkladba = () => ({ id: 'ht-skladba', title: 'Skladba a téma', gen: () => { const [n, t, sk] = pick(HT); return { html: `Ke kterému tématu patří skladba <b>${sk}</b>?`, choices: makeChoices(t, HT.map(x => x[1]), 4), answer: t, explain: `Téma ${n}: ${t}` }; } });
  const qPojem = () => { const P = HT.flatMap(([n, t]) => ((HTV_(n) || {}).pojmy || []).map(p => [p[0], p[1], n, t])); return { id: 'ht-pojmy', title: 'Pojem a význam', gen: () => { const [a, c, n] = pick(P); return { html: `Co znamená <b>${a}</b>?`, choices: makeChoices(c, P.map(x => x[1]), 4), answer: c, explain: `${a}: ${c} (téma ${n})` }; } }; };
  function htMaturita(b) {
    b.append(Box('pozor', '<p>Výklad je vlastní shrnutí podle běžných učebnic harmonie a jazzové harmonie, ne školní materiál. Rozbory skladeb uvádějí obecně známé údaje a návod, na co se v notách dívat; akordy jazzových standardů se v různých vydáních liší. Platí noty a výklad tvého učitele.</p>'));
    b.append(Sec('mapa', 'Dvacet témat', P_(`Podle seznamu <a href="${D7.SRC_HT}" target="_blank" rel="noopener">Maturitní témata – Hudební teorie 2027</a>. Podle ŠVP zahrnují učivo předmětů ${['hn', 'har', 'zh', 'cp', 'hf'].map(subjLink).join(', ')}. Skladba u tématu je k rozboru: obstarej si noty, v učebnici je jen látka.`),
      Tbl(['Č.', 'Téma', 'Skladba', 'Předmět'], HT.map(([n, t, sk, k]) => [n, `<a href="#/ht-maturita/t${n}">${t}</a>`, sk, k.map(x => `<a href="#/p-${x}">${S[idx(x) - 1].n}</a>`).join(', ')]))));
    const sec = Sec('temata', 'Témata podrobně');
    HT.forEach(([n, t, sk, k]) => {
      const L = (HT_KDE[n] || []).filter(chap);
      sec.append(h('section', { class: 'svpr', id: 't' + n }, h('h3', {}, `${n}. ${t}`),
        h('p', { html: `<b>Skladba k rozboru:</b> ${sk}` }),
        h('p', { html: `<b>Předmět:</b> ${k.map(subjLink).join(', ')}` }),
        L.length ? h('p', { html: `<b>Látka v učebnici:</b> ${L.map(link).join(', ')}` }) : null,
        ...vyklad(n)));
    });
    b.append(sec);
    b.append(Sec('cviceni', 'Cvičení ze všech témat', Ex(qSkladba()), Ex(JX.qa('ht-kontrola', 'Kontrolní otázky ze všech témat', HT.flatMap(([n]) => (HTV[n] || {}).qa || []))), Ex(qPojem())));
    b.append(Sec('priprava', 'Jak rozebírat skladbu', h('ol', {}, ...['tónina, takt, tempo, obsazení a sloh; zařazení do dějin,', 'forma: díly, periody, předvětí a závětí, kadence,', 'melodika a motivy: čím začíná, jak se obměňuje,', 'harmonie: funkce nebo stupně, mimotonální dominanty, modulace, zvláštní akordy,', 'sazba a rytmus: homofonie, imitace, vrstvy, groove,', 'souvislost s tématem: ukázat v notách přesně to, o čem se mluví.'].map(x => h('li', {}, x)))));
  }

  return { S, apply, idx, HT, subjLink };
})();
PRED.apply();
