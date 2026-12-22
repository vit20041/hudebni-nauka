/* Aplikace: navigace, kapitoly, laboratoř, pokrok, nastavení */
'use strict';
const Chapters = [];
const PARTS = [
  { n: 'I', title: 'Hudební nauka', sub: 'základy' },
  { n: 'II', title: 'Harmonie', sub: 'funkční harmonie, čtyřhlas' },
  { n: 'III', title: 'Hudební formy', sub: 'stavba, písňové formy, sonáta, fuga, cykly' },
  { n: 'IV', title: 'Jazz a populární hudba', sub: 'podle osnov KJJ: žánrová harmonie, improvizace, dějiny' },
  { n: 'V', title: 'Intonace, rytmus a sluch', sub: 'diktáty, paměť, zpěv z listu podle osnov KJJ' },
  { n: 'VI', title: 'Kontrapunkt', sub: 'vokální a instrumentální' },
  { n: 'VII', title: 'Dějiny hudby', sub: 'maturitní témata KJJ: artificiální hudba, jazz a populární hudba' },
  { n: 'VIII', title: 'Nauka o nástrojích', sub: 'stavba, rozsahy, transpozice, instrumentace podle osnov KJJ' },
];

/* stavební kameny textu kapitol */
const Sec = (id, title, ...kids) => h('section', { class: 'sec', id }, h('h2', {}, title), ...kids);
const P_ = html => h('p', { html });
const Box = (cls, html) => h('div', { class: 'box ' + cls, html });
const Fig = (node, cap) => h('figure', { class: 'fig' }, node, cap ? h('figcaption', { html: cap }) : null);
const Tbl = (head, rows, cls = '') => h('div', { class: 'tblw' }, h('table', { class: 'tbl ' + cls },
  h('thead', {}, h('tr', {}, ...head.map(x => h('th', { html: x })))),
  h('tbody', {}, ...rows.map(r => h('tr', {}, ...r.map(x => h('td', { html: String(x) })))))));
const Ex = (def) => { const w = h('div', { class: 'exwrap' }); Quiz.mount(w, def); return w; };
const PlayBtn = (label, fn, cls = '') => h('button', { class: 'btn sm ' + cls, onclick: e => { const b = e.currentTarget; Snd.when(() => fn(e), b); } }, '▶ ' + label);

