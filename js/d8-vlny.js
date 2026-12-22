/* Díl VIII – zvukové vlny v simulacích dechových nástrojů.
   SIMW.snd(cesta, volby) vrátí značku, kterou SIMW.attach(st) ve scéně nahradí živou vlnou.
   V nástroji je jen tlak vybarvený přesně ve vrtání. Křivka a vrstvy vzduchu jsou v narovnané trubici
   pod obrázkem; přímo v obrázku jen u rovných a dost širokých trubic (h ≥ 12). Zvuk vychází až z ústí.
   Volby: w druh sloupce, n harmonický, h polovina šířky vrtání, ws [[vzdálenost od začátku, polovina šířky]],
   be [[vzdálenost od konce, polovina šířky]] (roztrub), A výchylka křivky, u kmitající část cesty (0–1),
   s poměr kmitočtu, R dosah oblouků, em místa vyzařování [[x, y, úhel°, polovina ústí]], np bez narovnané trubice, pt její nadpis,
   hide [[x, y, x, y]] místa, kde trubice vede za jinou částí,
   side [x vlevo, x vpravo]: zkrácený sloupec vyzařuje do strany otvorem. */
'use strict';
const SIMW = (() => {
  const NS = 'http://www.w3.org/2000/svg', PI = Math.PI, r1 = x => Math.round(x * 10) / 10;
  /* [tlak, proudění] v místě x (0–1); výchylka vrstev je úměrná sklonu tlaku */
  const MODE = {
    brass: (x, n) => [Math.cos((n - .5) * PI * x), Math.sin((n - .5) * PI * x)],   // rty: tlak největší u nátrubku, u ozvučníku žádný
    cone: (x, n) => { const z = n * PI * Math.max(x, .02); return [Math.sin(z) / z, (Math.sin(z) / z - Math.cos(z)) / z]; },
    open: (x, n) => [Math.sin(n * PI * x), Math.cos(n * PI * x)],
    cu: (x, n) => [Math.cos(n * PI / 2 * x), Math.sin(n * PI / 2 * x)],            // zavřená na začátku (n = 1, 3…)
    oc: (x, n) => [Math.sin(n * PI / 2 * x), Math.cos(n * PI / 2 * x)],            // zavřená na konci
  };
  const SGN = w => w === 'open' || w === 'oc' ? 1 : -1;
  const snd = (d, o) => `<path class="air snd" data-o='${JSON.stringify(o)}' d="${d}"/>`;
  const el = (t, c, p) => { const e = document.createElementNS(NS, t); e.setAttribute('class', c); p.append(e); return e; };
  const lerp = (tab, x) => { for (let i = 1; i < tab.length; i++) { const [a, p] = tab[i - 1], [b, q] = tab[i]; if (x <= b) return x <= a ? p : p + (q - p) * (x - a) / (b - a); } return tab[tab.length - 1][1]; };

  /* délka a body cesty: lomená čára (M, L) se počítá přímo, je to mnohem rychlejší než měření v prohlížeči */
  const way = path => {
    const d = path.getAttribute('d'); if (/[^ML\d\s.,-]/.test(d) || d.lastIndexOf('M') > 0) return { TL: path.getTotalLength(), at: l => path.getPointAtLength(l) };
    const q = d.match(/-?[\d.]+/g).map(Number), S = [0], n = q.length / 2; for (let i = 1; i < n; i++) S.push(S[i - 1] + Math.hypot(q[2 * i] - q[2 * i - 2], q[2 * i + 1] - q[2 * i - 1]));
    return { TL: S[n - 1], at: l => { let a = 0, b = n - 1; while (b - a > 1) { const m = (a + b) >> 1; if (S[m] <= l) a = m; else b = m; } const t = Math.max(0, Math.min(1, (l - S[a]) / (S[b] - S[a] || 1))); return { x: q[2 * a] + (q[2 * b] - q[2 * a]) * t, y: q[2 * a + 1] + (q[2 * b + 1] - q[2 * a + 1]) * t }; } };
  };
  function build(path, extra) {
    const o = Object.assign({ w: 'none', n: 1, h: 5, u: 1, s: 1, R: 60 }, JSON.parse(path.dataset.o), extra), g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'wv');
    const it = { g, o, f: .35 * o.n ** .8 * o.s }, W = way(path), TL = W.TL, L = TL * o.u;
    const N = Math.max(16, Math.min(220, Math.round(L / 5))), P = [], H = [], be = o.be ? [...o.be].sort((a, b) => a[0] - b[0]) : null;
    for (let i = 0; i <= N; i++) {
      const l = L * i / N, q = W.at(l), a = W.at(Math.max(0, l - 1)), b = W.at(Math.min(TL, l + 1)), m = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      P.push([q.x, q.y, -(b.y - a.y) / m, (b.x - a.x) / m]);
      H.push(be && TL - l < be[be.length - 1][0] ? lerp(be, TL - l) : o.ws ? lerp(o.ws, l) : o.h);
    }
    Object.assign(it, { P, N, L, H, lab: o.lab || (o.h >= 12 && !o.ws) || !!o.full });
    const at = (i, v) => r1(P[i][0] + P[i][2] * v) + ' ' + r1(P[i][1] + P[i][3] * v);
    if (o.w !== 'none') {
      it.M = P.map((_, i) => o.w === 't' ? [0, 0] : MODE[o.w](i / N, o.n)); it.seg = [];
      const K = Math.min(N, 90);
      for (let k = 0; k < K; k++) {
        const a = Math.round(k * N / K), b = Math.round((k + 1) * N / K), [mx, my] = P[Math.round((a + b) / 2)];
        if (o.hide && o.hide.some(([x, y, X, Y]) => mx > x && mx < X && my > y && my < Y)) continue;
        const e = el('path', 'prs', g); let d = '';
        for (let i = a; i <= b; i++) d += (i > a ? 'L' : 'M') + at(i, H[i]);
        for (let i = b; i >= a; i--) d += 'L' + at(i, -H[i]);
        e.setAttribute('d', d + 'Z'); it.seg.push([e, Math.round((a + b) / 2)]);
      }
      if (it.lab) { it.A = Math.min(o.A || 99, Math.min(...H) - 2); it.lay = el('path', 'lay', g); it.cnt = Math.max(8, Math.round(L / 9)); if (o.lab) ['1', '-1'].forEach(z => { let d = ''; for (let i = 0; i <= N; i++) d += (i ? 'L' : 'M') + at(i, z * it.A * it.M[i][o.flow ? 1 : 0]); el('path', 'env', g).setAttribute('d', d); }); it.line = el('path', 'wl', g); if (o.lab) { it.out = el('path', 'wl out', g); it.wl = Math.max(12, 26 / it.f); } }
    }
    let em = o.em;
    if (!em) { const E = P[N], D = P[N - 1]; em = [[E[0], E[1], Math.atan2(E[1] - D[1], E[0] - D[0]) * 180 / PI, H[N]]]; if (o.side && o.u < .97) em = [E[0] < (o.side[0] + o.side[1]) / 2 ? [o.side[0], E[1], 180, 7] : [o.side[1], E[1], 0, 7]]; }
    it.lam = Math.max(14, Math.min(.5 * o.R, 30 / it.f)); it.arcs = [];
    /* oblouk má od začátku šířku ústí a jeho střed leží za ústím, takže do nástroje nikdy nezasáhne */
    if (o.R) em.forEach(([x, y, a, b = 8]) => { const B = .62, r0 = b / Math.sin(B), t = a * PI / 180, cx = x - r0 * Math.cos(B) * Math.cos(t), cy = y - r0 * Math.cos(B) * Math.sin(t), off = r0 - r0 * Math.cos(B); for (let k = 0; k < Math.ceil(o.R / it.lam) + 1; k++) it.arcs.push([el('path', 'rad', g), cx, cy, t, k, r0, B, off]); });
    return it;
  }
  function draw(it, T) {
    const { o, P, N, H } = it, w = 2 * PI * it.f * T, c = Math.cos(w), s = Math.sin(w);
    if (it.seg) {
      const pr = i => o.w === 't' ? Math.cos(2 * PI * o.n * i / N - w) : it.M[i][0] * c;
      it.seg.forEach(([e, i]) => { const p = pr(i); e.setAttribute('fill-opacity', Math.round(Math.abs(p) * (it.lab ? 55 : 85)) / 100); e.classList.toggle('neg', p < 0); });
      if (it.line) {
        let d = '', v = '';
        for (let i = 0; i <= N; i++) { const a = it.A * (o.flow ? it.M[i][1] * s : pr(i)); d += (i ? 'L' : 'M') + r1(P[i][0] - P[i][2] * a) + ' ' + r1(P[i][1] - P[i][3] * a); }
        it.line.setAttribute('d', d);
        for (let j = 0; j < it.cnt; j++) { const x0 = (j + .5) / it.cnt, i0 = Math.round(x0 * N), x = Math.max(0, Math.min(1, x0 + SGN(o.w) * it.M[i0][1] * c * 6 / it.L)), k = x * N, i = Math.min(N - 1, Math.floor(k)), fr = k - i, X = P[i][0] + (P[i + 1][0] - P[i][0]) * fr, Y = P[i][1] + (P[i + 1][1] - P[i][1]) * fr, b = H[i] - 1; v += `M${r1(X + P[i][2] * b)} ${r1(Y + P[i][3] * b)}L${r1(X - P[i][2] * b)} ${r1(Y - P[i][3] * b)}`; }
        it.lay.setAttribute('d', v);
        if (it.out) { let z = ''; const [X, Y] = P[N]; for (let q = 4; q <= 148; q += 2) z += (q > 4 ? 'L' : 'M') + r1(X + q) + ' ' + r1(Y - it.A * .7 * Math.sin(2 * PI * q / it.wl - w)); it.out.setAttribute('d', z); }
      }
    }
    const ph = (T * it.f) % 1;
    it.arcs.forEach(([e, x, y, a, k, r0, B, off]) => { const q = (ph + k) * it.lam, op = 1 - q / o.R; if (op <= 0 || q < 3) { e.setAttribute('opacity', 0); return; } const r = r0 + q + 2; e.setAttribute('d', `M${r1(x + r * Math.cos(a - B))} ${r1(y + r * Math.sin(a - B))}A${r1(r)} ${r1(r)} 0 0 1 ${r1(x + r * Math.cos(a + B))} ${r1(y + r * Math.sin(a + B))}`); e.setAttribute('opacity', r1(op * 9) / 10); });
  }
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* narovnaná trubice pod obrázkem */
  const LEFT = { brass: 'rty', cone: 'plátek', cu: 'plátek', open: 'ústí', oc: 'ústí' };
  function panelHtml(o) {
    const shut = w => ['brass', 'cone', 'cu'].includes(w);
    return `<path class="line" d="M52 16 H312 M52 108 H312${shut(o.w) ? ' M52 16 V108' : ''}${o.w === 'oc' ? ' M312 16 V108' : ''}"/><path class="line thin dash" d="M53 62 H470"/><text class="sm" x="46" y="58" text-anchor="end">${LEFT[o.w]}</text><text class="sm" x="182" y="128" text-anchor="middle">uvnitř: stojatá vlna</text><text class="sm" x="394" y="128" text-anchor="middle">venku: tlak v čase</text>${snd('M53 62 H311', { ...o, u: 1, h: 45, A: 40, R: 0, be: null, ws: null, em: null, side: null, hide: null, lab: 1 })}`;
  }
  /* zapojení do scény: po každém překreslení vyhledá značky; pohyb běží, jen když je obrázek vidět */
  function attach(st, body) {
    let items = [], cache = new Map(), io = null, on = false, raf = 0, T = 0, last = 0, ui = false, pan = null, pk = '', pit = null;
    const still = () => !!st.el.closest('.paused');
    const all = () => pit ? [...items, pit] : items;
    const tick = n => { raf = 0; if (!st.el.isConnected) { io.disconnect(); return; } if (!on || still()) return; T += Math.min(50, n - last) / 1000; last = n; all().forEach(x => draw(x, T)); raf = requestAnimationFrame(tick); };
    const go = () => { if (on && !raf && items.length && !still()) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    st.go = go;
    function panel() {
      const m = !st.quiet && items.find(x => x.seg && !x.o.np && x.o.w !== 't'), k = m ? JSON.stringify(m.o) : '';
      if (k === pk) return; pk = k;
      if (!m) { if (pan) pan.hidden = true; pit = null; return; }
      if (!pan) { pan = h('div', { class: 'simtube' }); st.el.querySelector('svg.sim').after(pan); }
      pan.hidden = false; pan.innerHTML = `<p class="mut">${m.o.pt || 'Tatáž trubice narovnaná'}</p><svg class="sim" viewBox="0 0 480 134" role="img" aria-label="Narovnaná trubice: tlak a vrstvy vzduchu">${panelHtml(m.o)}</svg>`;
      const p = pan.querySelector('.snd'); pit = build(p); p.classList.add('done'); p.after(pit.g); draw(pit, T);
    }
    function setup() {
      ui = true; io = new IntersectionObserver(e => { on = e[e.length - 1].isIntersecting; go(); }); io.observe(st.el); if (st.quiet) return;
      const tube = items.some(x => x.seg), trav = items.some(x => x.o.w === 't'), flow = items.some(x => x.line && x.o.flow), curve = pit || items.some(x => x.line), arcs = items.some(x => x.arcs.length);
      st.el.append(h('p', { class: 'simw mut' }, (!tube ? '' : 'Barva v trubici je tlak: červená zhuštění, modrá zředění. ' + (trav ? 'Vlna postupuje trubicí. ' : '') + (curve ? (flow ? 'Vlnovka v trubici ukazuje, jak vzduch proudí sem a tam, ' : 'Vlnovka v trubici je graf tlaku, ') + 'tenké čárky jsou vrstvy vzduchu. Vlnovka vpravo je tlak zvuku v čase: čím vyšší tón, tím je hustší. ' : '')) + (arcs ? 'Oblouky ukazují zvuk, který vychází ven.' : '')));
      if (!st.looped) { const b = h('button', { class: 'btn sm ghost', type: 'button', onclick: () => { st.el.classList.toggle('paused'); b.textContent = still() ? 'spustit vlny' : 'zastavit vlny'; st.go(); } }); st.el.classList.toggle('paused', calm()); b.textContent = still() ? 'spustit vlny' : 'zastavit vlny'; st.el.append(b); }
    }
    return () => {
      const used = new Map();
      items = [...body.querySelectorAll('.snd')].map((p, i) => { const k = i + '|' + p.dataset.o + p.getAttribute('d'); let it = cache.get(k); if (!it) it = build(p); if (it.g.parentNode) it.g.remove(); p.classList.add('done'); p.after(it.g); used.set(k, it); draw(it, T); return it; });
      body.querySelectorAll('.wv').forEach(g => { if (!items.some(x => x.g === g)) g.remove(); });
      cache = used; panel(); if (items.length && !ui) { if (!st.ready) { queueMicrotask(() => { if (!ui && items.length) setup(); }); } else setup(); } go();
    };
  }
  return { snd, attach };
})();
