/* Díl VIII – přímé ovládání simulací: klepnutí na díl v obrázku nebo tažení. Používá stejné ovládací prvky, které má simulace vedle obrázku.
   Oblast: { b: [x, y, w, h] v jednotkách obrázku, t: popis, tap(p), drag(p, p0, v0) + v() pro výchozí hodnotu, hold: [název posuvníku], ax: 'x' | 'y' } */
'use strict';
(() => {
  const { REG } = SIM, r2 = MER.r2, calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctl = w => {
    const btns = () => [...w.querySelectorAll('button')].filter(b => !b.closest('.simp') && !b.closest('.simbox'));
    const inp = l => [...w.querySelectorAll('input[type=range]')].find(i => i.getAttribute('aria-label').startsWith(l));
    const C = {
      w, b: t => btns().find(b => b.textContent === t) || btns().find(b => b.textContent.startsWith(t)), click: t => { const b = C.b(t); if (b) b.click(); },
      on: t => { const b = C.b(t); return !!b && b.classList.contains('on'); }, flip: (a, b) => C.click(C.on(a) ? b : a),
      get: l => +inp(l).value, min: l => +inp(l).min, max: l => +inp(l).max, set: (l, v) => { const i = inp(l), x = Math.max(+i.min, Math.min(+i.max, v)); if (+i.value === x) return; i.value = x; i.dispatchEvent(new Event('input', { bubbles: true })); },
      play: () => { if (C.on('hrát při každé')) return; const b = btns().find(x => /^▶ ?přehrát/.test(x.textContent)); if (b) b.click(); },
      row: i => [...w.querySelectorAll('.wctl')].filter(x => !x.closest('.simbox'))[i],
      hold: (l, on, T = 170) => { const i = inp(l), a = +i.value, z = on ? +i.max : +i.min, t0 = performance.now(), id = C.hid = (C.hid || 0) + 1; if (calm()) return C.set(l, z); const f = () => { if (C.hid !== id || !w.isConnected) return; const u = Math.min(1, (performance.now() - t0) / T); C.set(l, a + (z - a) * u); if (u < 1) requestAnimationFrame(f); }; f(); },
    }; return C;
  };

  function attach(w, make) {
    const box = w.querySelector('.simbox'); if (!box) return; const C = ctl(w), list = () => make(C); let cur = null, raf = 0, mute = 0;
    const draw = () => { raf = 0; if (cur) return; const L = list(); box.querySelectorAll('svg.sim').forEach(svg => { let g = svg.querySelector(':scope > .hzs'); if (!g) { g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'hzs'); const ref = svg.classList.contains('simz') ? svg.querySelector(':scope > .ov') : svg.querySelector(':scope > .mk'); svg.insertBefore(g, ref || null); }
      const s = L.map(q => `<rect class="hz ${q.drag || q.hold ? q.ax === "xy" ? "dxy" : q.ax === "y" || q.hold ? "dy" : "dx" : ""}" x="${r2(q.b[0])}" y="${r2(q.b[1])}" width="${r2(q.b[2])}" height="${r2(q.b[3])}" rx="4"><title>${q.t}</title></rect>`).join(''); if (g._s !== s) { g._s = s; g.innerHTML = s; } }); };
    new MutationObserver(() => { if (!raf) raf = requestAnimationFrame(draw); }).observe(box, { childList: true, subtree: true }); draw();
    const pt = (svg, e) => { const m = svg.getScreenCTM().inverse(), p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m); return [p.x, p.y, m.a]; };
    const find = p => { const slop = q => [Math.max(0, 18 * p[2] - q.b[2] / 2), Math.max(0, 18 * p[2] - q.b[3] / 2)]; return list().filter(q => { const [a, b] = slop(q); return p[0] >= q.b[0] - a && p[0] <= q.b[0] + q.b[2] + a && p[1] >= q.b[1] - b && p[1] <= q.b[1] + q.b[3] + b; }).map(q => ({ q, i: p[0] >= q.b[0] && p[0] <= q.b[0] + q.b[2] && p[1] >= q.b[1] && p[1] <= q.b[1] + q.b[3], a: q.b[2] * q.b[3], d: Math.hypot(p[0] - q.b[0] - q.b[2] / 2, p[1] - q.b[1] - q.b[3] / 2) })).sort((x, y) => y.i - x.i || (x.i ? x.a - y.a : x.d - y.d)).map(z => z.q)[0]; };
    box.addEventListener('pointerdown', e => { const svg = e.target.closest('svg.sim'); if (!svg || e.button) return; const p = pt(svg, e), q = find(p); if (!q) return; cur = { q, svg, p, id: e.pointerId, x: e.clientX, y: e.clientY, v: q.v ? q.v() : 0, moved: false, mk: !!e.target.closest('.mk') };
      if (q.hold && !cur.mk) { C.hold(q.hold, true); cur.held = true; } if ((q.drag || q.hold) && !cur.mk) { try { box.setPointerCapture(e.pointerId); } catch (_) {} if (e.pointerType === 'mouse') e.preventDefault(); } });
    box.addEventListener('pointermove', e => { if (!cur || e.pointerId !== cur.id) return; if (Math.hypot(e.clientX - cur.x, e.clientY - cur.y) > 6) cur.moved = true; if (cur.moved && cur.q.drag && !cur.mk) cur.q.drag(pt(cur.svg, e), cur.p, cur.v); });
    const end = ok => e => { if (!cur || e.pointerId !== cur.id) return; const c = cur; cur = null; if (c.held) { C.hold(c.q.hold, false, 260); if (ok && c.q.snd) C.play(); } else if (ok && !c.moved && c.q.tap) c.q.tap(c.p, C); if (!c.mk) mute = performance.now(); draw(); };
    box.addEventListener('pointerup', end(true)); box.addEventListener('pointercancel', end(false));
    box.addEventListener('click', e => { if (performance.now() - mute < 80) { e.stopPropagation(); e.preventDefault(); } }, true);
    const names = [...new Set(list().map(q => q.t))]; if (names.length) box.after(P_(`<span class="mut">Přímo v obrázku (červeně tečkované plochy): ${names.join('; ')}.</span>`));
  }

  const HOT = {}, U = id => REG[id].U, bx = (u, x, y, w, hh) => [x * u, y * u, w * u, hh * u];
  const rot = (C, i, cls) => requestAnimationFrame(() => C.w.querySelectorAll(`.${cls}[data-v="${i}"]`).forEach(g => g.classList.add(C.on(`${i + 1}. `) ? 'go-d' : 'go-u')));
  /* tažení posuvníku: k = změna hodnoty na jednotku obrázku */
  const dr = (C, l, ax, k) => ({ ax, v: () => C.get(l), drag: (p, q, v) => C.set(l, v + (ax === 'x' ? p[0] - q[0] : p[1] - q[1]) * k) });

  /* žestě */
  HOT.trubka = C => { const u = U('trubka'), e = C.get('Vysunutí'); return [264, 291, 318].map((x, i) => ({ b: bx(u, x - 12, -6, 24, 166), t: 'klepněte na píst', tap: () => { C.click(`${i + 1}. píst`); rot(C, i, 'mov'); } })).concat({ b: bx(u, 368 + e, 50, 74, 56), t: 'táhněte za cuk 3. ventilu', ...dr(C, 'Vysunutí', 'x', 1 / u) }); };
  HOT.trombon = C => { const u = U('trombon'), e = C.get('Vysunutí'); return [{ b: bx(u, 160 + e, 144, BXT - 120, 136), t: 'táhněte za snižec', ...dr(C, 'Vysunutí', 'x', 1 / u) }, { b: bx(u, -46, 134, 54, 84), t: 'klepněte na kvartventil', tap: () => { C.flip('kvartventil', 'bez kvartventilu'); requestAnimationFrame(() => C.w.querySelectorAll('.rotor2').forEach(g => g.classList.add('go-d'))); } }]; };
  const BXT = 740;
  const valves = (id, X, y, r) => C => X.map((x, i) => ({ b: bx(U(id), x - r, y - r, 2 * r, 2 * r), t: 'klepněte na ventil', tap: () => { C.click(`${i + 1}. ventil`); rot(C, i, 'rotor2'); } }));
  HOT.roh = C => [...valves('roh', [52, 102, 152], 5, 22)(C), { b: bx(U('roh'), -17, -17, 44, 44), t: 'palcový ventil F/B', tap: () => { C.flip('strana F', 'strana B (palec)'); requestAnimationFrame(() => C.w.querySelectorAll('.rotor2[data-v="9"]').forEach(g => g.classList.add('go-d'))); } }];
  HOT.tuba = valves('tuba', [0, 62, 124, 186], 360, 30);
  HOT.otocny = C => [{ b: [130, 80, 200, 170], t: 'klepněte na rotor', tap: () => C.flip('páčka v klidu', 'páčka stisknutá') }];
  ['rty', 'platek', 'strojek', 'hrana'].forEach(k => { HOT['exc-' + k] = C => [{ b: [10, 20, 460, 190], t: 'klepnutím se pohyb zastaví a zase spustí', tap: () => (C.b('zastavit pohyb') || C.b('spustit pohyb')).click() }]; });
  HOT['cast-sax'] = C => [{ b: bx(U('cast-sax'), -118, -24, 180, 66), t: 'klepnutím na hubičku se přefoukne', tap: () => C.click(C.on('základní') ? 'přefouknutí' : C.on('přefouknutí') ? '3. harm' : 'základní') }];

  /* klávesové */
  const key = (b, l, snd) => C => [{ b, t: 'stiskněte a držte klávesu', hold: l, snd }];
  HOT.cembalo = key(bx(1.15, 0, -6, 120, 40), 'Klávesa', true);
  HOT.celesta = C => [...key(bx(.62, 0, -6, 150, 40), 'Stisk', true)(C), { b: bx(.62, 530, -198, 220, 22), t: 'klepněte na destičku', tap: () => C.play() }];
  HOT.klavichord = C => [...key(bx(.58, 0, -8, 130, 34), 'Stisk')(C), { b: bx(.58, 262, 318, 60, 60), t: 'táhněte za tangentu nahoru', ax: 'y', v: () => C.get('Stisk') + C.get('Tlak'), drag: (p, q, v) => { const x = Math.max(0, Math.min(2, v - (p[1] - q[1]) / 25)); C.set('Stisk', Math.min(1, x)); C.set('Tlak', Math.max(0, x - 1)); } }];
  const press = (b, k) => C => [{ b, t: 'klepněte na klávesu (úder), nebo ji táhněte dolů (pomalý stisk)', ...dr(C, 'Pomalý', 'y', k), tap: () => C.click('úder zpomaleně') }];
  HOT.pianino = press(bx(1.1, 0, -4, 152, 34), 1 / 40);
  HOT.klavir = C => [...press([4, 290, 160, 36], 1 / 40)(C), { b: [514, 18, 44, 42], t: 'klepněte na dusítko (pravý pedál)', tap: () => C.flip('pravý pedál', 'bez pedálu') }];
  const BLK = k => [1, 4, 6, 9, 11].includes(k % 12);
  HOT.kridlo = C => { const u = .2; return [{ b: bx(u, 174, 2580, 1222, 155), t: 'klepněte na klávesu', tap: p => { const x = p[0] / u, y = p[1] / u; let n = 0, w = 0, bl = -1; for (let k = 0; k < 88; k++) { if (BLK(k)) { const X = 174 + n * 23.5 - 6; if (y < 2675 && x >= X - 1 && x <= X + 13) bl = k; } else { if (x >= 174 + n * 23.5) w = k; n++; } } C.set('Klávesa', bl >= 0 ? bl : w); C.play(); } }, { b: bx(u, 1835, 1870, 130, 30), t: 'klepněte na dusítka (pravý pedál)', tap: () => C.flip('pravý', 'bez pedálu') }, { b: bx(u, 1835, 1905, 130, 70), t: 'klepněte na kladívka (levý pedál)', tap: () => C.flip('levý', 'bez pedálu') }]; };
  HOT.pistaly = C => [-12, 0, 0, 12, 19, 24].map((d, i) => { const hh = [5300, 2840, 1560, 1520, 1080, 860][i]; return { b: bx(.095, 300 + i * 950 - 160, -hh, 320, hh), t: 'klepněte na píšťalu', tap: () => { Snd.stopAll(); NZ.play('church_organ', [[NZ.clamp('church_organ', C.get('Klávesa') + d), 0, 1.6]]); } }; });
  HOT.varhany = C => [{ b: [46, 388, 110, 32], t: 'klepněte na klávesu', tap: () => C.click('klávesa') }, ...[[130, 'principál'], [240, 'oktáva'], [350, 'kryt']].map(([x, n]) => ({ b: [x - 46, 216, 92, 22], t: 'klepněte na rejstříkovou zásuvku', tap: () => C.click(n) }))];
  HOT.jazycky = C => [{ b: [6, 50, 110, 140], t: 'klepněte na měch (tlak/tah)', tap: () => C.flip('tlak měchu', 'tah měchu') }];
  HOT.cimbal = C => [{ b: bx(.36, 60, 76, 1210, 600), t: 'klepněte na struny', tap: p => { C.set('Sbor', Math.round((p[1] / .36 - 85) / 17.2)); C.click('úder'); } }, { b: bx(.36, 620, 790, 210, 46), t: 'klepněte na pedál', tap: () => C.flip('pedál dole', 'pedál nahoře') }];

  /* smyčcové a drnkací */
  const fretAt = (x, nut, L, n) => x >= nut ? 0 : Math.min(n, Math.max(0, Math.ceil(-12 * Math.log2(Math.max(.02, 1 - (nut - x) / L)) - .02)));
  const tapStr = (id, ms, smp, b, y) => C => [{ b, t: 'klepněte na strunu', tap: p => { const i = Math.max(0, Math.min(ms.length - 1, Math.round(y(p[0] / U(id), p[1] / U(id))))); Snd.stopAll(); NZ.play(smp, [[NZ.clamp(smp, ms[i]), 0, 1.6]]); } }];
  HOT.housle = tapStr('housle', [55, 62, 69, 76], 'violin', bx(.82, 112, -22, 372, 44), (x, y) => 1.5 + y / (x < 160 ? 11 : 11 - 5.5 * (x - 160) / 328));
  HOT.kontrabas = tapStr('kontrabas', [28, 33, 38, 43], 'contrabass', bx(.27, 370, -46, 1175, 92), (x, y) => 1.5 + y / (28 - 18.6 * Math.max(0, x - 495) / 1050));
  HOT['smycec-cast'] = C => [{ b: bx(.68, 22, -26, 74, 32), t: 'táhněte za žabku', ...dr(C, 'Napnutí', 'x', -.5) }];
  HOT.smycec = C => { const x = 450 - 420 * C.get('Místo'); return [{ b: [x - 20, 18, 40, 190], t: 'táhněte za smyčec, klepnutím otočíte směr', ax: 'x', drag: p => C.set('Místo', (450 - p[0]) / 420), tap: () => C.flip('smyk dolů', 'smyk nahoru') }]; };
  HOT.kobylka = C => [{ b: [-60, -110, 120, 90], t: 'klepnutím se pohyb zastaví a zase spustí', tap: () => (C.b('zastavit pohyb') || C.b('spustit pohyb')).click() }];
  HOT.hmatnik = C => [[0, 328, 24, 42, 0], [1, 370, 25, 45, 110], [2, 690, 32, 62, 230], [3, 1050, 42, 85, 370]].map(([j, L, w0, w1, Y]) => ({ b: bx(.44, -8, Y - w1 / 2, L + 8, w1), t: 'klepněte na hmatník', tap: p => { const x = p[0] / .44, y = p[1] / .44 - Y, sp = (w0 * .72 + (w1 * .85 - w0 * .72) * Math.max(0, x) / L) / 3, s = Math.max(0, Math.min(3, Math.round(1.5 - y / sp))); C.click(['housle', 'viola', 'violoncello', 'kontrabas'][j]); C.row(1).children[s].click(); C.set('Prst', x < 4 ? 0 : Math.min(12, Math.round(-12 * Math.log2(Math.max(.1, 1 - x / L))))); C.play(); } }));
  const frets = (id, nut, L, n, N, b, sy) => C => [{ b, t: 'klepněte na hmatník nebo na struny u kobylky', tap: p => { const u = U(id), x = p[0] / u, s = Math.max(0, Math.min(N - 1, Math.round(sy(x, p[1] / u)))); C.row(0).children[s].click(); if (x > nut - L * .75) C.set('Pražec', fretAt(x, nut, L, n)); C.play(); } }];
  HOT.kytara = frets('kytara', 815, 650, 12, 6, bx(.5, 160, -34, 670, 68), (x, y) => 2.5 + y / (8.6 + 3 * (815 - x) / 650));
  HOT.banjo = frets('banjo', 850, 667, 12, 5, bx(.52, 180, -32, 680, 64), (x, y) => 2 + y / (8.4 + 3 * (850 - x) / 667));
  HOT.mandolina = frets('mandolina', 505, 352, 12, 4, bx(.8, 150, -24, 362, 48), (x, y) => 1.5 + y / (7.4 + 5.1 * (505 - x) / 352));
  HOT['hmaty-kytara'] = C => [{ b: [76, 30, 158, 214], t: 'klepněte na struny', tap: () => C.click('▶ rozehrát') }];
  HOT.harfa = C => [{ b: bx(.25, 216, -1560, 622, 1360), t: 'klepněte na strunu', tap: p => { C.set('Struna', Math.round((830 - p[0] / .25) / 13.2)); C.play(); } }, ...[...'DCHEFGA'].map((c, i) => ({ b: bx(.25, 586 + i * 52, -58, 44, 56), t: 'klepněte na pedál', tap: () => C.click(c + ' ') }))];

  /* bicí */
  HOT.souprava = C => [[-330, 300, 178, 'malý buben'], [-690, 190, 178, 'hi-hat zavřená'], [600, -170, 254, 'ride']].map(([x, y, r, n]) => ({ b: bx(.28, x - r, y - r, 2 * r, 2 * r), t: 'klepněte na buben nebo činel', tap: () => C.click('▶ ' + n) })).concat({ b: bx(.28, -120, -430, 240, 210), t: 'klepněte na buben nebo činel', tap: () => C.click('▶ velký') }, { b: bx(.28, -38, 40, 76, 270), t: 'klepněte na pedál', tap: () => C.click('▶ velký') }, { b: bx(.28, -730, 400, 76, 270), t: 'klepněte na pedál', tap: () => C.click('▶ hi-hat nohou') });
  HOT.tympany = C => [{ b: bx(.62, -320, -22, 640, 44), t: 'klepněte na blánu', tap: () => C.click('▶ úder') }, { b: bx(.62, 40, 590, 250, 120), t: 'táhněte za pedál', ...dr(C, 'Pedál', 'y', 1 / 9) }];
  HOT.virbl = C => [{ b: bx(1.25, -165, -14, 330, 28), t: 'klepněte na blánu', tap: () => C.click('▶ úder') }, { b: bx(1.25, 184, 50, 46, 90), t: 'klepněte na páčku struníku', tap: () => C.flip('struník zapnutý', 'struník povolený') }];
  HOT.kameny = C => { const u = .85, mar = C.on('marimba'), m = Math.max(mar ? 48 : 65, Math.min(mar ? 96 : 108, C.get('Tón'))), L = mar ? 430 * 2 ** (-(m - 48) / 42) : 380 * 2 ** (-(m - 65) / 40), at = p => { const q = Math.max(0, Math.min(1, p[0] / u / L + .5)); return Math.min(q, 1 - q); }; return [{ b: bx(u, -L / 2, -10, L, 44), t: 'klepněte kamkoli na kámen', tap: p => { const q = at(p); C.set('Místo', q); C.click(q > .42 ? '▶ přehrát úder' : 'úder do'); } }, { b: bx(u, -30, 40, 60, Math.min(560, 343000 / (440 * 2 ** ((m - 69) / 12)) / 4)), t: 'táhněte za rezonátor (výška tónu)', ...dr(C, 'Tón', 'y', -1 / 6) }]; };
  HOT.vibrafon = C => { const u = .85; return [{ b: bx(u, -60, -14, 160, 30), t: 'klepněte na kámen', tap: () => C.play() }, { b: bx(u, 186, 18, 58, 48), t: 'klepněte na motor (rychlost)', tap: () => { const v = C.get('Motor'); C.set('Motor', v === 0 ? 1 : v < 2 ? 3 : v < 4 ? 6 : 0); } }, { b: bx(u, -180, 12, 66, 40), t: 'klepněte na tlumítko (pedál)', tap: () => C.flip('pedál sešlápnutý', 'pedál puštěný') }, { b: bx(u, -26, 70, 52, 170), t: 'táhněte za rezonátor (výška tónu)', ...dr(C, 'Tón', 'y', -1 / 6) }]; };
  HOT.steel = C => REG.steel.NT.map((n, i) => { const r = n[3]; return { b: bx(.8, n[1] - r, n[2] - r, 2 * r, 2 * r), t: 'klepněte na tónové pole', tap: () => { C.set('Tónové', i); C.play(); } }; });

  /* elektrofony */
  HOT.snimac = C => { const x = 450 - 400 * C.get('Snímač'); return [{ b: [x - 30, 84, 60, 70], t: 'táhněte za snímač', ax: 'x', drag: p => C.set('Snímač', (450 - p[0]) / 400) }, { b: [50, 50, 390, 30], t: 'klepněte na strunu', tap: () => C.click('▶ přehrát') }]; };
  HOT.rhodes = C => [{ b: [160, 180, 60, 84], t: 'klepněte na kladívko', tap: () => C.click('▶ úder') }, { b: [110, 130, 250, 40], t: 'klepněte na tyčinku', tap: () => C.click('▶ úder') }];
  HOT.hammond = C => ['16′', '5⅓′', '8′', '4′', '2⅔′', '2′', '1⅗′', '1⅓′', '1′'].map((n, i) => ({ b: [289 + i * 20, 58, 16, 142], t: 'táhněte za táhla', ...dr(C, 'Táhlo ' + n, 'y', 1 / 12) }));
  HOT.syntezator = C => [{ b: [20, 20, 84, 44], t: 'VCO: klepnutím změníte průběh', tap: () => { const W = ['sinus', 'trojúhelník', 'obdélník', 'pila']; C.click(W[(W.findIndex(C.on) + 1) % 4]); } }, { b: [130, 20, 84, 44], t: 'VCF: táhněte do stran (mezní kmitočet)', ...dr(C, 'Mezní', 'x', .15) }, { b: [240, 20, 84, 44], t: 'VCA: táhněte do stran (doznění)', ...dr(C, 'Doznění', 'x', .012) }, { b: [350, 20, 84, 44], t: 'výstup: klepněte a zazní tón', tap: () => C.click('▶ zahrát') }];
  HOT.theremin = C => [{ b: [320 + 90 * C.get('Vzdálenost ruky od antény'), 62, 100, 60], t: 'táhněte za ruku u antény', ...dr(C, 'Vzdálenost ruky od antény', 'x', 1 / 90) }, { b: [54, 104 - 80 * C.get('Vzdálenost ruky od smyčky'), 64, 46], t: 'táhněte za ruku nad smyčkou', ...dr(C, 'Vzdálenost ruky od smyčky', 'y', -1 / 80) }];
  HOT.leslie = C => [{ b: [140, 28, 200, 88], t: 'klepněte na zvukovod (pomalu/rychle)', tap: () => C.flip('pomalu', 'rychle') }];

  /* svět a dudy */
  HOT.dudy = C => [{ b: [20, 30, 84, 120], t: 'klepněte na dmýchací měch', tap: () => C.flip('čerpá vzduch', 'nečerpá') }];
  HOT.koto = C => { const u = .28, x = 700 + 450 * C.get('Poloha'); return [{ b: bx(u, x - 70, -40, 140, 80), t: 'táhněte za kobylku', ...dr(C, 'Poloha', 'x', 1 / (450 * u)) }, { b: bx(u, 110, -110, Math.max(200, x - 260), 220), t: 'vlevo táhněte dolů (přitlačení)', ...dr(C, 'Přitlačení', 'y', 1 / 24) }]; };
  HOT.sakuhaci = C => { const u = .85; return [65, 67, 69, 72, 74].map((m, i) => { const x = 545 * 294 / (440 * 2 ** ((m - 69) / 12)); return { b: bx(u, x - 12, i < 4 ? -30 : 10, 24, 20), t: 'klepněte na otvor', tap: () => C.set('Otevřené', C.get('Otevřené') > i ? i : i + 1) }; }).concat({ b: bx(u, -62, -62, 60, 66), t: 'táhněte za hlavu nahoru a dolů', ...dr(C, 'Sklon', 'y', 1 / 50) }); };
  HOT.didgeridoo = C => [{ b: bx(.34, -240, -150, 230, 270), t: 'klepněte na ústa (druh dechu)', tap: () => C.flip('cirkulační dech', 'obyčejný dech') }];
  HOT.panova = C => Array.from({ length: 12 }, (_, i) => ({ b: [23 + i * 36, 30, 32, 100], t: 'klepněte na píšťalu', tap: () => { C.set('Píšťala', i); C.play(); } }));
  HOT.mbira = C => Array.from({ length: 9 }, (_, i) => ({ b: [129 + i * 25, 66, 22, 100], t: 'klepněte na jazýček', tap: () => C.set('Jazýček', i) }));

  /* lidský hlas */
  HOT["hlas-rez"] = C => { const u = 3, hr = 10 * C.get("Hrtan"), x0 = 34 - 10 * C.get("Vysunutí"); return [
    { b: bx(u, 52, 84, 52, 44), t: "táhněte za jazyk", ax: "xy", v: () => [C.get("Jazyk"), C.get("Hřbet")], drag: (p, q, v) => { C.set("Jazyk", v[0] - (p[0] - q[0]) / u * .07); C.set("Hřbet", v[1] - (p[1] - q[1]) / u * .06); } },
    { b: bx(u, x0 - 6, 62, 16, 26), t: "táhněte za rty (svisle otevření, do stran vysunutí)", ax: "xy", v: () => [C.get("Vysunutí"), C.get("Otevření")], drag: (p, q, v) => { C.set("Vysunutí", v[0] - (p[0] - q[0]) / u * .1); C.set("Otevření", v[1] + (p[1] - q[1]) / u * .25); } },
    { b: bx(u, 82, 162 + hr, 40, 34), t: "táhněte za hrtan nahoru a dolů", ...dr(C, "Hrtan", "y", .1 / u) },
    { b: bx(u, 84, 56, 36, 28), t: "klepněte na měkké patro", tap: () => C.click("měkké patro") }]; };
  HOT["hlas-hlasivky"] = C => [{ b: bx(7, 0, 0, 44, 33), t: "klepněte na hlasivky shora (dýchání / tón)", tap: () => C.flip("dýchání", "vyvážený") }, { b: bx(7, 52, 12, 40, 18), t: "klepněte na řez (další mechanismus)", tap: () => { const i = [0, 1, 2, 3].find(k => C.on("mechanismus " + k)); C.click("mechanismus " + (i + 1) % 4); } }];
  HOT["hlas-hrtan"] = C => [{ b: bx(6, 8, 14, 32, 30), t: "táhněte za štítnou chrupavku dolů (napnutí hlasivek)", ...dr(C, "Napětí", "y", 1 / 60) }, { b: bx(6, 66, 14, 32, 34), t: "táhněte za hlasivky do stran", ax: "x", v: () => C.get("Rozevření"), drag: (p, q, v) => C.set("Rozevření", v + (p[0] - q[0]) * (q[0] > 492 ? 1 : -1) / 50), tap: () => C.flip("nádech", "tón") }];
  HOT["hlas-dech"] = C => [{ b: [56, 166 + .24 * C.get("Vzduch"), 228, 62], t: "táhněte za bránici", ...dr(C, "Vzduch", "y", 3.8) }, { b: [480, 20, 46, 190], t: "táhněte za sloupec tlaku", ...dr(C, "Tlak", "y", -1 / 3.4) }];

  /* dech */
  HOT["dech-trup"] = C => [{ b: bx(7, 4, 22, 26, 12), t: "táhněte za bránici", ...dr(C, "Vzduch", "y", 1.7) }, { b: bx(7, 48, 24, 13, 11), t: "táhněte za bránici", ...dr(C, "Vzduch", "y", 1.7) }, { b: bx(7, 1, 11, 7, 11), t: "táhněte za žebra do strany", ...dr(C, "Vzduch", "x", -2) }, { b: bx(7, 44, 36, 6, 12), t: "táhněte za břicho dopředu", ...dr(C, "Vzduch", "x", -2) }];
  HOT["dech-tlak"] = C => [{ b: [60, 30, 410, 270], t: "táhněte za bod (svisle objem, do stran tlak)", ax: "xy", v: () => [C.get("Potřebný"), C.get("Vzduch")], drag: (p, q, v) => { C.set("Potřebný", v[0] + (p[0] - q[0]) / 2.5); C.set("Vzduch", v[1] - (p[1] - q[1]) / 2.7); } }];
  HOT["dech-cirkul"] = C => [{ b: [40, 815, 640, 255], t: "táhněte v časovém průběhu", ...dr(C, "Posun", "x", 5.6 / 653) }, { b: [200, 290, 300, 210], t: "klepněte na ústa (další krok)", tap: () => { const s = [...C.row(0).children], i = s.findIndex(b => b.classList.contains("on")); s[(i + 1) % s.length].click(); } }];

  Object.entries(HOT).forEach(([id, f]) => { const s = REG[id]; if (!s) return; const o = s.wid.bind(s); s.wid = () => { const w = o(); attach(w, f); return w; }; });
})();
