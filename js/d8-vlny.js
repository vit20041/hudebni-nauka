/* Díl VIII – zvukové vlny v simulacích dechových nástrojů.
   SIMW.snd(cesta, volby) vrátí značku, kterou SIMW.attach(st) ve scéně nahradí živou vlnou:
   zbarvení trubice podle tlaku, kmitající křivka, pohybující se vzduch a oblouky zvuku, který vychází ven.
   Volby: w druh sloupce, n harmonický, h polovina šířky trubice, A výchylka, u kmitající část cesty (0–1),
   s poměr kmitočtu, R dosah oblouků, em místa vyzařování [[x, y, úhel°]] (výchozí je konec cesty). */
'use strict';
const SIMW = (() => {
  const NS = 'http://www.w3.org/2000/svg', PI = Math.PI, r1 = x => Math.round(x * 10) / 10;
  /* [tlak, proudění] v místě x (0–1) */
  const MODE = {
    brass: (x, n) => [Math.cos((n - .5) * PI * x), Math.sin((n - .5) * PI * x)],   // rty: tlak největší u nátrubku, u ozvučníku žádný
    cone: (x, n) => { const z = n * PI * Math.max(x, .02); return [Math.sin(z) / z, (Math.sin(z) / z - Math.cos(z)) / z]; },
    open: (x, n) => [Math.sin(n * PI * x), Math.cos(n * PI * x)],
    cu: (x, n) => [Math.cos(n * PI / 2 * x), Math.sin(n * PI / 2 * x)],            // zavřená na začátku (n = 1, 3…)
    oc: (x, n) => [Math.sin(n * PI / 2 * x), Math.cos(n * PI / 2 * x)],            // zavřená na konci
  };
  const snd = (d, o) => `<path class="air snd" data-o='${JSON.stringify(o)}' d="${d}"/>`;
  const el = (t, c, p) => { const e = document.createElementNS(NS, t); e.setAttribute('class', c); p.append(e); return e; };
  const pth = (P, f) => { let s = ''; for (let i = 0; i < P.length; i++) { const a = f(i); s += (i ? 'L' : 'M') + r1(P[i][0] + P[i][2] * a) + ' ' + r1(P[i][1] + P[i][3] * a); } return s; };

  function build(path) {
    const o = Object.assign({ w: 'none', n: 1, h: 5, u: 1, s: 1, R: 70 }, JSON.parse(path.dataset.o)), g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'wv');
    const it = { g, o, f: .35 * o.n ** .8 * o.s }, L = path.getTotalLength() * o.u, A = o.A || o.h * 1.6;
    it.L = L; const N = Math.max(12, Math.min(160, Math.round(L / 6))), P = [];
    for (let i = 0; i <= N; i++) { const q = path.getPointAtLength(L * i / N), a = path.getPointAtLength(Math.max(0, L * i / N - 1)), b = path.getPointAtLength(Math.min(path.getTotalLength(), L * i / N + 1)), m = Math.hypot(b.x - a.x, b.y - a.y) || 1; P.push([q.x, q.y, -(b.y - a.y) / m, (b.x - a.x) / m]); }
    it.P = P; it.N = N; it.A = A;
    if (o.w !== 'none') {
      it.M = P.map((_, i) => o.w === 't' ? [0, 0] : MODE[o.w](i / N, o.n));
      const K = Math.min(N, 44); it.K = K; it.seg = [];
      for (let k = 0; k < K; k++) { const a = Math.round(k * N / K), b = Math.round((k + 1) * N / K), e = el('path', 'prs', g); e.setAttribute('d', P.slice(a, b + 1).map((q, i) => (i ? 'L' : 'M') + r1(q[0]) + ' ' + r1(q[1])).join('')); e.setAttribute('stroke-width', o.h * 2); it.seg.push([e, Math.round((a + b) / 2)]); }
      it.dots = el('path', 'mol', g); it.rows = o.h >= 12 ? [-.6, 0, .6] : [0]; it.gap = o.h >= 12 ? 12 : 10;
      if (o.w !== 't') { const j = o.flow ? 1 : 0; ['+', '-'].forEach(z => el('path', 'env', g).setAttribute('d', pth(P, i => (z === '-' ? -1 : 1) * A * it.M[i][j]))); }
      it.line = el('path', 'wl', g);
    }
    const E = P[N], D = P[N - 1], em = o.em || [[E[0], E[1], Math.atan2(E[1] - D[1], E[0] - D[0]) * 180 / PI]];
    it.lam = Math.max(12, Math.min(.5 * o.R, 34 / it.f)); it.arcs = [];
    if (o.R) em.forEach(([x, y, a]) => { for (let k = 0; k < Math.ceil(o.R / it.lam) + 1; k++) it.arcs.push([el('path', 'rad', g), x, y, a * PI / 180, k]); });
    return it;
  }
  function draw(it, T) {
    const { o, P, N, A, g } = it, w = 2 * PI * it.f * T, c = Math.cos(w), s = Math.sin(w);
    if (it.line) {
      const pr = i => o.w === 't' ? Math.cos(2 * PI * o.n * i / N - w) : it.M[i][0] * c;
      const ln = i => o.flow ? it.M[i][1] * s : pr(i);
      it.line.setAttribute('d', pth(P, i => A * ln(i)));
      it.seg.forEach(([e, i]) => { const p = pr(i); e.setAttribute('opacity', r1(Math.abs(p) * 8) / 10 * .7); e.classList.toggle('neg', p < 0); });
      let d = ''; const n = Math.floor(it.L / it.gap);
      it.rows.forEach((row, ri) => { for (let j = 0; j < n; j++) { let x = ((j + ri * .5) * it.gap + T * 9) % it.L; const i = Math.min(N, Math.round(x / it.L * N)), v = o.w === 't' ? Math.cos(2 * PI * o.n * i / N - w) : it.M[i][1] * s; x = Math.max(0, Math.min(it.L, x + 5 * v)); const q = P[Math.min(N, Math.round(x / it.L * N))], a = row * o.h, fr = x / it.L * N - Math.round(x / it.L * N), st = it.L / N; d += `M${r1(q[0] + q[2] * a + q[3] * fr * st)} ${r1(q[1] + q[3] * a - q[2] * fr * st)}h.01`; } });
      it.dots.setAttribute('d', d);
    }
    const ph = (T * it.f) % 1;
    it.arcs.forEach(([e, x, y, a, k]) => { const r = (ph + k) * it.lam, op = 1 - r / o.R; if (op <= 0 || r < 2) { e.setAttribute('opacity', 0); return; } const b = .85; e.setAttribute('d', `M${r1(x + r * Math.cos(a - b))} ${r1(y + r * Math.sin(a - b))}A${r1(r)} ${r1(r)} 0 0 1 ${r1(x + r * Math.cos(a + b))} ${r1(y + r * Math.sin(a + b))}`); e.setAttribute('opacity', r1(op * 10) / 10); });
  }
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* zapojení do scény: po každém překreslení vyhledá značky; pohyb běží, jen když je obrázek vidět */
  function attach(st, body) {
    let items = [], cache = new Map(), io = null, on = false, raf = 0, T = 0, last = 0, ui = false;
    const still = () => st.el.classList.contains('paused');
    const tick = n => { raf = 0; if (!st.el.isConnected) { io.disconnect(); return; } if (!on || still()) return; T += Math.min(50, n - last) / 1000; last = n; items.forEach(x => draw(x, T)); raf = requestAnimationFrame(tick); };
    const go = () => { if (on && !raf && items.length && !still()) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    st.go = go;
    function setup() {
      ui = true; io = new IntersectionObserver(e => { on = e[e.length - 1].isIntersecting; go(); }); io.observe(st.el);
      const flow = items.some(x => x.o.flow), tube = items.some(x => x.line);
      st.el.append(h('p', { class: 'simw mut' }, !tube ? 'Oblouky ukazují zvuk, který vychází ven.' : flow ? 'Barva v trubici je tlak: červená zhuštění, modrá zředění. Křivka ukazuje, jak vzduch proudí sem a tam, oblouky zvuk, který vychází ven.' : 'Barva v trubici je tlak: červená zhuštění, modrá zředění. Křivka je jeho graf, tečky vzduch, oblouky zvuk, který vychází ven.'));
      if (!st.looped) { const b = h('button', { class: 'btn sm ghost', type: 'button', onclick: () => { st.el.classList.toggle('paused'); b.textContent = still() ? 'spustit vlny' : 'zastavit vlny'; go(); } }); st.el.classList.toggle('paused', calm()); b.textContent = still() ? 'spustit vlny' : 'zastavit vlny'; st.el.append(b); }
    }
    return () => {
      const used = new Map();
      items = [...body.querySelectorAll('.snd')].map((p, i) => { const k = i + '|' + p.dataset.o + p.getAttribute('d'); let it = cache.get(k); if (!it) it = build(p); if (it.g.parentNode) it.g.remove(); p.classList.add('done'); p.after(it.g); used.set(k, it); draw(it, T); return it; });
      body.querySelectorAll('.wv').forEach(g => { if (!items.some(x => x.g === g)) g.remove(); });
      cache = used; if (items.length && !ui) { if (!st.ready) { queueMicrotask(() => { if (!ui && items.length) setup(); }); } else setup(); } go();
    };
  }
  return { snd, attach };
})();
