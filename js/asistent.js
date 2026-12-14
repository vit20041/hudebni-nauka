/* Asistent: rady k otevřené stránce, rychlé kroky, průvodci, plán cvičení a hledání v učebnici. Vše běží v prohlížeči. */
'use strict';
const Asistent = (() => {
  const { TOURS, G, TIPS } = ASD;
  const norm = s => ' ' + String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
  const STOP = new Set('a i o u k s z v ve ke se si je jsou to ten ta do na po za od pro pri co jak jake jaky jaka kde kdy kdo proc ktery ktera ktere mam mas muzu mohu chci byt by bych nebo mi me my ho jen uz taky take prosim udelat znamena vysvetli rekni'.split(' '));
  const stem = w => { if (w.length <= 3) return w; if (w.length === 4) return w.replace(/[aeiouy]$/, ""); const s = w.replace(/(ovy|ove|ova|ych|ymi|ami|ach|ich|eho|emu|em|um|ou|[aeiouy])$/, ""); return s.length < 4 ? w.slice(0, 4) : s; };
  const terms = q => norm(q).trim().split(' ').filter(w => w && !STOP.has(w)).map(w => { const s = stem(w); return s.length < 3 ? (w.length <= 2 ? w + ' ' : w.slice(0, 3)) : s; });
  const hasT = (txt, t) => txt.includes(' ' + t);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const num = (x, a, b, c) => `${x} ${x === 1 ? a : x >= 2 && x <= 4 ? b : c}`;
  const cur = () => location.hash.replace(/^#\/?/, '').split('/')[0];
  const chap = id => Chapters.find(c => c.id === id);
  const qOwner = id => Chapters.find(c => (c.quizzes || []).includes(id));
  const reg = c => { if (c && c.quizzes && !c.quizzes.every(q => ALL_QUIZZES[q])) c.render(h('div')); };
  const qTitle = id => { const c = qOwner(id); reg(c); return (ALL_QUIZZES[id] || { title: id }).title; };
  const allQ = () => Chapters.flatMap(c => c.quizzes || []);
  const day0 = () => new Date().setHours(0, 0, 0, 0);
  const wide = () => innerWidth >= 1280;

  /* ---------- kde se naposledy četlo ---------- */
  let sT = 0;
  function remember() {
    const c = chap(cur()); if (!c) return;
    let sec = ''; for (const s of $$('#main section.sec')) { if (s.getBoundingClientRect().top < innerHeight * 0.4) sec = s.id; else break; }
    store.set('as:last', { id: c.id, sec });
  }

  /* ---------- výběr cvičení podle pokroku ---------- */
  const stat = id => ({ id, ...Stats.get(id), p: Stats.pct(id), m: Stats.mastered(id) });
  const tried = () => allQ().map(stat).filter(s => s.n);
  const weak = () => tried().filter(s => s.hist.length >= 5 && !s.m).sort((a, b) => a.p - b.p);
  const old = () => tried().filter(s => s.t && s.t < Date.now() - 3 * 864e5).sort((a, b) => a.t - b.t);
  const qGo = id => `#/${qOwner(id).id}/q-${id}`;
  const testGo = (n, s, c) => '#/testy/' + Testy.enc(Testy.clean({ ...Testy.NEW(), n, s, c, e: 1 }));

  /* ---------- akce ---------- */
  const DO = {
    stop: () => { if (typeof FG !== 'undefined') FG.stop(); Snd.stopAll(); say('Zvuk je zastavený.'); },
    midi: async () => { await Midi.start(); say({ on: 'MIDI je připojené: ' + Midi.names.join(', ') + '.', none: 'MIDI je povolené, ale není připojené žádné zařízení.', denied: 'Prohlížeč přístup k MIDI odmítl. Povolíte ho v nastavení webu vlevo od adresy.', unsupported: 'Tento prohlížeč MIDI nepodporuje. Použijte Chrome nebo Edge.' }[Midi.status] || 'MIDI je vypnuté.'); },
    vzhled: () => { $('#theme').click(); say('Vzhled je přepnutý.'); },
    vyklad: () => { const i = store.get('vyklad', 'zaklad') === 'zaklad' ? 1 : 0; store.set('vyklad', ['zaklad', 'hloubka'][i]); $$('.vy').forEach(v => v.draw(i)); say('Výklad je přepnutý na ' + ['Základ', 'Do hloubky'][i] + '.'); },
    kb: () => { KeyMap.enabled = !KeyMap.enabled; say('Hraní z klávesnice počítače je ' + (KeyMap.enabled ? 'zapnuté.' : 'vypnuté.')); },
    nahoru: () => { scrollTo({ top: 0, behavior: 'smooth' }); if (!wide()) close(); },
    testkap: () => { const c = chap(cur()); if (c && c.quizzes && c.quizzes.length) go(testGo(c.title, ['c:' + c.id], 10)); else go('#/testy'); },
    testslab: () => { const w = weak().slice(0, 8); if (w.length) go(testGo('Slabá místa', w.map(s => 'q:' + s.id), 15)); },
    testsluch: () => go(testGo('Sluchová desetiminutovka', App.EarSets.flatMap(([, d]) => d).map(d => 'q:' + d.id), 10)),
    nahodne: () => { const L = tried().filter(s => !s.m), pool = L.length >= 3 ? L.map(s => s.id) : allQ(); go(qGo(pick(pool))); },
    plan: () => { open(); tab('rady'); },
  };
  function go(hash) {
    if (!wide()) close();
    if (location.hash === hash) App.route(); else location.hash = hash;
  }
  function act(a) { if (a.startsWith('tour:')) return tour(a.slice(5)); if (a.startsWith('do:')) return DO[a.slice(3)](); go(a); }
  const B = (label, a, cls = 'btn sm') => h('button', { class: cls, type: 'button', onclick: () => act(a) }, label);
  const A = (label, hash, sub) => h('a', { class: 'asl', href: hash, onclick: e => { e.preventDefault(); go(hash); } }, h('b', {}, label), sub ? h('span', { class: 'mut' }, sub) : null);

  /* ---------- panel ---------- */
  let panel = null, body = null, inp = null, tabs = null, live = null, isOpen = false, T0 = 'tady';
  const TABS = [['tady', 'Tady'], ['kroky', 'Rychle'], ['navody', 'Návody'], ['rady', 'Rady']];
  const say = t => { if (live) { live.textContent = t; clearTimeout(say.t); say.t = setTimeout(() => { live.textContent = ''; }, 5000); } };
  function build() {
    inp = h('input', { type: 'search', class: 'nsearch', placeholder: 'Zeptejte se nebo něco najděte', 'aria-label': 'Zeptejte se nebo něco najděte', autocomplete: 'off' });
    inp.addEventListener('focus', indexStart);
    inp.addEventListener('input', () => { indexStart(); clearTimeout(inp.t); inp.t = setTimeout(draw, 140); });
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); draw(); const f = $('.asl, .asg .btn', body); if (f) f.focus(); } else if (e.key === 'Escape' && inp.value) { e.stopPropagation(); e.preventDefault(); inp.value = ''; draw(); } });
    tabs = h('div', { class: 'astabs', role: 'tablist' }, ...TABS.map(([id, t]) => h('button', { class: 'chip', type: 'button', role: 'tab', 'data-t': id, onclick: () => tab(id) }, t)));
    body = h('div', { class: 'asbody' });
    live = h('div', { class: 'assay', 'aria-live': 'polite' });
    panel = h('aside', { class: 'aspanel', id: 'asp', 'aria-label': 'Asistent', hidden: true },
      h('div', { class: 'ashead' }, h('b', {}, 'Asistent'), h('button', { class: 'themebtn', type: 'button', 'aria-label': 'Zavřít asistenta', onclick: close }, '✕')),
      h('div', { class: 'asq' }, inp), tabs, body, live);
    // Enter v panelu nesmí posouvat cvičení na stránce
    panel.addEventListener('keydown', e => { if (e.key === 'Enter') e.stopPropagation(); });
    document.body.append(panel);
  }
  function open() {
    if (!panel) build();
    document.body.classList.remove('navopen'); panel.hidden = false; isOpen = true; $('#asbtn').setAttribute('aria-expanded', 'true'); $('#asbtn').classList.remove('new'); store.set('as:seen', 1);
    draw(); if (matchMedia('(pointer: fine)').matches) inp.focus({ preventScroll: true });
  }
  function close() { if (!isOpen) return; isOpen = false; const f = panel.contains(document.activeElement); panel.hidden = true; $('#asbtn').setAttribute('aria-expanded', 'false'); if (f) $('#asbtn').focus({ preventScroll: true }); }
  function tab(id) { T0 = id; inp.value = ''; draw(); body.scrollTop = 0; }
  function draw() {
    if (!isOpen) return;
    const q = inp.value.trim(); tabs.hidden = !!q;
    $$('.chip', tabs).forEach(b => { const on = b.dataset.t === T0; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); });
    body.innerHTML = '';
    body.append(...(q ? results(q) : { tady: vTady, kroky: vKroky, navody: vNavody, rady: vRady }[T0]()).filter(Boolean));
  }
  const H3 = t => h('h3', {}, t);
  const Card = (t, html, acts = []) => h('div', { class: 'asg' }, h('b', {}, t), h('p', { html }), acts.length ? h('div', { class: 'row2' }, ...acts) : null);
  const show = (label, sel, title, html) => h('button', { class: 'btn sm', type: 'button', onclick: () => run({ id: null, t: title, s: [{ el: sel, t: title, x: html }] }) }, label);

  /* --- Tady: co je na otevřené stránce --- */
  function vTady() {
    const id = cur(), c = chap(id), out = [];
    const last = store.get('as:last', null), lc = last && chap(last.id);
    if (c) {
      out.push(H3(c.title));
      const qs = c.quizzes || [], done = qs.filter(q => Stats.mastered(q));
      if ($('.vysw')) out.push(Card('Výklad', `Teď čtete úroveň <b>${store.get('vyklad', 'zaklad') === 'zaklad' ? 'Základ' : 'Do hloubky'}</b>.`, [B('Přepnout', 'do:vyklad'), show('Ukázat', '.vysw', 'Základ a Do hloubky', 'Takhle přepnete úroveň u každého oddílu. Volba platí pro celou učebnici.')]));
      if (qs.length) {
        reg(c);
        const nx = qs.find(q => !Stats.mastered(q));
        out.push(h('div', { class: 'asg' }, h('b', {}, `Cvičení: zvládnuto ${done.length} z ${qs.length}`),
          ...qs.map(q => { const s = stat(q); return A(qTitle(q), `#/${c.id}/q-${q}`, s.m ? '✓ zvládnuto' : s.n ? `${s.p} %, pokusů ${s.n}` : 'zatím bez pokusu'); }),
          h('div', { class: 'row2' }, nx ? B('Další nezvládnuté', qGo(nx), 'btn sm primary') : null, B('Test z kapitoly', 'do:testkap'), B('Jak cvičit', 'tour:cviceni'))));
      }
      const sims = $$('#main [id^="sim-"]');
      if (sims.length) out.push(h('div', { class: 'asg' }, h('b', {}, 'Simulace'), h('p', {}, 'Klepejte a táhněte na červeně tečkovaných místech, zvuk pustí ▶.'), ...sims.map(w => A(($('.wt', w) || w).textContent, `#/${c.id}/${w.id}`)), h('div', { class: 'row2' }, B('Jak se ovládají', 'tour:simulace'))));
      const kap = $$('#main button').find(b => /Hrát s kapelou/.test(b.textContent));
      if (kap) out.push(Card('Kapela', 'Na této stránce je doprovod ke hraní.', [show('Ukázat', () => $$('#main button').find(b => /Hrát s kapelou/.test(b.textContent)), 'Hrát s kapelou', 'Nastavte postup a tempo a klepněte sem. Stejným tlačítkem doprovod zastavíte.')]));
      if ($$('#main button').some(b => b.textContent.trim() === 'Vzorové řešení')) out.push(Card('Editor sazby', 'Zapište hlasy a nechte si je zkontrolovat.', [B('Jak na to', 'tour:ctyrhlas')]));
      if (c.dil === 7) out.push(Card('Dějiny', 'Nejdřív zkuste o tématu mluvit zpaměti, pak porovnejte s osnovou odpovědi.', [B('Průvodce', 'tour:dejiny'), B('Vylosovat téma', '#/dh-prehled/losovani')]));
      const nextC = Chapters[Chapters.indexOf(c) + 1];
      if (nextC) out.push(h('div', { class: 'asg' }, h('b', {}, 'Další kapitola'), A(nextC.title, '#/' + nextC.id, nextC.short)));
    } else if (id === 'lab') out.push(H3('Laboratoř'), Card('Co hraju', 'Zahrajte tóny a stránka pojmenuje interval nebo akord. Myší zapněte „Podržet tóny po puštění“.', [B('Průvodce hraním', 'tour:klavesy'), B('Povolit MIDI', 'do:midi')]));
    else if (id === 'testy') out.push(H3('Testy'), Card('Vlastní test', 'Vyberte látku, nastavte počet otázek a spusťte. Hotový test se dá poslat odkazem.', [B('Projít krok za krokem', 'tour:test'), B('Test ze slabých míst', 'do:testslab')].filter(b => !/slab/.test(b.textContent) || weak().length)), Card('Procvičování, nebo zkouška', 'V procvičování vidíte řešení hned, ve zkoušce až na konci spolu s orientační známkou.'));
    else if (id === 'sluch') out.push(H3('Sluchová výchova'), Card('Jak na to', 'Pusťte ukázku, zazpívejte si ji a teprve pak odpovězte. Pustit si ji můžete vícekrát.', [B('Průvodce', 'tour:sluch'), B('Sluchový test (10 otázek)', 'do:testsluch')]));
    else if (id === 'pokrok') out.push(H3('Můj pokrok'), Card('Zvládnuto', 'Aspoň 20 posledních pokusů a z nich nejméně 90 % správně. Pokrok je jen v tomto prohlížeči.', [B('Vysvětlit tabulky', 'tour:pokrok'), B('Plán na dnešek', 'do:plan')]));
    else if (id === 'nastaveni') out.push(H3('Nastavení'), Card('Vstupy', 'Tady zapnete MIDI a mikrofon, nastavíte hlasitost a značení harmonie.', [B('Hraní', 'tour:klavesy'), B('Zpěv', 'tour:zpev')]));
    else {
      out.push(H3(lc ? 'Pokračujte' : 'Začněte tady'));
      if (lc) out.push(h('div', { class: 'asg' }, A(lc.title, '#/' + lc.id + (last.sec ? '/' + last.sec : ''), 'tady se naposledy četlo')));
      out.push(Card('První kroky', 'Krátká prohlídka stránky, zabere asi minutu.', [B('Spustit prohlídku', 'tour:zacatek', 'btn sm primary')]));
      out.push(Card('Kde začít', 'Menu je rozdělené podle předmětů ŠVP. Základy jsou ve Všeobecné hudební nauce, jazz v Žánrové harmonii, všechno k maturitě v záložce Maturita.', [B('Tón a zápis', '#/ton'), B('Přijímačky', 'tour:prijimacky'), B('Dějiny', 'tour:dejiny')]));
    }
    out.push(h('p', { class: 'mut asnote' }, 'Nevíte si s něčím rady? Napište to nahoru do políčka, třeba „nic neslyším“ nebo „co je tritón“.'));
    return out;
  }

  /* --- rychlé kroky --- */
  function steps() {
    const last = store.get('as:last', null), lc = last && chap(last.id), w = weak()[0], o = old()[0], c = chap(cur()), L = [];
    if (lc && lc.id !== cur()) L.push(['Pokračovat ve čtení', lc.title, '#/' + lc.id + (last.sec ? '/' + last.sec : '')]);
    if (c && c.quizzes && c.quizzes.length) { const nx = c.quizzes.find(q => !Stats.mastered(q)); if (nx) L.push(['Další cvičení v této kapitole', qTitle(nx), qGo(nx)]); L.push(['Test z této kapitoly', '10 otázek, jen připraví, spustíte ho vy', 'do:testkap']); }
    if (w) L.push(['Nejslabší cvičení', `${qTitle(w.id)}, ${w.p} %`, qGo(w.id)], ['Test ze slabých míst', '15 otázek', 'do:testslab']);
    if (o) L.push(['Nejdéle bez procvičení', qTitle(o.id), qGo(o.id)]);
    L.push(['Náhodné cvičení', tried().filter(s => !s.m).length >= 3 ? 'z rozpracovaných' : 'z celé učebnice', 'do:nahodne'], ['Sluchový test', '10 otázek ze všech poslechových cvičení', 'do:testsluch'], ['Vylosovat maturitní téma', 'dějiny hudby', '#/dh-prehled/losovani'],
      ['Co hraju?', 'Laboratoř', '#/lab'], ['Ladička', 'Nastavení, mikrofon', '#/nastaveni/mic'], ['Povolit MIDI klávesy', Midi.status === 'on' ? 'připojeno' : '', 'do:midi'],
      ['Přepnout výklad', 'teď ' + (store.get('vyklad', 'zaklad') === 'zaklad' ? 'Základ' : 'Do hloubky'), 'do:vyklad'], ['Přepnout světlý / tmavý vzhled', '', 'do:vzhled'], ['Hraní z klávesnice počítače', KeyMap.enabled ? 'teď zapnuté' : 'teď vypnuté', 'do:kb'], ['Zastavit, co hraje', '', 'do:stop'], ['Na začátek stránky', '', 'do:nahoru']);
    return L;
  }
  const stepBtn = ([t, d, a]) => h('button', { class: 'asl', type: 'button', onclick: () => { act(a); if (/^do:(vyklad|kb|midi)$/.test(a)) setTimeout(draw, 60); } }, h('b', {}, t), d ? h('span', { class: 'mut' }, d) : null);
  const vKroky = () => [h('div', { class: 'asg' }, ...steps().map(stepBtn))];

  /* --- návody --- */
  function vNavody() {
    const done = store.get('as:done', {});
    return [H3('Krok za krokem'), h('p', { class: 'mut asnote' }, 'Průvodce vás provede přímo stránkou a zvýrazní, o čem je řeč. Stránku můžete přitom normálně používat.'),
      h('div', { class: 'asg' }, ...TOURS.map(t => h('button', { class: 'asl', type: 'button', onclick: () => tour(t.id) }, h('b', {}, t.t + (done[t.id] ? ' ✓' : '')), h('span', { class: 'mut' }, `${t.d} · ${num(t.s.length, 'krok', 'kroky', 'kroků')}`)))),
      H3('Časté otázky'), ...G.map(guideEl)];
  }
  const guideEl = g => h('details', { class: 'asd' }, h('summary', {}, g.t), h('p', { html: g.a }), g.b.length ? h('div', { class: 'row2' }, ...g.b.map(([l, a]) => B(l, a))) : null);

  /* --- rady a plán --- */
  function makePlan(min, part) {
    const cs = Chapters.filter(c => !part || c.part === part), inP = new Set(cs.flatMap(c => c.quizzes || [])), n = { 10: 3, 20: 5, 40: 9 }[min];
    const tr = new Set(tried().map(s => s.id)), seenC = cs.filter(c => (c.quizzes || []).some(q => tr.has(q)));
    const fresh = [...seenC, ...cs].flatMap(c => c.quizzes || []).filter(q => !tr.has(q));
    const src = [weak().map(s => s.id), old().map(s => s.id), fresh].map(L => [...new Set(L)].filter(q => inP.has(q))), ids = [];
    for (let i = 0, miss = 0; ids.length < n && miss < 3; i++) { const L = src[i % 3]; let q; do q = L.shift(); while (q && ids.includes(q)); if (q) { ids.push(q); miss = 0; } else miss++; }
    store.set('as:plan', { d: day0(), min, part, L: ids.map(q => [q, Stats.get(q).n]) });
  }
  let pMin = 20, pPart = 0;
  function vRady() {
    const p = store.get('as:plan', null), today = p && p.d === day0() && p.L.every(x => qOwner(x[0]));
    const sel = (lab, vals, v, f) => h('label', { class: 'qopt' }, h('span', {}, lab), h('select', { 'aria-label': lab, onchange: e => f(+e.target.value) }, ...vals.map(([a, b]) => h('option', { value: a, selected: a === v }, b))));
    const form = h('div', { class: 'asg' }, h('b', {}, today ? 'Jiný plán' : 'Plán na dnešek'), h('p', {}, 'Vybere slabá cvičení, dlouho neprocvičená a něco nového. Na každé cvičení počítá deset příkladů.'),
      h('div', { class: 'qopts' }, sel('Čas', [[10, 'asi 10 minut'], [20, 'asi 20 minut'], [40, 'asi 40 minut']], pMin, v => { pMin = v; }), sel('Zaměření', [[0, 'celá učebnice'], ...PARTS.map((x, i) => [i + 1, x.title]).filter(([i]) => Chapters.some(c => c.part === i && (c.quizzes || []).length))], pPart, v => { pPart = v; })),
      h('button', { class: 'btn sm primary', type: 'button', onclick: () => { makePlan(pMin, pPart); draw(); body.scrollTop = 0; } }, 'Sestavit plán'));
    const out = [];
    if (today) {
      const rows = p.L.map(([q, n0]) => { const k = Math.max(0, Stats.get(q).n - n0); return A((k >= 10 ? '✓ ' : '') + qTitle(q), qGo(q), `${Math.min(k, 10)} z 10 · ${qOwner(q).title}`); });
      out.push(H3('Dnešní plán'), h('div', { class: 'asg' }, ...(rows.length ? rows : [h('p', {}, 'V tomto výběru není co doporučit, vyberte jiné zaměření.')])));
    }
    out.push(form, H3('Jak se učit'), ...TIPS.map(([t, x]) => Card(t, x)));
    out.push(h('p', { class: 'mut asnote' }, 'Asistent není umělá inteligence. Hledá v této učebnici a řídí se vaším pokrokem, všechno zůstává v prohlížeči.'));
    return out;
  }

  /* ---------- rejstřík učebnice (staví se po kapitolách, až když je potřeba) ---------- */
  const IDX = []; let iPos = -1;
  function indexStart() { if (iPos >= 0) return; iPos = 0; setTimeout(indexStep, 30); }
  function indexStep() {
    if (iPos >= Chapters.length) { if (isOpen && inp.value.trim()) draw(); return; }
    const c = Chapters[iPos++], d = h('div');
    try { c.render(d); } catch { /* kapitola se v rejstříku vynechá */ }
    $$('section.sec', d).forEach(s => {
      const t = (s.querySelector('h2') || s).textContent, ps = [];
      $$('p, li, tr', s).forEach(p => {
        if (p.closest('.quiz, .wid, svg, .draw20') || p.querySelector('button') || (p.tagName === 'LI' && p.querySelector('p')) || (p.tagName === 'P' && p.closest('li'))) return;
        const raw = p.tagName === 'TR' ? [...p.cells].map(x => x.textContent.trim()).filter(Boolean).join(' – ') : p.textContent.trim(); if (raw.length < 12) return;
        ps.push({ raw, n: norm(raw), b: norm([...p.querySelectorAll('b')].map(x => x.textContent).join(' | ')), hl: p.closest('.vyb') && p.closest('.vyb').hidden ? 1 : 0 });
      });
      IDX.push({ c, id: s.id, t, n: norm(t + ' ' + c.title), ps });
    });
    setTimeout(indexStep, 12);
  }
  function score(T, txt, W) { let s = 0, w = 0; T.forEach((t, i) => { w += W[i]; if (hasT(txt, t)) s += W[i]; }); return w ? s / w : 0; }
  function mark(raw, T) { return esc(raw).replace(/[\p{L}\p{M}]+/gu, w => T.some(t => norm(w).startsWith(' ' + t.trim())) ? `<b>${w}</b>` : w); }
  function snip(raw, T) {
    if (raw.length <= 260) return mark(raw, T);
    let at = 0; const re = /[\p{L}\p{M}]+/gu; let m; while ((m = re.exec(raw))) if (T.some(t => norm(m[0]).startsWith(' ' + t.trim()))) { at = m.index; break; }
    let a = Math.max(0, at - 70); if (a) a = raw.indexOf(' ', a) + 1;
    let e = Math.min(raw.length, a + 250); if (e < raw.length) e = raw.lastIndexOf(' ', e);
    return (a ? '… ' : '') + mark(raw.slice(a, e), T) + (e < raw.length ? ' …' : '');
  }
  function results(q) {
    const T = terms(q), out = [], def = /^s*(co|kdo) (je|jsou|byl|znamen)/i.test(q);
    if (!T.length) return [h('p', { class: 'mut asnote' }, 'Napište aspoň jedno významové slovo, třeba „mollová stupnice“.')];
    // vzácnější slovo má větší váhu
    const N = Math.max(1, IDX.length), W = T.map(t => Math.log(1 + N / (1 + IDX.filter(d => hasT(d.n, t) || d.ps.some(p => hasT(p.n, t))).length)) + 0.2), W1 = T.map(() => 1);
    const g = G.map(x => ({ x, s: score(T, norm(x.t + ' ' + x.k), W1) })).filter(r => r.s >= 0.6).sort((a, b) => b.s - a.s).slice(0, 3);
    const tr = TOURS.map(x => ({ x, s: score(T, norm(x.t + ' ' + x.d), W1) })).filter(r => r.s >= 0.75).slice(0, 2);
    const st = steps().filter(([t, d]) => score(T, norm(t + ' ' + d), W1) >= 0.75).slice(0, 3);
    const sec = IDX.map(d => {
      let best = null, bs = 0;
      d.ps.forEach(p => { const s = score(T, p.n, W) + 0.35 * score(T, p.b, W) + (p.n.startsWith(' ' + T[0]) ? (def ? 0.5 : 0.15) : 0) - 0.03 * p.hl - (p.raw.length < 40 ? 0.05 : 0); if (s > bs) { bs = s; best = p; } });
      const ts = score(T, norm(d.t), W), cs = score(T, norm(d.c.title), W);
      return { d, p: best || d.ps[0], s: Math.max(bs, ts) + 0.45 * ts + 0.2 * cs, m: Math.max(bs, ts, score(T, d.n, W)) };
    }).filter(r => r.m >= 0.6).sort((a, b) => b.s - a.s).slice(0, 5);
    const qs = Object.values(ALL_QUIZZES).filter(d => d.id && d.title && qOwner(d.id)).map(d => ({ d, s: score(T, norm(d.title + ' ' + (d.desc || '') + ' ' + qOwner(d.id).title), W1) + 0.5 * score(T, norm(d.title), W1) })).filter(r => r.s >= 0.75).sort((a, b) => b.s - a.s).slice(0, 4);
    const sm = (typeof SIM !== 'undefined' ? Object.values(SIM.REG) : []).map(s => ({ s, v: score(T, norm(s.title), W1) })).filter(r => r.v >= 0.6).sort((a, b) => b.v - a.v).slice(0, 3);
    const help = [...g.map(r => { const e = guideEl(r.x); if (r === g[0]) e.open = true; return e; }), ...(tr.length || st.length ? [h('div', { class: 'asg' }, ...tr.map(r => h('button', { class: 'asl', type: 'button', onclick: () => tour(r.x.id) }, h('b', {}, 'Průvodce: ' + r.x.t), h('span', { class: 'mut' }, r.x.d))), ...st.map(stepBtn))] : [])];
    const book = sec.length ? [H3('V učebnici'), ...sec.map(r => h('div', { class: 'asg' }, A(r.d.t, `#/${r.d.c.id}/${r.d.id}`, r.d.c.title), r.p ? h('p', { html: snip(r.p.raw, T) }) : null))] : [];
    const helpFirst = g.length && g[0].s >= 0.99 && (T.length > 1 || hasT(norm(g[0].x.t), T[0])) && !/^\s*(co|kdo|kdy|čím|proč) /i.test(q);
    out.push(...(helpFirst ? [...help, ...book] : [...book, ...(help.length ? [H3('Ovládání'), ...help] : [])]));
    if (qs.length) out.push(H3('Cvičení'), h('div', { class: 'asg' }, ...qs.map(r => A(r.d.title, qGo(r.d.id), qOwner(r.d.id).title))));
    if (sm.length) out.push(H3('Simulace'), h('div', { class: 'asg' }, ...sm.map(r => A(r.s.title, `#/${r.s.ch}/sim-${r.s.id}`))));
    const ready = iPos >= Chapters.length;
    if (!ready) { out.push(h('p', { class: 'mut asnote' }, `Prohledávám učebnici, hotovo ${Math.round(100 * Math.max(0, iPos) / Chapters.length)} %.`)); clearTimeout(results.t); results.t = setTimeout(() => { if (isOpen && inp.value.trim() && !panel.contains(document.activeElement && document.activeElement.closest && document.activeElement.closest('.asbody'))) draw(); }, 700); }
    else if (!out.length) out.push(h('p', {}, 'V učebnici ani v návodech se k tomu nic nenašlo. Zkuste jiné slovo nebo jen jeho základ.'), h('div', { class: 'row2' }, h('button', { class: 'btn sm', type: 'button', onclick: () => tab('navody') }, 'Všechny návody')));
    return out;
  }

  /* ---------- průvodce ---------- */
  let R = null; // { g, i, ring, card, el, timer }
  function tour(id) { const g = TOURS.find(t => t.id === id); if (g) run(g); }
  function run(g) {
    close(); end();
    R = { g, i: 0, ring: h('div', { class: 'asring', hidden: true }), card: h('div', { class: 'ascard', role: 'dialog', 'aria-label': 'Průvodce: ' + g.t }), el: null, timer: 0 };
    R.card.addEventListener('keydown', e => { if (e.key === 'Enter') e.stopPropagation(); if (e.target.tagName === 'BUTTON' && e.key === 'ArrowRight') step(1); if (e.target.tagName === 'BUTTON' && e.key === 'ArrowLeft') step(-1); });
    document.body.append(R.ring, R.card);
    R.timer = setInterval(track, 120);
    addEventListener('scroll', track, { passive: true }); addEventListener('resize', track);
    showStep();
  }
  function end() { if (!R) return; clearInterval(R.timer); removeEventListener('scroll', track); removeEventListener('resize', track); R.ring.remove(); R.card.remove(); document.body.classList.remove('navopen'); R = null; }
  function step(d) {
    if (!R) return;
    const i = R.i + d; if (i < 0) return;
    if (i >= R.g.s.length) { if (R.g.id) store.set('as:done', { ...store.get('as:done', {}), [R.g.id]: 1 }); end(); return; }
    R.i = i; showStep();
  }
  function showStep() {
    const s = R.g.s[R.i], n = R.g.s.length, me = R; R.el = null; R.ring.hidden = true; R.okd = false;
    const back = h('button', { class: 'btn sm ghost', type: 'button', disabled: R.i === 0, onclick: () => step(-1) }, 'Zpět');
    const next = h('button', { class: 'btn sm primary', type: 'button', onclick: () => step(1) }, R.i === n - 1 ? 'Hotovo' : 'Dál');
    R.okEl = h('span', { class: 'asok', 'aria-live': 'polite' });
    R.card.innerHTML = '';
    R.card.append(h('div', { class: 'ashead' }, h('b', {}, s.t), h('span', { class: 'mut' }, n > 1 ? `${R.i + 1} z ${n}` : ''), h('button', { class: 'themebtn', type: 'button', 'aria-label': 'Ukončit průvodce', onclick: end }, '✕')),
      h('p', { html: s.x }), R.okEl, h('div', { class: 'row2' }, n > 1 ? back : null, next));
    const want = s.go; if (want && location.hash !== want && !(want === '#/' && !cur())) location.hash = want;
    const t0 = Date.now();
    const find = () => {
      if (R !== me || me.g.s[me.i] !== s) return;
      if (want && '#/' + cur() !== want.split('/').slice(0, 2).join('/')) { if (Date.now() - t0 < 4000) return setTimeout(find, 80); }
      let el = typeof s.el === 'function' ? s.el() : $(s.el);
      if (s.pre && el && !s._p) { try { s.pre(); } catch { /* krok se ukáže i bez přípravy */ } el = typeof s.el === 'function' ? s.el() : $(s.el); }
      else if (s.pre && !el && Date.now() - t0 < 1500) { try { s.pre(); } catch { /* prvek ještě není */ } }
      if (!el && Date.now() - t0 < 4000) return setTimeout(find, 120);
      if (!el) { R.okEl.textContent = 'Tenhle prvek teď na stránce není vidět.'; return; }
      R.el = el; bring(el); setTimeout(() => { if (R === me && me.el === el) bring(el); track(); }, 500);
    };
    setTimeout(find, 60);
    next.focus({ preventScroll: true });
  }
  function bring(el) {
    const inNav = !!el.closest('#nav'), small = innerWidth <= 900;
    document.body.classList.toggle('navopen', inNav && small);
    R.card.classList.toggle('up', !!el.closest('.nfoot') && small);
    if (inNav) { if (el.closest('.nscroll')) el.scrollIntoView({ block: 'nearest' }); return track(); }
    if (el.closest('.top')) return track();
    const r = el.getBoundingClientRect(), top = innerHeight > 480 ? 72 : 10, ch = R.card.getBoundingClientRect().height + 24, free = innerHeight - top - ch;
    scrollTo(0, Math.max(0, scrollY + r.top - top - (r.height < free ? (free - r.height) / 2 : 8)));
    track();
  }
  function track() {
    if (!R) return;
    const s = R.g.s[R.i];
    if (R.el && R.el.isConnected) {
      const r = R.el.getBoundingClientRect(), vis = r.width > 0 && r.bottom > 0 && r.top < innerHeight, st = R.ring.style;
      R.ring.hidden = !vis;
      const y0 = Math.max(2, r.top - 5), y1 = Math.min(innerHeight - 2, r.bottom + 5), x0 = Math.max(2, r.left - 5), x1 = Math.min(document.documentElement.clientWidth - 2, r.right + 5);
      st.left = x0 + 'px'; st.top = y0 + 'px'; st.width = Math.max(8, x1 - x0) + 'px'; st.height = Math.max(8, y1 - y0) + 'px';
    } else R.ring.hidden = true;
    if (s.ok && !R.okd) { let ok = false; try { ok = s.ok(); } catch { ok = false; } if (ok) { R.okd = true; R.okEl.textContent = '✓ Hotovo, pokračujte.'; } }
  }

  /* ---------- spuštění ---------- */
  function init() {
    const b = h('button', { class: 'asbtn' + (store.get('as:seen', 0) ? '' : ' new'), id: 'asbtn', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'asp', title: 'Asistent: rady a návody (klávesa ?)', onclick: e => { e.stopPropagation(); if (R) end(); if (isOpen) close(); else open(); } }, h('span', { class: 'asq1', 'aria-hidden': 'true' }, '?'), h('span', { class: 'ast1' }, 'Asistent'));
    b.setAttribute('aria-label', 'Asistent');
    $('.tright').insertBefore(b, $('#theme'));
    addEventListener('hashchange', () => { if (isOpen && !inp.value.trim()) { draw(); body.scrollTop = 0; } if (R && R.g.s[R.i].go && '#/' + cur() !== R.g.s[R.i].go.split('/').slice(0, 2).join('/')) R.el = null; setTimeout(remember, 1500); });
    addEventListener('scroll', () => { clearTimeout(sT); sT = setTimeout(remember, 700); }, { passive: true });
    Bus.on('stats', () => { clearTimeout(init.t); init.t = setTimeout(() => { if (isOpen && !inp.value.trim() && T0 !== 'navody') draw(); }, 400); });
    addEventListener('keydown', e => {
      if (e.key === 'Escape') { if (R) end(); else if (isOpen) close(); return; }
      const a = document.activeElement, ty = a && (/^(TEXTAREA|SELECT)$/.test(a.tagName) || (a.tagName === 'INPUT' && !/^(range|checkbox|radio|button)$/.test(a.type)) || a.isContentEditable);
      if (e.key === '?' && !ty && !e.ctrlKey && !e.altKey && !e.metaKey) { e.preventDefault(); if (isOpen) close(); else { if (R) end(); open(); } }
    });
    remember();
  }
  return { init, open, close, tour, run, terms, results };
})();
