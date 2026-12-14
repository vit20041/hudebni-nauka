/* Testy: sestavení vlastního testu z libovolných cvičení učebnice a z vlastních otázek, běh, výsledky, sdílení odkazem */
'use strict';
const Testy = (() => {
  const KINDS = [['vyberte', 'výběr z možností'], ['hra', 'hraní na klaviaturu'], ['zapis', 'zápis do osnovy'], ['zpev', 'zpěv do mikrofonu'], ['ukol', 'praktické úlohy (čtyřhlas, diktáty, vyťukávání)']];
  const NEW = () => ({ n: 'Můj test', s: [], c: 20, m: 'p', t: 0, k: ['vyberte', 'hra', 'zapis'], e: 1, o: 'u', own: '' });
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const num = (x, w, f, m) => `${x} ${x === 1 ? w : x >= 2 && x <= 4 ? f : m}`;

  /* ---------- zásobník cvičení ---------- */
  const chaps = () => Chapters.filter(c => c.quizzes && c.quizzes.length);
  const earOnly = () => { const inCh = new Set(chaps().flatMap(c => c.quizzes)); return App.EarSets.flatMap(([, d]) => d).filter(d => !inCh.has(d.id)); };
  const earIds = () => new Set(App.EarSets.flatMap(([, d]) => d.map(x => x.id)));
  const reg = c => { if (!c.quizzes.every(id => ALL_QUIZZES[id])) c.render(h('div')); };
  function regEar() { earOnly().forEach(d => { ALL_QUIZZES[d.id] = ALL_QUIZZES[d.id] || d; }); }
  /* výběr (p:předmět, d:starý díl z dřívějších odkazů, c:kapitola, q:cvičení, e:) → Set id cvičení */
  function ids(sel) {
    const S = new Set(), known = new Set([...chaps().flatMap(c => c.quizzes), ...earOnly().map(d => d.id)]);
    sel.forEach(t => {
      const v = t.slice(2);
      if (t[0] === 'p') chaps().filter(c => c.k === v).forEach(c => c.quizzes.forEach(q => S.add(q)));
      if (t[0] === 'd') chaps().filter(c => String(c.dil) === v).forEach(c => c.quizzes.forEach(q => S.add(q)));
      if (t[0] === 'c') (chaps().find(c => c.id === v) || { quizzes: [] }).quizzes.forEach(q => S.add(q));
      if (t[0] === 'e') earOnly().forEach(d => S.add(d.id));
      if (t[0] === 'q' && known.has(v)) S.add(v);
    });
    return S;
  }
  /* Set id → nejkratší zápis */
  function pack(S) {
    const o = [], used = new Set();
    PARTS.forEach((p, i) => {
      const L = chaps().filter(c => c.part === i + 1); if (!L.length) return;
      if (L.every(c => c.quizzes.every(q => S.has(q)))) { o.push('p:' + p.k); L.forEach(c => c.quizzes.forEach(q => used.add(q))); }
    });
    chaps().forEach(c => { if (c.quizzes.some(q => !used.has(q)) && c.quizzes.every(q => S.has(q))) { o.push('c:' + c.id); c.quizzes.forEach(q => used.add(q)); } });
    const E = earOnly(); if (E.length && E.every(d => S.has(d.id))) { o.push('e:'); E.forEach(d => used.add(d.id)); }
    S.forEach(q => { if (!used.has(q)) o.push('q:' + q); });
    return o;
  }
  /* vlastní otázky: řádek „otázka | správná | špatná | špatná“ */
  function parseOwn(txt) {
    const ok = [], bad = [];
    String(txt || '').split('\n').forEach((l, i) => {
      if (!l.trim()) return; const p = l.split('|').map(x => x.trim()).filter(Boolean);
      if (p.length >= 3 && new Set(p.slice(1)).size === p.length - 1) ok.push({ q: p[0], a: p[1], w: p.slice(2) }); else bad.push(i + 1);
    });
    return { ok, bad };
  }
  /* kontrola nastavení (odkaz od někoho jiného může obsahovat cokoliv) */
  function clean(x) {
    const d = NEW(); if (!x || typeof x !== 'object') return null;
    const int = (v, a, b, z) => Number.isFinite(+v) ? Math.max(a, Math.min(b, Math.round(+v))) : z;
    return {
      n: typeof x.n === 'string' ? x.n.slice(0, 80) : d.n, s: Array.isArray(x.s) ? x.s.filter(t => typeof t === 'string' && /^[dcqe]:/.test(t)).slice(0, 600) : [],
      c: int(x.c, 1, 100, 20), m: x.m === 'z' ? 'z' : 'p', t: int(x.t, 0, 180, 0), k: Array.isArray(x.k) ? KINDS.map(k => k[0]).filter(k => x.k.includes(k)) : d.k,
      e: x.e ? 1 : 0, o: x.o === 'r' ? 'r' : 'u', own: typeof x.own === 'string' ? x.own.slice(0, 20000) : '',
    };
  }
  const enc = c => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(c)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  function dec(s) { try { return clean(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))))); } catch { return null; } }
  const link = c => location.href.split('#')[0] + '#/testy/' + enc(c);

  /* ---------- otázky ---------- */
  const modesOf = q => q.custom ? ['ukol'] : [q.choices && 'vyberte', q.expect && 'hra', q.write && 'zapis', q.sing && 'zpev'].filter(Boolean);
  function limit(q, kinds) { // ponechá jen povolené způsoby odpovědi
    const m = modesOf(q).filter(x => kinds.includes(x)); if (!m.length) return null;
    if (!q.custom) { if (!m.includes('vyberte')) delete q.choices; if (!m.includes('hra')) delete q.expect; if (!m.includes('zapis')) delete q.write; if (!m.includes('zpev')) delete q.sing; }
    return q;
  }
  const optsOf = (d, mode) => Object.fromEntries((d.options || []).map(o => [o.key, mode === 'r' ? pick(o.values)[0] : store.get(`qo:${d.id}:${o.key}`, o.def ?? o.values[0][0])]));
  function source(cfg) {
    const ear = earIds(), want = [...ids(cfg.s)].filter(q => cfg.e || !ear.has(q));
    regEar();
    const L = chaps().map(c => ({ c, q: c.quizzes.filter(q => want.includes(q)) })).filter(x => x.q.length);
    L.forEach(x => reg(x.c));
    const inCh = new Set(L.flatMap(x => x.q)), rest = want.filter(q => !inCh.has(q) && ALL_QUIZZES[q]);
    const G = [...L.map(x => ({ t: x.c.title, q: x.q.filter(q => ALL_QUIZZES[q]) })), ...(rest.length ? [{ t: 'Sluchová výchova', q: rest }] : [])].filter(g => g.q.length);
    return { G, own: shuffle(parseOwn(cfg.own).ok) };
  }
  function generator(cfg) {
    const src = source(cfg), seen = new Set(), own = src.own.slice(); let bag = [];
    const total = src.G.length ? cfg.c : Math.min(cfg.c, own.length);
    let left = total;
    const ownSlots = new Set(shuffle([...Array(total).keys()]).slice(0, Math.min(own.length, total)));
    let i = -1;
    return {
      total, has: total > 0,
      next() {
        i++; left--;
        if (ownSlots.has(i)) { const o = own.pop(); const a = esc(o.a); return { def: { id: null, title: 'Vlastní otázka' }, group: 'Vlastní otázky', q: { html: esc(o.q), choices: shuffle([a, ...o.w.map(esc)]), answer: a, explain: a } }; }
        for (let k = 0; k < 80 && src.G.length; k++) {
          if (!bag.length) bag = shuffle(src.G.slice());
          const g = bag.pop(), id = pick(g.q), d = ALL_QUIZZES[id];
          let q = null; try { q = d.gen(optsOf(d, cfg.o)); } catch { q = null; }
          if (!q) continue;
          const key = id + '|' + (q.html || '') + '|' + JSON.stringify(q.answer ?? (q.expect && q.expect.notes) ?? '') + (q.staff ? JSON.stringify(q.staff.items || '') : '');
          if (seen.has(key) && k < 60) continue;
          if (!limit(q, cfg.k)) continue;
          seen.add(key); return { def: d, group: g.t, q };
        }
        return null;
      },
    };
  }

  /* ---------- běh testu ---------- */
  const GRADE = [[90, 1], [75, 2], [60, 3], [45, 4], [0, 5]]; // orientační stupnice
  const grade = p => GRADE.find(x => p >= x[0])[1];
  function run(art, cfg, back) {
    art.innerHTML = ''; Snd.stopAll(); scrollTo(0, 0);
    const G = generator(cfg), res = [], t0 = Date.now(); let cur = null, over = false, timer = 0;
    const bar = h('i'), cnt = h('b', {}), clock = h('span', { class: 'clock' }), sc = h('span', { class: 'mut' });
    const host = h('div', {});
    const end = h('button', { class: 'btn ghost sm', onclick: () => finish() }, 'Ukončit a vyhodnotit');
    art.append(h('header', { class: 'chead' }, h('div', { class: 'kick' }, cfg.m === 'z' ? 'Zkouška' : 'Procvičování'), h('h1', {}, cfg.n || 'Test')), h('div', { class: 'tbar2' }, h('div', { class: 'trow' }, cnt, sc, clock, end), h('div', { class: 'tprogress' }, bar)), host);
    if (!G.has) { host.append(h('p', {}, 'V testu není žádná otázka. Vyberte aspoň jedno cvičení nebo přidejte vlastní otázku.'), h('button', { class: 'btn', onclick: back }, 'Zpět')); return; }
    const def = { id: 'test-run', title: '', gen: () => cur.q };
    const step = () => {
      if (over) return;
      if (res.length >= G.total) return finish();
      cur = G.next();
      if (!cur) { if (!res.length) { host.innerHTML = ''; host.append(h('p', {}, 'Z vybraných cvičení nejde sestavit otázka s povolenými způsoby odpovědi. Povolte jich víc, nebo vyberte jiná cvičení.'), h('button', { class: 'btn', onclick: back }, 'Zpět')); over = true; return; } return finish(); }
      def.range = cur.def.range; def.title = cur.def.title;
      cnt.textContent = `Otázka ${res.length + 1} z ${G.total}`; bar.style.width = 100 * res.length / G.total + '%';
      if (cfg.m === 'p') sc.textContent = res.length ? `správně ${res.filter(r => r.ok).length} z ${res.length}` : '';
      host.innerHTML = ''; host.append(h('p', { class: 'mut tsrc' }, cur.group));
      Quiz.mount(host, def).next();
    };
    def.exam = {
      silent: cfg.m === 'z', last: () => res.length >= G.total,
      done(ok, given) {
        const q = cur.q; if (cur.def.id) Stats.add(cur.def.id, ok);
        const lab = v => { const c = (q.choices || []).find(c => (typeof c === 'object' ? c.value : c) === v); return c === undefined ? v : typeof c === 'object' ? c.label : c; };
        const A = q.answer === undefined ? null : (Array.isArray(q.answer) ? q.answer : [q.answer]).map(lab).join(', ');
        res.push({ id: cur.def.id, title: cur.def.title, group: cur.group, html: q.html || '', staff: q.staff, ok, given, a: A, ex: q.explain || '' });
        if (cfg.m === 'z') step(); else { sc.textContent = `správně ${res.filter(r => r.ok).length} z ${res.length}`; bar.style.width = 100 * res.length / G.total + '%'; }
      },
      next: step,
    };
    if (cfg.t) { const tick = () => { if (!art.isConnected || over) return clearInterval(timer); const s = Math.max(0, cfg.t * 60 - Math.floor((Date.now() - t0) / 1000)); clock.textContent = `zbývá ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; if (!s) finish(true); }; timer = setInterval(tick, 500); tick(); }
    function finish(time) {
      if (over) return; over = true; clearInterval(timer); Snd.stopAll(); if (typeof FG !== 'undefined') FG.stop();
      const n = cfg.m === 'z' ? G.total : res.length, ok = res.filter(r => r.ok).length, p = n ? Math.round(100 * ok / n) : 0;
      if (res.length) { const H = store.get('testy:hist', []); H.unshift({ n: cfg.n, d: Date.now(), p, ok, c: n, m: cfg.m }); store.set('testy:hist', H.slice(0, 30)); }
      results(art, cfg, { res, n, ok, p, time, sec: Math.round((Date.now() - t0) / 1000) }, back);
    }
    step();
  }
  function results(art, cfg, R, back) {
    art.innerHTML = ''; scrollTo(0, 0);
    const by = {}; R.res.forEach(r => { const g = by[r.group] = by[r.group] || [0, 0]; g[1]++; if (r.ok) g[0]++; });
    const wrong = R.res.filter(r => !r.ok), wIds = [...new Set(wrong.map(r => r.id).filter(Boolean))];
    art.append(h('header', { class: 'chead' }, h('div', { class: 'kick' }, 'Výsledek'), h('h1', {}, cfg.n || 'Test')),
      h('div', { class: 'tres' }, h('b', { class: 'tpct' }, R.p + ' %'), h('div', {}, h('p', {}, `Správně ${R.ok} z ${num(R.n, 'otázky', 'otázek', 'otázek')}.${R.time ? ' Vypršel čas, nezodpovězené otázky se počítají jako chybné.' : R.res.length < R.n ? ' Nezodpovězené otázky se počítají jako chybné.' : ''}`), cfg.m === 'z' ? h('p', { html: `Orientační známka <b>${grade(R.p)}</b> <span class="mut">(90 % a víc = 1, 75 % = 2, 60 % = 3, 45 % = 4; jen pro představu, vaše škola může mít jinou stupnici)</span>` }) : null, h('p', { class: 'mut' }, `Čas ${Math.floor(R.sec / 60)} min ${R.sec % 60} s`))),
      h('div', { class: 'row2' }, h('button', { class: 'btn primary', onclick: () => run(art, cfg, back) }, 'Nový test stejného složení'),
        wIds.length ? h('button', { class: 'btn', onclick: () => run(art, { ...cfg, n: 'Opakování chyb', s: wIds.map(i => 'q:' + i), own: '', c: Math.max(10, Math.min(30, wrong.length * 3)), m: 'p', t: 0, e: 1 }, back) }, 'Procvičit cvičení, kde byly chyby') : null,
        h('button', { class: 'btn ghost', onclick: back }, 'Zpět k sestavení')));
    if (Object.keys(by).length > 1) art.append(h('h2', { class: 'hh' }, 'Podle látky'), Tbl(['Látka', 'Správně', 'Úspěšnost'], Object.entries(by).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]).map(([g, [a, b]]) => [esc(g), `${a} z ${b}`, Math.round(100 * a / b) + ' %'])));
    if (wrong.length) art.append(h('h2', { class: 'hh' }, `Chyby (${wrong.length})`), h('ol', { class: 'tlist' }, ...wrong.map(r => {
      const li = h('li', {}, h('p', { class: 'mut' }, `${r.group} · ${r.title}`), r.html ? h('div', { class: 'qtext', html: r.html }) : null);
      if (r.staff) { const w = h('div', { class: 'qstaff' }); w.append(Staff.draw({ scale: 1.3, ...r.staff })); li.append(w); }
      if (r.given !== undefined && r.given !== null) li.append(h('p', { html: 'Vaše odpověď: ' + dslash(r.given) }));
      li.append(h('p', { html: '<b>Správně:</b> ' + dslash(r.a || r.ex || 'řešení najdete přímo v cvičení v uvedené kapitole') + (r.a && r.ex && r.ex !== r.a ? ` <span class="mut">(${dslash(r.ex)})</span>` : '') }));
      return li;
    })));
    else if (R.res.length) art.append(h('p', {}, 'Bez jediné chyby.'));
  }

  /* ---------- sestavení ---------- */
  function render(main, code) {
    const art = h('article', { class: 'chap testy' }); main.append(art);
    const shared = code ? dec(code) : null;
    build(art, shared || clean(store.get('testy:draft', null)) || NEW(), shared, code && !shared);
  }
  function build(art, cfg, shared, broken) {
    art.innerHTML = ''; let S = ids(cfg.s); const ear = earIds();
    const draft = () => { cfg.s = pack(S); store.set('testy:draft', cfg); };
    const back = () => build(art, cfg);
    const sum = h('p', { class: 'tsum', 'aria-live': 'polite' }), msg = h('p', { class: 'tmsg', 'aria-live': 'polite' });
    const upd = () => {
      const c = chaps().filter(c => c.quizzes.some(q => S.has(q))).length, own = parseOwn(cfg.own);
      const n = [...S].filter(q => cfg.e || !ear.has(q)).length;
      sum.innerHTML = `V testu je <b>${num(n, 'cvičení', 'cvičení', 'cvičení')}</b> z ${num(c, 'kapitoly', 'kapitol', 'kapitol')}${own.ok.length ? ` a <b>${num(own.ok.length, 'vlastní otázka', 'vlastní otázky', 'vlastních otázek')}</b>` : ''}.`;
      go.disabled = !n && !own.ok.length; draft();
    };
    const start = () => { draft(); run(art, clean(cfg), back); };
    const go = h('button', { class: 'btn primary', onclick: start }, 'Spustit test');

    art.append(h('header', { class: 'chead' }, h('div', { class: 'kick' }, 'Nástroje'), h('h1', {}, 'Testy'), h('p', { class: 'lead' }, 'Sestavte si test z čehokoliv v učebnici, přidejte vlastní otázky a pošlete ho odkazem spolužákům.')));
    if (broken) art.append(Box('pozor', '<p>Odkaz na test je poškozený nebo neúplný. Můžete si sestavit vlastní.</p>'));
    if (shared) art.append(h('div', { class: 'box tip' }, h('p', {}, h('b', {}, 'Připravený test: '), cfg.n), h('p', { class: 'mut' }, `${num(cfg.c, 'otázka', 'otázky', 'otázek')}, ${cfg.m === 'z' ? 'zkouška' : 'procvičování'}${cfg.t ? `, ${cfg.t} min` : ''}. Můžete ho rovnou spustit, nebo si ho níže upravit.`), h('button', { class: 'btn primary', onclick: start }, 'Spustit tento test')));

    /* rychlé sestavy */
    const set = (sel, n) => { S = ids(sel); cfg.n = n; build(art, (draft(), cfg)); };
    const dh = kind => ['c:dh-prehled', ...DH.filter(d => kind === 'k' ? d.kind === 'k' : d.kind !== 'k').map(d => 'c:dh-' + d.n)];
    const all = [...PARTS.map(p => 'p:' + p.k), 'e:'];
    art.append(Sec('t-rychle', 'Rychlé sestavy', h('div', { class: 'wctl' },
      h('button', { class: 'chip', onclick: () => set(all, 'Ze všeho') }, 'ze všeho'),
      ...PARTS.filter(p => chaps().some(c => c.k === p.k)).map(p => h('button', { class: 'chip', onclick: () => set(['p:' + p.k], p.title) }, p.title)),
      h('button', { class: 'chip', onclick: () => set(dh('k'), 'Dějiny: artificiální hudba') }, 'dějiny: artificiální'),
      h('button', { class: 'chip', onclick: () => set(dh('j'), 'Dějiny: jazz a populární hudba') }, 'dějiny: jazz a populární'),
      h('button', { class: 'chip', onclick: () => set([...ear].map(q => 'q:' + q), 'Sluchová výchova') }, 'jen sluch'),
      h('button', { class: 'chip', onclick: () => set([], 'Můj test') }, 'zrušit výběr'))));

    /* strom předmětů, kapitol a cvičení */
    const tree = h('div', { class: 'ttree' });
    const tri = (el, n, all2) => { el.checked = n === all2 && all2 > 0; el.indeterminate = n > 0 && n < all2; };
    const refresh = [];
    const redraw = () => { refresh.forEach(f => f()); upd(); };
    const mkQ = (id, title) => { const cb = h('input', { type: 'checkbox', onchange: e => { if (e.target.checked) S.add(id); else S.delete(id); redraw(); } }); refresh.push(() => { cb.checked = S.has(id); }); return h('label', { class: 'chk tq' }, cb, title + (ear.has(id) ? ' (poslech)' : '')); };
    const mkGroup = (title, qs, ensure, titles) => {
      const cb = h('input', { type: 'checkbox', 'aria-label': 'Celá kapitola ' + title, onchange: e => { qs.forEach(q => e.target.checked ? S.add(q) : S.delete(q)); redraw(); } });
      const cnt = h('span', { class: 'mut' }); refresh.push(() => { const n = qs.filter(q => S.has(q)).length; tri(cb, n, qs.length); cnt.textContent = n ? `${n}/${qs.length}` : String(qs.length); });
      const box = h('div', { class: 'tqs', hidden: true }); let done = false;
      const tg = h('button', { class: 'tgl', type: 'button', 'aria-expanded': 'false', onclick: () => { if (!done) { done = true; ensure(); box.append(...qs.map(q => mkQ(q, titles(q)))); refresh.forEach(f => f()); } box.hidden = !box.hidden; tg.setAttribute('aria-expanded', String(!box.hidden)); } }, h('span', {}, title), cnt);
      return h('div', { class: 'tch' }, h('div', { class: 'tcr' }, cb, tg), box);
    };
    const title = q => (ALL_QUIZZES[q] || {}).title || q;
    PARTS.forEach((p, i) => {
      const L = chaps().filter(c => c.part === i + 1), qs = [...new Set(L.flatMap(c => c.quizzes))]; if (!L.length) return;
      const cb = h('input', { type: 'checkbox', 'aria-label': 'Celý předmět ' + p.title, onclick: e => e.stopPropagation(), onchange: e => { qs.forEach(q => e.target.checked ? S.add(q) : S.delete(q)); redraw(); } });
      const cnt = h('span', { class: 'mut' }); refresh.push(() => { const n = qs.filter(q => S.has(q)).length; tri(cb, n, qs.length); cnt.textContent = n ? `${n}/${qs.length}` : String(qs.length); });
      const d = h('details', { class: 'tpart' }, h('summary', {}, cb, h('b', {}, p.title), cnt)); let done = false;
      d.addEventListener('toggle', () => { if (done || !d.open) return; done = true; d.append(...L.map(c => mkGroup(c.title, c.quizzes, () => reg(c), title))); refresh.forEach(f => f()); });
      tree.append(d);
    });
    const E = earOnly(); if (E.length) { regEar(); tree.append(h('div', { class: 'tpart tpear' }, mkGroup('Další sluchová cvičení', E.map(d => d.id), () => { }, title))); }
    art.append(Sec('t-obsah', 'Co má v testu být', P_('Zaškrtněte celý předmět, kapitoly nebo jednotlivá cvičení (rozbalí se klepnutím na název).'), tree));

    /* vlastní otázky */
    const st = h('p', { class: 'mut', 'aria-live': 'polite' });
    const ownInfo = () => { const p = parseOwn(cfg.own); st.textContent = (p.ok.length ? `Platných otázek: ${p.ok.length}. ` : '') + (p.bad.length ? `Nerozumím řádkům: ${p.bad.join(', ')} (chybí odpovědi, nebo se opakují).` : ''); };
    const ta = h('textarea', { class: 'town', rows: 4, 'aria-label': 'Vlastní otázky', placeholder: 'Kdo napsal Rusalku? | Antonín Dvořák | Bedřich Smetana | Leoš Janáček' }); ta.value = cfg.own;
    ta.addEventListener('input', () => { cfg.own = ta.value; ownInfo(); upd(); });
    art.append(Sec('t-vlastni', 'Vlastní otázky', P_('Na každý řádek jedna otázka: otázka, správná odpověď a aspoň jedna špatná, oddělené svislou čárou <b>|</b>. Počet odpovědí je na vás, v testu se zamíchají.'), ta, st));

    /* nastavení */
    const sel = (lab, key, vals, f = v => v) => h('label', { class: 'qopt' }, h('span', {}, lab), h('select', { 'aria-label': lab, onchange: e => { cfg[key] = f(e.target.value); upd(); } }, ...vals.map(([v, l]) => h('option', { value: v, selected: String(v) === String(cfg[key]) }, l))));
    const nm = h('input', { type: 'text', class: 'tname', maxlength: 80, value: cfg.n, 'aria-label': 'Název testu', oninput: e => { cfg.n = e.target.value; draft(); } });
    const C = [5, 10, 15, 20, 30, 40, 50, 100]; if (!C.includes(cfg.c)) C.push(cfg.c); const M = [0, 5, 10, 15, 20, 30, 45, 60, 90]; if (!M.includes(cfg.t)) M.push(cfg.t);
    art.append(Sec('t-nast', 'Nastavení',
      h('label', { class: 'qopt tnm' }, h('span', {}, 'Název'), nm),
      h('div', { class: 'qopts' }, sel('Počet otázek', 'c', C.sort((a, b) => a - b).map(x => [x, x]), Number), sel('Vyhodnocení', 'm', [['p', 'procvičování: odpověď hned'], ['z', 'zkouška: výsledek až na konci']]), sel('Časový limit', 't', M.sort((a, b) => a - b).map(x => [x, x ? x + ' min' : 'bez limitu']), Number), sel('Obtížnost', 'o', [['u', 'jak mám nastaveno u cvičení'], ['r', 'náhodná']])),
      h('fieldset', { class: 'tkinds' }, h('legend', {}, 'Způsob odpovědi'), ...KINDS.map(([k, l]) => h('label', { class: 'chk' }, h('input', { type: 'checkbox', checked: cfg.k.includes(k), onchange: e => { cfg.k = KINDS.map(x => x[0]).filter(x => x === k ? e.target.checked : cfg.k.includes(x)); upd(); } }), l)),
        h('label', { class: 'chk' }, h('input', { type: 'checkbox', checked: !!cfg.e, onchange: e => { cfg.e = e.target.checked ? 1 : 0; upd(); } }), 'zařadit i poslechová cvičení')),
      P_('<span class="mut">Praktické úlohy hodnotí samy sebe, takže i ve zkoušce hned ukážou, jestli je řešení správně. Odpovědi se započítávají i do Mého pokroku.</span>')));

    /* spuštění, uložení, sdílení */
    const saved = () => store.get('testy:uloz', []).map(clean).filter(Boolean);
    const share = async c => {
      const u = link(clean(c)); msg.textContent = '';
      try { await navigator.clipboard.writeText(u); msg.textContent = 'Odkaz je zkopírovaný, pošlete ho komukoliv.' + (u.length > 6000 ? ' Je ale hodně dlouhý a některé aplikace ho můžou zkrátit; pomůže míň vlastních otázek.' : ''); }
      catch { msg.innerHTML = ''; const i = h('input', { type: 'text', class: 'tname', value: u, readonly: true, 'aria-label': 'Odkaz na test' }); msg.append('Odkaz zkopírujte odsud: ', i); i.select(); }
    };
    art.append(h('div', { class: 'tgo' }, sum, h('div', { class: 'row2' }, go,
      h('button', { class: 'btn', onclick: () => { draft(); const L = saved().filter(x => x.n !== cfg.n); L.unshift(clean(cfg)); store.set('testy:uloz', L.slice(0, 40)); msg.textContent = `Test „${cfg.n}“ je uložený v tomto prohlížeči.`; list(); } }, 'Uložit'),
      h('button', { class: 'btn', onclick: () => { draft(); share(cfg); } }, 'Zkopírovat odkaz')), msg));
    const mine = h('div', {}); art.append(mine);
    function list() {
      mine.innerHTML = ''; const L = saved(), H = store.get('testy:hist', []);
      if (L.length) mine.append(Sec('t-ulozene', 'Uložené testy', h('ul', { class: 'tsaved' }, ...L.map(c => h('li', {}, h('div', {}, h('b', {}, c.n), h('span', { class: 'mut' }, ` ${num(c.c, 'otázka', 'otázky', 'otázek')}, ${c.m === 'z' ? 'zkouška' : 'procvičování'}`)), h('div', { class: 'row2' },
        h('button', { class: 'btn sm', onclick: () => run(art, c, () => build(art, c)) }, 'Spustit'), h('button', { class: 'btn sm ghost', onclick: () => { build(art, c); scrollTo(0, 0); } }, 'Upravit'), h('button', { class: 'btn sm ghost', onclick: () => share(c) }, 'Odkaz'),
        h('button', { class: 'btn sm ghost', onclick: () => { if (confirm(`Smazat test „${c.n}“?`)) { store.set('testy:uloz', saved().filter(x => x.n !== c.n)); list(); } } }, 'Smazat')))))));
      if (H.length) mine.append(Sec('t-hist', 'Poslední výsledky', Tbl(['Datum', 'Test', 'Výsledek'], H.slice(0, 12).map(x => [new Date(x.d).toLocaleDateString('cs-CZ'), esc(x.n), `${x.p} % (${x.ok} z ${x.c})`]))));
    }
    list(); redraw(); ownInfo();
  }
  return { render, enc, dec, ids, pack, generator, clean, parseOwn, NEW };
})();
