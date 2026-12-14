/* Testeři: přezdívka, připomínky ke stránce, hodnocení cvičení, „Moje připomínky“ (#/pripominky) a správa (#/sprava).
   Data jsou v Supabase (tabulka pripominky, viz tools/supabase.sql). Dokud URL a klíč nejsou vyplněné,
   připomínky čekají v prohlížeči a odešlou se samy, jakmile bude databáze nastavená. */
'use strict';
const Tester = (() => {
  /* ===== nastavení: adresa projektu a veřejný (anon / publishable) klíč ze Supabase → Project Settings → API ===== */
  const SB_URL = 'https://qobsuyxslzkmlxelkgbo.supabase.co';
  const SB_KEY = 'sb_publishable_AS7i5p5lqdiWi-IK6dW_ow_X_BIqGaq'; // veřejný klíč, smí být ve zdrojáku (data chrání RLS)
  const SB_LIB = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
  const on = () => !!(SB_URL && SB_KEY);

  const DRUH = [['chyba', 'Chyba na stránce'], ['reseni', 'Chyba v řešení cvičení'], ['nejasne', 'Nejasný výklad'], ['napad', 'Nápad, co přidat'], ['jine', 'Jiné']];
  const DRUH_N = Object.fromEntries([...DRUH, ['hodnoceni', 'Hodnocení cvičení']]);
  const STAV = [['nova', 'nová'], ['resi_se', 'řeší se'], ['hotovo', 'hotovo'], ['zamitnuto', 'nebude se dělat']];
  const STAV_N = Object.fromEntries(STAV);
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const kdy = t => new Date(t).toLocaleString('cs-CZ', { day: 'numeric', month: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  /* ---------- přezdívka ---------- */
  const nick = () => store.get('nick', '');
  const setNick = n => { store.set('nick', String(n || '').trim().slice(0, 40)); drawChip(); };
  let chip = null;
  function drawChip() {
    if (!chip) return;
    const n = nick();
    chip.textContent = n ? n : 'Jméno';
    chip.title = n ? `Připomínky odesíláte jako ${n} (kliknutím změníte)` : 'Zadejte jméno nebo přezdívku, pod kterou budete posílat připomínky';
    chip.classList.toggle('none', !n);
  }

  /* ---------- dialog ---------- */
  function dialog(title, ...kids) {
    const close = () => { wrap.remove(); removeEventListener('keydown', key, true); };
    const key = e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
    const wrap = h('div', { class: 'tdlg', onclick: e => { if (e.target === wrap) close(); } },
      h('div', { class: 'tdbox', role: 'dialog', 'aria-modal': 'true', 'aria-label': title },
        h('div', { class: 'tdhead' }, h('h3', {}, title), h('button', { class: 'tdx', type: 'button', 'aria-label': 'Zavřít', onclick: () => close() }, '×')),
        ...kids));
    addEventListener('keydown', key, true);
    document.body.append(wrap);
    const f = wrap.querySelector('input, textarea, select'); if (f) setTimeout(() => f.focus(), 30);
    return { close, wrap };
  }

  function askNick(then) {
    const inp = h('input', { type: 'text', class: 'tin', maxlength: 40, value: nick(), placeholder: 'např. Mgr. Novák nebo Jana (2.B)', autocomplete: 'nickname' });
    const save = () => { const v = inp.value.trim(); if (!v) { inp.focus(); return; } setNick(v); d.close(); if (then) then(); };
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); save(); } });
    const d = dialog('Jméno nebo přezdívka',
      h('p', { html: 'Zadejte prosím jméno nebo přezdívku, pod kterou budou odcházet Vaše připomínky a hodnocení. Uloží se pouze v tomto prohlížeči a odesílá se jen spolu s připomínkou.' }),
      inp,
      h('div', { class: 'tdrow' }, h('button', { class: 'btn primary', type: 'button', onclick: save }, 'Uložit'),
        nick() ? h('button', { class: 'btn ghost', type: 'button', onclick: () => { setNick(''); d.close(); } }, 'Odebrat jméno')
          : h('button', { class: 'btn ghost', type: 'button', onclick: () => { store.set('nickAsked', 1); d.close(); if (then) then(); } }, 'Pokračovat bez jména')));
    store.set('nickAsked', 1);
  }

  /* ---------- kde právě jsem ---------- */
  function where() {
    const hash = location.hash || '#/';
    const h1 = document.querySelector('#main h1');
    const sec = [...document.querySelectorAll('#main section.sec')].filter(s => s.getBoundingClientRect().top < innerHeight * 0.4).pop();
    return { stranka: hash.replace(/^#\/?/, '').split('/')[0] || 'uvod', nazev: [h1 ? h1.textContent : 'Úvodní stránka', sec ? sec.querySelector('h2').textContent : ''].filter(Boolean).join(' › ').slice(0, 200) };
  }

  /* ---------- Supabase ---------- */
  let sbP = null;
  function sb() {
    if (!on()) return Promise.reject(new Error('Databáze není nastavená'));
    if (!sbP) sbP = new Promise((res, rej) => {
      if (window.supabase) return res(window.supabase.createClient(SB_URL, SB_KEY));
      const s = document.createElement('script'); s.src = SB_LIB; s.async = true;
      s.onload = () => res(window.supabase.createClient(SB_URL, SB_KEY));
      s.onerror = () => { sbP = null; rej(new Error('Nepodařilo se načíst knihovnu Supabase')); };
      document.head.append(s);
    });
    return sbP;
  }
  /* tester = anonymní uživatel; správce = přihlášení e-mailem a heslem */
  async function user(anon = true) {
    const c = await sb();
    const { data } = await c.auth.getSession();
    if (data.session) return { c, u: data.session.user };
    if (!anon) return { c, u: null };
    const r = await c.auth.signInAnonymously();
    if (r.error) throw r.error;
    return { c, u: r.data.user };
  }

  /* fronta: co se neodeslalo, čeká v prohlížeči */
  const queue = () => store.get('fbq', []);
  async function flush() {
    const q = queue(); if (!q.length || !on()) return 0;
    try {
      const { c, u } = await user();
      const { error } = await c.from('pripominky').insert(q.map(x => ({ ...x, user_id: u.id })));
      if (error) throw error;
      store.set('fbq', []); store.set('fbSent', 1);
      return q.length;
    } catch (e) { console.warn('Připomínky se zatím neodeslaly:', e.message || e); return -1; }
  }
  async function send(row) {
    const full = { nick: nick() || 'bez jména', prohlizec: navigator.userAgent.slice(0, 200), klient_kdy: new Date().toISOString(), ...row };
    store.set('fbq', [...queue(), full]);
    if (!on()) return 'fronta';
    return (await flush()) > 0 ? 'ok' : 'fronta';
  }

  /* ---------- formulář připomínky ---------- */
  function feedback(pre = {}) {
    if (!nick() && !store.get('nickAsked', 0)) return askNick(() => feedback(pre));
    const w = where();
    const druh = h('select', { class: 'tin' }, ...DRUH.map(([v, l]) => h('option', { value: v, selected: v === (pre.druh || 'chyba') }, l)));
    const txt = h('textarea', { class: 'tin', rows: 6, maxlength: 4000, placeholder: 'Popište prosím, co je chybně nebo co by bylo vhodné doplnit. Pomůže i konkrétní příklad, tón nebo akord.' });
    const out = h('p', { class: 'tmsg', 'aria-live': 'polite' });
    const go = h('button', { class: 'btn primary', type: 'button', onclick: async () => {
      const t = txt.value.trim(); if (!t) { txt.focus(); out.textContent = 'Vyplňte prosím text připomínky.'; return; }
      go.disabled = true; out.textContent = 'Odesílám…';
      const r = await send({ druh: druh.value, text: t, stranka: w.stranka, nazev: w.nazev, cviceni: pre.cviceni || null });
      out.innerHTML = r === 'ok' ? '<b>Děkujeme, připomínka byla odeslána.</b> Odpověď najdete v části <a href="#/pripominky">Moje připomínky</a>.' : '<b>Děkujeme, připomínka je uložena.</b> Odešle se automaticky, jakmile bude k dispozici spojení.';
      txt.value = ''; go.disabled = false; drawBadge();
      setTimeout(() => { if (out.isConnected && !txt.value) d.close(); }, 2600);
    } }, 'Odeslat');
    const d = dialog('Připomínka',
      h('p', { class: 'tsub', html: `Stránka: <b>${esc(w.nazev)}</b>${pre.cvTitle ? `<br>Cvičení: <b>${esc(pre.cvTitle)}</b>` : ''}<br>Odesílá: <b>${esc(nick() || 'bez jména')}</b> <a href="#" class="tchg">změnit</a>` }),
      h('label', { class: 'tlab' }, 'Druh', druh), h('label', { class: 'tlab' }, 'Text', txt),
      h('div', { class: 'tdrow' }, go, h('a', { href: '#/pripominky', class: 'btn ghost', onclick: () => d.close() }, 'Moje připomínky')), out);
    d.wrap.querySelector('.tchg').addEventListener('click', e => { e.preventDefault(); d.close(); askNick(() => feedback(pre)); });
  }

  /* ---------- hodnocení cvičení (volá Quiz.mount) ---------- */
  function quizBar(def, box) {
    const key = 'rt:' + def.id, cur = store.get(key, 0);
    const bar = h('div', { class: 'trate' }, h('span', { class: 'mut' }, 'Je cvičení užitečné?'));
    const mk = (v, ic, lab) => h('button', { class: 'chip' + (cur === v ? ' on' : ''), type: 'button', title: lab, 'aria-label': lab, 'aria-pressed': String(cur === v), onclick: async e => {
      store.set(key, v); $$('.chip', bar).forEach(b => { b.classList.remove('on'); b.setAttribute('aria-pressed', 'false'); });
      e.currentTarget.classList.add('on'); e.currentTarget.setAttribute('aria-pressed', 'true');
      const w = where(), s = Stats.get(def.id);
      await send({ druh: 'hodnoceni', hodnoceni: v, cviceni: def.id, text: `${def.title} · ${v > 0 ? 'užitečné' : 'neužitečné'} · úspěšnost ${Stats.pct(def.id) ?? '–'} % z ${s.n} pokusů`, stranka: w.stranka, nazev: w.nazev });
      if (v < 0) feedback({ druh: 'reseni', cviceni: def.id, cvTitle: def.title });
    } }, ic);
    bar.append(mk(1, '👍 Ano', 'Cvičení je užitečné'), mk(-1, '👎 Ne', 'Cvičení není užitečné'),
      h('button', { class: 'chip', type: 'button', onclick: () => feedback({ druh: 'reseni', cviceni: def.id, cvTitle: def.title }) }, '✎ Připomínka k cvičení'));
    box.append(bar);
  }

  /* ---------- odznak u nové odpovědi ---------- */
  let badgeBtn = null;
  async function drawBadge() {
    if (!badgeBtn || !on() || !store.get('fbSent', 0)) return;
    try {
      const { c, u } = await user();
      const { data } = await c.from('pripominky').select('id, odpoved_kdy').eq('user_id', u.id).not('odpoved', 'is', null);
      const seen = store.get('fbSeen', 0), n = (data || []).filter(r => +new Date(r.odpoved_kdy) > seen).length;
      badgeBtn.classList.toggle('new', n > 0); badgeBtn.title = n ? `Máte ${n} ${n === 1 ? 'novou odpověď' : n < 5 ? 'nové odpovědi' : 'nových odpovědí'} na připomínky` : 'Napsat připomínku k této stránce';
    } catch { }
  }

  /* ---------- stránka Moje připomínky ---------- */
  const page = (main, kick, title, lead) => {
    const art = h('article', { class: 'chap' });
    art.append(h('header', { class: 'chead' }, h('div', { class: 'kick' }, kick), h('h1', {}, title), lead ? h('p', { class: 'lead', html: lead }) : null));
    const body = h('div', { class: 'cbody' }); art.append(body); main.append(art); return body;
  };
  function item(r, adm) {
    const el = h('div', { class: 'titem s-' + r.stav },
      h('div', { class: 'tmeta', html: `<b>${esc(DRUH_N[r.druh] || r.druh)}</b>${r.hodnoceni ? ` ${r.hodnoceni > 0 ? '👍' : '👎'}` : ''} · ${kdy(r.created_at)}${adm ? ` · <b>${esc(r.nick)}</b>` : ''} · <a href="#/${esc(r.stranka)}">${esc(r.nazev || r.stranka)}</a>${r.cviceni ? ` · cvičení <code>${esc(r.cviceni)}</code>` : ''} <span class="tstav">${esc(STAV_N[r.stav] || r.stav)}</span>` }),
      h('div', { class: 'ttext' }, r.text || ''),
      r.odpoved ? h('div', { class: 'todp' }, h('b', {}, 'Odpověď'), r.odpoved_kdy ? h('span', { class: 'mut' }, ' · ' + kdy(r.odpoved_kdy)) : null, h('div', {}, r.odpoved)) : null);
    return el;
  }
  async function renderMine(main) {
    const b = page(main, 'Zpětná vazba', 'Moje připomínky', 'Přehled odeslaných připomínek, jejich stav a odpovědi správce. Připomínky jsou vázány na tento prohlížeč.');
    b.append(h('div', { class: 'tdrow' }, h('button', { class: 'btn primary', type: 'button', onclick: () => feedback() }, '✎ Nová připomínka'), h('button', { class: 'btn ghost', type: 'button', onclick: () => askNick(() => App.route()) }, nick() ? `Jméno: ${nick()}` : 'Zadat jméno')));
    if (on() && queue().length) await flush();
    const q = queue();
    if (q.length) b.append(Sec('ceka', `Čeká na odeslání (${q.length})`, P_(on() ? 'Připomínky se zatím nepodařilo odeslat; odeslání se zopakuje automaticky.' : 'Spojení zatím není k dispozici, připomínky se odešlou automaticky později.'), h('div', {}, ...q.map(r => item({ ...r, created_at: r.klient_kdy, stav: 'nova' })))));
    if (!on()) return;
    const box = h('div', {}, P_('Načítám…')); b.append(Sec('odeslane', 'Odeslané', box));
    try {
      const { c, u } = await user(!!store.get('fbSent', 0));
      if (!u) { box.innerHTML = ''; box.append(P_('Z tohoto prohlížeče zatím nebyla odeslána žádná připomínka.')); return; }
      const { data, error } = await c.from('pripominky').select('*').eq('user_id', u.id).order('created_at', { ascending: false });
      if (error) throw error;
      box.innerHTML = '';
      if (!data.length) box.append(P_('Z tohoto prohlížeče zatím nebyla odeslána žádná připomínka.'));
      data.filter(r => r.druh !== 'hodnoceni' || r.odpoved).forEach(r => box.append(item(r)));
      const rt = data.filter(r => r.druh === 'hodnoceni' && !r.odpoved).length;
      if (rt) box.append(P_(`<span class="mut">K tomu ${rt} hodnocení cvičení.</span>`));
      store.set('fbSeen', Date.now()); drawBadge();
    } catch (e) { box.innerHTML = ''; box.append(Box('pozor', `<p>Připomínky se nepodařilo načíst: ${esc(e.message || e)}</p>`)); }
  }

  /* ---------- správa ---------- */
  let admin = false;
  async function renderAdmin(main) {
    const b = page(main, 'Pro správce', 'Připomínky testerů');
    if (!on()) { b.append(Box('pozor', '<p>Databáze ještě není nastavená. Postup je v souboru <code>tools/supabase.md</code>; po vyplnění <code>SB_URL</code> a <code>SB_KEY</code> v <code>js/tester.js</code> se tu připomínky objeví.</p>')); return; }
    const box = h('div', {}, P_('Načítám…')); b.append(box);
    let c, u;
    try { ({ c, u } = await user(false)); } catch (e) { box.innerHTML = ''; box.append(Box('pozor', `<p>${esc(e.message || e)}</p>`)); return; }
    if (!u || u.is_anonymous) {
      box.innerHTML = '';
      const em = h('input', { type: 'email', class: 'tin', placeholder: 'e-mail správce', autocomplete: 'username' });
      const pw = h('input', { type: 'password', class: 'tin', placeholder: 'heslo', autocomplete: 'current-password' });
      const msg = h('p', { class: 'tmsg' });
      const login = async () => {
        msg.textContent = 'Přihlašuji…';
        if (u && u.is_anonymous) await c.auth.signOut();
        const r = await c.auth.signInWithPassword({ email: em.value.trim(), password: pw.value });
        if (r.error) { msg.textContent = 'Přihlášení se nepovedlo: ' + r.error.message; return; }
        App.route();
      };
      pw.addEventListener('keydown', e => { if (e.key === 'Enter') login(); });
      box.append(P_('Přihlaste se účtem správce.' + (u && u.is_anonymous ? ' V tomto prohlížeči jsou již odeslané připomínky pod anonymním účtem; po přihlášení správce budou k dispozici pouze ve správě.' : '')), h('div', { class: 'tform' }, em, pw, h('button', { class: 'btn primary', type: 'button', onclick: login }, 'Přihlásit')), msg);
      return;
    }
    const { data: sp } = await c.from('spravci').select('user_id').eq('user_id', u.id);
    if (!sp || !sp.length) { box.innerHTML = ''; box.append(Box('pozor', `<p>Účet ${esc(u.email)} není mezi správci. Přidejte ho do tabulky <code>spravci</code> (viz <code>tools/supabase.md</code>).</p>`), h('button', { class: 'btn ghost', onclick: async () => { await c.auth.signOut(); App.route(); } }, 'Odhlásit')); return; }
    admin = true;
    const { data, error } = await c.from('pripominky').select('*').order('created_at', { ascending: false }).limit(1000);
    if (error) { box.innerHTML = ''; box.append(Box('pozor', `<p>${esc(error.message)}</p>`)); return; }
    box.innerHTML = '';
    const F = { stav: store.get('adm:stav', 'otevrene'), druh: store.get('adm:druh', ''), nick: '', q: '' };
    const nicks = [...new Set(data.map(r => r.nick))].sort((a, b) => a.localeCompare(b, 'cs'));
    const sel = (k, opts) => h('select', { class: 'tin sm', onchange: e => { F[k] = e.target.value; if (k !== 'nick') store.set('adm:' + k, F[k]); draw(); } }, ...opts.map(([v, l]) => h('option', { value: v, selected: F[k] === v }, l)));
    const qi = h('input', { type: 'search', class: 'tin sm', placeholder: 'Hledat v textu', oninput: e => { F.q = e.target.value.toLowerCase(); draw(); } });
    const list = h('div'), sum = h('p', { class: 'mut' });
    // souhrn testerů a hodnocení cvičení
    const per = {}; data.forEach(r => { const p = per[r.nick] || (per[r.nick] = { n: 0, rt: 0, last: r.created_at }); if (r.druh === 'hodnoceni') p.rt++; else p.n++; });
    const rq = {}; data.filter(r => r.druh === 'hodnoceni').forEach(r => { const k = r.user_id + r.cviceni; const x = rq[r.cviceni] || (rq[r.cviceni] = { up: 0, dn: 0, seen: new Set() }); if (x.seen.has(k)) return; x.seen.add(k); if (r.hodnoceni > 0) x.up++; else x.dn++; });
    b.prepend(h('div', { class: 'tdrow' }, h('span', { class: 'mut' }, `Přihlášen: ${u.email}`), h('button', { class: 'btn ghost sm', onclick: async () => { await c.auth.signOut(); admin = false; App.route(); } }, 'Odhlásit'), h('button', { class: 'btn ghost sm', onclick: () => csv(data) }, 'Stáhnout CSV')));
    box.append(
      h('div', { class: 'tfilt' }, sel('stav', [['otevrene', 'nevyřízené'], ['', 'všechny stavy'], ...STAV]), sel('druh', [['', 'všechny druhy'], ['bez', 'bez hodnocení'], ...DRUH, ['hodnoceni', 'hodnocení cvičení']]), sel('nick', [['', 'všichni testeři'], ...nicks.map(n => [n, n])]), qi), sum, list,
      h('details', { class: 'svpd' }, h('summary', {}, `Testeři (${nicks.length})`), Tbl(['Přezdívka', 'Připomínek', 'Hodnocení', 'Poslední'], Object.entries(per).sort((a, b) => b[1].last.localeCompare(a[1].last)).map(([n, p]) => [esc(n), p.n, p.rt, kdy(p.last)]))),
      h('details', { class: 'svpd' }, h('summary', {}, `Hodnocení cvičení (${Object.keys(rq).length})`), Tbl(['Cvičení', '👍', '👎'], Object.entries(rq).sort((a, b) => (b[1].dn - b[1].up) - (a[1].dn - a[1].up)).map(([id, x]) => [`${esc((ALL_QUIZZES[id] || {}).title || id)} <code>${esc(id)}</code>`, x.up, x.dn]))));
    function draw() {
      const L = data.filter(r => (F.stav === 'otevrene' ? ['nova', 'resi_se'].includes(r.stav) : !F.stav || r.stav === F.stav)
        && (!F.druh || (F.druh === 'bez' ? r.druh !== 'hodnoceni' : r.druh === F.druh)) && (!F.nick || r.nick === F.nick)
        && (!F.q || `${r.text} ${r.nazev} ${r.odpoved || ''}`.toLowerCase().includes(F.q)));
      sum.textContent = `Zobrazeno ${L.length} z ${data.length}. Nových: ${data.filter(r => r.stav === 'nova').length}.`;
      list.innerHTML = '';
      L.slice(0, 300).forEach(r => {
        const el = item(r, true);
        const ta = h('textarea', { class: 'tin', rows: 2, placeholder: 'Odpověď testerovi (uvidí ji v Mých připomínkách)' }); ta.value = r.odpoved || '';
        const st = h('select', { class: 'tin sm' }, ...STAV.map(([v, l]) => h('option', { value: v, selected: r.stav === v }, l)));
        const m = h('span', { class: 'mut' });
        const save = async () => {
          const odp = ta.value.trim() || null;
          const patch = { stav: st.value, odpoved: odp, odpoved_kdy: odp && odp !== r.odpoved ? new Date().toISOString() : r.odpoved_kdy };
          m.textContent = 'Ukládám…';
          const { error: e } = await c.from('pripominky').update(patch).eq('id', r.id);
          if (e) { m.textContent = 'Chyba: ' + e.message; return; }
          Object.assign(r, patch); m.textContent = 'Uloženo.'; setTimeout(draw, 700);
        };
        el.append(h('div', { class: 'tadm' }, ta, h('div', { class: 'tdrow' }, st, h('button', { class: 'btn sm primary', type: 'button', onclick: save }, 'Uložit'),
          h('button', { class: 'btn sm ghost', type: 'button', onclick: async () => { if (!confirm('Smazat tuto připomínku natrvalo?')) return; const { error: e } = await c.from('pripominky').delete().eq('id', r.id); if (e) { m.textContent = e.message; return; } data.splice(data.indexOf(r), 1); draw(); } }, 'Smazat'), m)));
        list.append(el);
      });
      if (!L.length) list.append(P_('Nic tu není.'));
    }
    draw();
  }
  function csv(rows) {
    const cols = ['id', 'created_at', 'nick', 'druh', 'hodnoceni', 'stranka', 'nazev', 'cviceni', 'text', 'stav', 'odpoved', 'odpoved_kdy', 'prohlizec'];
    const q = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const blob = new Blob(['﻿' + [cols.join(';'), ...rows.map(r => cols.map(k => q(r[k])).join(';'))].join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const a = h('a', { href: URL.createObjectURL(blob), download: `pripominky-${new Date().toISOString().slice(0, 10)}.csv` }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  function init() {
    const tr = $('.tright');
    chip = h('button', { class: 'tnick', type: 'button', onclick: () => askNick() });
    badgeBtn = h('button', { class: 'tfb', type: 'button', title: 'Napsat připomínku k této stránce', 'aria-label': 'Připomínka', onclick: () => feedback() }, h('span', { 'aria-hidden': 'true' }, '✎'), h('span', { class: 'tft' }, 'Připomínka'));
    tr.insertBefore(chip, tr.firstChild.nextSibling);
    tr.insertBefore(badgeBtn, $('#asbtn') || $('#theme'));
    drawChip();
    if (!nick() && !store.get('nickAsked', 0)) setTimeout(() => { if (!document.querySelector('.tdlg, .ascard')) askNick(); }, 1500);
    if (queue().length) flush().then(drawBadge); else drawBadge();
    addEventListener('online', () => flush());
  }
  return { init, feedback, quizBar, renderMine, renderAdmin, nick, on };
})();
