/* Díl VIII – lidský hlas: kapitola a simulace. Výpočet: hlasový trakt jako řada krátkých trubic se ztrátami,
   vlevo zdroj (hlasivky), vpravo vyzařování z úst. Délky v cm, plochy v cm². */
'use strict';
const HLAS = (() => {
  const { reg, REG, txt, r1, range, chipRow, note, loop, stage } = SIM, r2 = MER.r2, PI = Math.PI;
  const C = 35000, RO = .00114, N = 40;

  /* ---------- akustika ---------- */
  /* poměr objemové rychlosti u rtů a u hlasivek */
  function H(A, dx, f) {
    const w = 2 * PI * f, mul = (x, y) => [x[0] * y[0] - x[1] * y[1], x[0] * y[1] + x[1] * y[0]], add = (x, y) => [x[0] + y[0], x[1] + y[1]];
    let c = [0, 0], d = [1, 0];
    for (const S of A) {
      const al = .004 + 4.5e-5 * Math.sqrt(f) / Math.sqrt(S / PI), x = al * dx, y = w / C * dx, Z = RO * C / S;
      const ch = [Math.cosh(x) * Math.cos(y), Math.sinh(x) * Math.sin(y)], sh = [Math.sinh(x) * Math.cos(y), Math.cosh(x) * Math.sin(y)];
      const nc = add(mul(c, ch), mul(d, [sh[0] / Z, sh[1] / Z])), nd = add(mul(c, [sh[0] * Z, sh[1] * Z]), mul(d, ch)); c = nc; d = nd;
    }
    const S = A[A.length - 1], ka = w / C * Math.sqrt(S / PI), Z = RO * C / S, e = add(mul(c, [Z * Math.min(1, ka * ka / 2), Z * Math.min(.85 * ka, .85)]), d);
    return 1 / Math.hypot(e[0], e[1]);
  }
  function peaks(A, dx, fm = 5000) {
    const o = []; let p = 0, q = 0;
    for (let f = 100; f <= fm; f += 10) { const v = H(A, dx, f); if (q > p && q >= v) o.push(f - 10 + 5 * (p - v) / (p - 2 * q + v)); p = q; q = v; }
    return o;
  }
  /* tvar: w šířka, j jazyk vpřed, h hřbet jazyka, l plocha rtů, pr prodloužení rtů (cm), hr poloha hrtanu (cm, + níž), ep zúžení nad hlasivkami */
  const V = {
    i: { n: 'í', w: 1.61, j: 1.115, h: .482, l: 3.545, pr: -.4 }, e: { n: 'e', w: 1.902, j: -.111, h: .161, l: 2.528, pr: 0 },
    a: { n: 'a', w: 1.895, j: -.867, h: .424, l: 2.076, pr: 0 }, o: { n: 'o', w: 1.907, j: -.411, h: .697, l: .81, pr: .5 },
    u: { n: 'ú', w: 1.905, j: -.172, h: 1.296, l: .591, pr: 1 }, n: { n: 'neutrální', w: 1.9, j: 0, h: 0, l: 2.8, pr: 0 },
  };
  const CZ = { i: [280, 2260], e: [570, 1550], a: [670, 1250], o: [470, 1040], u: [300, 770] };
  const base = (v, o = {}) => ({ ...V[v], hr: 0, ep: false, nos: false, ...o });
  function area(p) {
    const A = [], e = p.ep ? .2 : .5;
    for (let i = 0; i < N; i++) {
      const x = (i + .5) / N, u = Math.max(0, (x - .14) / .78); let D = Math.max(.22, p.w + p.j * Math.cos(PI * u) + p.h * Math.cos(2 * PI * u)); if (p.ep && x < .4) D = Math.max(D, 1.9);
      let a = PI / 4 * D * D;
      const z = p.ep ? .15 : .12, tz = p.ep ? .03 : .05;
      if (x < z) a = e; else if (x < z + tz) a = e + (a - e) * (x - z) / tz;
      if (x > .94) a = p.l; else if (x > .88) a = Math.max(.1, Math.exp(Math.log(a) + Math.log(p.l / a) * (x - .88) / .06 * .6));
      A.push(Math.min(11, a));
    }
    return A;
  }
  const hrOf = p => p.hr + (p.ep ? .5 : 0), len = p => 17 + p.pr + hrOf(p);
  const tract = p => { const A = area(p), dx = len(p) * (p.sc || 1) / N; return { A, dx, F: peaks(A, dx) }; };
  const dB = x => 20 * Math.log10(Math.max(1e-6, x));

  /* ---------- zvuk: harmonické zdroje krát přenos traktu a vyzařování ---------- */
  const SL = { 0: 1.9, 1: 2, 2: 2.5, 3: 3.2 }; // sklon zdroje: exponent u čísla harmonického (2 = −12 dB na oktávu)
  function amps(T, f0, mech = 1) { const a = [0]; for (let k = 1; k * f0 < 9000 && k < 180; k++) a.push(Math.pow(k, 1 - SL[mech]) * H(T.A, T.dx, k * f0)); return a; }
  function sing(T, m, o = {}) { Snd.stopAll(); const f0 = T0.freq(m); NZ.wave(amps(T, f0, o.mech), f0, o.dur || 1.4, { vib: o.vib !== false, noise: o.noise || 0 }); }
  const T0 = T; // globální hudební teorie
  const hzNote = f => { const m = 69 + 12 * Math.log2(f / 440), n = Math.round(m); return T0.name(T0.spellMidi(n)); };
  const mName = m => T0.name(T0.spellMidi(m));
  function autoPlay(fn) { let on = false, t = 0; const b = h('button', { class: 'chip', type: 'button', 'aria-pressed': 'false', onclick: () => { on = !on; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); if (on) fn(); } }, 'hrát při každé změně'); return { b, ch: () => { if (!on) return; clearTimeout(t); t = setTimeout(fn, 160); } }; }
  const noteSel = (lab, a, b, v, fn) => h('label', {}, lab + ' ', h('select', { 'aria-label': lab, onchange: e => fn(+e.target.value) }, ...Array.from({ length: b - a + 1 }, (_, i) => h('option', { value: a + i, selected: a + i === v }, mName(a + i)))));
  const wout = MER.wout, cm = x => r1(x).toString().replace('.', ','), hz = f => Math.round(f / 10) * 10;

  /* ---------- 1. řez hlavou ---------- */
  const U = 3, GX = 110, GY = 182;
  const P = L => 'M' + L.map(([x, y]) => r2(U * x) + ' ' + r2(U * y)).join('L');
  /* hladká křivka body (Catmull–Rom) */
  function sm(L, close) {
    const n = L.length, g = i => close ? L[(i + n) % n] : L[Math.max(0, Math.min(n - 1, i))], f = ([x, y]) => r2(U * x) + ' ' + r2(U * y); let d = 'M' + f(L[0]);
    for (let i = 0; i < (close ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${f([b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6])} ${f([c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6])} ${f(c)}`; }
    return d + (close ? 'Z' : '');
  }
  function geo(p) {
    const hy = hrOf(p) * 10, L = len(p) * 10, b = MER.bore(1, [GX, GY + hy, -90], [['l', 77 + hy], ['a', 30, -90], ['l', L - 77 - hy - 47.12]]), A = area(p);
    const at = (s, o) => { const [x, y, a] = b.at(s), r = a * PI / 180; return [x - o * Math.sin(r), y + o * Math.cos(r)]; };
    const aOf = s => { const z = Math.max(0, Math.min(N - 1, s / L * N - .5)), i = Math.floor(z), k = z - i; return A[i] + ((A[Math.min(N - 1, i + 1)]) - A[i]) * k; };
    const dOf = s => { const d = 10 * Math.pow(aOf(s) / 1.6, 1 / 1.5), l0 = p.ep ? 13 : 17; return s < 24 ? l0 : s < 40 ? l0 + (d - l0) * (s - 24) / 16 : d; };
    const dl = 10 * Math.sqrt(p.l / 3.2), oOf = s => { const o = s < 20 ? 5 : s < 44 ? 5 + 4 * (s - 20) / 24 : 9; return s > L - 12 ? o + (dl / 2 - o) * Math.min(1, (s - L + 12) / 8) : o; };
    const iOf = s => s > L - 12 ? oOf(s) - (dOf(L - 12) + (dl - dOf(L - 12)) * Math.min(1, (s - L + 12) / 8)) : oOf(s) - dOf(s);
    return { L, b, at, oOf, iOf, dl, hy, ex: at(L, 0) };
  }
  function rezPic(p) {
    const g = geo(p), O = [], I = []; for (let s = 0; s <= g.L + .01; s += 3) { O.push(g.at(s, g.oOf(s))); I.push(g.at(s, g.iOf(s))); }
    const TX = 34; const [x0, y0] = g.ex, lo = y0 + g.dl / 2, up = y0 - g.dl / 2, hy = g.hy, jaw = Math.max(0, (g.at(g.L - 24, g.iOf(g.L - 24))[1] - 82) * .35);
    const face = [[30, -8], [26, 8], [23, 18], [16, 34], [9, 46], [10, 53], [16, 56], [23, 57], [25, 63], [x0 - 2, up - 7], [x0 - 3, up - 2], [x0 + 1, up], [x0 + 1, lo], [x0 - 2, lo + 3], [x0 - 1, lo + 9], [x0 + 3, lo + 14], [Math.max(33, x0 + 1), lo + 22], [Math.max(34, x0 + 2), lo + 32], [40, 122 + jaw], [56, 131 + jaw], [72, 140], [79, 154], [81, 168 + hy], [78, 176 + hy], [82, 190 + hy], [85, 206], [86, 250]];
    let o = `<path class="hl-s" d="${sm(face)}L${U * 172} ${U * 250}V${U * -8}Z"/>`;
    // obratle, hltanová stěna, jícen
    for (let i = 0; i < 8; i++) o += `<rect class="hl-b" x="${U * 130}" y="${U * (52 + i * 24)}" width="${U * 17}" height="${U * 18}" rx="6"/>`;
    o += `<path class="hl-m" d="${P([[119, 40], [126, 46], [126, 250], [119, 250]])}Z"/><path class="line thin" d="${P([[122, 206 + hy], [122, 250]])}"/>`;
    // nosní dutina, tvrdé patro, měkké patro
    o += `<path class="vr" d="${sm([[14.5, 55], [20, 45], [36, 33], [60, 26], [92, 28], [112, 36], [119, 46], [119, 76], [112, 66], [98, 60], [80, 59], [50, 59], [32, 59], [22, 56.6], [18, 56]], true)}"/>`;
    [[32, 41, 88], [40, 50, 94]].forEach(([y, y2, x]) => { o += `<path class="hl-t" d="${sm([[38, y + 4], [60, y], [x, y + 3], [x - 4, y + 9], [60, y2], [40, y2]], true)}"/>`; });
    // jazyk, dno úst, dolní čelist
    const T1 = []; for (let s = 33; s <= g.L - 17; s += 3) T1.push(g.at(s, g.iOf(s)));
    const tip = T1[T1.length - 1], root = T1[0];
    o += `<path class="hl-m" data-z="jazyk" d="${P([...T1, [tip[0] - 2.5, tip[1] + 2], [tip[0] - 2, tip[1] + 5], [TX + 14, Math.max(tip[1] + 6, lo + 14)], [TX + 14.5, lo + 22], [47, 116 + jaw], [62, 127 + jaw * .7], [84, 143], [root[0] - 4, root[1] - 4]])}Z"/>`;
    o += `<path class="hl-b" d="${sm([[TX + 10, lo + 6 + jaw * .3], [TX + 14, lo + 5 + jaw * .3], [50, 110 + jaw], [52, 120 + jaw], [44, 118 + jaw], [TX + 10, lo + 18]], true)}"/>`;
    o += `<ellipse class="hl-b" cx="${U * 86}" cy="${U * (147 + hy * .5)}" rx="${U * 4.5}" ry="${U * 3}" transform="rotate(-25 ${U * 86} ${U * (147 + hy * .5)})"/>`;
    // dýchací cesta
    o += `<path class="vr hl-v" d="${P([...O, ...I.slice().reverse()])}Z"/>`;
    // tvrdé patro a zuby
    const pal = O.filter(([x, y]) => x < 84 && x > TX + 13);
    o += `<path class="hl-b" d="${P([...pal, [TX + 13, 60], [84, 60]])}Z"/><path class="hl-b" d="${P([[TX + 9, 63], [TX + 14, 64], [TX + 12.5, 74], [TX + 10.5, 74.5]])}Z"/><path class="hl-b" d="${P([[TX + 11, lo + 8 + jaw * .3], [TX + 15, lo + 8 + jaw * .3], [TX + 12, Math.max(77, lo - 1)], [TX + 10.5, Math.max(77, lo - 1)]])}Z"/>`;
    const vel = p.nos ? [[82, 60], [93, 63], [101, 74], [106, 90], [105, 99], [101, 99], [97, 86], [90, 72], [82, 66]] : [[82, 60], [94, 60], [106, 64], [116, 74], [119, 82], [116, 89], [112, 92], [109, 86], [107, 78], [98, 70], [82, 66]];
    o += `<path class="hl-m" data-z="patro" d="${sm(vel, true)}"/>`;
    // hrtan
    const Y = y => y + hy, ep = []; for (let s = 10; s <= 48; s += 4) ep.push(g.at(s, g.iOf(s) + .5 + (p.ep ? 1 : 0)));
    const ep2 = ep.map(([x, y], i) => [x - 2.6 + i * .12, y]);
    o += `<path class="hl-c" d="${P([...ep, ...ep2.reverse()])}Z"/>`;
    o += `<path class="vr" d="${P([[98, Y(182)], [115, Y(182)], [114, Y(200)], [113, 250], [96, 250], [97, Y(200)]])}Z"/>`;
    o += `<path class="hl-c" d="${P([[84, Y(164)], [87, Y(163)], [95, Y(195)], [91, Y(197)]])}Z"/>`; // štítná chrupavka
    o += `<path class="hl-c" d="${P([[93, Y(199)], [97, Y(198)], [97.5, Y(206)], [94, Y(207)]])}Z"/><path class="hl-c" d="${P([[115, Y(184)], [120, Y(183)], [121, Y(205)], [115, Y(206)]])}Z"/>`; // prstencová
    o += `<path class="hl-c" d="${P([[113, Y(181)], [119, Y(182)], [118, Y(172)], [115, Y(170)]])}Z"/>`; // hlasivková
    for (let i = 0; i < 4; i++) o += `<rect class="hl-c" x="${U * 92.5}" y="${U * (Y(211) + i * 8.5)}" width="${U * 3.4}" height="${U * 5}" rx="4"/>`;
    o += `<path class="hl-f2" d="${sm([[95, Y(172)], [104, Y(171.5)], [113, Y(173)], [112, Y(176)], [104, Y(175.5)], [96, Y(176)]], true)}"/><path class="hl-f" d="${sm([[94, Y(180)], [104, Y(179.5)], [114, Y(179.5)], [113, Y(183.5)], [104, Y(184)], [95, Y(184)]], true)}"/>`;
    o += `<path class="air" d="${g.b.d().replace(/[\d.]+/g, v => r2(v * U))}"/>`;
    if (p.nos) o += `<path class="air" d="${P([[110, 100], [114, 86], [112, 60], [96, 46], [60, 46], [30, 52], [18, 58]])}"/>`;
    return o;
  }
  const PT = (x, y, n, t) => [x * U, y * U, n, t];
  reg('hlas-rez', { title: 'Hlasové ústrojí v řezu: samohlásky', ch: 'ni-hlas', U, W: 172 * U, H: 258 * U, X0: 0, Y0: -8 * U, v0: 0,
    views: [['ústa a jazyk', [10 * U, 44 * U, 116 * U, 92 * U]], ['hrtan', [70 * U, 128 * U, 66 * U, 92 * U]], ['nosní dutina a patro', [4 * U, 16 * U, 122 * U, 88 * U]]],
    pic: () => rezPic(base('a')),
    parts: [PT(104, 182, 'hlasivky', 'Dvě řasy v hrtanu, tady je vidět pravá z nich. Vzduch z plic je rozkmitá a přerušuje proud vzduchu; tak vzniká zvuk.'),
      PT(104, 173, 'nepravé hlasivky', 'Vestibulární řasy nad hlasivkami. Při běžném zpěvu nekmitají.'),
      PT(92, 190, 'štítná chrupavka', 'Největší chrupavka hrtanu. Hlasivky jsou vpředu připojené zevnitř k ní; na krku je hmatná jako ohryzek.'),
      PT(118, 196, 'prstencová chrupavka', 'Uzavřený prstenec, vzadu vyšší. Na ní sedí hlasivkové chrupavky a kloubem se opírá štítná chrupavka.'),
      PT(117, 176, 'hlasivková chrupavka', 'Jedna ze dvou; jejich pohyb hlasivky rozevírá a svírá.'),
      PT(95, 156, 'příklopka hrtanová', 'Při polykání přikrývá vchod do hrtanu.'),
      PT(86, 147, 'jazylka', 'Kost, na které je hrtan zavěšený. Není spojená kloubem s jinou kostí.'),
      PT(105, 222, 'průdušnice', 'Přivádí vzduch z plic k hlasivkám. Vpředu ji vyztužují chrupavky.'),
      PT(122, 228, 'jícen', 'Cesta potravy do žaludku. Na obrázku je zavřený.'),
      PT(113, 128, 'hltan', 'Prostor za jazykem. Jeho šířka nejvíc rozlišuje a a í.'),
      PT(76, 100, 'jazyk', 'Sval, který mění tvar rezonančního prostoru. Poloha jeho hřbetu určuje samohlásku.'),
      PT(60, 62, 'tvrdé patro', 'Pevná část patra.'), PT(104, 70, 'měkké patro', 'Sval zakončený čípkem. Zvednuté uzavírá cestu do nosu, spuštěné ji otevírá (m, n, ň a nosové samohlásky).'),
      PT(70, 36, 'nosní dutina', 'Připojí se jen při spuštěném měkkém patru.'), PT(31, 75, 'rty', 'Velikost otvoru a vysunutí rtů mění rezonance, nejvíc u o a u.'), PT(50, 114, 'dolní čelist', 'Otevírá ústa. Vysoké hlasy ji spouštějí, aby zvedly první rezonanci.')],
    wid() {
      const s = REG['hlas-rez'], st = stage(s), out = wout(), z = h('span', { class: 'mut' }); let p = base('a'), cur = 'a', m = 48, Tt = null;
      const fc = h('div', { class: 'simbox simq' }), ac = h('div', { class: 'simbox simq' });
      const sl = [['Jazyk dopředu', 'j', -1, 1.2, .02], ['Hřbet jazyka nahoru', 'h', -.3, 1.4, .02], ['Otevření rtů (cm²)', 'l', .2, 5, .05], ['Vysunutí rtů (cm)', 'pr', -.5, 1.2, .05], ['Šířka prostoru (cm)', 'w', 1.4, 2.4, .02], ['Hrtan níž (cm)', 'hr', -1, 1, .05]];
      const R = sl.map(([l, k, a, b, q]) => range(l, a, b, p[k], q, x => { p[k] = x; cur = ''; upd(); }));
      const sync = () => R.forEach((r, i) => { r.querySelector('input').value = p[sl[i][1]]; });
      const chips = MER.chipset(Object.values(V).map(v => v.n), i => Object.keys(V)[i] === cur, i => { cur = Object.keys(V)[i]; p = { ...p, ...V[cur] }; sync(); upd(); });
      const tg = MER.chipset(['měkké patro spuštěné', 'zúžení nad hlasivkami'], i => i ? p.ep : p.nos, i => { if (i) p.ep = !p.ep; else p.nos = !p.nos; upd(); });
      const play = () => { if (p.nos) { z.textContent = 'S otevřenou nosní cestou simulace zvuk nepočítá.'; return; } z.textContent = 'syntetický zvuk'; sing(Tt, m); };
      const au = autoPlay(play), pb = PlayBtn('přehrát samohlásku', play);
      const X = f => 470 - 440 * (Math.log(f / 600) / Math.log(2600 / 600)), Yf = f => 20 + 220 * (f - 200) / 700;
      function upd() {
        Tt = tract(p); chips.draw(); st.set(rezPic(p));
        const F = Tt.F, near = Object.entries(CZ).map(([k, [a, b]]) => [k, Math.hypot(Math.log(F[0] / a) / .18, Math.log((F[1] || 1e4) / b) / .18)]).sort((a, b) => a[1] - b[1])[0];
        fc.innerHTML = `<svg class="sim" viewBox="0 0 480 280" role="img" aria-label="Samohláskový diagram: první a druhý formant"><path class="line thin" d="M30 20V240H470"/>${[300, 500, 700].map(f => `<path class="line thin dash" opacity=".4" d="M30 ${Yf(f)}H470"/><text class="sm" x="0" y="${Yf(f) + 4}">${f}</text>`).join('')}${[800, 1200, 1700, 2300].map(f => `<text class="sm" x="${X(f)}" y="256" text-anchor="middle">${f}</text>`).join('')}<text class="sm" x="250" y="275" text-anchor="middle">← druhý formant (Hz), jazyk vpředu</text><text class="sm" x="34" y="14">první formant (Hz), dolů otevřenější</text>${Object.entries(CZ).map(([k, [a, b]]) => `<g data-v="${k}" style="cursor:pointer"><circle class="key" cx="${r1(X(b))}" cy="${r1(Yf(a))}" r="18"/><text x="${r1(X(b))}" y="${r1(Yf(a) + 5)}" text-anchor="middle">${V[k].n}</text></g>`).join('')}<circle class="fing" cx="${r1(Math.max(34, Math.min(468, X(F[1] || 2600))))}" cy="${r1(Math.max(22, Math.min(238, Yf(F[0]))))}" r="8"/></svg>`;
        const ma = 9; ac.innerHTML = `<svg class="sim" viewBox="0 0 480 190" role="img" aria-label="Průřez hlasového traktu od hlasivek ke rtům"><path class="vr" d="M20 150${Tt.A.map((a, i) => `L${r1(20 + i * 11)} ${r1(150 - 120 * Math.min(1, a / ma))}H${r1(31 + i * 11)}`).join('')}V150Z"/><path class="line" d="M20 150${Tt.A.map((a, i) => `L${r1(20 + i * 11)} ${r1(150 - 120 * Math.min(1, a / ma))}H${r1(31 + i * 11)}`).join('')}V150"/><path class="line thin" d="M20 150H470"/><text class="sm" x="20" y="168">hlasivky</text><text class="sm" x="240" y="168" text-anchor="middle">hltan, ústa</text><text class="sm" x="462" y="168" text-anchor="end">rty</text><text class="sm" x="20" y="20">průřez (cm²), nejvyšší ${cm(Math.max(...Tt.A))}</text></svg>`;
        out.innerHTML = `Délka od hlasivek ke rtům ${cm(len(p))} cm. Rezonance (formanty): <b>${F.slice(0, 5).map(f => hz(f)).join(', ')} Hz</b>. ${near[1] < .8 ? `Nejblíž je české <b>${V[near[0]].n}</b>.` : 'Žádné české samohlásce to zřetelně neodpovídá.'}${p.nos ? ' Měkké patro je spuštěné, vzduch jde i nosem; tuhle změnu zvuku simulace nepočítá.' : ''}`;
        au.ch();
      }
      fc.addEventListener('click', e => { const g = e.target.closest('[data-v]'); if (!g) return; cur = g.dataset.v; p = { ...p, ...V[cur] }; sync(); upd(); play1(); });
      const play1 = () => { if (!au.b.classList.contains('on')) z.textContent = ''; };
      upd();
      const L = [...sl.keys()].map(i => R[i]);
      return Wid(s.title, P_('Samohláska vzniká tvarem prostoru nad hlasivkami. Vyber samohlásku, nebo táhni za jazyk, rty a hrtan přímo v obrázku.'), chips, st.el, out, ...L, tg, h('div', { class: 'wctl' }, noteSel('Tón', 36, 72, m, x => { m = x; au.ch(); }), pb, au.b, z), st.legend, h('h3', {}, 'Kde v samohláskovém prostoru jsi'), fc, h('h3', {}, 'Průřez dýchací cesty'), ac,
        note('Doložené: cílové formanty českých samohlásek (muži, Skarnitzl a Volín 2012) a obvyklá délka traktu 15–20 cm (University of New South Wales). Spočítané: rezonance, ze 40 krátkých trubic se ztrátami a vyzařováním. Odhad: tvar dýchací cesty; je dopočítaný tak, aby rezonance vyšly na české hodnoty, a šířka v řezu je z plochy převedená přibližně (plocha = 1,6 × šířka na 1,5). Tvar se u jednotlivých lidí liší. Obličej, obratle a chrupavky jsou schéma v měřítku. Hrtan je v tomhle řezu předozadně široký, ze stran je úzký, proto má v grafu malý průřez. Zvuk je syntetický.'));
    } });

  /* ---------- 2. zdroj a filtr ---------- */
  reg('hlas-zdroj', { title: 'Zdroj a filtr: jak vzniká barva hlasu', ch: 'ni-hlas', W: 480, H: 420, parts: [], pic: null, wid() {
    const el = h('div', { class: 'simbox' }), out = wout(), z = h('span', { class: 'mut' }); let v = 'a', m = 55, mech = 1, ep = false, tune = false, zen = false, T1 = null, jl = 0;
    const FM = 4500, X = f => 20 + 440 * f / FM, lg = (g, y, t) => `<g transform="translate(0 ${y})"><path class="line thin" d="M20 100H470"/><text class="sm" x="20" y="4">${t}</text>${g}</g>`;
    const calc = () => { const p0 = base(v, { ep, sc: zen ? 14.5 / 17 : 1 }); let p = p0; jl = 0; if (tune) { const f0 = T0.freq(m), Z = { w: 1.9, j: -1.1, h: .3, l: 8, pr: -.5 }; for (let k = 1; k <= 40 && tract(p).F[0] < f0; k++) { p = { ...p0 }; for (const q in Z) p[q] = p0[q] + (Z[q] - p0[q]) * k / 40; jl = k; } } return p; };
    const upd = () => {
      const p = calc(), f0 = T0.freq(m); T1 = tract(p); const K = []; for (let k = 1; k * f0 < FM; k++) K.push(k);
      const bar = (g, ref, c) => K.map(k => { const y = Math.max(0, Math.min(95, 84 + (g(k) - ref) * 1.4)); return `<path class="line ${c || ''}" d="M${r1(X(k * f0))} 100V${r1(100 - y)}"/>`; }).join('');
      const src = k => -20 * SL[mech] * Math.log10(k), fl = f => dB(H(T1.A, T1.dx, f)), mx = Math.max(...Array.from({ length: 90 }, (_, i) => fl(50 + i * 50))), oA = k => src(k) + fl(k * f0) + 20 * Math.log10(k), om = Math.max(...K.map(oA));
      const crv = 'M' + Array.from({ length: 220 }, (_, i) => { const f = 30 + i * 20; return `${r1(X(f))} ${r1(100 - Math.max(0, 76 + (fl(f) - mx) * 1.3))}`; }).join('L');
      el.innerHTML = `<svg class="sim" viewBox="0 0 480 420" role="img" aria-label="Spektrum zdroje, přenos traktu a výsledné spektrum">${lg(bar(src, 0), 14, '1. zdroj: harmonické z hlasivek')}${lg(`<path class="line b2" d="${crv}"/>` + T1.F.filter(f => f < FM).map((f, i) => `<path class="line thin dash" opacity=".5" d="M${r1(X(f))} 16V100"/><text class="sm b" x="${r1(X(f))}" y="94" dx="4">F${i + 1}</text>`).join(''), 144, '2. filtr: rezonance hlasového traktu')}${lg(bar(oA, om, 'b2'), 274, '3. výsledek, který vyjde z úst')}${[0, 1000, 2000, 3000, 4000].map(f => `<text class="sm" x="${X(f)}" y="392" text-anchor="middle">${f}</text>`).join('')}<text class="sm" x="470" y="412" text-anchor="end">kmitočet (Hz)</text></svg>`;
      const lvl = a => { let e = 0; for (let f = a[0]; f <= a[1]; f += 20) e += 10 ** ((fl(f) - 20 * (SL[mech] - 1) * Math.log10(f)) / 10); return 10 * Math.log10(e); };
      const sf = lvl([2400, 3600]) - lvl([100, 1200]);
      out.innerHTML = `Tón <b>${mName(m)}</b>, ${Math.round(f0)} Hz. První rezonance ${hz(T1.F[0])} Hz je ${T1.F[0] < f0 * .97 ? '<b>níž než zpívaný tón</b>, základní tón nezesiluje a samohláska se špatně pozná.' : T1.F[0] < f0 * 1.06 ? '<b>na zpívaném tónu</b> a zesiluje ho.' : 'výš než zpívaný tón.'} Pásmo 2400–3600 Hz je o ${Math.round(-sf)} dB slabší než pásmo do 1200 Hz.${tune && jl ? ' Ústa a čelist jsou víc otevřené, než samohláska běžně vyžaduje.' : ''}`;
      au.ch();
    };
    const play = () => { z.textContent = 'syntetický zvuk'; sing(T1, m, { mech }); }, au = autoPlay(play);
    const vc = MER.chipset(Object.values(V).map(q => q.n), i => Object.keys(V)[i] === v, i => { v = Object.keys(V)[i]; upd(); });
    const mc = MER.chipset(['mechanismus 1', 'mechanismus 2'], i => mech === i + 1, i => { mech = i + 1; upd(); });
    const zc = MER.chipset(["mužský trakt (17 cm)", "ženský trakt (14,5 cm)"], i => zen === !!i, i => { zen = !!i; upd(); });
    const tc = MER.chipset(['pěvecký formant', 'ladit první rezonanci na tón'], i => i ? tune : ep, i => { if (i) tune = !tune; else ep = !ep; upd(); });
    const sel = noteSel('Zpívaný tón', 36, 84, m, x => { m = x; upd(); });
    upd();
    return Wid(this.title, P_('Hlasivky dodají řadu harmonických tónů, které směrem nahoru slábnou. Hlasový trakt některé z nich zesílí. Samohlásku a barvu určuje filtr, výšku zdroj.'), zc, vc, el, out, mc, tc, h('div', { class: 'wctl' }, sel, PlayBtn('přehrát', play), au.b, z),
      h('div', { class: 'wctl' }, h('button', { class: 'chip', type: 'button', onclick: () => { m = 79; v = "u"; ep = false; zen = true; tune = false; zc.draw(); sel.querySelector('select').value = m; vc.draw(); tc.draw(); upd(); } }, 'vysoký soprán na ú'), h('button', { class: 'chip', type: 'button', onclick: () => { m = 50; v = "a"; ep = true; zen = false; mech = 1; mc.draw(); tune = false; zc.draw(); sel.querySelector('select').value = m; vc.draw(); tc.draw(); upd(); } }, 'operní baryton na a')),
      note('Doložené: harmonické zdroje slábnou zhruba o 12 dB na oktávu (Story, Handbook of Speech Production); pěvecký formant je shluk vyšších rezonancí asi mezi 2 a 4 kHz, spojovaný se zúžením nad hlasivkami; soprány ladí první rezonanci na zpívaný tón (University of New South Wales). Spočítané: rezonance a výsledné spektrum. Odhad: strmější sklon v mechanismu 2, při pěveckém formantu plocha nad hlasivkami 0,2 cm² místo 0,5 cm², hrtan o půl centimetru níž a širší hltan; podle výpočtu to přidá v pásmu kolem 3 kHz 4 až 10 dB. Ženský trakt je jen zmenšený mužský; délka 14,5 cm odpovídá tomu, že ženské formanty bývají o 15–20 % výš.'));
  } });

  /* ---------- 3. hlasivky shora a v řezu ---------- */
  const M = {
    0: { n: 'mechanismus 0', t: 'pulzní, vocal fry', th: 6.2, A: .55, c: -.1, ph: 1.1, L: 14.5, f: [36, 30, 48], act: 1, x: 'Hlasivky jsou krátké, silné a povolené. Po většinu kmitu jsou zavřené.' },
    1: { n: 'mechanismus 1', t: 'hrudní, modální', th: 5, A: 1, c: .55, ph: 1.25, L: 16.5, f: [48, 36, 67], act: 1, x: 'Hlasivky jsou silné a kmitají celou délkou. Spodní okraj předbíhá horní, po povrchu běží slizniční vlna.' },
    2: { n: 'mechanismus 2', t: 'hlavový, falzet', th: 2.6, A: .8, c: .55, ph: 0, L: 18.5, f: [64, 53, 84], act: .67, x: 'Kmitá menší hmota a kratší úsek, spodní a horní okraj se pohybují společně. Štěrbina je otevřená delší část kmitu.' },
    3: { n: 'mechanismus 3', t: 'hvizdový', th: 1.8, A: .22, c: .32, ph: 0, L: 19.5, f: [86, 79, 93], act: .5, x: 'Hlasivky jsou tenké a velmi napjaté, výchylka je malá a okraje se nemusí dotknout.' },
  };
  const AD = [['dýchání', 4.2], ['dyšný', .6], ['vyvážený', 0], ['stlačený', -.3]];
  const FU = 7;
  function foldPic(t, o) {
    const q = M[o.m], br = o.ad === 0, A = br ? 0 : q.A, c = br ? 0 : q.c + AD[o.ad][1], th = t * 2 * PI;
    const gl = x => c + A * x * Math.sin(th), gu = x => c + A * x * Math.sin(th - q.ph);
    const f = v => r2(v * FU), pt = L => 'M' + L.map(([x, y]) => f(x) + ' ' + f(y)).join('L');
    /* shora: nahoře předek */
    const cx = 22, y0 = 5, Lm = q.L * .6, Lt = q.L, ga = br ? 6 : Math.max(0, AD[o.ad][1]) * 1.6, E = [], n = 24;
    for (let i = 0; i <= n; i++) { const u = i / n, sh = q.act < 1 ? (u < q.act ? Math.sin(PI * u / q.act) : 0) : Math.sin(PI * u), w = br ? ga * u * .75 : Math.max(0, Math.min(gl(1), gu(1))) * sh + Math.max(0, AD[o.ad][1]) * .8 * u * u; E.push([w, y0 + Lm * u]); }
    const last = E[n][0], post = [[br ? ga : last, y0 + Lm], [br ? ga * .8 : Math.max(0, AD[o.ad][1]) * .8, y0 + Lt]];
    const edge = [...E, ...post], side = k => edge.map(([w, y]) => [cx + k * w, y]);
    let s = `<path class="hl-t" d="${pt([[2, 1], [42, 1], [44, 14], [42, 33], [2, 33], [0, 14]])}Z"/>`;
    s += `<path class="hl-c" d="M${f(8)} ${f(3)}Q${f(22)} ${f(-2)} ${f(36)} ${f(3)}L${f(34)} ${f(5)}Q${f(22)} ${f(1)} ${f(10)} ${f(5)}Z"/>`;
    [-1, 1].forEach(k => {
      s += `<path class="hl-f2" d="M${f(cx + k)} ${f(y0 - 1)}Q${f(cx + k * 7)} ${f(y0)} ${f(cx + k * (8 + ga))} ${f(y0 + Lt)}L${f(cx + k * 15)} ${f(y0 + Lt + 3)}Q${f(cx + k * 18)} ${f(y0 + 6)} ${f(cx + k)} ${f(y0 - 1)}Z"/>`;
      s += `<path class="hl-f" d="${pt([...side(k), [cx + k * (5 + ga * .9), y0 + Lt], [cx + k * (5 + ga * .5), y0 + 3]])}Z"/>`;
      s += `<ellipse class="hl-c" cx="${f(cx + k * (3.4 + ga * .95))}" cy="${f(y0 + Lt + 2)}" rx="${f(3)}" ry="${f(3.6)}"/>`;
    });
    s += `<path class="hole hl-g" d="${pt([...side(-1), ...side(1).reverse()])}Z"/>`;
    s += `<text class="sm" x="${f(1)}" y="${f(36)}">shora, předek nahoře</text>`;
    /* čelní řez uprostřed hlasivek */
    const X = 72, yT = 14, top = yT, bot = yT + q.th, wl = br ? 3.4 : Math.max(0, gl(1)), wu = br ? 3.4 : Math.max(0, gu(1)), hit = !br && Math.min(gl(1), gu(1)) <= 0;
    s += `<rect class="vr" x="${f(52)}" y="${f(1)}" width="${f(40)}" height="${f(32)}"/>`;
    const csm = (L, close) => { const n = L.length, g = i => close ? L[(i + n) % n] : L[Math.max(0, Math.min(n - 1, i))]; let d = ''; for (let i = 0; i < (close ? n : n - 1); i++) { const a = g(i - 1), b = g(i), e = g(i + 1), k = g(i + 2); d += `C${f(b[0] + (e[0] - a[0]) / 6)} ${f(b[1] + (e[1] - a[1]) / 6)} ${f(e[0] - (k[0] - b[0]) / 6)} ${f(e[1] - (k[1] - b[1]) / 6)} ${f(e[0])} ${f(e[1])}`; } return d; };
    const K0 = [[9, top - 1.6], [6, top - .7], [wu + 2.2, top - .2], [wu + .6, top + .4], [wu, top + q.th * .25], [(wu + wl) / 2 + .05, top + q.th * .55], [wl, bot - q.th * .15], [wl + .8, bot + 1], [4, bot + 5], [7, bot + 9], [8.5, 33]];
    const off = d => K0.map(([x, y], i) => { const [ax, ay] = K0[Math.max(0, i - 1)], [bx2, by] = K0[Math.min(K0.length - 1, i + 1)], l = Math.hypot(bx2 - ax, by - ay); return [x + d * (by - ay) / l, y - d * (bx2 - ax) / l]; });
    const K1 = off(1), K2 = off(q.th > 4 ? 2.4 : 1.9);
    [-1, 1].forEach(k => {
      const P1 = a => a.map(([x, y]) => [X + k * x, y]), st = a => { const b = P1(a); return 'M' + f(b[0][0]) + ' ' + f(b[0][1]) + csm(b); }, to = a => { const b = P1(a); return 'L' + f(b[0][0]) + ' ' + f(b[0][1]) + csm(b); }, ln = a => P1(a).map(([x, y]) => `L${f(x)} ${f(y)}`).join('');
      s += `<path class="hl-t" d="${st([[9, 1], [6, 3.5], [5, 6.5], [6.5, 8.6], [10, 9.8], [13, 11], [12.6, top - 1.9], [9, top - 1.6], ...K0.slice(1)])}${ln([[20, 33], [20, 1]])}Z"/>`;
      s += `<path class="hl-f3" d="${st(K0.slice(1, 10))}${to(K1.slice(1, 10).reverse())}Z"/>`;
      s += `<path class="hl-l" d="${st(K1.slice(3, 9))}${to(K2.slice(3, 9).reverse())}Z"/>`;
      s += `<path class="hl-m" d="${st([...K2.slice(3, 9), [9, bot + 6.5], [15, bot + 5], [17, top + q.th * .6], [14, top + 2.2]])}Z"/>`;
      s += `<path class="hl-f2" d="${st([[17, 2.5], [10, 2.5], [7.4, 4.2], [6.6, 6.4], [8, 8], [12, 8.8], [17, 9]])}Z"/>`;
    });
    if (!hit) s += `<path class="air" d="M${f(X)} ${f(32)}V${f(3)}"/>`;
    s += `<text class="sm" x="${f(53)}" y="${f(36)}">čelní řez, uprostřed délky</text>`;
    /* průběh štěrbiny */
    const gy = 58, G = (x) => { const a = x * 2 * PI; return br ? 1.6 : Math.max(0, Math.min(c + A * Math.sin(a), c + A * Math.sin(a - q.ph))); }, mx = 2.2;
    const L = Array.from({ length: 161 }, (_, i) => [8 + i * .5, gy - 14 * Math.min(1, G(i / 80) / mx)]);
    s += `<path class="line thin" d="M${f(8)} ${f(gy)}H${f(88)}"/><path class="line b2" d="${pt(L)}"/><circle class="fing" cx="${f(8 + (t % 2) * 40)}" cy="${f(gy - 14 * Math.min(1, G(t % 2) / mx))}" r="6"/><text class="sm" x="${f(36)}" y="${f(gy + 3)}">otevření štěrbiny, dva kmity</text>`;
    return s;
  }
  const oq = o => { if (o.ad === 0) return 1; const q = M[o.m], c = q.c + AD[o.ad][1]; let n = 0; for (let i = 0; i < 720; i++) { const a = i / 720 * 2 * PI; if (Math.min(c + q.A * Math.sin(a), c + q.A * Math.sin(a - q.ph)) > 0) n++; } return n / 720; };
  const FP = (x, y, n, t) => [x * FU, y * FU, n, t];
  reg('hlas-hlasivky', { title: 'Hlasivky: jak kmitají', ch: 'ni-hlas', U: FU, W: 92 * FU, H: 63 * FU, views: [['shora', [0, 0, 44 * FU, 37 * FU]], ['čelní řez', [52 * FU, 0, 40 * FU, 37 * FU]]], v0: 1, pic: () => foldPic(.25, { m: 1, ad: 2 }),
    parts: [FP(18, 12, 'hlasivka', 'Světlá řasa. Vpředu je připojená ke štítné, vzadu k hlasivkové chrupavce.'), FP(22, 12, 'hlasová štěrbina', 'Prostor mezi hlasivkami. Při tónu se střídavě otevírá a zavírá.'), FP(9, 14, 'nepravá hlasivka', 'Řasa nad hlasivkou, při běžné fonaci nekmitá.'), FP(18, 25, 'hlasivková chrupavka', 'Svým pohybem hlasivky rozevírá a svírá.'),
      FP(22, 2, 'příklopka', 'Při pohledu shora je vpředu.'), FP(84, 18, 'hlasivkový sval', 'Tělo hlasivky; vnitřní část štítohlasivkového svalu. Stahem ji zkracuje a zesiluje.'), FP(74, 16.5, 'hlasový vaz', 'Pružná vrstva mezi svalem a pokryvem: střední a hluboká vrstva slizničního vaziva.'), FP(73, 21, 'pokryv', 'Sliznice a měkké povrchové vazivo. Po něm běží slizniční vlna.'), FP(60, 11.5, 'hrtanová komůrka', 'Výklenek mezi hlasivkou a nepravou hlasivkou (Morgagniho komůrka).')],
    wid() {
      const s = REG['hlas-hlasivky'], st = stage(s), out = wout(), z = h('span', { class: 'mut' }); let o = { m: 1, ad: 2 }, t0 = .25, n = M[1].f[0];
      const bt = loop(st, t => { t0 = (t * .4) % 2; st.set(foldPic(t0, o)); });
      const mc = MER.chipset(Object.values(M).map(q => q.n), i => o.m === i, i => { o.m = i; n = M[i].f[0]; if (o.ad === 0) { o.ad = 2; ac.draw(); } fill(); upd(); });
      const ac = MER.chipset(AD.map(a => a[0]), i => o.ad === i, i => { o.ad = i; upd(); });
      const sl = h('select', { 'aria-label': 'Tón', onchange: e => { n = +e.target.value; upd(); } });
      const fill = () => { sl.innerHTML = ''; const [, a, b] = M[o.m].f; for (let k = a; k <= b; k++) sl.append(h('option', { value: k, selected: k === n }, mName(k))); };
      const play = () => { if (o.ad === 0) { z.textContent = 'Při dýchání hlasivky nekmitají, tón nezní.'; return; } z.textContent = 'syntetický zvuk na samohlásku a'; sing(tract(base('a')), n, { mech: o.m, noise: o.ad === 1 ? .12 : o.m === 2 ? .02 : 0, vib: o.m === 1 || o.m === 2 }); };
      const au = autoPlay(play);
      const upd = () => { st.set(foldPic(t0, o)); const q = M[o.m], f = T0.freq(n); out.innerHTML = o.ad === 0 ? 'Dýchání: hlasivkové chrupavky jsou od sebe a štěrbina má tvar trojúhelníku. Hlasivky nekmitají.' : `<b>${q.n}</b> (${q.t}). ${q.x} Tón ${mName(n)} má ${Math.round(f)} kmitů za sekundu, pohyb je tady asi ${Math.round(f / .4)}× zpomalený. Štěrbina je otevřená ${Math.round(oq(o) * 100)} % kmitu.${o.ad === 1 ? ' Hlasivky se nedovírají a část vzduchu uniká jako šum.' : o.ad === 3 ? ' Silné sevření prodlužuje zavřenou část kmitu; na stejnou hlasitost je potřeba větší tlak.' : ''}`; au.ch(); };
      fill(); upd();
      return Wid(s.title, P_('Přepínej způsob kmitání a míru sevření. Vlevo je pohled shora, vpravo řez napříč hlasivkami.'), mc, ac, st.el, out, h('div', { class: 'wctl' }, h('label', {}, 'Tón ', sl), PlayBtn('přehrát', play), au.b, bt, z), st.legend,
        note('Doložené: čtyři hrtanové mechanismy a popis jejich kmitání (Roubeau, Henrich, Castellengo 2003; University of New South Wales), svislé zpoždění a slizniční vlna (Story; Zhang 2016), délka hlasivky 17–21 mm u mužů a 11–15 mm u žen (Zhang 2016), asi tři pětiny blanité části. Odhad: tloušťky a výchylky v milimetrech, přesný průběh otevírání, délka v jednotlivých mechanismech a nabídnuté tóny. Mezi mechanismy je široký přesah, hranice u jednotlivých lidí nejsou stejné. Barevné vrstvy v řezu jsou kvůli čitelnosti silnější, vazivo má ve skutečnosti asi 1 mm.'));
    } });

  /* ---------- 4. chrupavky a svaly hrtanu ---------- */
  const KU = 6;
  function hrPic(o) {
    const f = v => r2(v * KU), pt = L => 'M' + L.map(([x, y]) => f(x) + ' ' + f(y)).join('L'), cv = L => { const n = L.length, g = i => L[(i + n) % n]; let d = "M" + f(L[0][0]) + " " + f(L[0][1]); for (let i = 0; i < n; i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2), q = 7; d += `C${f(b[0] + (c[0] - a[0]) / q)} ${f(b[1] + (c[1] - a[1]) / q)} ${f(c[0] - (e[0] - b[0]) / q)} ${f(c[1] - (e[1] - b[1]) / q)} ${f(c[0])} ${f(c[1])}`; } return d; }, z = o.z ? .82 : 1; // ženský hrtan menší
    /* zboku: předek vlevo, kloub štítné a prstencové chrupavky vzadu dole */
    const J = [40, 46], a = -o.ct * 11 * PI / 180, rt = ([x, y]) => { const dx = x - J[0], dy = y - J[1]; return [J[0] + dx * Math.cos(a) - dy * Math.sin(a), J[1] + dx * Math.sin(a) + dy * Math.cos(a)]; };
    const sc = ([x, y]) => [26 + (x - 26) * z, 38 + (y - 38) * z], S = L => L.map(sc), TH = L => L.map(p => sc(rt(p)));
    const on = k => o.on === k ? ' on' : '';
    const A0 = sc(rt([13.5, 32])), AR = sc([37.5, 33]);
    let s = `<path class="hl-b" d="${cv(S([[14, 6], [17, 3.5], [24, 4], [36, 4], [43, 7], [43, 9], [36, 8.4], [24, 8.6], [17, 10], [14, 9]]))}Z"/>`;
    s += `<path class="hl-t" d="${pt([...S([[17, 9], [38, 10]]), ...TH([[38, 19], [12, 18]])])}Z"/>`;
    s += `<path class="hl-c lt" d="${cv(S([[14.5, 29], [18, 20], [21, 10], [25, 2], [28, 1], [29, 5], [26.5, 13], [22, 22], [17, 30]]))}Z"/>`;
    s += `<path class="hl-c" d="${cv(S([[19, 46], [26, 44], [33, 40], [36, 35], [40, 34], [43.5, 36], [44.5, 46], [44, 55], [38, 56.5], [28, 54.5], [19, 52.5], [18.4, 49]]))}Z"/>`; // prstencová
    s += `<path class="hl-c" d="${cv(S([[33, 34], [37, 31], [38, 25], [40, 24], [41.5, 28], [43, 34.5], [39, 35.5]]))}Z"/>`;
    s += `<path class="hl-m2${on('TA')}" d="${pt([A0, [A0[0] + 1, A0[1] + 4], [AR[0], AR[1] + 1.5], AR])}Z"/>`;
    s += `<path class="hl-f" d="${pt([A0, [A0[0] + .5, A0[1] + 1.8], [AR[0], AR[1] + .9], [AR[0], AR[1] - .9]])}Z"/>`;
    s += `<path class="hl-c thy" d="${cv(TH([[14, 18], [11, 21], [10, 24], [12, 34], [14.5, 43], [17, 44.5], [26, 43.5], [34, 43.2], [36.5, 47], [38, 51.5], [40, 52], [41, 48], [40, 40], [39.3, 30], [39.3, 20], [40.5, 12], [40, 8], [38.2, 8], [37.5, 13], [36, 19], [31, 20], [26, 17.5], [19, 16.5]]))}Z"/>`; // štítná (průhledná)
    s += `<path class="hl-m2${on('CT')}" d="${pt([...TH([[17, 43.6], [33, 43.2]]), ...S([[30, 49], [20, 46]])])}Z"/>`;
    for (let i = 0; i < 3; i++) s += `<path class="hl-c" d="${pt(S([[20, 59 + i * 5], [42, 59 + i * 5], [42, 62 + i * 5], [20, 62 + i * 5]]))}Z"/>`;
    s += `<text class="sm" x="${f(27)}" y="${f(79)}">zboku, předek vlevo</text>`;
    /* shora: předek nahoře */
    const cx = 82, va = (o.z ? 103 : 88) / 2 * PI / 180, W = 30 * z, tx = k => [cx + k * W * Math.sin(va), 14 + W * Math.cos(va)];
    s += `<path class="hl-c" fill-rule="evenodd" d="M${f(cx - 14 * z)} ${f(42)}a${f(14 * z)} ${f(15 * z)} 0 1 0 ${f(28 * z)} 0a${f(14 * z)} ${f(15 * z)} 0 1 0 ${f(-28 * z)} 0ZM${f(cx - 10 * z)} ${f(40)}a${f(10 * z)} ${f(11 * z)} 0 1 1 ${f(20 * z)} 0a${f(10 * z)} ${f(11 * z)} 0 1 1 ${f(-20 * z)} 0Z"/>`;
    const ope = o.ab, Lf = (o.z ? 13 : 19) * (1 + .12 * o.ct), vy = 18 + Lf, gap = k => [cx + k * (.3 + ope * 7), vy - ope * 1.2], base2 = k => [cx + k * (2.4 * z + (o.ia ? 0 : 2.2) + ope * 5), vy + 7];
    const mus = k => [cx + k * (9 * z + ope * 3.5 - (o.lca ? 1 : 0)), vy + 4 - ope * 2];
    [-1, 1].forEach(k => {
      const g = gap(k), b = base2(k), m = mus(k);
      s += `<path class="hl-m2${on('TA')}" d="${pt([[cx + k * .4, 17], [cx + k * 4 * z, 20], [m[0], m[1] - 1], g])}Z"/>`;
      s += `<path class="hl-f" d="${pt([[cx + k * .1, 16.5], [cx + k * 1.8, 18], [g[0] + k * 1.6, g[1]], g])}Z"/>`;
      s += `<path class="hl-m2${on('LCA')}" d="${pt([[m[0], m[1] - 1], [m[0] + k * 1.4, m[1] + 1], [cx + k * 13 * z, 33], [cx + k * 12 * z, 30]])}Z"/>`;
      s += `<path class="hl-m2${on('PCA')}" d="${pt([[m[0], m[1] + 1], [m[0] + k * .6, m[1] + 2.6], [cx + k * 4, 55 * z + 42 * (1 - z)], [cx + k * 1, 50 * z + 42 * (1 - z)]])}Z"/>`;
      s += `<path class="hl-c ary" d="${pt([g, m, b])}Z"/>`;
    });
    s += `<path class="hl-m2${on('IA')}" d="${pt([[base2(-1)[0], vy + 6.4], [base2(1)[0], vy + 6.4], [base2(1)[0], vy + 8.6], [base2(-1)[0], vy + 8.6]])}Z"/>`;
    s += `<path class="hl-c thy" d="${pt([[cx, 12], tx(1), [tx(1)[0] + 1.6, tx(1)[1] - 1.6], [cx, 9], [tx(-1)[0] - 1.6, tx(-1)[1] - 1.6], tx(-1)])}Z"/>`;
    s += `<text class="sm" x="${f(60)}" y="${f(79)}">shora, předek nahoře</text>`;
    return s;
  }
  const HM = { PCA: ['zadní prstencohlasivkový sval', 'Jediný sval, který hlasivky rozevírá. Pracuje při nádechu.'], LCA: ['postranní prstencohlasivkový sval', 'Stáčí hlasivkové chrupavky a přibližuje zadní část hlasivek.'], IA: ['mezihlasivkové svaly', 'Přitáhnou hlasivkové chrupavky k sobě a uzavřou zadní část štěrbiny.'], CT: ['prstencoštítný sval', 'Naklápí chrupavky proti sobě, tím hlasivky natahuje a napíná. Tón stoupá.'], TA: ['štítohlasivkový sval', 'Tělo hlasivky. Hlasivku zkracuje a zesiluje a pomáhá k úplnému uzavření.'] };
  const HP = (x, y, n, t) => [x * KU, y * KU, n, t];
  reg('hlas-hrtan', { title: 'Hrtan: chrupavky a svaly', ch: 'ni-hlas', U: KU, W: 114 * KU, H: 80 * KU, X0: 2 * KU, views: [['zboku', [4 * KU, 0, 46 * KU, 76 * KU]], ['shora', [56 * KU, 4 * KU, 54 * KU, 60 * KU]]], v0: 0, pic: () => hrPic({ ct: .3, ab: 0, ia: 1, lca: 1 }),
    parts: [HP(15, 28, 'štítná chrupavka', 'Dvě desky spojené vpředu. Úhel mezi nimi je u mužů ostřejší, proto ohryzek víc vystupuje.'), HP(39, 51, 'prstencová chrupavka', 'Celý prstenec s vysokou zadní částí.'), HP(39, 29, 'hlasivková chrupavka', 'Sedí nahoře na zadní části prstencové chrupavky. Jsou dvě.'), HP(28, 7, 'příklopka', 'Při polykání kryje vchod do hrtanu.'), HP(34, 6, 'jazylka', 'Na ní je hrtan zavěšený.'), HP(24, 45.4, 'prstencoštítný sval', HM.CT[1]), HP(78, 24, 'hlasivka', 'Upnutá vpředu na štítnou, vzadu na hlasivkovou chrupavku.'), HP(31, 65, 'průdušnice', 'Chrupavky ve tvaru podkovy.')],
    wid() {
      const s = REG['hlas-hrtan'], st = stage(s), out = wout(); let o = { ct: .3, ab: 0, ia: 1, lca: 1, z: 0, on: null }, pose = 2, raf = 0;
      const L = () => { const [a, b] = o.z ? [11, 15] : [17, 21]; return a + (b - a) * Math.max(0, Math.min(1, o.ct)); };
      const POSE = [['nádech', { ab: 1, ia: 0, lca: 0 }, 'PCA'], ['šepot', { ab: .06, ia: 0, lca: 1 }, 'LCA'], ['tón', { ab: 0, ia: 1, lca: 1 }, 'IA']];
      const rC = range('Napětí prstencoštítného svalu', 0, 1, o.ct, .01, x => { o.ct = x; o.on = 'CT'; upd(); }), rA = range('Rozevření hlasivek', 0, 1, o.ab, .01, x => { o.ab = x; o.on = x > .3 ? 'PCA' : 'LCA'; o.ia = x < .15 ? 1 : 0; o.lca = x < .4 ? 1 : 0; pose = -1; pc.draw(); upd(); });
      const go = i => { pose = i; const a = o.ab, b = POSE[i][1].ab, t = performance.now(); Object.assign(o, POSE[i][1], { on: POSE[i][2] }); o.ab = a; cancelAnimationFrame(raf); const f = () => { const u = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : Math.min(1, (performance.now() - t) / 350); o.ab = a + (b - a) * u; rA.querySelector('input').value = o.ab; upd(); if (u < 1 && st.el.isConnected) raf = requestAnimationFrame(f); }; f(); };
      const pc = MER.chipset(POSE.map(p => p[0]), i => pose === i, go), zc = MER.chipset(['muž', 'žena'], i => o.z === i, i => { o.z = i; upd(); });
      const mc = MER.chipset(Object.values(HM).map(x => x[0]), i => Object.keys(HM)[i] === o.on, i => { const k = Object.keys(HM)[i]; o.on = o.on === k ? null : k; upd(); });
      const upd = () => { st.set(hrPic(o)); mc.draw(); out.innerHTML = `${o.on ? `<b>${HM[o.on][0][0].toUpperCase() + HM[o.on][0].slice(1)}</b>. ${HM[o.on][1]} ` : ''}Délka hlasivky asi ${cm(L())} mm. Úhel desek štítné chrupavky průměrně ${o.z ? 103 : 88}°.${pose === 1 ? ' Při šepotu zůstává vzadu mezi chrupavkami mezera, vzduch šumí a hlasivky nekmitají.' : ''}`; };
      upd();
      return Wid(s.title, P_('Jedny svaly hlasivky rozevírají a svírají, jiné je natahují a zesilují. Klepni na chrupavky shora nebo táhni za štítnou chrupavku zboku.'), zc, pc, st.el, out, rC, rA, h('p', { class: 'mut' }, 'Zvýraznit sval:'), mc, st.legend,
        note('Doložené: funkce svalů (Zhang 2016) a jejich nervy: všechny vnitřní svaly řídí zvratný nerv, jen prstencoštítný sval vnější větev horního hrtanového nervu (StatPearls); délky hlasivek 17–21 mm a 11–15 mm (Zhang 2016); úhel desek 88° ± 15 u mužů a 103° ± 15 u žen (radiologická studie, PubMed 34175169). Jiná studie na preparátech naměřila úhly o něco menší. Odhad: tvary a velikosti chrupavek, naklopení o 11° a to, že celé uvedené rozpětí délek odpovídá napínání jedné hlasivky; uvedená čísla jsou rozdíly mezi lidmi.'));
    } });

  /* ---------- 5. dech a opora ---------- */
  const RL = v => 3 + 17 * v, RR = v => -20 + 30 * v, REC = v => RL(v) + RR(v);
  function dePic(v, ps) {
    const ex = v, dy = 22 + 26 * ex * 1, w = 1 + .07 * ex, X = x => 170 + (x - 170) * w, rec = REC(v), mus = ps - rec;
    let s = `<path class="hl-s" d="M112 -6C112 24 60 22 44 52C32 90 ${r1(46 - 6 * ex)} 190 ${r1(52 - 8 * ex)} 300L${r1(288 + 8 * ex)} 300C${r1(294 + 6 * ex)} 190 308 90 296 52C280 22 228 24 228 -6Z"/>`;
    s += `<path class="vr" d="M160 -6V46L112 78L118 88L170 56L222 88L228 78L180 46V-6Z"/>`;
    const lung = k => { const q = x => r1(X(170 + k * x)); return `M${q(12)} 62C${q(40)} 40 ${q(78)} 60 ${q(96)} 120C${q(106)} 160 ${q(104)} ${r1(176 + dy)} ${q(100)} ${r1(188 + dy * .9)}C${q(80)} ${r1(150 + dy)} ${q(40)} ${r1(146 + dy)} ${q(14)} ${r1(172 + dy * .8)}C${q(22)} 150 ${q(20)} 100 ${q(12)} 62Z`; };
    s += `<path class="hl-t lung" d="${lung(-1)}"/><path class="hl-t lung" d="${lung(1)}"/>`;
    for (let i = 0; i < 7; i++) { const y = 66 + i * 22 - ex * 6, a = 46 + Math.min(58, i * 14); s += [-1, 1].map(k => `<path class="hl-rib" d="M${r1(170 + k * 8)} ${r1(y - 4)}Q${r1(X(170 + k * (a * .8)))} ${r1(y - 14 - ex * 3)} ${r1(X(170 + k * (a + 10)))} ${r1(y + 24 - ex * 8)}"/>`).join(''); }
    s += `<path class="hl-dia" d="M${r1(X(62))} ${r1(206 + dy * .8)}C${r1(X(80))} ${r1(148 + dy)} ${r1(X(130))} ${r1(146 + dy)} 166 ${r1(178 + dy * .8)}C${r1(X(204))} ${r1(146 + dy)} ${r1(X(262))} ${r1(148 + dy)} ${r1(X(278))} ${r1(206 + dy * .8)}"/>`;
    s += `<path class="line thick b2" d="M${r1(52 - 8 * ex)} 240Q${r1(40 - 14 * ex)} 270 ${r1(52 - 8 * ex)} 300M${r1(288 + 8 * ex)} 240Q${r1(300 + 14 * ex)} 270 ${r1(288 + 8 * ex)} 300"/>`;
    /* sloupce tlaků */
    const y0 = 160, Y = p => y0 - p * 3.4, bar = (x, p, c, l) => `<rect class="${c}" x="${x}" y="${r1(Math.min(Y(0), Y(p)))}" width="34" height="${r1(Math.max(1, Math.abs(p) * 3.4))}" rx="3"/><text class="sm" x="${x + 17}" y="${r1(p >= 0 ? Y(p) - 5 : Y(p) + 15)}" text-anchor="middle">${p > 0 ? '+' : p < 0 ? '−' : ''}${Math.abs(Math.round(p))}</text><text class="sm" x="${x + 17}" y="${l[1]}" text-anchor="middle">${l[0]}</text>`;
    s += `<path class="line thin" d="M336 ${y0}H540"/>` + bar(350, rec, 'hl-e1', ['pružnost', 258]) + bar(418, mus, mus >= 0 ? 'hl-e2' : 'hl-e3', ['svaly', 258]) + bar(486, ps, 'hl-e4', ['pod hlasivkami', 276]) + `<text class="sm" x="336" y="20">tlaky (cm vodního sloupce)</text><text class="sm" x="402" y="${y0 - 64}" text-anchor="middle">+</text><text class="sm" x="470" y="${y0 - 64}" text-anchor="middle">=</text>`;
    return s;
  }
  reg('hlas-dech', { title: 'Dech: bránice, žebra a tlak pod hlasivkami', ch: 'ni-hlas', W: 560, H: 310, Y0: -8, pic: () => dePic(.6, 10),
    parts: [[92, 120, 'plíce', 'Samy se nestahují ani neroztahují svaly. Sledují hrudník a bránici a díky pružnosti se snaží zmenšit.'], [170, 218, 'bránice', 'Plochý sval mezi hrudníkem a břichem, hlavní nádechový sval. Stahem klesá a zplošťuje se.'], [262, 84, 'žebra', 'Při nádechu je mezižeberní svaly zvedají a rozšiřují hrudník.'], [170, 18, 'průdušnice', 'Vede vzduch k hlasivkám. Tlak v ní se jmenuje subglotický.'], [48, 268, 'břišní stěna', 'Při poklesu bránice ustoupí dopředu a do stran. Břišní svaly jsou hlavní výdechové svaly.']],
    wid() {
      const s = REG['hlas-dech'], st = stage(s), out = wout(); let v = .9, ps = 10, run = 0, t0 = 0, raf = 0;
      const rV = range('Vzduch v plicích (% vitální kapacity)', 0, 100, 90, 1, x => { stop(); v = x / 100; upd(); }), rP = range('Tlak pod hlasivkami (cm vodního sloupce)', 0, 30, ps, 1, x => { ps = x; upd(); });
      const upd = () => { st.set(dePic(v, ps)); const m = ps - REC(v); out.innerHTML = `Pružnost plic a hrudníku dává ${Math.round(REC(v))} cm, chceš ${ps} cm. ` + (Math.abs(m) < 1.5 ? '<b>Svaly nemusí skoro nic</b>, stačí pružnost.' : m < 0 ? `<b>Nádechové svaly brzdí</b> (o ${Math.round(-m)} cm): bez nich by vzduch vyšel příliš rychle. Tomu se ve zpěvu říká opora.` : `<b>Výdechové svaly přidávají</b> ${Math.round(m)} cm.`); };
      const stop = () => { run = 0; cancelAnimationFrame(raf); pb.textContent = 'ukázat zpívanou frázi'; };
      const tick = n => { if (!run || !st.el.isConnected) return; const u = (n - t0) / 9000, w = u < .12 ? .2 + .75 * u / .12 : .95 - .85 * (u - .12) / .88; v = Math.max(.1, w); rV.querySelector('input').value = v * 100; upd(); if (u >= 1) return stop(); raf = requestAnimationFrame(tick); };
      const pb = h('button', { class: 'btn sm', type: 'button', onclick: () => { if (run) return stop(); run = 1; t0 = performance.now(); pb.textContent = 'zastavit'; raf = requestAnimationFrame(tick); } }, 'ukázat zpívanou frázi');
      upd();
      return Wid(s.title, P_('Hlasivky potřebují stálý tlak. Pružnost těla ale tlačí jinak s plnými a jinak s prázdnými plícemi, svaly proto rozdíl dorovnávají.'), st.el, out, rV, rP, h('div', { class: 'wctl' }, pb, h('button', { class: 'chip', type: 'button', onclick: () => { rP.querySelector('input').value = ps = 8; upd(); } }, 'řeč (8)'), h('button', { class: 'chip', type: 'button', onclick: () => { rP.querySelector('input').value = ps = 20; upd(); } }, 'silný zpěv (20)')), st.legend,
        note('Doložené: pružnost plic po největším nádechu kolem 20 cm a po výdechu několik cm, pružnost hrudníku +10 a −20 cm (Sundberg 1992 podle Proctora), tlak při řeči asi 8 cm (Zhang 2016: 800 Pa), pokles bránice v klidu asi 2,3 cm a při hlubokém nádechu asi 5,5 cm (ultrazvuková měření, PMC9220962). Dvojnásobný tlak přidá zhruba 9 dB (Sundberg 1992). Odhad: průběh mezi krajními hodnotami je nakreslený přímkou; hodnota 20 cm pro silný zpěv je jen příklad, tlak se mezi lidmi hodně liší a s výškou tónu roste. Trup je schéma, jeho změna tvaru je přibližná.'));
    } });

  /* ---------- rozsahy a měření ---------- */
  const OB = [['soprán', 60, 84, 60, 79], ['mezzosoprán', 57, 81], ['alt', 53, 77, 55, 74], ['kontratenor', 52, 76], ['tenor', 48, 72, 48, 67], ['baryton', 43, 67], ['bas', 40, 64, 41, 62]];
  function rangeFig(mine) {
    const a = 36, b = 88, W = 440, X = m => 112 + (m - a) / (b - a) * 320, rows = mine ? [...OB, ['tvůj rozsah', ...mine]] : OB;
    return h('div', { class: 'simbox', html: `<svg class="sim" viewBox="0 0 ${W} ${40 + rows.length * 34}" role="img" aria-label="Rozsahy hlasových oborů">${[36, 48, 60, 72, 84].map(m => `<path class="line thin dash" opacity=".45" d="M${X(m)} 20V${30 + rows.length * 34}"/><text class="sm" x="${X(m)}" y="14" text-anchor="middle">${mName(m)}</text>`).join('')}${rows.map(([n, l, hi, cl, ch], i) => `<text class="sm" x="0" y="${46 + i * 34}">${n}</text><rect class="${i >= OB.length ? 'hl-e4' : 'hl-e1'}" x="${r1(X(l))}" y="${30 + i * 34}" width="${r1(X(hi) - X(l))}" height="22" rx="5"/>${cl ? `<rect class="hl-e2" x="${r1(X(cl))}" y="${38 + i * 34}" width="${r1(X(ch) - X(cl))}" height="6" rx="4"/>` : ''}<text class="sm" x="${r1(X(l) - 4)}" y="${45 + i * 34}" text-anchor="end">${mName(l)}</text><text class="sm" x="${r1(X(hi) + 4)}" y="${45 + i * 34}">${mName(hi)}</text>`).join('')}</svg>` });
  }
  function rangeTool() {
    const fig = h('div', {}, rangeFig()), st = h('p', { 'aria-live': 'polite' }, 'Zapni mikrofon a zpívej pohodlně po stupních dolů a pak nahoru. Započítá se tón, který držíš aspoň půl vteřiny.'), tn = h('b', { class: 'lname' }, '–'); let lo = null, hi = null, last = null, since = 0, off = null;
    const show = () => { const near = lo == null ? null : OB.map(o => [o[0], Math.abs(o[1] - lo) + Math.abs(o[2] - hi)]).sort((a, b) => a[1] - b[1])[0]; st.innerHTML = lo == null ? 'Čekám na první držený tón.' : `Zachyceno <b>${mName(lo)} – ${mName(hi)}</b> (${hi - lo} půltónů). ${hi - lo >= 12 ? `Podle rozsahu je nejblíž <b>${near[0]}</b>, ale obor se podle samotného rozsahu určit nedá.` : 'Zpívej dál, rozsah je zatím malý.'}`; fig.innerHTML = ''; fig.append(rangeFig(lo == null ? null : [lo, hi])); };
    const b = h('button', { class: 'btn', type: 'button', onclick: async () => {
      if (off) { off(); off = null; Mic.stop(); b.textContent = '🎤 Měřit znovu'; tn.textContent = '–'; return; }
      if (!await Mic.start()) { st.textContent = 'Mikrofon nejde spustit. Povol ho v prohlížeči.'; return; }
      lo = hi = last = null; b.textContent = 'Ukončit měření'; show();
      off = Mic.on(r => { if (!b.isConnected) { if (off) { off(); off = null; Mic.stop(); } return; } if (!r) { tn.textContent = '–'; last = null; return; } tn.textContent = mName(r.note); const now = performance.now(); if (r.note !== last) { last = r.note; since = now; return; } if (now - since > 500 && r.note >= 33 && r.note <= 96) { const a = lo, c = hi; lo = lo == null ? r.note : Math.min(lo, r.note); hi = hi == null ? r.note : Math.max(hi, r.note); if (a !== lo || c !== hi) show(); } });
    } }, '🎤 Změřit můj rozsah');
    return Wid('Rozsahy a tvůj hlas', h('p', { class: 'mut' }, 'Široký pruh je orientační sólový rozsah, úzký pruh rozsah ve čtyřhlasé sazbě z Dílu II.'), fig, h('div', { class: 'row2' }, b, tn), st, note('Měření nevydává žádný zvuk a nic nenahrává. Nesnaž se o krajní tóny za každou cenu, při nepohodlí přestaň. Mikrofon může u hlubokých tónů chybovat o oktávu.'));
  }
  return { V, CZ, tract, base, sing, amps, peaks, area, H, M, OB, rangeFig, rangeTool, mName, hzNote };
})();
