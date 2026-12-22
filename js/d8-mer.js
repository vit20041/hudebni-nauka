/* Díl VIII – simulace v měřítku, společný základ: osa trubice v milimetrech, celek + zvětšený detail, stupnice v cm.
   Souřadnice jsou v mm, U = jednotek obrázku na milimetr. */
'use strict';
const MER = (() => {
  const { txt, r1, play } = SIM, r2 = x => Math.round(x * 100) / 100, RAD = Math.PI / 180;

  /* osa trubice: začátek [x, y, směr°], úseky ['l', délka], ['a', poloměr, úhel°] (kladný po směru hodin), ['p', [[x, y]…]] */
  function bore(U, [x, y, a], segs) {
    const S = []; let s = 0;
    const line = (X, Y) => { const len = Math.hypot(X - x, Y - y); if (len < 1e-6) return; a = Math.atan2(Y - y, X - x) / RAD; S.push({ t: 'l', s, len, x, y, a }); s += len; x = X; y = Y; };
    segs.forEach(([t, p, q]) => {
      if (t === 'l') { S.push({ t, s, len: p, x, y, a }); x += p * Math.cos(a * RAD); y += p * Math.sin(a * RAD); s += p; }
      else if (t === 'a') { const g = Math.sign(q), len = Math.abs(q) * RAD * p, cx = x - g * p * Math.sin(a * RAD), cy = y + g * p * Math.cos(a * RAD); S.push({ t, s, len, cx, cy, R: p, g, a }); a += q; x = cx + g * p * Math.sin(a * RAD); y = cy - g * p * Math.cos(a * RAD); s += len; }
      else p.forEach(([X, Y]) => line(X, Y));
    });
    const at = d => { let g = S[0]; for (const k of S) if (k.s <= d + 1e-6) g = k; const u = Math.max(-50, Math.min(d - g.s, g.len)); if (g.t === 'l') return [g.x + u * Math.cos(g.a * RAD), g.y + u * Math.sin(g.a * RAD), g.a]; const b = g.a + g.g * u / g.R / RAD; return [g.cx + g.g * g.R * Math.sin(b * RAD), g.cy - g.g * g.R * Math.cos(b * RAD), b]; };
    const pts = (s0, s1, st) => { const o = [], N = Math.max(1, Math.ceil((s1 - s0) / st)); for (let i = 0; i <= N; i++) o.push(s0 + (s1 - s0) * i / N); S.forEach(g => { if (g.s > s0 && g.s < s1) o.push(g.s); }); return o.sort((p, q) => p - q); };
    const P = (d, off = 0) => { const [X, Y, A] = at(d); return r2(U * (X - off * Math.sin(A * RAD))) + ' ' + r2(U * (Y + off * Math.cos(A * RAD))); };
    /* odlesk podél trubice, posunutý od osy o k-násobek poloměru */
    const hi = (f, k, s0 = 0, s1 = s, st = 5) => 'M' + pts(s0, s1, st).map(d => P(d, f(d) * k)).join('L');
    return { U, L: s, at, P, segs: S, hi,
      d: (s0 = 0, s1 = s, st = 4) => 'M' + pts(s0, s1, st).map(d => P(d)).join('L'),
      out: (r, s0 = 0, s1 = s, st = 5) => { const f = typeof r === 'function' ? r : () => r, p = pts(s0, s1, st); return 'M' + p.map(d => P(d, f(d))).join('L') + 'L' + p.reverse().map(d => P(d, -f(d))).join('L') + 'Z'; } };
  }
  const tab = T => d => { if (d <= T[0][0]) return T[0][1]; for (let i = 1; i < T.length; i++) if (d <= T[i][0]) { const [a, p] = T[i - 1], [b, q] = T[i]; return p * (q / p) ** ((d - a) / (b - a)); } return T[T.length - 1][1]; };
  const gloss = (b, f, s0, s1, o) => { const m = b.U * f(((s0 || 0) + (s1 || b.L)) / 2); return `<path class="gls" d="${b.hi(f, -.5, s0, s1, o.st)}" stroke-width="${r2(m * .32)}"/><path class="gls sh" d="${b.hi(f, .68, s0, s1, o.st)}" stroke-width="${r2(m * .5)}"/>`; };
  /* trubice: stěna a vrtání (r = vnitřní poloměr podle vzdálenosti od začátku) */
  const pipe = (b, r, s0, s1, o = {}) => { const f = typeof r === 'function' ? r : () => r, w = o.w || .8; return `<path data-coil="1" class="${o.c || 'metal'} n" d="${b.out(d => f(d) + w, s0, s1, o.st)}"/>` + (o.in === 0 ? '' : `<path class="vr" d="${b.out(f, s0, s1, o.st)}"/>`) + gloss(b, d => f(d) + w, s0, s1, o); };
  /* volby pro vlnu podle skutečného poloměru vrtání */
  const wsOf = (b, r, n = 40, s1 = b.L) => Array.from({ length: n + 1 }, (_, i) => [r1(b.U * s1 * i / n), r2(b.U * r(s1 * i / n))]);

  const NICE = [1, 2, 5, 10, 20, 50, 100, 200, 500], lab = v => v >= 10 ? v / 10 + ' cm' : v + ' mm';
  const ruler = ([x, y, w, hh], U, k) => { const v = NICE.filter(z => z * U < w * .3).pop() || 1, X = x + 8 * k, Y = y + hh - 8 * k; return `<g class="ruler"><path class="line n" d="M${r2(X)} ${r2(Y - 5 * k)}V${r2(Y)}H${r2(X + v * U)}V${r2(Y - 5 * k)}"/><text class="sm" x="${r2(X + v * U + 5 * k)}" y="${r2(Y)}">${lab(v)}</text></g>`; };

  /* celek nahoře, zvětšený detail dole; s: {title, W, H, X0, Y0, U, views: [[název, [x, y, w, h]]], parts} */
  function duo(s) {
    const box = [s.X0 || 0, s.Y0 || 0, s.W, s.H], V = s.views;
    const svg = (b, cls, k) => `<svg class="sim ${cls}" style="--k:${r2(k)}" viewBox="${b.map(r2).join(' ')}" role="img" aria-label="${s.title}"><g class="sb"></g><g class="ov"></g></svg>`;
    const el = h('div', { class: 'simbox' }), top = h('div', { html: svg(box, 'simf', 1) }), det = h('div', { class: 'simzoom' });
    const info = h('p', { class: 'simi', 'aria-live': 'polite' }, 'Modré rámečky a názvy přepínají detail, čísla popisují díly.');
    const vc = h('div', { class: 'wctl' }), chips = h('div', { class: 'simp' });
    el.append(top, vc, det);
    let cur = s.v0 || 0, pi = -1, last = ['', null], dscan = null;
    const ovT = top.querySelector('.ov'), tb = top.querySelector('.sb');
    const inB = (p, b) => p[0] >= b[0] && p[0] <= b[0] + b[2] && p[1] >= b[1] && p[1] <= b[1] + b[3];
    const st = { el, box, $: q => top.querySelector(q) }, dst = { el: det, quiet: true };
    function frames() {
      ovT.innerHTML = ruler(box, s.U, 1) + V.map((v, i) => `<rect class="zf ${i === cur ? 'on' : ''}" data-i="${i}" x="${r2(v[1][0])}" y="${r2(v[1][1])}" width="${r2(v[1][2])}" height="${r2(v[1][3])}" rx="4"/>`).join('');
      ovT.querySelectorAll('.zf').forEach(z => z.addEventListener("click", e => { const k = document.elementsFromPoint(e.clientX, e.clientY).map(n => n.closest("[data-k]")).find(Boolean); if (k) k.dispatchEvent(new MouseEvent("click")); else go(+z.dataset.i); }));
      vc.innerHTML = ''; V.forEach((v, i) => vc.append(h('button', { class: 'chip' + (i === cur ? ' on' : ''), type: 'button', 'aria-pressed': String(i === cur), onclick: () => go(i) }, v[0])));
    }
    function shell() {
      const b = V[cur][1], k = Math.max(b[2] / 480, b[3] / 420); det.innerHTML = svg(b, 'simz', k); dscan = SIMW.attach(dst, det.querySelector('.sb'));
      const g = det.querySelector('.ov');
      g.innerHTML = ruler(b, s.U, k) + s.parts.map((p, i) => inB(p, b) ? `<g class="mk" data-i="${i}" transform="translate(${r2(p[0])} ${r2(p[1])}) scale(${r2(k * .9)})"><circle r="12"/><text y="5" text-anchor="middle">${i + 1}</text></g>` : '').join('');
      g.querySelectorAll('.mk').forEach(m => m.addEventListener('click', () => show(+m.dataset.i)));
    }
    function go(i) { cur = i; frames(); shell(); fill(); mark(); }
    function mark() { det.querySelectorAll('.mk').forEach(m => m.classList.toggle('on', +m.dataset.i === pi)); [...chips.children].forEach((c, j) => c.classList.toggle('on', j === pi)); }
    function show(i) { pi = i; const p = s.parts[i]; if (!inB(p, V[cur][1])) { const j = V.findIndex(v => inB(p, v[1])); if (j >= 0) go(j); } mark(); info.innerHTML = `<b>${p[2]}</b>: ${p[3]}`; }
    function fill() { det.querySelector('.sb').innerHTML = last[1] == null ? last[0] : last[1]; dscan(); if (st.on) st.on(det); }
    s.parts.forEach((p, i) => chips.append(h('button', { class: 'chip', type: 'button', onclick: () => show(i) }, `${i + 1} ${p[2]}`)));
    const tscan = SIMW.attach(st, tb), g0 = st.go; st.go = () => { g0(); dst.go(); };
    st.set = (a, b) => { last = [a, b]; tb.innerHTML = a; tscan(); fill(); if (st.on) st.on(top); };
    st.legend = s.parts.length ? h('div', {}, chips, info) : null; st.view = go; st.scan = tscan;
    frames(); shell(); return st;
  }
  /* ▶ a volitelné přehrávání při každé změně (zapíná se klepnutím) */
  function sound(smp, m) {
    const z = h('span', { class: 'mut', 'aria-live': 'polite' }); let on = false;
    const hit = () => { const x = m(); if (x != null) { Snd.stopAll(); NZ.play(smp, [[NZ.clamp(smp, x), 0, 1.2]], z); } };
    const b = h('button', { class: 'chip', type: 'button', 'aria-pressed': 'false', onclick: () => { on = !on; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); if (on) hit(); } }, 'hrát při každé změně');
    return { els: [play(smp, m, z), b, z], ch: () => { if (on) hit(); } };
  }
  const chipset = (names, get, set) => { const el = h('div', { class: 'wctl' }); const d = () => { el.innerHTML = ''; names.forEach((n, i) => el.append(h('button', { class: 'chip' + (get(i) ? ' on' : ''), type: 'button', 'aria-pressed': String(!!get(i)), onclick: () => { set(i); d(); } }, n))); }; d(); el.draw = d; return el; };
  const harm = (H, get, set) => h('label', {}, 'Rty naladí ', h('select', { 'aria-label': 'Přirozený tón', onchange: e => set(+e.target.value) }, ...H.map(k => h('option', { value: k, selected: k === get() }, `${k}. harmonický`))));
  const OFF = { 1: 0, 2: 12, 3: 19, 4: 24, 5: 28, 6: 31, 8: 36, 9: 38, 10: 40, 12: 43 };
  const pul = k => `${k} ${k === 1 ? 'půltón' : k > 1 && k < 5 ? 'půltóny' : 'půltónů'}`;
  const wout = () => h('div', { class: 'wout', 'aria-live': 'polite' });
  const cir = (U, x, y, r, c, ex = '') => `<circle class="${c} n" cx="${r2(U * x)}" cy="${r2(U * y)}" r="${r2(U * r)}" ${ex}/>`;
  const rec = (U, x, y, w, hh, c, rx = 1, ex = '') => `<rect class="${c} n" x="${r2(U * x)}" y="${r2(U * y)}" width="${r2(U * w)}" height="${r2(U * hh)}" rx="${r2(U * rx)}" ${ex}/>`;
  const poly = (U, p, c) => `<path class="${c} n" d="M${p.map(([x, y]) => r2(U * x) + ' ' + r2(U * y)).join('L')}Z"/>`;
  const lin = (U, p, c = 'line') => `<path class="${c} n" d="${p.map(q => 'M' + q.map(([x, y]) => r2(U * x) + ' ' + r2(U * y)).join('L')).join('')}"/>`;
  const bez = (p, c1, c2, q, N = 10) => Array.from({ length: N }, (_, i) => { const t = (i + 1) / N, m = 1 - t; return [0, 1].map(k => m ** 3 * p[k] + 3 * m * m * t * c1[k] + 3 * m * t * t * c2[k] + t ** 3 * q[k]); });
  const refl = (q, y) => q.map(([x, r]) => [x, y - r]).concat(q.map(([x, r]) => [x, y + r]).reverse()); // obrys osově souměrný kolem y
  return { bore, tab, pipe, wsOf, duo, sound, chipset, harm, wout, cir, rec, poly, lin, bez, refl, ruler, r2, RAD, OFF, pul, txt };
})();
