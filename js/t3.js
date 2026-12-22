/* 3D simulace: seznam scén, přepínač 2D/3D u simulací nástrojů, stránka #/3d.
   Three.js (js/vendor) a scény (js/t3-*.js, moduly) se stahují až po otevření první 3D simulace. */
'use strict';
const T3 = (() => {
  const VER = (document.currentScript.src.split('?')[1] || '');
  const IC = p => `<svg viewBox="0 0 64 64" fill="none" style="stroke:var(--hl)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${p}</svg>`;
  /* f: soubor se scénou, sim: id simulace ve 2D (přepínač), ch + sec: kapitola a oddíl, za který se scéna vloží */
  const G = [
    ['Nástroje', [
      { id: 'housle', f: 'struny', sim: 'housle', t: 'Housle', s: 'části, duše a basový trámec, rozklad', i: '<path d="M32 4v22M28 8h8M32 26c-8 0-9 7-6 11-5 3-9 21 6 21s11-18 6-21c3-4 2-11-6-11zM29 42v7M35 42v7"/>' },
      { id: 'kytara', f: 'struny', sim: 'kytara', t: 'Kytara', s: 'korpus, žebrování a pražce, rozklad', i: '<path d="M29 4h6v6h-6zM32 10v18M32 28c-9 0-9 8-6 11-7 4-8 21 6 21s13-17 6-21c3-3 3-11-6-11z"/><circle cx="32" cy="42" r="4"/>' },
      { id: 'trubka', f: 'dechy', sim: 'trubka', t: 'Trubka', s: 'ventily a cesta vzduchu', i: '<path d="M4 28h38c8 0 14-4 18-10v24c-4-6-10-10-18-10M20 28v10c0 6 4 8 8 8h14c5 0 7-4 7-7s-2-6-6-7M27 20v26M33 20v26M39 20v26"/>' },
      { id: 'trombon', f: 'dechy', sim: 'trombon', t: 'Trombon', s: 'snižec a sedm poloh', i: '<path d="M4 24h50c5 0 7 3 7 6s-2 6-7 6H12M12 36c-6 0-8 10 0 10h22c6 0 10 3 12 8V38c-2 5-6 8-12 8"/>' },
      { id: 'klarinet', f: 'dechy', sim: 'cast-klarinet', t: 'Klarinet', s: 'díly, hubička a plátek, rozklad', i: '<path d="M10 54l6 6 8-10-4-4zM20 46l26-30 4 4-26 30M46 16l8-10 4 3-8 11M30 38l3 3M35 32l3 3M40 26l3 3"/>' },
      { id: 'fletna', f: 'dechy', sim: 'cast-fletna', t: 'Flétna', s: 'hlavice, tělo a nožka, rozklad', i: '<path d="M6 54L54 6l4 4L10 58zM44 14l4 4"/><circle cx="34" cy="28" r="3"/><circle cx="28" cy="34" r="3"/><circle cx="22" cy="40" r="3"/>' },
      { id: 'kridlo', f: 'klavir', sim: 'kridlo', t: 'Křídlo', s: 'víko, rám, struny a kladívka, hraní na klávesy', i: '<path d="M8 40V24c0-4 3-6 8-6h16c6 0 6 8 12 10 8 2 12 4 12 12zM8 40h48M12 40v16M52 40v16M34 40v16M16 18L42 4l12 22"/>' },
      { id: 'tympany', f: 'klavir', sim: 'tympany', t: 'Tympán', s: 'pedál, napětí blány a kmitání', i: '<ellipse cx="32" cy="20" rx="24" ry="7"/><path d="M8 20c0 18 10 26 24 26s24-8 24-26M20 44l-6 14M44 44l6 14M26 58h12"/>' },
    ]],
    ['Akustika', [
      { id: 'struna', f: 'akustika', ch: 'ni-akustika', sec: 'trubice', t: 'Kmitání struny', s: 'jak se z harmonických tónů složí výsledný kmit', i: '<path d="M4 32q14-26 28 0t28 0M4 32q14 26 28 0t28 0" /><path d="M4 32h56" opacity=".5"/>' },
      { id: 'blana', f: 'akustika', ch: 'ni-akustika', sec: 'trubice', t: 'Kmitání blány', s: 'módy kruhové blány a uzlové čáry', i: '<ellipse cx="32" cy="36" rx="27" ry="12"/><path d="M5 36q13-24 27 0t27 0"/>' },
      { id: 'sal', f: 'akustika', ch: 'ni-akustika', sec: 'trubice', t: 'Zvuk v místnosti', s: 'šíření vlny, odrazy, pohltivost stěn a ohyb', i: '<path d="M6 46L26 32h32L42 46zM6 46V24L26 10h32v22M26 10v22"/><ellipse cx="33" cy="39" rx="6" ry="2.5"/><ellipse cx="33" cy="39" rx="12" ry="5"/>' },
    ]],
    ['Harmonie', [
      { id: 'spirala', f: 'harmonie', ch: 'stupnice', sec: 'predznamenani', t: 'Kvintová spirála', s: 'tóniny, předznamenání a enharmonická záměna', i: '<path d="M32 8c14 0 22 4 22 9s-10 9-22 9-22 4-22 9 10 9 22 9 22 4 22 9"/><circle cx="54" cy="17" r="3"/><circle cx="10" cy="35" r="3"/><circle cx="54" cy="53" r="3"/>' },
      { id: 'tonnetz', f: 'harmonie', ch: 'h-modulace', sec: 'pribuznost', t: 'Síť příbuzných akordů', s: 'durové a mollové kvintakordy se společnými tóny', i: '<path d="M8 48L20 28l12 20 12-20 12 20zM20 28h24M20 28L32 8l12 20"/>' },
    ]],
    ['Tělesa', [
      { id: 'orchestr', f: 'orchestr', ch: 'ni-telesa', sec: 'orchestr', t: 'Orchestr na pódiu', s: 'rozsazení, počty hráčů a zvuk skupin', i: '<path d="M6 50a26 26 0 0152 0M16 50a16 16 0 0132 0M26 50a6 6 0 0112 0"/><circle cx="32" cy="56" r="2.5"/>' },
    ]],
  ];
  const ALL = G.flatMap(g => g[1]), by = id => ALL.find(x => x.id === id);

  let core = null; const files = {};
  const url = f => new URL(`js/${f}?${VER}`, document.baseURI).href;
  function load(f) {
    core = core || import(url('t3-jadro.js')).catch(e => { core = null; throw e; });
    files[f] = files[f] || import(url(`t3-${f}.js`)).catch(e => { delete files[f]; throw e; });
    return Promise.all([core, files[f]]);
  }
  /* otevře scénu v prvku host; vrací Promise */
  async function open(host, d) {
    host.innerHTML = ''; host.append(h('div', { class: 't3' }, h('p', { class: 't3m', role: 'status' }, 'Načítám 3D…')));
    try { const [c, m] = await load(d.f); if (host.isConnected) c.mount(host, d, m.scenes[d.id]); return true; }
    catch (e) {
      console.error(e); host.innerHTML = '';
      host.append(h('div', { class: 't3' }, h('div', { class: 't3m' }, h('p', {}, e && e.webgl ? 'Tento prohlížeč nebo zařízení neumí zobrazit 3D (chybí WebGL).' : 'Scénu se nepodařilo načíst. Zkontrolujte připojení k internetu.'), h('button', { class: 'btn sm', type: 'button', onclick: () => open(host, d) }, 'Zkusit znovu'))));
      return false;
    }
  }
  /* samostatná scéna v kapitole: nejdřív jen tlačítko */
  function card(d) {
    const host = h('div', {});
    host.append(h('button', { class: 't3 t3p', type: 'button', html: `${IC(d.i)}<b>${d.t} ve 3D</b><span>${d.s}</span><i>Otevřít</i>`, onclick: () => open(host, d) }));
    return Object.assign(Wid(d.t, host), { id: '3d-' + d.id });
  }
  /* přepínač 2D / 3D kolem hotové simulace */
  function both(d, flat) {
    const host = h('div', { hidden: true }), w3 = h('div', { class: 'wid', hidden: true }, h('div', { class: 'wt' }, d.t + ' ve 3D'), host); host.hidden = false;
    let on = false;
    const bs = [['2D nákres', false], ['3D model', true]].map(([l, v]) => h('button', { type: 'button', 'aria-pressed': String(!v), class: v ? '' : 'on', onclick: () => set(v) }, l));
    const set = v => {
      if (v === on) return; on = v; bs.forEach((b, i) => { b.classList.toggle('on', !!i === on); b.setAttribute('aria-pressed', String(!!i === on)); });
      flat.hidden = on; w3.hidden = !on; Snd.stopAll();
      if (on) open(host, d); else host.innerHTML = '';
    };
    return h('div', { class: 't3sw' }, h('div', { class: 'vysw', role: 'group', 'aria-label': 'Zobrazení simulace' }, ...bs), flat, w3);
  }
  ALL.forEach(d => {
    if (d.sim) { const s = SIM.REG[d.sim]; if (!s) return; d.ch = s.ch; const o = s.wid; s.wid = function (...a) { return both(d, o.apply(this, a)); }; }
  });
  [...new Set(ALL.filter(d => d.sec).map(d => d.ch))].forEach(id => {
    const c = Chapters.find(x => x.id === id); if (!c) return; const r = c.render;
    c.render = function (b) {
      const o = r.call(this, b);
      ALL.filter(d => d.ch === id && d.sec).forEach(d => { const s = [...b.children].find(x => x.id === d.sec); if (s) s.append(card(d)); else b.append(card(d)); });
      return o;
    };
  });

  /* stránka #/3d a #/3d/<scéna> */
  function render(main, id) {
    const d = by(id), art = h('article', { class: 'chap' });
    if (d) {
      const host = h('div', {}), c = Chapters.find(x => x.id === d.ch);
      art.append(h('header', { class: 'chead' }, h('div', { class: 'kick' }, h('a', { href: '#/3d' }, '3D simulace')), h('h1', {}, d.t)), host,
        c ? h('p', {}, 'Výklad k tématu: ', h('a', { href: `#/${c.id}/${d.sim ? 'sim-' + d.sim : d.sec}` }, c.title), '.') : null);
      main.append(art); open(host, d); return;
    }
    art.append(h('header', { class: 'chead' }, h('h1', {}, '3D simulace'), h('p', { class: 'lead' }, 'Modely se otáčejí myší nebo prstem, dají se přiblížit a většina i rozložit na části. Při prvním otevření se stáhne asi 200 kB.')));
    G.forEach(([t, l]) => art.append(h('h2', { class: 'hh' }, t), h('div', { class: 't3g' }, ...l.map(x => h('a', { href: '#/3d/' + x.id, html: `${IC(x.i)}<span><b>${x.t}</b>${x.s}</span>` })))));
    art.append(h('p', { class: 'mut', style: 'margin-top:28px' }, 'Modely nástrojů jsou zjednodušené: hlavní rozměry odpovídají běžným nástrojům, tvary drobných dílů jsou přibližné. Přesnější řezy a hmaty ukazuje 2D nákres v kapitole nástroje.'));
    main.append(art);
  }
  return { render, card, open, ALL };
})();