const App = (() => {
  const main = $('#main');
  const nav = $('#nav');

  /* obsah: hledání nahoře, předměty jako rozbalovací seznam (otevřený je jeden), nástroje dole */
  const TOOLS = [['sluch', '♪', 'Sluch', 'Sluchová výchova'], ['lab', '⌨', 'Laboratoř', 'Laboratoř – co hraju?'], ['3d', '◈', '3D', '3D simulace'], ['testy', '✎', 'Testy', 'Testy – sestavte si vlastní'], ['pokrok', '✓', 'Pokrok', 'Můj pokrok'], ['nastaveni', '⚙', 'Nastavení', 'Vstupy a nastavení']];
  const plain = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const curId = () => location.hash.replace(/^#\/?/, '').split('/')[0] || '';
  let navBody = null, navQ = null, openPart = 0; // openPart: 1… = otevřený díl, 0 = vše sbalené
  function buildNav() {
    if (!navBody) {
      navQ = h('input', { type: 'search', class: 'nsearch', placeholder: 'Hledat kapitolu', 'aria-label': 'Hledat kapitolu', autocomplete: 'off' });
      navQ.addEventListener('input', () => { fillNav(); navBody.scrollTop = 0; });
      navQ.addEventListener('keydown', e => {
        if (e.key === 'Enter') { // Enter otevře první nález (a nespustí tlačítko cvičení)
          e.preventDefault(); e.stopPropagation();
          const a = navQ.value.trim() && navBody.querySelector('.nlist a'); if (a) { navQ.blur(); a.click(); }
        } else if (e.key === 'Escape' && navQ.value) { e.preventDefault(); e.stopPropagation(); navQ.value = ''; fillNav(); }
      });
      navBody = h('div', { class: 'nscroll' });
      nav.addEventListener('click', e => { const a = e.target.closest('a'); if (a) { navQ.value = ''; document.body.classList.remove('navopen'); if (a.hash === location.hash) syncNav(); } });
      nav.append(h('div', { class: 'nhead' }, h('a', { href: '#/', class: 'nhome', title: 'Úvodní stránka', 'aria-label': 'Úvodní stránka' }, '⌂'), navQ), navBody,
        h('div', { class: 'nfoot' }, ...TOOLS.map(([id, ic, t, full]) => h('a', { href: '#/' + id, 'data-id': id, title: full }, h('span', { 'aria-hidden': 'true' }, ic), t))));
    }
    fillNav();
  }
  function navItem(c) {
    const qs = c.quizzes || [], m = qs.filter(id => Stats.mastered(id)).length;
    return h('li', {}, h('a', { href: '#/' + c.id, 'data-id': c.id }, h('span', { class: 'nn' }, c.n), h('span', { class: 'nt' }, c.title),
      m ? h('span', { class: 'np' + (m === qs.length ? ' full' : ''), title: `zvládnuto ${m} z ${qs.length} cvičení` }, m === qs.length ? '✓' : `${m}/${qs.length}`) : null));
  }
  function fillNav() {
    const st = navBody.scrollTop, words = plain(navQ.value).split(/\s+/).filter(Boolean).map(w => w.length > 4 ? w.replace(/[aeiouy]+$/, '') : w); // bez koncovky: sonáta najde i sonátovou formu
    navBody.innerHTML = '';
    if (words.length) {
      PARTS.forEach((pt, pi) => {
        const hit = Chapters.filter(c => c.part === pi + 1 && words.every(w => plain(`${c.title} ${c.short || ''}`).includes(w)));
        if (hit.length) navBody.append(h('div', { class: 'ngroup' }, `${pt.n} · ${pt.title}`), h('ol', { class: 'nlist' }, ...hit.map(navItem)));
      });
      if (!navBody.children.length) navBody.append(h('p', { class: 'nnone' }, 'Nic nenalezeno.'));
    } else PARTS.forEach((pt, pi) => {
      const list = Chapters.filter(c => c.part === pi + 1); if (!list.length && !pt.soon) return;
      const on = openPart === pi + 1, id = 'npart' + (pi + 1);
      const ol = h('ol', { class: 'nlist', id, hidden: !on }, ...(on ? [...list.map(navItem), ...(pt.soon || []).map(t => h('li', {}, h('span', { class: 'soon', title: 'připravuje se' }, t)))] : []));
      navBody.append(h('button', {
        type: 'button', class: 'npart' + (list.some(c => c.id === curId()) ? ' cur' : ''), title: pt.sub, 'aria-expanded': String(on), 'aria-controls': id,
        onclick: () => {
          openPart = on ? 0 : pi + 1; fillNav();
          const b = navBody.querySelector(`[aria-controls="${id}"]`); b.focus({ preventScroll: true });
          if (openPart) showIn(b, true);
        },
      }, h('span', { class: 'nr' }, pt.n), h('span', { class: 'nt' }, pt.title), h('span', { class: 'ncount', title: 'počet kapitol' }, list.length || '')), ol);
    });
    navBody.scrollTop = st;
    mark();
  }
  /* posune jen obsah menu, ne stránku */
  function showIn(el, top) {
    const a = el.getBoundingClientRect(), b = navBody.getBoundingClientRect();
    if (top) navBody.scrollTop += a.top - b.top - 4;
    else if (a.top < b.top || a.bottom > b.bottom) navBody.scrollTop += a.top - b.top - b.height / 3;
  }
  function mark() {
    const id = curId();
    $$('#nav a').forEach(a => { const on = (a.dataset.id || '') === id; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  }
  /* po přechodu na kapitolu otevře její díl a ukáže ji */
  function syncNav() {
    const c = Chapters.find(x => x.id === curId());
    if (c) openPart = c.part;
    fillNav();
    const a = navBody.querySelector('a.on'); if (a) showIn(a);
  }

  function route() {
    const [id, anchor] = location.hash.replace(/^#\/?/, '').split('/');
    main.innerHTML = '';
    if (typeof FG !== 'undefined') FG.stop(); else Snd.stopAll();
    document.body.classList.remove('navopen');
    document.body.classList.toggle('solo', id === 'cviceni');
    if (id === 'cviceni') { renderSolo(anchor); syncNav(); return; }
    const c = Chapters.find(x => x.id === id);
    if (c) { store.set('last', c.id); renderChapter(c); }
    else if (id === '3d') T3.render(main, anchor);
    else if (id === 'lab') renderLab();
    else if (id === 'pokrok') renderProgress();
    else if (id === 'nastaveni') renderSettings();
    else if (id === 'sluch') renderEar();
    else if (id === 'testy') Testy.render(main, anchor);
    else if (id === 'navstevy') Navstevy.render(main);
    else if (id === 'novinky') Novinky.render(main);
    else if (id === 'pripominky') Tester.renderMine(main);
    else if (id === 'sprava') Tester.renderAdmin(main);
    else renderHome();
    syncNav();
    if (anchor && id !== 'testy' && id !== '3d') { const t = document.getElementById(anchor); if (t) { t.scrollIntoView(); let mv = false; ["wheel", "touchstart", "keydown", "pointerdown"].forEach(n => addEventListener(n, () => { mv = true; }, { once: true, passive: true })); [350, 1000].forEach(ms => setTimeout(() => { if (!mv && t.isConnected) t.scrollIntoView(); }, ms)); } }
    else main.scrollTop = 0, window.scrollTo(0, 0);
  }

  /* obsah kapitoly zvýrazní oddíl, který je právě na obrazovce */
  function spy(toc, secs) {
    const L = [...toc.children], io = new IntersectionObserver(() => {
      if (!toc.isConnected) { io.disconnect(); return; }
      let k = 0; secs.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .35) k = i; });
      L.forEach((a, i) => a.classList.toggle('on', i === k));
    }, { rootMargin: '-34% 0px -65% 0px' });
    secs.forEach(s => io.observe(s));
  }
  function renderChapter(c) {
    const idx = Chapters.indexOf(c);
    const art = h('article', { class: 'chap' });
    const ov = c.id.startsWith('p-') && c.id !== 'p-mz'; // přehled předmětu: nadpisem je název předmětu
    art.append(h('header', { class: 'chead' }, h('div', { class: 'kick' }, ov ? 'Přehled předmětu' : c.id === 'p-mz' ? PARTS[c.part - 1].title : `${PARTS[c.part - 1].title} · kapitola ${c.n}`), h('h1', {}, ov ? PARTS[c.part - 1].title : c.title), c.lead ? h('p', { class: 'lead', html: c.lead }) : null));
    const body = h('div', { class: 'cbody' });
    art.append(body);
    c.render(body);
    if (c.dil === 2 || c.dil === 5) convFn(art);
    // obsah kapitoly
    const secs = $$('section.sec', body);
    if (secs.length > 2) {
      const toc = h('nav', { class: 'ctoc', 'aria-label': 'Obsah kapitoly' }, ...secs.map(s => h('a', { href: `#/${c.id}/${s.id}`, onclick: e => { e.preventDefault(); s.scrollIntoView({ behavior: 'smooth' }); } }, s.querySelector('h2').textContent)));
      art.insertBefore(toc, body); spy(toc, secs);
    }
    const pn = h('nav', { class: 'pn' });
    if (idx > 0) pn.append(h('a', { href: '#/' + Chapters[idx - 1].id, class: 'prev' }, h('small', {}, 'předchozí'), Chapters[idx - 1].title));
    if (idx < Chapters.length - 1) pn.append(h('a', { href: '#/' + Chapters[idx + 1].id, class: 'next' }, h('small', {}, 'další'), Chapters[idx + 1].title));
    art.append(pn);
    main.append(art);
  }

  /* funkční značky v pevném textu podle Nastavení; .rie (výklad obou značení) zůstává beze změny */
  function convFn(root) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [];
    while (w.nextNode()) list.push(w.currentNode);
    list.forEach(n => { if (n.parentElement.closest('svg, .rie')) return; const t = H.txt(n.data); if (t !== n.data) n.data = t; });
  }
  /* přeškrtnuté funkce v HTML: písmeno + U+0338 → <span class="dsl"> */
  function strike(root) {
    const list = [];
    if (root.nodeType === 3) list.push(root);
    else { const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); while (w.nextNode()) list.push(w.currentNode); }
    list.forEach(n => {
      if (!n.parentElement || !/[A-Z]̸/.test(n.data) || n.parentElement.closest('svg, option, textarea')) return;
      n.replaceWith(...n.data.split(/((?:[A-Z]̸)+)/).filter(Boolean).map(p => p[1] === '̸' ? h('span', { class: 'dsl' }, p.replace(/̸/g, '')) : p));
    });
  }
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(strike))).observe(main, { childList: true, subtree: true });

  /* samostatné cvičení bez menu (#/cviceni/<id>), odkaz pro sdílení */
  function renderSolo(qid) {
    const c = Chapters.find(x => (x.quizzes || []).includes(qid));
    if (c && !ALL_QUIZZES[qid]) c.render(h('div'));
    const def = ALL_QUIZZES[qid];
    const art = h('article', { class: 'chap' });
    if (!def) { art.append(h('p', {}, 'Cvičení nebylo nalezeno. Zkontrolujte odkaz.')); main.append(art); return; }
    art.append(h('header', { class: 'chead' }, h('div', { class: 'kick' }, c ? c.title : 'Cvičení'),
      h('p', { class: 'lead' }, 'Ke cvičení se zpěvem potřebujete mikrofon. Nejlépe funguje se sluchátky, aby mikrofon nezachytil zvuk z reproduktoru.')));
    Quiz.mount(art, def);
    scrollTo(0, 0);
    main.append(art);
  }

  /* skupiny předmětů na úvodní stránce: [nadpis, klíče předmětů, barva hřbetu] */
  const HGR = [['Zkoušky', ['mz', 'pz'], 'var(--accent)'], ['Teorie a sluch', ['irsa', 'hn', 'har', 'zh', 'hf', 'cp'], 'var(--brand)'], ['Nástroje, zvuk a management', ['nan', 'aku', 'zzn', 'zhm'], 'var(--brass)'], ['Dějiny', ['dh', 'dpj'], 'var(--good)']];
  const kapitol = n => `${n} ${n === 1 ? 'kapitola' : n > 1 && n < 5 ? 'kapitoly' : 'kapitol'}`;
  const done = qs => qs.filter(id => Stats.mastered(id)).length;
  /* klaviatura v záhlaví: co se zahraje, to se zapíše a pojmenuje */
  function heroPiano() {
    const nm = h('div', { class: 'heron', 'aria-live': 'polite' }), sw = h('div', { class: 'heros' }), pw = h('div', { class: 'herop' });
    const small = matchMedia('(max-width: 640px)').matches, pi = Piano.create(pw, { from: 60, to: small ? 72 : 84, h: small ? 130 : 96 });
    const show = ms => {
      const l = [...new Set(ms)].sort((a, b) => a - b); if (!l.length && show.any) return; // poslední souzvuk zůstane zapsaný
      show.any = !!l.length; const ps = l.map(m => T.spellMidi(m)), id = l.length ? T.identify(l) : null;
      sw.innerHTML = ''; sw.append(Staff.draw({ staves: [{ clef: 'g' }], items: ps.length ? [{ t: 'n', d: 'w', ps }] : [], minWidth: 170, fit: true }));
      nm.innerHTML = ''; nm.append(h('b', {}, id ? id.text : 'Zahrajte tón nebo akord'), h('span', {}, id ? (id.sub || ps.map(p => T.name(p)).join(' · ')) : 'Stránka ho zapíše a pojmenuje.'));
    };
    show([]);
    const el = h('div', { class: 'herokb' }, h('div', { class: 'heroout' }, sw, nm), pw), off = Bus.on('held', show);
    const obs = new MutationObserver(() => { if (!el.isConnected) { off(); pi.destroy(); obs.disconnect(); } }); obs.observe(main, { childList: true });
    return el;
  }
  function subject(pt, pi, col) {
    const list = Chapters.filter(c => c.part === pi + 1), ov = list.find(c => c.id === 'p-' + pt.k), rest = list.filter(c => c !== ov);
    const qs = [...new Set(list.flatMap(c => c.quizzes || []))], m = done(qs);
    const d = h('details', { class: 'subj', style: `--g:${col}` },
      h('summary', {}, h('span', { class: 'sab' }, pt.n), h('span', { class: 'stt' }, h('b', {}, pt.title), h('span', { class: 'hs' }, pt.sub || '')),
        h('span', { class: 'sct' }, kapitol(list.length), m ? h('span', {}, `zvládnuto ${m} z ${qs.length} cvičení`) : null),
        m ? h('span', { class: 'hbar' }, h('i', { style: `width:${100 * m / qs.length}%` })) : null));
    const ul = h('ol', { class: 'schap' }, ...(ov ? [ov] : []).concat(rest).map(c => {
      const q = c.quizzes || [], k = done(q);
      return h('li', {}, h('a', { href: '#/' + c.id }, h('span', { class: 'nn' }, c === ov ? '•' : c.n), h('span', {}, h('b', {}, c === ov ? 'Přehled předmětu' : c.title), c.short && c !== ov ? h('span', { class: 'hs' }, c.short) : null), k ? h('span', { class: 'np' + (k === q.length ? ' full' : '') }, k === q.length ? '✓' : `${k}/${q.length}`) : null));
    }));
    d.append(ul); if (pt.soon) d.append(h('p', { class: 'mut ssoon' }, 'Připravuji: ' + pt.soon.join(' · ') + '.'));
    return d;
  }
  function renderHome() {
    const art = h('article', { class: 'chap home' });
    const last = Chapters.find(c => c.id === store.get('last', null)), first = Chapters.find(c => c.id === 'ton');
    const go = last || first;
    art.append(h('header', { class: 'chead hero' }, h('div', { class: 'herot' }, h('h1', {}, 'Hudební nauka a harmonie'),
      h('p', { class: 'lead' }, 'Interaktivní učebnice pro konzervatoř: výklad s ukázkami, cvičení na klaviatuře, do not i hlasem, simulace nástrojů a příprava na maturitu.'),
      h('div', { class: 'heroa' }, go ? h('a', { class: 'btn primary', href: '#/' + go.id }, last ? 'Pokračovat: ' + (last.id.startsWith('p-') ? PARTS[last.part - 1].title : last.title) : 'Začít první kapitolou') : null, h('a', { class: 'btn', href: '#/3d' }, '3D simulace'))), heroPiano()));
    const tool = (ic, t, s, o) => h(o.href ? 'a' : 'button', { class: 'tool' + (o.cls || ''), ...(o.href ? { href: o.href } : { type: 'button', onclick: o.go }) }, h('span', { class: 'tic', 'aria-hidden': 'true' }, ic), h('span', {}, h('b', {}, t), h('span', { class: 'hs' }, s)));
    art.append(h('div', { class: 'tools' },
      tool('✎', 'Testy', 'Sestavte si test z kapitol i vlastních otázek a pošlete ho odkazem.', { href: '#/testy' }),
      tool('♪', 'Sluch', 'Intervaly, akordy, diktáty a intonace na jednom místě.', { href: '#/sluch' }),
      tool('?', 'Asistent', 'Provede vás stránkou, sestaví plán cvičení a najde, co hledáte.', { go: () => Asistent.open(), cls: ' homeas' }),
      tool('★', 'Novinky', `Co se na stránce změnilo. Poslední úprava ${Novinky.posledni()}.`, { href: '#/novinky' })));
    const left = new Set(PARTS.map(p => p.k));
    const group = (t, keys, col) => {
      const g = h('div', { class: 'subjs' }); keys.forEach(k => { const pi = PARTS.findIndex(p => p.k === k); if (pi >= 0) { left.delete(k); g.append(subject(PARTS[pi], pi, col)); } });
      if (g.children.length) art.append(h('h2', { class: 'hh' }, t), g);
    };
    HGR.forEach(x => group(...x)); if (left.size) group('Ostatní', [...left], 'var(--mut)');
    art.append(h('div', { class: 'hint2' },
      h('h3', {}, 'Jak hrát'),
      h('ul', {},
        h('li', { html: '<b>Myš / dotyk</b> – klaviatura se objeví u každého cvičení, které ji používá; volná hra je v <a href="#/lab">Laboratoři</a>.' }),
        h('li', { html: '<b>Klávesnice počítače</b> – řada <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> <kbd>F</kbd> <kbd>G</kbd> <kbd>H</kbd> <kbd>J</kbd> <kbd>K</kbd> jsou bílé klávesy od c¹, <kbd>W</kbd> <kbd>E</kbd> <kbd>T</kbd> <kbd>Z</kbd> <kbd>U</kbd> černé; <kbd>Q</kbd>/<kbd>X</kbd> posune o oktávu.' }),
        h('li', { html: '<b>MIDI klávesy</b> – zapněte v <a href="#/nastaveni">Nastavení</a> (Chrome nebo Edge).' }),
        h('li', { html: '<b>Mikrofon</b> – u cvičení se zpěvem; stránka rozpozná výšku jednoho zpívaného tónu.' }))));
    const nv = Navstevy.link(); if (nv) art.append(nv);
    main.append(art);
  }

  /* --- laboratoř: volná hra s rozpoznáním intervalu / akordu --- */
  function renderLab() {
    const art = h('article', { class: 'chap labpage' });
    art.append(h('header', { class: 'chead' }, h('div', { class: 'kick' }, 'Nástroje'), h('h1', {}, 'Laboratoř – co hraju?'),
      h('p', { class: 'lead', html: 'Hrajte na klaviaturu, MIDI klávesy nebo klávesnici počítače. Držené tóny se zapíší do osnovy a stránka pojmenuje interval nebo akord včetně obratu. Pravopis tónů je u akordů zjednodušený (enharmonicky může vyjít jinak, než by se psalo v tónině).' })));
    const out = h('div', { class: 'labout' }, h('div', { class: 'lname' }, 'Zahrajte tón nebo souzvuk'), h('div', { class: 'lsub' }, ' '));
    const sw = h('div', { class: 'qstaff lab' });
    const pw = h('div', { class: 'qpiano big' });
    let latch = store.get('latch', false), latched = [];
    const latchBox = h('label', { class: 'chk' }, h('input', { type: 'checkbox', checked: latch, onchange: e => { latch = e.target.checked; store.set('latch', latch); latched = []; show([...Held]); } }), 'Podržet tóny po puštění');
    const clearB = h('button', { class: 'btn ghost sm', onclick: () => { latched = []; show([]); } }, 'Vymazat');
    art.append(h('div', { class: 'labgrid' }, h('div', {}, out, sw), h('div', { class: 'labctl' }, latchBox, clearB)), pw);
    main.append(art);
    const pi = Piano.create(pw, { from: 36, to: 96, h: 120 });
    function show(ms) {
      const list = [...new Set(ms)].sort((a, b) => a - b);
      sw.innerHTML = '';
      const ps = list.map(m => T.spellMidi(m));
      const tr = ps.filter(p => T.midi(p) >= 60), bs = ps.filter(p => T.midi(p) < 60);
      const items = [];
      if (ps.length) items.push({ t: 'n', d: 'w', ps: [...tr.map(p => ({ ...p, st: 0 })), ...bs.map(p => ({ ...p, st: 1 }))] });
      sw.append(Staff.draw({ staves: [{ clef: 'g' }, { clef: 'f' }], items, minWidth: 220, fit: true }));
      const id = T.identify(list);
      out.querySelector('.lname').textContent = id ? id.text : 'Zahrajte tón nebo souzvuk';
      out.querySelector('.lsub').textContent = id ? (id.sub || (list.length ? list.map(m => T.name(T.spellMidi(m))).join(' · ') : ' ')) : ' ';
    }
    show([]);
    const off1 = Bus.on('on', ({ m }) => { if (latch) { if (latched.includes(m)) latched = latched.filter(x => x !== m); else latched.push(m); show(latched); } });
    const off2 = Bus.on('held', hs => { if (!latch) show(hs); });
    const obs = new MutationObserver(() => { if (!art.isConnected) { off1(); off2(); pi.destroy(); obs.disconnect(); } });
    obs.observe(main, { childList: true });
  }

  /* --- přehled pokroku --- */
  function renderProgress() {
    const art = h('article', { class: 'chap' });
    art.append(h('header', { class: 'chead' }, h('div', { class: 'kick' }, 'Nástroje'), h('h1', {}, 'Můj pokrok'),
      h('p', { class: 'lead', html: 'Cvičení je <b>zvládnuté</b>, když z posledních 20 a více pokusů máte alespoň 90 % správně. Pokrok se ukládá jen v tomto prohlížeči.' })));
    Chapters.forEach(c => {
      if (!c.quizzes || !c.quizzes.length) return;
      // kapitolu je potřeba jednou vykreslit, aby se zaregistrovaly definice cvičení
      if (!c.quizzes.every(id => ALL_QUIZZES[id])) { const tmp = h('div'); c.render(tmp); }
      const rows = c.quizzes.map(id => {
        const d = ALL_QUIZZES[id] || { title: id }; const s = Stats.get(id); const p = Stats.pct(id);
        return [`<a href="#/${c.id}/q-${id}">${d.title}</a>`, s.n ? `${p} %` : '–', `${s.ok}/${s.n}`, Stats.mastered(id) ? '<span class="ok">zvládnuto</span>' : s.n ? 'procvičuje se' : ''];
      });
      art.append(h('h2', { class: 'hh' }, `${c.n}. ${c.title}`), Tbl(['Cvičení', 'Úspěšnost (posl. 30)', 'Celkem', 'Stav'], rows, 'prog'));
    });
    art.append(h('button', { class: 'btn ghost', onclick: () => { if (confirm('Opravdu smazat veškerý uložený pokrok?')) { Object.keys(localStorage).filter(k => k.startsWith('hn:st:')).forEach(k => localStorage.removeItem(k)); route(); buildNav(); } } }, 'Smazat pokrok'));
    main.append(art);
  }

  /* --- nastavení vstupů --- */
  function renderSettings() {
    const art = h('article', { class: 'chap' });
    art.append(h('header', { class: 'chead' }, h('div', { class: 'kick' }, 'Nástroje'), h('h1', {}, 'Vstupy a nastavení')));
    const midiSt = h('span', { class: 'pill' }, midiText());
    function midiText() { return { off: 'vypnuto', on: 'připojeno: ' + Midi.names.join(', '), none: 'povoleno, ale žádné zařízení', denied: 'přístup odmítnut', unsupported: 'prohlížeč MIDI nepodporuje (použijte Chrome nebo Edge)' }[Midi.status]; }
    const offM = Bus.on('midi', () => { midiSt.textContent = midiText(); });
    const vol = h('input', { type: 'range', min: 0, max: 1, step: 0.05, value: Snd.volume, oninput: e => Snd.setVolume(+e.target.value) });
    const snd = h('span', { class: 'pill' }, Snd.loaded ? 'vzorky klavíru načteny' : 'načte se po prvním tónu');
    const offA = (() => { const f = e => snd.textContent = e.detail.loaded ? `vzorky klavíru načteny (${e.detail.ok})` : 'vzorky se nepodařilo načíst – hraje syntéza'; document.addEventListener('audio-status', f); return () => document.removeEventListener('audio-status', f); })();
    const tuner = h('div', { class: 'tuner big' }, h('div', { class: 'tn' }, '–'), h('div', { class: 'tbar' }, h('i')), h('div', { class: 'tf mut' }, ' '));
    let offMic = null;
    const micB = h('button', { class: 'btn', onclick: async () => {
      if (Mic.running) { Mic.stop(); micB.textContent = '🎤 Zapnout mikrofon'; return; }
      if (await Mic.start()) {
        micB.textContent = 'Vypnout mikrofon';
        offMic = Mic.on(r => {
          if (!r) { tuner.querySelector('.tn').textContent = '–'; return; }
          tuner.querySelector('.tn').innerHTML = `${T.name(T.spellMidi(r.note))} <small>${r.cents > 0 ? '+' : ''}${r.cents} c</small>`;
          tuner.querySelector('.tbar i').style.left = (50 + r.cents / 2) + '%';
          tuner.querySelector('.tbar i').className = Math.abs(r.cents) < 15 ? 'good' : '';
          tuner.querySelector('.tf').textContent = r.f.toFixed(1) + ' Hz';
        });
      } else micB.textContent = 'Mikrofon nepovolen';
    } }, Mic.running ? 'Vypnout mikrofon' : '🎤 Zapnout mikrofon');
    art.append(
      Sec('zvuk', 'Zvuk', P_('Klavír používá nahrávky Salamander Grand Piano (Alexander Holm, licence CC-BY 3.0), které se stahují při prvním zahrání. Bez připojení hraje jednoduchá syntéza. Na telefonu se stahuje úspornější sada, a to jen tehdy, když je klavír potřeba. Kapela hraje na nahraný kontrabas (v rocku na baskytaru) a nahranou bicí soupravu; když se nahrávky nenačtou, zastoupí je klavír a syntéza. Když na iPhonu není nic slyšet, vypněte tichý režim (přepínač na boku).'),
        h('div', { class: 'srow' }, h('label', {}, 'Hlasitost'), vol, snd), h('div', { class: 'srow' }, PlayBtn('Zkušební akord', () => Snd.chord([60, 64, 67, 72])))),
      Sec('midi', 'MIDI klávesy', P_('Připojte MIDI klávesy USB kabelem a povolte přístup. Funguje v Chrome a Edge; Firefox vyžaduje doplněk, Safari MIDI nepodporuje. Tóny z MIDI se počítají ve všech cvičeních s klaviaturou.'),
        h('div', { class: 'srow' }, h('button', { class: 'btn', onclick: () => Midi.start() }, 'Povolit MIDI'), midiSt)),
      Sec('znaceni', 'Značení harmonie', P_('Jak popisovat akordy pod osnovou v Harmonii.'),
        h('div', { class: 'srow' }, h('select', { onchange: e => store.set('hlab', e.target.value) }, ...[['skola', 'školní značky (přeškrtnuté S, TD, ST, D; v moll °T, °S; K⁶₄)'], ['fn', 'Riemannovy značky (Sp, Dp, Tp; v moll t, s; D⁶₄)'], ['deg', 'stupně (I, ii⁶, V⁷, vi, vii°…)'], ['both', 'školní značky i stupně']].map(([v, l]) => h('option', { value: v, selected: H.style() === v }, l)))),
        P_('Mollová část akordových značek v Žánrové harmonii.'),
        h('div', { class: 'srow' }, h('select', { onchange: e => store.set('jsym', e.target.value) }, ...[['mi', 'Cmi7 (školní skripta KJJ)'], ['m', 'Cm7'], ['-', 'C-7']].map(([v, l]) => h('option', { value: v, selected: store.get('jsym', 'mi') === v }, l))))),
      Sec('pc', 'Klávesnice počítače', P_('Bílé klávesy: <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> <kbd>F</kbd> <kbd>G</kbd> <kbd>H</kbd> <kbd>J</kbd> <kbd>K</kbd> (c až c o oktávu výš), černé: <kbd>W</kbd> <kbd>E</kbd> <kbd>T</kbd> <kbd>Z</kbd>/<kbd>Y</kbd> <kbd>U</kbd>. <kbd>Q</kbd> a <kbd>X</kbd> posouvají o oktávu dolů a nahoru.'),
        h('label', { class: 'chk' }, h('input', { type: 'checkbox', checked: KeyMap.enabled, onchange: e => KeyMap.enabled = e.target.checked }), 'Hrát z klávesnice počítače')),
      Sec('mic', 'Mikrofon a ladička', P_('Detekce rozpozná jeden tón (zpěv, flétna, smyčec). Akord z mikrofonu rozpoznat nejde. Nejlépe funguje ve sluchátkách, aby mikrofon neslyšel zvuk z reproduktorů. Odchylka je v centech (100 centů = půltón).'),
        h('div', { class: 'srow' }, micB), tuner),
    );
    main.append(art);
    const obs = new MutationObserver(() => { if (!art.isConnected) { offM(); offA(); if (offMic) offMic(); obs.disconnect(); } });
    obs.observe(main, { childList: true });
  }

  /* sluchová výchova – stránka se skládá z cvičení, která registrují kapitoly */
  const EarSets = [];
  function renderEar() {
    const art = h('article', { class: 'chap' });
    art.append(h('header', { class: 'chead' }, h('div', { class: 'kick' }, 'Nástroje'), h('h1', {}, 'Sluchová výchova'),
      h('p', { class: 'lead', html: 'Všechna poslechová cvičení na jednom místě. Stránka zahraje ukázku a vy určujete, co slyšíte. Odpovídat můžete výběrem, nebo zahraním na klaviaturu.' })));
    const body = h('div', { class: 'cbody' });
    EarSets.forEach(([title, defs]) => { body.append(Sec('e-' + defs[0].id, title, ...defs.map(d => Ex({ ...d, id: d.id })))); });
    art.append(body);
    main.append(art);
  }

  function init() {
    buildNav();
    addEventListener('hashchange', route);
    Bus.on('stats', () => { clearTimeout(init._t); init._t = setTimeout(buildNav, 300); });
    $('#navbtn').addEventListener('click', () => { if (document.body.classList.toggle('navopen')) { const a = navBody.querySelector('a.on'); if (a) showIn(a); } });
    // stavové kontrolky v hlavičce
    const st = $('#status');
    const upd = () => {
      st.innerHTML = '';
      if (Midi.supported) st.append(h('a', { href: '#/nastaveni', class: 'stp ' + (Midi.status === 'on' ? 'on' : ''), title: 'MIDI' }, 'MIDI'));
      st.append(h('a', { href: '#/nastaveni', class: 'stp ' + (Mic.running ? 'on' : ''), title: 'Mikrofon' }, 'MIC'));
    };
    Bus.on('midi', upd); Bus.on('mic', upd); upd();
    if (store.get('midiOn', false)) Midi.start();
    // první dotyk odemkne zvuk
    // (iOS zvuk povolí až při zvednutí prstu a po přerušení, třeba hovorem, ho uspí)
    const unlock = () => { if (!Snd.ctx || Snd.ctx.state !== 'running') Snd.ensure(); };
    ['pointerup', 'touchend', 'click', 'keydown'].forEach(e => addEventListener(e, unlock, { passive: true }));
    // telefon: obsah se zavře klepnutím mimo nebo klávesou Esc
    main.addEventListener('click', () => document.body.classList.remove('navopen'));
    addEventListener('keydown', e => { if (e.key === 'Escape') document.body.classList.remove('navopen'); });
    // tlačítko tématu
    const tb = $('#theme');
    const setT = t => { if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme; store.set('theme', t || null); };
    setT(store.get('theme', null));
    tb.addEventListener('click', () => { const cur = document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); setT(cur === 'dark' ? 'light' : 'dark'); });
    route();
  }
  return { init, EarSets, route };
})();
