/* Díl VIII – dech a dýchání: simulace společné pro zpěv a dechové nástroje. Tlaky v cm vodního sloupce (1 kPa = 10,2 cm). */
'use strict';
const DECH = (() => {
  const { reg, REG, range, loop, stage, note, r1 } = SIM, r2 = MER.r2, wout = MER.wout, chipset = MER.chipset, PI = Math.PI;
  const cz = (x, n = 1) => (Math.round(x * 10 ** n) / 10 ** n).toString().replace('.', ',').replace('-', '−'), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const line = (U, L, o = 0) => 'M' + L.map(([x, y]) => r2(x * U) + ' ' + r2(y * U)).join('L') + (o ? 'Z' : '');
  function cr(U, L, close) { // hladká křivka body
    const n = L.length, g = i => close ? L[(i + n) % n] : L[clamp(i, 0, n - 1)], f = v => r2(v * U); let d = `M${f(L[0][0])} ${f(L[0][1])}`;
    for (let i = 0; i < (close ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
    return d + (close ? 'Z' : '');
  }

  /* ---------- mechanika plic ---------- */
  const FRC = .35; // klidová poloha po vydechnutí, podíl vitální kapacity
  const RL = v => 3 + 8 * v + 9 * v ** 3, RW = v => 10 - 30 * (1 - v) ** 1.6, REL = v => RL(v) + RW(v); // pružnost plic, hrudníku, celku
  const VZ = (() => { let a = 0, b = 1; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; REL(m) > 0 ? b = m : a = m; } return a; })();
  const PMAX = (v, z) => (z ? 66 : 102) * (.1426 * Math.log(Math.max(1, 100 * v)) + .3402); // největší výdechový tlak podle objemu
  /* [název, tlak od–do (cm), průtok od–do (l/min) nebo null, doporučený příklad [tlak, průtok], zdroj] */
  const NA = [
    ['řeč', 6, 10, null, null, [8, 9]], ['zpěv', 5, 30, null, null, [15, 9]],
    ['příčná flétna', 2, 25, 10, 25, [10, 12]], ['klarinet', 20, 55, null, null, [35, 9]], ['altsaxofon', 15, 80, null, null, [35, 12]],
    ['hoboj', 35, 124, 2.5, 5, [60, 4]], ['fagot', 12, 90, null, null, [35, 8]],
    ['trubka', 20, 200, null, null, [60, 10]], ['tuba', 9, 45, 7, 140, [15, 60]],
  ];

  /* ---------- 1. trup zepředu a z boku ---------- */
  const U = 7;
  const MODE = [['vyvážený', 1, .9], ['břišní', 1.15, .25], ['hrudní', .4, 1.35], ['klíčkový', .25, .55]];
  const desc = (v, m) => 5.5 * (v - FRC) / (1 - FRC) * Math.min(1, m); // sestup bránice proti klidu (cm)
  function trupPic(v, mode, sel) {
    const [, b, c] = MODE[mode], x = (v - FRC) / (1 - FRC), d = desc(v, b), e = x * c * 1.1, sh = mode === 3 ? Math.max(0, x) * 2.4 : 0, ab = x * Math.min(1.1, b) * 2.4, on = k => sel === k ? ' on' : '';
    let s = '';
    /* zepředu, střed x = 17 */
    const S = k => X => 17 + k * X, out = k => { const X = S(k); return [[X(3.4), -1], [X(3.3), 4], [X(5), 6.4 - sh * .5], [X(13), 8.6 - sh], [X(15.6 + e * .2), 12 - sh * .6], [X(14.2 + e), 20], [X(13.4 + e), 30], [X(12.8 + Math.max(0, ab) * .25), 38], [X(13.2 + Math.max(0, ab) * .25), 45], [X(14), 53]]; };
    s += `<path class="hl-s" d="${cr(U, out(1))}L${U * 3} ${U * 53}${cr(U, out(-1).reverse()).replace('M', 'L')}Z"/>`;
    const dy = 25 + d, lung = k => { const X = S(k), w = e * .8; return [[X(1.6), 14], [X(3.2), 8.6 - sh * .3], [X(6.5), 9.6 - sh * .3], [X(9.6 + w), 15], [X(11.2 + w), 23], [X(11.6 + w), Math.min(35.4, 31 + d * .7)], [X(9), dy + 1.6], [X(6), dy], [X(3), dy + .7], [X(k < 0 ? 1.4 : 2), dy + 1.6], [X(k > 0 ? 2.6 : 1.4), 22]]; };
    s += [-1, 1].map(k => `<path class="hl-t" d="${cr(U, lung(k), true)}"/>`).join('');
    s += `<path class="vr" d="${line(U, [[16.1, -1], [16.1, 13], [12.6, 16], [13.2, 17.2], [17, 14.6], [20.8, 17.2], [21.4, 16], [17.9, 13], [17.9, -1]], 1)}"/>`;
    for (let i = 0; i < 9; i++) { const y = 10.6 + i * 2.75 - x * c * .5 - sh * .3, w = Math.min(12.2, 6.4 + i * 1.15) + e; s += [-1, 1].map(k => `<path class="hl-rib${on('zebra')}" d="M${r2(U * (17 + k * 1.6))} ${r2(U * (y + 2.2 + Math.max(0, i - 5) * .8))}Q${r2(U * (17 + k * w * .55))} ${r2(U * (y - .8 + Math.max(0, i - 5) * .5))} ${r2(U * (17 + k * w))} ${r2(U * (y + 3.4 - x * c * .7))}"/>`).join(''); }
    s += `<path class="hl-b" d="${line(U, [[15.8, 9.5 - sh * .4], [18.2, 9.5 - sh * .4], [18, 27 - x * c * .6], [17, 29 - x * c * .6], [16, 27 - x * c * .6]], 1)}"/>`;
    s += `<path class="hl-dia${on('bran')}" d="${cr(U, [[17 - 12.2 - e, 36], [17 - 11 - e, 31 + d * .75], [17 - 6.5, dy + .4], [17 - 2, dy + 1.8], [17 + 2, dy + 2.2], [17 + 6.5, dy + 1], [17 + 11 + e, 31.6 + d * .75], [17 + 12.2 + e, 36]])}"/>`;
    s += `<path class="hl-mz${on('bricho')}" d="${cr(U, [[6.6, 38], [5.8 - ab * .1, 44], [7, 51]])}"/><path class="hl-mz${on('bricho')}" d="${cr(U, [[27.4, 38], [28.2 + ab * .1, 44], [27, 51]])}"/><path class="hl-mz${on('bricho')}" d="${line(U, [[15, 37], [15, 51]])}${line(U, [[19, 37], [19, 51]])}"/>`;
    s += [-1, 1].map(k => `<path class="hl-mz${on('krk')}" d="${line(U, [[17 + k * 2.6, 1], [17 + k * 5, 8 - sh * .6]])}"/>`).join('');
    /* z boku, předek vlevo, páteř x = 61 */
    const f = x * c * 1.5, front = [[53, -1], [53, 4], [50.4 - f * .3, 8 - sh * .5], [48 - f * .7, 14], [47 - f, 22], [47.4 - f * .8, 29], [47.2 - ab * .55, 34], [46.4 - ab, 41], [47.4 - ab * .6, 48], [49, 53]];
    s += `<path class="hl-s" d="${cr(U, front)}L${U * 65} ${U * 53}${cr(U, [[65, 53], [63.6, 44], [64.4, 36], [66.4, 24], [65.6, 12], [61, 4], [60, -1]]).replace('M', 'L')}Z"/>`;
    for (let i = 0; i < 13; i++) { const y = 6 + i * 3.7, X = 60.4 + Math.max(-.35, Math.sin((y - 4) / 34 * PI)) * 2.4; s += `<rect class="hl-b" x="${r2(U * X)}" y="${r2(U * y)}" width="${r2(U * 2.5)}" height="${r2(U * 2.7)}" rx="4"/>`; }
    const sy = 23.5 - x * c * 1.4 - sh * .4, sx = 48.4 - f * .9, dd = 25.5 + d;
    s += `<path class="hl-t" d="${cr(U, [[56, 7.6 - sh * .3], [53, 10], [50.5 - f * .6, 16], [49.4 - f * .9, 23], [49.8 - f * .7, 26.5 + Math.max(0, d * .3)], [53, dd + .4], [56.5, dd], [59.6, dd + 3], [61.2, 33 + d * .5], [62, 26], [61.6, 16], [59.4, 9]], true)}"/>`;
    for (let i = 0; i < 7; i++) { const y0 = 9.5 + i * 3.3, X0 = 60.6 + Math.sin((y0 - 4) / 34 * PI) * 2.2, yf = y0 + 6.6 - x * c * 1.9 - sh * .4 + (i > 4 ? (i - 4) * .6 : 0), xf = i < 5 ? sx + .4 + (4 - i) * .55 : sx + .6 + (i - 4) * 1.4; s += `<path class="hl-rib${on('zebra')}" d="M${r2(U * X0)} ${r2(U * y0)}Q${r2(U * ((X0 + xf) / 2 + 1.2))} ${r2(U * (yf - .2))} ${r2(U * xf)} ${r2(U * Math.min(yf, 33))}"/>`; }
    s += `<path class="hl-b" d="${line(U, [[51 - f * .4, 9.4 - sh * .4], [52 - f * .4, 9.2 - sh * .4], [sx + 1.1, sy + 2], [sx, sy + 2.2]], 1)}"/>`;
    s += `<path class="hl-dia${on('bran')}" d="${cr(U, [[sx + 1, sy + 3.4], [50.6 - f * .6, 27.6 + d * .55], [53.5, dd + .5], [56.8, dd + .5], [59.6, dd + 3.6], [61, 34 + d * .3], [60.4, 41]])}"/>`;
    s += `<path class="hl-mz${on('bricho')}" d="${cr(U, [[48.6 - f * .5, 31], [48.2 - ab * .6, 36], [47.4 - ab, 41], [48.4 - ab * .6, 47], [49.8, 52]])}"/><path class="hl-mz${on('dno')}" d="${cr(U, [[50.5, 51.6], [55, 52.6], [61, 51]])}"/><path class="hl-mz${on('krk')}" d="${line(U, [[57, 1], [53.4, 8 - sh * .6]])}"/>`;
    return s + `<text class="sm" x="${U * 10.5}" y="${U * 55.4}">zepředu</text><text class="sm" x="${U * 47}" y="${U * 55.4}">z boku, předek vlevo</text>`;
  }
  const MUS = { bran: ['bránice', 'Hlavní nádechový sval. Stahem klesá a zplošťuje se. Při výdechu se vrací nahoru; sama vzduch ven netlačí.'], zebra: ['mezižeberní svaly', 'Vnější zvedají žebra a pomáhají nádechu, vnitřní je z větší části stahují dolů a pomáhají výdechu.'], bricho: ['břišní svaly', 'Hlavní výdechové svaly. Stahem tlačí útroby a s nimi bránici nahoru. Při nádechu musí povolit.'], krk: ['pomocné nádechové svaly', 'Svaly krku a horního hrudníku. Zvedají horní žebra při hlubokém nádechu; převažují-li, zvedají se ramena.'], dno: ['pánevní dno', 'Uzavírá břišní dutinu zdola. Při poklesu bránice na něj působí tlak útrob.'] };
  const TP = (x, y, n, t) => [x * U, y * U, n, t];
  reg('dech-trup', { title: 'Jak se dýchá: hrudník, bránice a břicho', ch: 'ni-dech', U: U * .1, W: 68 * U, H: 60.5 * U, X0: 0, Y0: -U, views: [['zepředu', [0, 0, 34 * U, 54 * U]], ['z boku', [42 * U, 0, 26 * U, 54 * U]]], v0: 1, pic: () => trupPic(.7, 0),
    parts: [TP(8, 20, 'plíce', 'Nemají vlastní svaly k dýchání. Sledují hrudník a bránici.'), TP(17, 28.4, 'bránice', MUS.bran[1]), TP(27, 17, 'žebra', 'Při nádechu se zvedají: spodní hlavně do stran, horní hlavně dopředu.'), TP(17, 12, 'průdušnice', 'Rozděluje se na dvě průdušky.'), TP(6.2, 44, 'břišní svaly', MUS.bricho[1]), TP(49.5, 18, 'hrudní kost', 'Při nádechu se posune dopředu a nahoru.'), TP(62.5, 18, 'páteř', 'Opora žeber. Shrbený sed omezuje pohyb žeber i bránice.'), TP(54, 43, 'břišní dutina', 'Útroby se nedají stlačit. Když bránice klesne, břišní stěna ustoupí.'), TP(55, 52.4, 'pánevní dno', MUS.dno[1])],
    wid() {
      const s = REG['dech-trup'], st = stage(s), out = wout(); let v = .7, mode = 0, vc = 4, sel = null, raf = 0, run = null;
      const rV = range('Vzduch v plicích (% vitální kapacity)', 0, 100, 70, 1, x => { stop(); v = x / 100; upd(); }), rC = range('Vitální kapacita (litry)', 2.5, 6, vc, .1, x => { vc = x; upd(); });
      const mc = chipset(MODE.map(m => m[0] + ' dech'), i => mode === i, i => { mode = i; upd(); });
      const sc = chipset(Object.values(MUS).map(m => m[0]), i => Object.keys(MUS)[i] === sel, i => { const k = Object.keys(MUS)[i]; sel = sel === k ? null : k; upd(); });
      const T = ['Žebra i břišní stěna se pohybují zároveň. Vejde se nejvíc vzduchu a ramena zůstávají v klidu.', 'Pracuje hlavně bránice, žebra se skoro nehýbou. Dobré pro klidné dýchání; plnou kapacitu nevyužije.', 'Rozšiřují se žebra, břišní stěna je stažená a bránice klesá málo.', 'Zvedá se horní hrudník a ramena. Vejde se málo vzduchu a přepíná se krk.'];
      const MAXV = [1, .85, .75, .55];
      function upd() { if (v > MAXV[mode]) { v = MAXV[mode]; rV.querySelector('input').value = v * 100; } st.set(trupPic(v, mode, sel)); sc.draw(); const d = desc(v, MODE[mode][1]); out.innerHTML = `${sel ? `<b>${MUS[sel][0][0].toUpperCase() + MUS[sel][0].slice(1)}</b>. ${MUS[sel][1]} ` : ''}${T[mode]} V plicích je <b>${cz(v * vc)} l</b> z ${cz(vc)} l, které se dají vydechnout (další zhruba 1 l zůstává vždycky). Bránice je ${Math.abs(d) < .1 ? 'v klidové poloze' : `o ${cz(Math.abs(d))} cm ${d > 0 ? 'níž' : 'výš'} než v klidu`}.`; }
      const stop = () => { run = null; cancelAnimationFrame(raf); bs.forEach(x => x.classList.remove('on')); };
      const K = [['klidné dýchání', t => FRC + .065 * (1 - Math.cos(t * 2 * PI / 4))], ['nádech a dlouhá fráze', t => { const u = t % 11; return u < 1 ? .25 + .7 * Math.sin(u * PI / 2) : .95 - .7 * (u - 1) / 10; }]];
      const bs = K.map(([n, f]) => h('button', { class: 'chip', type: 'button', onclick: e => { if (run === f) return stop(); stop(); run = f; e.currentTarget.classList.add('on'); const t0 = performance.now(), tick = now => { if (run !== f || !st.el.isConnected) return; v = Math.min(f((now - t0) / 1000), MAXV[mode]); rV.querySelector('input').value = v * 100; upd(); raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick); } }, n));
      upd();
      return Wid(s.title, P_('Táhněte za bránici nebo za žebra. Zkuste stejný objem při různých způsobech dýchání.'), mc, st.el, out, rV, rC, h('div', { class: 'wctl' }, ...bs), h('p', { class: 'mut' }, 'Zvýraznit:'), sc, st.legend,
        note('Doložené: pokles bránice v klidném dechu asi 2,3 cm a při hlubokém nádechu asi 5,5 cm (ultrazvuk, PMC9220962); vitální kapacita dospělých asi 3–5 l, zbytkový objem asi 1–1,2 l (StatPearls). Odhad: tvar trupu, posuny žeber a břicha v centimetrech, klidová poloha na 35 % vitální kapacity a největší objem u jednotlivých způsobů dýchání. Způsoby jsou nakreslené vyhraněně, ve skutečnosti se prolínají. Trup je schéma průměrné velikosti.'));
    } });

  /* ---------- 2. tlak, objem a průtok ---------- */
  const GX = p => 60 + (p + 40) * 2.5, GY = v => 300 - 270 * v;
  function tlakPic(v, ps, z) {
    const N = 40, C = f => 'M' + Array.from({ length: N + 1 }, (_, i) => `${r1(clamp(GX(f(i / N)), 40, 468))} ${r1(GY(i / N))}`).join('L');
    let s = `<path class="line thin" d="M${GX(-40)} 300H470M${GX(0)} 30V300"/>`;
    for (let p = -40; p <= 120; p += 20) s += `<path class="line thin" d="M${GX(p)} 300v5"/><text class="sm" x="${GX(p)}" y="318" text-anchor="middle">${p < 0 ? '−' + -p : p}</text>`;
    [0, .25, .5, .75, 1].forEach(x => { s += `<path class="line thin dash" opacity=".4" d="M60 ${GY(x)}H470"/><text class="sm" x="52" y="${GY(x) + 4}" text-anchor="end">${x * 100} %</text>`; });
    s += `<path class="line dash" d="${C(RL)}"/><path class="line dash" d="${C(RW)}"/><path class="line thick" d="${C(REL)}"/><path class="line b3" d="${C(x => Math.min(130, PMAX(x, z)))}"/>`;
    const X = GX(Math.min(125, ps)), Y = GY(v), R = GX(REL(v)), br = REL(v) > ps;
    s += `<path class="line thin b2" d="M${r1(X)} 30V300"/><path class="hl-ar ${br ? 'br' : 'ex'}" d="M${r1(R)} ${r1(Y)}H${r1(X)}"/><circle class="dot" cx="${r1(R)}" cy="${r1(Y)}" r="5"/><circle class="fing" cx="${r1(X)}" cy="${r1(Y)}" r="8"/>`;
    s += `<text class="sm" x="62" y="20">objem (% vitální kapacity)</text><text class="sm" x="468" y="336" text-anchor="end">tlak (cm vodního sloupce)</text><text class="sm hal" x="${r1(GX(RW(.28)) - 6)}" y="${GY(.28)}" text-anchor="end">hrudník</text><text class="sm hal" x="${r1(GX(RL(.12)) + 6)}" y="${GY(.1)}">plíce</text><text class="sm b hal" x="${r1(GX(REL(.97)) + 8)}" y="${GY(.97)}">pružnost celkem</text><text class="sm" x="466" y="${GY(.6)}" text-anchor="end">největší výdechový tlak</text>`;
    return s;
  }
  reg('dech-tlak', { title: 'Opora: pružnost, svaly a tlak vzduchu', ch: 'ni-dech', W: 480, H: 345, pic: () => tlakPic(.8, 15, 0), parts: [], wid() {
    const el = h('div', { class: 'simbox' }), out = wout(), tl = h('div', { class: 'simbox' }); let v = .9, ps = 15, fl = 9, vc = 4, z = 0, cur = 1, run = 0, raf = 0;
    const rV = range('Vzduch v plicích (% vitální kapacity)', 0, 100, 90, 1, x => { stop(); v = x / 100; upd(); }), rP = range('Potřebný tlak (cm)', 1, 125, ps, 1, x => { ps = x; cur = -1; ic.draw(); upd(); }), rF = range('Průtok (litry za minutu)', 2, 100, fl, .5, x => { fl = x; cur = -1; ic.draw(); upd(); }), rC = range('Vitální kapacita (litry)', 2.5, 6, vc, .1, x => { vc = x; upd(); });
    const set = (r, x) => { r.querySelector('input').value = x; };
    const ic = chipset(NA.map(n => n[0]), i => cur === i, i => { cur = i; [ps, fl] = NA[i][5]; set(rP, ps); set(rF, fl); upd(); }), zc = chipset(['muž', 'žena'], i => z === i, i => { z = i; upd(); });
    const vx = () => { for (let i = 100; i >= 0; i--) if (REL(i / 100) <= ps) return i / 100; return 0; }; // objem, kde pružnost stačí
    function upd() {
      const svg = `<svg class="sim" viewBox="0 0 480 345" role="img" aria-label="Diagram objemu plic a tlaku"><g class="sb">${tlakPic(v, ps, z)}</g><g class="mk0"></g></svg>`; el.innerHTML = svg;
      const rel = REL(v), m = ps - rel, dur = vc * (.95 - .1) / fl * 60, v0 = .95, x = vx(), tb = x >= v0 ? 0 : (v0 - x) * vc / fl * 60, left = Math.max(0, (v - .1) * vc / fl * 60), mx = PMAX(v, z);
      out.innerHTML = `Pružnost dává <b>${cz(rel, 0)} cm</b>, potřeba je <b>${cz(ps, 0)} cm</b> (${cz(ps * .0981)} kPa). ${Math.abs(m) < 1.5 ? 'Svaly nemusí skoro nic.' : m < 0 ? `<b>Nádechové svaly brzdí</b> ${cz(-m, 0)} cm.` : `<b>Výdechové svaly přidávají</b> ${cz(m, 0)} cm${ps > mx ? `, ale na tolik při tomto objemu průměrně nestačí (nejvýš asi ${cz(mx, 0)} cm)` : `, to je ${Math.round(ps / mx * 100)} % největšího možného tlaku při tomto objemu`}.`} Zbývá vzduch asi na <b>${cz(left, 0)} s</b>.`;
      const W = 440, k = W / Math.max(dur, 1), tx = 20 + (v0 - clamp(v, .1, v0)) * vc / fl * 60 * k; tl.innerHTML = `<svg class="sim" viewBox="0 0 480 74" role="img" aria-label="Průběh fráze"><rect class="hl-e3" x="20" y="22" width="${r1(Math.min(W, tb * k))}" height="20"/><rect class="hl-e2" x="${r1(20 + Math.min(W, tb * k))}" y="22" width="${r1(Math.max(0, W - tb * k))}" height="20"/><path class="line thick" d="M${r1(tx)} 14V50"/><text class="sm" x="20" y="14">brzdí nádechové svaly ${cz(Math.min(tb, dur), 0)} s</text><text class="sm" x="460" y="14" text-anchor="end">přidávají výdechové</text><text class="sm" x="20" y="64">0 s</text><text class="sm" x="460" y="64" text-anchor="end">${cz(dur, 0)} s, dech dochází</text></svg>`;
    }
    const stop = () => { run = 0; cancelAnimationFrame(raf); pb.textContent = 'přehrát frázi (bez zvuku)'; };
    const pb = h('button', { class: 'btn sm', type: 'button', onclick: () => { if (run) return stop(); run = 1; v = .95; pb.textContent = 'zastavit'; let t0 = performance.now(); const dur = vc * .85 / fl * 60, sp = Math.max(1, dur / 10), tick = n => { if (!run || !el.isConnected) return; v = .95 - (n - t0) / 1000 * sp * fl / 60 / vc; t0 += 0; if (v <= .1) { v = .1; set(rV, 10); upd(); return stop(); } set(rV, v * 100); upd(); raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick); } }, 'přehrát frázi (bez zvuku)');
    upd();
    return Wid(this.title, P_('Silná čára je tlak, který vzniká sám pružností plic a hrudníku. Svislá čára je tlak, který potřebujete. Rozdíl, vyznačený šipkou, musí dodat svaly. Táhněte za bod.'), ic, el, out, tl, rV, rP, rF, rC, zc, h('div', { class: 'wctl' }, pb),
      note('Doložené: krajní hodnoty pružnosti (Sundberg a Leanderson 1992 podle Proctora) a největší výdechový tlak podle objemu plic (studie na 48 lidech, PMC1501025; průměry 102 cm u mužů a 66 cm u žen, rozptyl je velký a jiné metody dávají vyšší hodnoty). Odhad: tvar křivek mezi krajními hodnotami, příklady tlaků a průtoků u nástrojů (uvnitř změřených rozsahů z tabulky níže; kde průtok změřený nemám, je to jen příklad) a to, že se fráze hraje z 95 na 10 % kapacity. Přehrání dlouhých frází je zrychlené.'));
  } });

  /* ---------- 3. cirkulační dech ---------- */
  const CU = 4.6;
  const STEP = [['normální hra', 'Vzduch do nástroje jde z plic. Měkké patro je zvednuté a cesta do nosu zavřená. Před nádechem se tváře naplní vzduchem.'], ['jazyk nahoru a dozadu', 'Zadní část jazyka se zvedne a oddělí ústa od hltanu.'], ['patro dolů a dopředu', 'Měkké patro klesne k jazyku. Otevře se cesta z nosu do plic.'], ['nádech nosem, tváře tlačí', 'Jazyk s patrem se posune dopředu a tváře se stahují. Vytlačují vzduch z úst do nástroje. Zároveň rychlý nádech nosem.'], ['patro nahoru a dozadu', 'Měkké patro znovu uzavře nos.'], ['jazyk zpět', 'Jazyk se vrátí dolů. Do nástroje jde zase vzduch z plic.']];
  const CT = [0, 2.2, 2.6, 3, 3.9, 4.2, 4.6];
  const KF = { // výška a poloha zadní části jazyka (0–1), patro (0 nahoře, 1 dole), posun jazyka dopředu, plnost tváří
    0: [0, 0, 0, .25], 1: [1, 0, 0, 1], 2: [1, 1, 0, .95], 3: [1, 1, .15, .85], 4: [1, 1, 1, .12], 5: [1, 0, .8, .1], 6: [0, 0, 0, .1],
  };
  const KT = [[0, 0], [1.6, 0], [2.2, 1], [2.6, 2], [3, 3], [3.9, 4], [4.2, 5], [4.6, 6], [5.6, 0]];
  const CP = 5.6;
  function cstate(t) { t = ((t % CP) + CP) % CP; let i = 0; while (i < KT.length - 2 && t >= KT[i + 1][0]) i++; const [a, p] = KT[i], [b, q] = KT[i + 1], u = (t - a) / (b - a), w = u * u * (3 - 2 * u), k = KF[p].map((x, j) => x + (KF[q][j] - x) * w); if (t < 1.6) k[3] = .1 + .15 * t / 1.6; return { tb: k[0], vel: k[1], fw: k[2], ch: k[3], t, step: t < 1.6 ? 0 : t < 2.2 ? 1 : t < 2.75 ? 2 : t < 3.9 ? 3 : t < 4.2 ? 4 : t < 4.6 ? 5 : 0, sealed: k[0] > .8, nose: k[0] > .8 && k[1] > .6 && t > 2.75 && t < 3.95 }; }
  const lungAt = t => { t = ((t % CP) + CP) % CP; const L0 = .55; return t < 2.1 ? L0 - .05 * t : t < 2.75 ? L0 - .105 : t < 3.95 ? L0 - .105 + .23 * (t - 2.75) / 1.2 : t < 4.5 ? L0 + .125 : L0 + .125 - .125 * (t - 4.5) / 1.1; };
  function cirPic(t) {
    const k = cstate(t), f = k.fw, n = U2 => U2;
    let s = `<path class="hl-s" d="${cr(CU, [[30, -2], [26, 8], [23, 18], [16, 34], [9, 46], [10, 53], [16, 56], [23, 57], [25, 63], [31, 68], [33, 72], [34, 79], [31, 84], [33, 92], [33, 100], [40, 118], [56, 127], [72, 136], [79, 150], [84, 168]])}L${CU * 150} ${CU * 168}V${CU * -2}Z"/>`;
    s += `<path class="metal" d="${line(CU, [[4, 71], [31, 73.2], [36, 73.2], [36, 77.8], [31, 77.8], [4, 80]], 1)}"/>`;
    s += `<path class="hl-m" d="${line(CU, [[119, 40], [125, 46], [125, 168], [119, 168]], 1)}"/>`;
    s += `<path class="vr" d="${cr(CU, [[14.5, 55], [20, 45], [36, 33], [60, 26], [92, 28], [112, 36], [119, 48], [119, 82], [112, 66], [98, 60], [80, 59], [50, 59], [32, 59], [22, 56.6], [18, 56]], true)}"/>`;
    [[32, 41, 88], [40, 50, 94]].forEach(([y, y2, x]) => { s += `<path class="hl-t" d="${cr(CU, [[38, y + 4], [60, y], [x, y + 3], [x - 4, y + 9], [60, y2], [40, y2]], true)}"/>`; });
    s += `<path class="vr" d="${line(CU, [[98, 66], [119, 76], [119, 168], [96, 168], [96, 140], [92, 110]], 1)}"/>`; // hltan
    s += `<path class="vr" d="${cr(CU, [[35, 75], [44, 68], [60, 67], [80, 67], [100, 74], [106, 90], [100, 100], [60, 104], [46, 96]], true)}"/>`; // ústa
    // jazyk
    const bx = 100 - 9 * f * k.tb, by = 88 - (88 - (70 + 3 * f)) * k.tb, mid = 84 - 4 * k.tb - 7 * f, tip = 49 - 3 * f;
    s += `<path class="hl-m" d="${cr(CU, [[tip, 90 - 3 * f], [tip + 12, mid + 4 - 2 * f], [74, mid - 2 * k.tb - 2 * f], [88 - 3 * f, (by + mid) / 2 - 2 * k.tb], [bx - 2, by], [bx + 5, by + 5], [104 - 2 * k.tb, 100], [102, 118], [98, 134], [84, 140], [62, 124], [48, 108]], true)}"/>`;
    s += `<path class="hl-b" d="${cr(CU, [[43, 82], [47, 83], [49, 104], [52, 114], [45, 112], [42, 96]], true)}"/><path class="hl-b" d="${line(CU, [[47, 60], [84, 60], [82, 67], [47, 67]], 1)}"/><path class="hl-b" d="${line(CU, [[43, 63], [48, 64], [46.5, 73], [44.5, 73]], 1)}"/>`;
    const v = k.vel, V0 = [[82, 60], [94, 60], [106, 64], [116, 74], [119, 82], [116, 89], [112, 92], [109, 86], [107, 78], [98, 70], [82, 66.5]], V1 = [[82, 60], [91, 62], [98, 67], [102, 74], [103.5, 82], [102, 88], [99.5, 88], [98.5, 82], [95.5, 74], [90, 69], [82, 66.5]].map(([x, y], i) => [x - (i > 1 && i < 10 ? 4 * f : 0), y]);
    s += `<path class="hl-m" d="${cr(CU, V0.map((p, i) => [p[0] + (V1[i][0] - p[0]) * v, p[1] + (V1[i][1] - p[1]) * v]), true)}"/>`;
    s += `<path class="hl-c" d="${cr(CU, [[94, 160], [91, 148], [95, 136], [99, 128], [99, 133], [96, 144], [98, 160]], true)}"/>`;
    // tváře: obrys vzduchu v ústech
    s += `<ellipse class="hl-ch" cx="${CU * 60}" cy="${CU * 84}" rx="${r2(CU * (9 + 10 * k.ch))}" ry="${r2(CU * (6 + 7 * k.ch))}"/><text class="lg" x="${CU * 60}" y="${CU * 85}" text-anchor="middle">vzduch v tvářích</text>`;
    const from = k.sealed ? [[70, 78], [52, 77], [36, 75.5], [4, 75.5]] : [[108, 166], [108, 110], [106, 88], [94, 76], [70, 74], [48, 75.5], [36, 75.5], [4, 75.5]];
    s += `<path class="air" d="${cr(CU, from)}"/>`;
    if (k.nose) s += `<path class="air nos" d="${cr(CU, [[17, 58], [30, 52], [60, 46], [96, 46], [111, 60], [113, 90], [108, 120], [108, 166]])}"/>`;
    /* časový průběh */
    const gx = q => CU * 4 + q / CP * CU * 142, rows = [['do nástroje', () => 1, 182], ['nosem dovnitř', q => cstate(q).nose ? 1 : 0, 198], ['vzduch v tvářích', q => cstate(q).ch, 214], ['vzduch v plicích', lungAt, 230]];
    rows.forEach(([nm, fn, y], i) => { const P = Array.from({ length: 113 }, (_, j) => { const q = j * CP / 112; return [gx(q) / CU, y - 9 * fn(q)]; }); s += `<path class="line thin" d="M${gx(0)} ${y * CU}H${gx(CP)}"/><path class="line ${i % 2 ? 'b3' : 'b2'}" d="${line(CU, P)}"/><text class="lg" x="${gx(0)}" y="${(y - 10) * CU}">${nm}</text>`; });
    s += `<path class="line" d="M${r2(gx(k.t))} ${171 * CU}V${231 * CU}"/>`;
    return s;
  }
  reg('dech-cirkul', { title: 'Cirkulační dech krok za krokem', ch: 'ni-dech', W: 150 * CU, H: 236 * CU, Y0: -2 * CU, pic: () => cirPic(3.3), parts: [[70 * CU, 108 * CU, 'jazyk', 'Zadní částí odděluje ústa od hltanu, pohybem dopředu vytlačuje vzduch.'], [112 * CU, 70 * CU, 'měkké patro', 'Otevírá a zavírá cestu do nosu.'], [108 * CU, 150 * CU, 'hltan', 'Cesta z plic do úst a z nosu do plic.'], [64 * CU, 30 * CU, 'nosní dutina', 'Jen tudy jde rychlý nádech.'], [12 * CU, 84 * CU, 'nástroj', 'Proud vzduchu do něj se nepřeruší.']],
    wid() {
      const s = REG['dech-cirkul'], st = stage(s), out = wout(); let t = 0, man = -1;
      const show = q => { t = q; st.set(cirPic(q)); const k = cstate(q).step; out.innerHTML = `<b>${k ? k + '. ' : ''}${STEP[k][0][0].toUpperCase() + STEP[k][0].slice(1)}.</b> ${STEP[k][1]}`; cc.draw(); };
      const cc = chipset(STEP.map((x, i) => (i ? i + '. ' : '') + x[0]), i => cstate(t).step === i, i => { if (bt.textContent.startsWith('zastavit')) bt.click(); show([.8, 2, 2.7, 3.4, 4.1, 4.5][i]); });
      let last = 0, started = false; const bt = loop(st, q => { if (!started) { started = true; show(.8); return; } const d = q - last; last = q; if (d > 0 && d < .2) show((t + d * .5) % CP); });
      const sl = range('Posun v čase', 0, CP, 0, .02, x => { if (bt.textContent.startsWith('zastavit')) bt.click(); show(x); });
      return Wid(s.title, P_('Hráč se nadechne nosem, zatímco do nástroje tlačí vzduch uložený v ústech. Klepněte na jednotlivé kroky, nebo posouvejte čas.'), cc, st.el, out, sl, h('div', { class: 'wctl' }, bt), st.legend,
        note('Doložené: pořadí pěti pohybů jazyka a měkkého patra podle magnetické rezonance osmi hráčů na dechové nástroje (Peng a kol., Laryngoscope 2015); použití tváří a nádech nosem (ultrazvuk, Boston University; BMJ 1999). Odhad: doba jednotlivých kroků, přesné tvary a množství vzduchu. Tváře v bočním řezu vidět nejsou, jejich náplň proto ukazuje čárkovaný ovál. Jednotlivci to mohou dělat jinak.'));
    } });

  /* ---------- 4. nasazení a zakončení ---------- */
  const AT = [['jazykem (tongue)', 'Tlak v ústech se vytvoří za zavřeným jazykem, jazyk se odtáhne a tón začne hned.', t => t < .25 ? 0 : t < .5 ? (t - .25) / .25 : t < 1.8 ? 1 : Math.max(0, 1 - (t - 1.8) / .2), t => t < .45 || t > 2 ? 1 : 0],
    ['dechem (hu, bez jazyka)', 'Jazyk se nepoužije. Proud vzduchu roste postupně a tón začne pozvolna, jakmile tlak stačí.', t => t < .25 ? 0 : t < .8 ? (t - .25) / .55 : t < 1.8 ? 1 : Math.max(0, 1 - (t - 1.8) / .25), () => 0],
    ['jazyk bez dechu', 'Jazyk se odtáhne dřív, než je v ústech tlak. Tón se zpozdí nebo začne nejistě.', t => t < .45 ? 0 : t < .8 ? (t - .45) / .35 : t < 1.8 ? 1 : Math.max(0, 1 - (t - 1.8) / .2), t => t < .35 ? 1 : 0],
    ['legato', 'Tlak zůstává stálý přes všechny tóny, jazyk se zapojí jen na začátku.', t => t < .25 ? 0 : t < .5 ? (t - .25) / .25 : t < 2.6 ? 1 : Math.max(0, 1 - (t - 2.6) / .2), t => t < .45 ? 1 : 0],
    ['staccato', 'Tóny odděluje jazyk. Tlak v ústech mezi nimi neklesá, proto může další tón začít okamžitě.', t => t < .25 ? 0 : t < .45 ? (t - .25) / .2 : t < 2.6 ? 1 : Math.max(0, 1 - (t - 2.6) / .15), t => t < .4 || t > 2.6 ? 1 : ((t - .4) % .55) > .28 ? 1 : 0],
    ['dvojité staccato (ta-ka)', 'Střídá se špička a zadní část jazyka, proto to jde rychleji.', t => t < .25 ? 0 : t < .45 ? (t - .25) / .2 : t < 2.6 ? 1 : Math.max(0, 1 - (t - 2.6) / .15), t => t < .4 || t > 2.6 ? 1 : ((t - .4) % .28) > .17 ? 1 : 0],
    ['crescendo a decrescendo', 'Tlak plynule roste a klesá. Rty nebo plátek musí jeho vliv na ladění vyrovnávat.', t => t < .25 ? 0 : t < .4 ? (t - .25) / .15 * .45 : t < 1.5 ? .45 + .55 * (t - .4) / 1.1 : t < 2.6 ? 1 - .6 * (t - 1.5) / 1.1 : Math.max(0, .4 - (t - 2.6) / .3), t => t < .38 ? 1 : 0],
    ['dechové vibrato', 'Tlak se vlní asi pětkrát až sedmkrát za sekundu. Používá se hlavně u flétny, hoboje a fagotu.', t => t < .25 ? 0 : t < .5 ? (t - .25) / .25 : t < 2.6 ? 1 - .14 * (1 - Math.cos((t - .5) * 2 * PI * 5.5)) / 2 * Math.min(1, (t - .5) * 2) : Math.max(0, 1 - (t - 2.6) / .2), t => t < .45 ? 1 : 0]];
  function atPic(i, cur) {
    const [, , p, j] = AT[i], X = t => 20 + t / 3 * 440, L = (f, y0, hh) => 'M' + Array.from({ length: 301 }, (_, k) => `${r1(X(k / 100))} ${r1(y0 - hh * f(k / 100))}`).join('L'), snd = t => (j(t) ? 0 : p(t) < .3 ? 0 : p(t)); let so = 'M20 222', k = 0;
    for (let t = 0; t <= 3; t += .004) so += `L${r1(X(t))} ${r1(222 - 26 * snd(t) * Math.sin(k++ * 1.1))}`;
    return `<path class="line thin" d="M20 80H460M20 150H460M20 222H460"/><path class="line b2" d="${L(p, 80, 52)}"/><path class="hl-jz" d="${L(j, 150, 40)}L${X(3)} 150L20 150Z"/><path class="line thin" d="${so}"/><path class="line thick" d="M${r1(X(cur))} 14V250"/><text class="sm" x="20" y="18">tlak vzduchu v ústech</text><text class="sm" x="20" y="104">jazyk zavírá cestu</text><text class="sm" x="20" y="184">tón</text><text class="sm" x="460" y="262" text-anchor="end">čas (schematicky)</text>`;
  }
  reg('dech-nasazeni', { title: 'Dech a jazyk: nasazení, staccato, vibrato', ch: 'ni-dech', W: 480, H: 270, pic: null, parts: [], wid() {
    const el = h('div', { class: 'simbox' }), st = { el, go() {} }, out = wout(); let i = 0, c = 0; const draw = () => { el.innerHTML = `<svg class="sim" viewBox="0 0 480 270" role="img" aria-label="Časový průběh tlaku, jazyka a tónu">${atPic(i, c)}</svg>`; };
    const ch = chipset(AT.map(a => a[0]), k => i === k, k => { i = k; out.textContent = AT[k][1]; draw(); }); out.textContent = AT[0][1];
    const bt = loop(st, t => { c = (t * .5) % 3; draw(); });
    return Wid(this.title, P_('Nasazení je souhra dechu a jazyka. Dech má být připravený dřív, než se jazyk odtáhne.'), ch, el, out, h('div', { class: 'wctl' }, bt), note('Doložené: při nasazení prvního tónu se tlak obvykle zvyšuje a jazyk se uvolní během toho, na konci fráze tlak klesá (University of New South Wales); u klarinetu a hoboje změřené zvýšení tlaku před začátkem tónu (Fuks a Sundberg 1996). Průběhy jsou schematické, hodnoty i časy jsou odhad. U zpěvu cestu místo jazyka uzavírají hlasivky nebo souhláska.'));
  } });

  /* ---------- tabulka tlaků ---------- */
  function presFig() {
    const a = 1, b = 260, X = p => 120 + Math.log(p / a) / Math.log(b / a) * 300;
    return h('div', { class: 'simbox', html: `<svg class="sim" viewBox="0 0 456 ${44 + NA.length * 32}" role="img" aria-label="Tlaky vzduchu u nástrojů">${[1, 3, 10, 30, 100, 200].map(p => `<path class="line thin dash" opacity=".45" d="M${r1(X(p))} 20V${26 + NA.length * 32}"/><text class="sm" x="${r1(X(p))}" y="14" text-anchor="middle">${p}</text>`).join('')}${NA.map((n, i) => `<text class="sm" x="0" y="${44 + i * 32}">${n[0]}</text><rect class="${i < 2 ? 'hl-e1' : 'hl-e2'}" x="${r1(X(n[1]))}" y="${29 + i * 32}" width="${r1(X(n[2]) - X(n[1]))}" height="20" rx="5"/><text class="sm" x="${r1(X(n[2]) + 5)}" y="${44 + i * 32}">${n[2]}</text>`).join('')}<text class="sm" x="430" y="${40 + NA.length * 32}" text-anchor="end">cm vodního sloupce</text></svg>` });
  }

  /* ---------- cvičení s časovačem a mikrofonem ---------- */
  function trainer() {
    const P = [['klidný dech 4 – 6', [['nádech', 4], ['výdech', 6]]], ['nádech 4, výdech 8', [['nádech', 4], ['výdech', 8]]], ['nádech 4, výdech 16', [['nádech', 4], ['výdech', 16]]], ['rychlý nádech 1, výdech 8', [['nádech', 1], ['výdech', 8]]], ['krátké výdechy 8×', [['nádech', 2], ...Array.from({ length: 8 }, () => [['výdech', .5], ['pauza', .3]]).flat()]]];
    let i = 0, on = 0, raf = 0, rounds = 0; const lab = h('b', { class: 'lname' }, '–'), info = h('p', { class: 'mut', 'aria-live': 'polite' }, 'Dělejte to bez nástroje, ve stoje nebo vzpřímeně vsedě. Při závrati přestaňte.'), bar = h('div', { class: 'dbar' }, h('i', {}));
    const pc = chipset(P.map(p => p[0]), k => i === k, k => { stop(); i = k; });
    const stop = () => { on = 0; cancelAnimationFrame(raf); b.textContent = 'Začít'; lab.textContent = '–'; bar.firstChild.style.width = '0%'; };
    const b = h('button', { class: 'btn', type: 'button', onclick: () => { if (on) return stop(); on = 1; rounds = 0; b.textContent = 'Ukončit'; let t0 = performance.now(), k = 0; const tick = n => { if (!on || !b.isConnected) return; let [nm, d] = P[i][1][k]; const u = (n - t0) / 1000 / d; if (u >= 1) { t0 += d * 1000; if (++k >= P[i][1].length) { k = 0; rounds++; info.textContent = `Hotovo kol: ${rounds}.${rounds >= 6 ? ' To stačí, odpočiňte si.' : ''}`; } return raf = requestAnimationFrame(tick); } lab.textContent = `${nm} ${Math.max(0, Math.ceil(d * (1 - u)))}`; bar.firstChild.style.width = (nm === 'nádech' ? u : nm === 'pauza' ? 0 : 1 - u) * 100 + '%'; raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick); } }, 'Začít');
    return Wid('Dechový časovač', h('p', { class: 'mut' }, 'Řídí dech jen obrazem, nic nehraje.'), pc, h('div', { class: 'row2' }, b, lab), bar, info);
  }
  const csd = (c, a) => Math.sqrt(c.reduce((s, x) => s + (x - a) ** 2, 0) / c.length);
  function longTone() {
    const lab = h('b', { class: 'lname' }, '–'), info = h('p', { 'aria-live': 'polite' }, 'Zapněte mikrofon a zahrajte nebo zazpívejte jeden dlouhý tón. Měření skončí samo, když tón přestane.'), best = h('p', { class: 'mut' }), g = h('div', { class: 'simbox' }); let off = null, D = [], t0 = 0, gap = 0;
    const showB = () => { const x = store.get('dech-vydrz', 0); best.textContent = x ? `Nejdelší tón na tomto zařízení: ${cz(x)} s.` : ''; };
    const graph = () => { if (D.length < 4) return; const T = D[D.length - 1].t || 1, m = Math.max(...D.map(d => d.r)), X = t => 10 + t / T * 460; g.innerHTML = `<svg class="sim" viewBox="0 0 480 150" role="img" aria-label="Průběh tónu"><text class="sm" x="10" y="14">hlasitost</text><path class="line b2" d="M${D.map(d => `${r1(X(d.t))} ${r1(70 - 50 * d.r / m)}`).join('L')}"/><text class="sm" x="10" y="92">ladění (±50 centů)</text><path class="line thin dash" d="M10 120H470"/><path class="line b3" d="M${D.map(d => `${r1(X(d.t))} ${r1(120 - clamp(d.c, -50, 50) * .5)}`).join('L')}"/></svg>`; };
    const med = a => [...a].sort((x, y) => x - y)[a.length >> 1];
    function fin() { if (D.length > 6 && D[D.length - 1].t > 1) { const T = D[D.length - 1].t, mf = med(D.map(d => d.m)); D = D.filter(d => Math.abs(d.m - mf) < 1.5); D.forEach(d => { d.c = (d.m - mf) * 100; }); const core = D.filter(d => d.t > .3 && d.t < T - .3), sd = core.length ? csd(core.map(d => d.c), 0) : 0, av = core.reduce((s, d) => s + d.r, 0) / Math.max(1, core.length), dv = core.length ? csd(core.map(d => 20 * Math.log10(d.r / av)), 0) : 0; info.innerHTML = `Tón trval <b>${cz(T)} s</b>. Kolísání ladění: asi ±${cz(sd, 0)} c (setin půltónu), hlasitosti: asi ± ${cz(dv)} dB.${sd > 12 ? ' Výška se hýbala, sledujte stálý tlak (nebo jde o vibrato).' : ''}${dv > 3 ? ' Hlasitost nebyla vyrovnaná.' : ''}`; if (T > store.get('dech-vydrz', 0)) store.set('dech-vydrz', Math.round(T * 10) / 10); showB(); graph(); } D = []; t0 = 0; }
    const b = h('button', { class: 'btn', type: 'button', onclick: async () => {
      if (off) { fin(); off(); off = null; Mic.stop(); b.textContent = '🎤 Měřit dlouhý tón'; lab.textContent = '–'; return; }
      if (!await Mic.start()) { info.textContent = 'Mikrofon nejde spustit. Povolte ho v prohlížeči.'; return; }
      b.textContent = 'Ukončit měření'; D = []; t0 = 0;
      off = Mic.on(r => { if (!b.isConnected) { if (off) { off(); off = null; Mic.stop(); } return; } const n = performance.now(); if (!r) { if (t0 && n - gap > 400) { fin(); lab.textContent = 'další tón'; } return; } if (!t0) t0 = n; gap = n; D.push({ t: (n - t0) / 1000, m: r.midi, r: r.rms, c: 0 }); lab.textContent = cz((n - t0) / 1000) + ' s'; });
    } }, '🎤 Měřit dlouhý tón');
    showB();
    return Wid('Výdrž a vyrovnanost tónu', h('p', { class: 'mut' }, 'Funguje pro hlas i nástroj v rozsahu asi 60–1100 Hz. Nic se nenahrává ani neodesílá.'), h('div', { class: 'row2' }, b, lab), info, g, best, note('Délka tónu závisí na hlasitosti, výšce a nástroji, porovnávejte ji jen s vlastními výsledky za stejných podmínek. Hlasitost i ladění ovlivní vzdálenost od mikrofonu a hluk v místnosti.'));
  }
  return { NA, REL, RL, RW, PMAX, presFig, trainer, longTone, cstate, lungAt, VZ };
})();
