/* Díl VIII – žestě v měřítku. Nahrazuje starší simulace stejného id. */
'use strict';
(() => {
  const { reg, REG, txt, r1, nm, note, snd, chipRow } = SIM, { bore, tab, pipe, wsOf, duo, sound, chipset, harm, wout, cir, rec, poly, lin, bez, refl, r2, RAD, OFF, pul } = MER;

  /* ==================== trubka ==================== */
  const TU = 1.15, VX = [264, 291, 318], VS = [2, 1, 3], TL = 1480, STR = 16.5, YM = 112, YA = 95.5, YB = 79;
  const LOOP = VS.map(k => TL * (2 ** (k / 12) - 1)); // o kolik má ventil prodloužit trubici
  const tBell = d => 61.5 * (17.9 / (d + 17.9)) ** .72;
  const tLead = tab([[0, 8.2], [5, 7.4], [11, 1.83], [18, 1.83], [87, 4.6], [300, 5.83]]);
  const pIn = [x => bez([x + 8.5, YM], [x + 1, YM], [x + 5, YB], [x - 8.5, YB]), x => bez([x + 8.5, YM], [x + 2, YM], [x + 1, 106], [x + 1, 97]), x => bez([x + 8.5, YM], [x - 4, YM], [x - 4, YA], [x + 8.5, YA])];
  const pOut = [x => bez([x - 8.5, YA], [x + 4, YA], [x + 4, YM], [x - 8.5, YM]), x => bez([x + 1, YB], [x - 7, 80], [x + 2, YM], [x - 8.5, YM]), x => bez([x + 8.5, YB], [x - 7, YB], [x - 2, YM], [x - 8.5, YM])];
  const pFrom = [x => [x - 8.5, YA], x => [x + 1, YB], x => [x + 8.5, YB]], leg1 = 200, leg3 = e => 426 + e;
  function trBore(v, e) {
    const seg = [['l', 430], ['a', 24, 180]];
    [2, 1, 0].forEach(i => { const x = VX[i]; seg.push(['p', [[x + 8.5, YM]]]);
      if (!v[i]) seg.push(['p', [[x - 8.5, YM]]]);
      else if (i === 2) seg.push(['p', pIn[2](x)], ['p', [[leg3(e), YA]]], ['a', 8.25, -180], ['p', [[x + 8.5, YB]]], ['p', pOut[2](x)]);
      else if (i === 1) seg.push(['p', pIn[1](x)], ['p', [[x + 1, YB]]], ['p', pOut[1](x)]);
      else seg.push(['p', pIn[0](x)], ['p', [[leg1, YB]]], ['a', 8.25, -180], ['p', [[x - 8.5, YA]]], ['p', pOut[0](x)]); });
    seg.push(['p', [[120, YM]]], ['a', 36, 180], ['l', 425]);
    return bore(TU, [0, 64, 0], seg);
  }
  const T0 = trBore([false, false, false], 0), tR = b => d => b.L - d < 520 ? Math.max(5.83, tBell(b.L - d)) : tLead(d);
  const semi = v => VS.reduce((s, x, i) => s + (v[i] ? x : 0), 0);
  function trPic(v, e, sect, n) {
    const U = TU, b = T0, L = b.L, rr = tR(b), sBow = L - 425 - Math.PI * 36, sT = 430 + Math.PI * 24; let o = '';
    o += pipe(b, rr, sBow - 130, L, { st: 3 }) + `<path class="metal n" d="M${b.P(L - 1.5, 62.4)}L${b.P(L, 63)}L${b.P(L, -63)}L${b.P(L - 1.5, -62.4)}Z"/>`;
    const str = (x0, x1, y, w, c) => { const q = bore(U, [x0, y, 0], [['p', [[x1, y]]]]); return pipe(q, 5.83, 0, q.L, { w, c }); };
    const U3 = bore(U, [345 + e, YA, 0], [['p', [[leg3(e), YA]]], ['a', 8.25, -180], ['p', [[345 + e, YB]]]]), U1 = bore(U, [255, YB, 180], [['p', [[leg1, YB]]], ['a', 8.25, -180], ['p', [[255, YA]]]]);
    o += str(327, 400, YA, .5) + str(327, 400, YB, .5) + pipe(U3, 5.83, 0, U3.L, { w: 1.2, c: 'metal2' }) + pipe(U1, 5.83, 0, U1.L, { w: .9, c: 'metal2' });
    o += cir(U, 388 + e, 62, 10, 'ln') + lin(U, [[[388 + e, 72], [388 + e, 73]], [[212, 72], [207, 62], [214, 54]]]);
    o += pipe(b, rr, 63, 330, { w: 1 }) + pipe(b, 5.83, 325, sT + 70, { w: 1.3, c: 'metal2' }) + pipe(b, 5.83, sT + 60, sT + 104, { w: 1 });
    o += rec(U, 356, 56, 8, 16, 'metal') + rec(U, 356, 104, 8, 16, 'metal') + lin(U, [[[180, 47], [180, 57]], [[392, 48], [392, 57]], [[160, 47], [160, 105]]]) + lin(U, [[[345, 57], [350, 42], [362, 38], [372, 47]]]) + rec(U, 452, 110, 5, 12, 'metal') + rec(U, 446, 121, 18, 3, 'metal');
    const mp = [[0, 8.2], [1.5, 8.2], [6, 7], [9.5, 4.6], [11.5, 1.83], [18, 1.83], [40, 2.8], [87, 4.3]], mo = [[0, 10.5], [1, 13], [4, 13.6], [12, 13.2], [20, 11], [26, 8.5], [40, 7.4], [63, 5.6], [87, 5]];
    o += pipe(b, 5.6, 60, 88, { w: 1.6 }) + poly(U, refl(mo, 64), 'metal') + (sect ? poly(U, refl(mp, 64), 'vr') : '');
    VX.forEach((x, i) => {
      const on = v[i], dy = on ? STR : 0; o += `<g class="valve" data-v="${i}"><rect x="${r2(U * (x - 13))}" y="${-10}" width="${26 * U}" height="${174 * U}" fill="transparent"/>`;
      if (i) o += rec(U, x - 18, YM - 6.6, 9, 13.2, 'metal');
      o += `<g class="mov" data-v="${i}">` + rec(U, x - 1.6, -2 + dy, 3.2, 26, 'metal') + `<ellipse class="keybone n" cx="${r2(U * x)}" cy="${r2(U * (-3 + dy))}" rx="${r2(6.8 * U)}" ry="${2 * U}"/>` + rec(U, x - 7, -2 + dy, 14, 3, "metal") + "</g>";
      o += rec(U, x - 10, 30, 20, 122, sect ? 'case' : 'metal') + rec(U, x - 10.8, 22, 21.6, 9, 'metal', 2) + rec(U, x - 10.8, 150, 21.6, 10, 'metal', 2) + rec(U, x - 3, 159, 6, 3, 'metal');
      if (sect) {
        o += `<g class="mov" data-v="${i}">` + rec(U, x - 7.6, 31 + dy, 15.2, 22, 'pist') + rec(U, x - 8.4, 52 + dy, 16.8, 72, 'pist') + rec(U, x - 5.5, 33 + dy, 11, 19, 'case', 0);
        const y0 = 33 + dy; let sp = `M${r2(U * (x - 4.5))} ${r2(U * 51)}`; for (let j = 1; j <= 9; j++) sp += `L${r2(U * (x + (j % 2 ? 4.5 : -4.5)))} ${r2(U * (51 - (51 - y0) * j / 9))}`;
        o += `<path class="spring n" d="${sp}"/>` + rec(U, x - 8.8, 50.5, 17.6, 2, 'black', 0);
        const ch = (s, p) => { const q = [s, ...p].map(([a, c]) => [a, c - (on ? 0 : STR)]); return bore(U, [q[0][0], q[0][1], 0], [['p', q.slice(1)]]).d(0, undefined, 1); }, W = r2(7.2 * U);
        o += `<path class="chan2 ${on ? '' : 'off'}" style="stroke-width:${W}" d="${ch([x + 8.5, YM], pIn[i](x))}${ch(pFrom[i](x), pOut[i](x))}"/><path class="chan2 ${on ? 'off' : ''}" style="stroke-width:${W}" d="M${r2(U * (x - 8.5))} ${r2(U * (YM + dy))}H${r2(U * (x + 8.5))}"/>` + "</g>";
      }
      if (i === 1) o += `<rect class="${sect ? 'ln' : 'metal2'} n" x="${r2(U * (x - 6))}" y="${r2(U * (YB - 7.5))}" width="${r2(14 * U)}" height="${r2(31.5 * U)}" rx="${r2(7 * U)}" ${on || !sect ? '' : 'style="stroke-dasharray:3 3"'}/>`;
      o += txt(U * x, U * 146, i + 1, 'middle', 'vn') + '</g>';
    });
    if (n) { const w = trBore(v, e); o += snd(w.d(0, w.L, 2), { w: 'brass', n, h: 5.83 * U, ws: wsOf(w, tR(w), 60), R: 70, s: 2 ** (-semi(v) / 12), em: [[U * 546, U * 40, 0, U * 61]], hide: VX.map(x => [U * (x - 12), U * 10, U * (x + 12), U * (sect ? 57 : 160)]) }); }
    return o;
  }
  const HP = { 2: 60, 3: 67, 4: 72, 5: 76, 6: 79, 8: 84 }, VN = v => [1, 2, 3].filter((x, i) => v[i]).join(' + ') || 'žádný', u = (x, y) => [TU * x, TU * y];
  const BX4 = (U, x, y, w, hh) => [U * x, U * y, U * w, U * hh];
  reg('trubka', { title: 'Trubka in B: písty a cesta vzduchu', ch: 'ni-natrubkove', U: TU, W: 660, H: 214, X0: -8, Y0: -22, pic: () => trPic([false, false, false], 0, true, 0),
    views: [['písty v řezu', BX4(TU, 222, -12, 136, 178)], ['nátrubek v řezu', BX4(TU, -6, 34, 112, 62)], ['snižce', BX4(TU, 306, 40, 170, 94)], ['oblouk a 1. snižec', BX4(TU, 68, 24, 190, 104)], ['ozvučník', BX4(TU, 400, -26, 158, 130)]],
    parts: [[...u(5, 64), 'kotlík nátrubku', 'Vnitřní průměr kotlíku bývá kolem 16 až 17 mm. Rty se v něm rozkmitají.'], [...u(16, 80), 'hrdlo nátrubku', 'Nejužší místo celé trubky, zhruba 3,7 mm.'], [...u(75, 78), 'pouzdro nátrubku', 'Dřík se do něj zasouvá asi na dva a půl centimetru.'], [...u(150, 64), 'ústní trubice', 'Zvolna se rozšiřuje a vede podél ventilů k ladicímu snižci (anglicky leadpipe).'], [...u(454, 88), 'ladicí snižec', 'Vytažením se celá trubka prodlouží a ladění klesne.'], [...u(318, 134), '3. ventil', 'Vzduch do něj vejde jako první. Přidá délku na malou tercii.'], [...u(291, 134), '2. ventil', 'Přidá délku na půltón. Jeho smyčka trčí do strany, k nám.'], [...u(264, 134), '1. ventil', 'Přidá délku na celý tón. Vzduch jím projde naposled.'], [...u(425, 79), 'snižec 3. ventilu', 'Při hře se vysouvá prstem za kroužek. Dolaďuje spoje 1 + 3 a 1 + 2 + 3.'], [...u(200, 88), 'snižec 1. ventilu', 'Míří k hráči. Bývá na něm spoušť nebo sedlo pro palec.'], [...u(86, 76), 'oblouk korpusu', 'Trubice se u hráče obrací zpátky dopředu k ozvučníku.'], [...u(525, 40), 'ozvučník', 'Průměr bývá asi 120 až 127 mm. Nejrychleji se rozšiřuje až na posledních centimetrech.'], [...u(264, 42), 'pružina', 'Opírá se dole o pevné vodítko (tmavý proužek) a tlačí píst nahoru.'], [...u(291, 64), 'píst', 'Dutý váleček se třemi průchody; stisk ho posune asi o 16,5 mm.'], [...u(318, 4), 'hmatník ventilu', 'Knoflík, na který se tiskne prstem.']],
    wid() {
      const s = REG.trubka, st = duo(s); let v = [false, false, false], n = 3, e = 0; const out = wout(), w = () => HP[n] - semi(v), sd = sound('trumpet', () => w() - 2);
      const bt = chipset(['1. píst', '2. píst', '3. píst'], i => v[i], i => { v[i] = !v[i]; upd(); });
      const ton = h('select', { 'aria-label': 'Najít hmat pro tón', onchange: ev => { const m = +ev.target.value; if (!m) return; const H = Object.entries(HP).find(([, x]) => x >= m), d = H[1] - m; n = +H[0]; v = [[], [1], [0], [0, 1], [1, 2], [0, 2], [0, 1, 2]][d].reduce((a, i) => { a[i] = true; return a; }, [false, false, false]); hs.querySelector('select').value = n; bt.draw(); upd(true); } }, h('option', { value: '' }, 'najít hmat…'));
      for (let m = 54; m <= 84; m++) ton.append(h('option', { value: m }, T.name(NI.sp(m))));
      const hs = harm([2, 3, 4, 5, 6, 8], () => n, x => { n = x; upd(); });
      const er = h('input', { type: 'range', min: 0, max: 25, step: 1, value: 0, 'aria-label': 'Vysunutí snižce třetího ventilu', oninput: ev => { e = +ev.target.value; upd(true, true); } });
      const upd = (keep, quiet) => {
        st.set(trPic(v, e, false, n), trPic(v, e, true, n)); if (!keep) ton.value = ''; if (!quiet) sd.ch();
        const k = semi(v), add = VS.reduce((a, x, i) => a + (v[i] ? LOOP[i] : 0), 0) + (v[2] ? 2 * e : 0), c = Math.round(1200 * Math.log2(TL * 2 ** (k / 12) / (TL + add))), fix = Math.round((TL * 2 ** (k / 12) - TL - add) / 2) + e;
        out.innerHTML = `Stisknuto: <b>${VN(v)}</b>. ${k ? `Přibylo asi ${String(r1(add / 10)).replace('.', ',')} cm trubice, tón klesl o ${pul(k)}.` : 'Vzduch jde písty rovně; účinná délka je asi 148 cm.'} Zapsaný tón <b>${nm(w())}</b>, zní <b>${nm(w() - 2)}</b>.${k && Math.abs(c) > 1 ? ` Podle délky je o ${Math.abs(c)} centů ${c > 0 ? 'vysoko' : 'nízko'}${c > 1 && v[2] && fix <= 25 ? `; srovná to snižec 3. ventilu vysunutý asi o ${fix} mm` : ''}.` : k ? ' Délka odpovídá temperovanému ladění.' : ''}${n === 5 ? ' Pátý harmonický je navíc přirozeně asi o 14 centů nižší než temperovaný.' : ''}`;
      };
      upd();
      return Wid(s.title, P_('Klepni na píst a sleduj, kudy jde vzduch. Stisknutý píst se posune a místo rovného průchodu zapojí dva, které vedou přes snižec.'), bt, st.el, out, h('label', { class: 'simr' }, h('span', {}, 'Snižec 3. ventilu vysunout (0–25 mm)'), er), h('div', { class: 'wctl' }, hs, h('label', {}, 'Zapsaný tón ', ton), ...sd.els), st.legend,
        note('V měřítku. Doložené: účinná délka asi 1,48 m, vrtání 11,66 mm, ozvučník 123 mm. Délky smyček jsou spočítané z účinné délky (1. ventil asi 18 cm, 2. asi 9 cm, 3. asi 28 cm). Rozteče a výšky ventilů, zdvih a tvar roztrubu jsou odhad podle běžných nástrojů. Průchody jsou natočené do roviny a kreslené užší, ve skutečnosti vedou pístem prostorově vedle sebe a ústní trubice je vedle ventilů, ne před nimi.')); } });

  /* ==================== trombon ==================== */
  const BU = .385, BL = 2690, BX = 740, extOf = (p, f) => BL * (f ? 2 ** (5 / 12) : 1) * (2 ** ((p - 1) / 12) - 1) / 2, bBell = d => Math.max(6.95, 107 * (24 / (d + 24)) ** .78);
  const QV = [['a', 20, -90], ['l', 120], ['a', 18, 180], ['l', 330], ['a', 18, -180], ['l', 270], ['a', 20, -90]];
  function tbBore(e, f) {
    const s = [['p', [[BX + e, 240]]], ['a', 40, -180]];
    if (f) s.push(['p', [[-20, 160], [-20, 150]]], ...QV, ['p', [[-120, 160]]]);
    s.push(['p', [[-210, 160]]], ['a', 70, 180], ['l', 570]);
    return bore(BU, [-40, 240, 0], s);
  }
  const bR = b => { const m = tab([[0, 12.5], [8, 11], [18, 3], [24, 3], [85, 5.5], [220, 6.95]]); return d => b.L - d < 790 ? bBell(b.L - d) : m(d); };
  function tbPic(e, f, sect, n, p) {
    const U = BU, b = tbBore(e, false), R = bR(b), L = b.L, bow = L - 570 - Math.PI * 70; let o = '';
    const q = bore(U, [-20, 152, -90], [['l', 2], ...QV, ['p', [[-120, 158]]]]); o += pipe(q, 6.95, 0, q.L, { w: 1.2, c: f ? 'metal2' : 'metal' });
    o += pipe(b, R, bow - 190, L, { st: 4, w: 1 }) + lin(U, [[[-150, 34], [-150, 152]], [[20, 30], [20, 152]]]) + `<ellipse class="metal n" cx="${U * -282}" cy="${U * 90}" rx="${U * 14}" ry="${U * 34}"/>`;
    const i1 = bore(U, [-40, 240, 0], [['l', BX - 10]]), i2 = bore(U, [BX - 50, 160, 180], [['p', [[-30, 160]]]]);
    o += pipe(i1, R, 60, i1.L, { w: .7 }) + pipe(i2, 6.95, 0, i2.L, { w: .7 });
    const mp = [[-40, 12.7], [-38, 12.6], [-30, 11.5], [-22, 5], [-18, 3.2], [-10, 3.2], [45, 5.4]], mo = [[-40, 18], [-34, 19.5], [-18, 17], [-8, 10], [10, 7.5], [45, 6.4]];
    o += poly(U, refl(mo, 240), 'metal') + (sect ? poly(U, refl(mp, 240), 'vr') : '');
    o += rec(U, 58, 154, 10, 92, 'metal', 2) + rec(U, 40, 230, 80, 20, 'metal', 4) + rec(U, 40, 150, 80, 20, 'metal', 4);
    const sl = bore(U, [100 + e, 240, 0], [['p', [[BX - 40 + e, 240]]], ['p', [[BX - 40 + e, 240]]], ['a', 40, -180], ['p', [[100 + e, 160]]]]);
    o += pipe(sl, 7.9, 0, sl.L, { w: 1.1, c: 'metal2' }) + rec(U, 190 + e, 152, 11, 96, 'metal', 2) + rec(U, BX - 46 + e, 230, 6, 20, 'metal') + rec(U, BX - 46 + e, 150, 6, 20, 'metal') + lin(U, [[[BX - 14 + e, 258], [BX - 8 + e, 276], [BX + 16 + e, 276]]]);
    o += cir(U, -20, 160, 25, "case") + `<g class="rotor2" data-v="8">` + cir(U, -20, 160, 19, "pist") + `<path class="chan2" style="stroke-width:${r2(11 * U)}" d="${f ? `M${U * -1} ${U * 160}Q${U * -20} ${U * 160} ${U * -20} ${U * 141}M${U * -39} ${U * 160}Q${U * -20} ${U * 160} ${U * -20} ${U * 179}` : `M${U * -1} ${U * 160}H${U * -39}`}"/>` + "</g>" + lin(U, [[[-20, 185], [-34, 214]]], 'line');
    for (let i = 1; i <= 7; i++) { const x = extOf(i, f); if (x > 605) continue; o += `<path class="line n" ${i === p ? 'style="stroke:var(--accent);stroke-width:3"' : ''} d="M${r2(U * (195 + x))} ${U * 272}v14"/>` + txt(r2(U * (195 + x)), U * 272 + 30, i, 'middle', i === p ? 'b' : 'sm'); }
    if (n) { const w = tbBore(e, f); o += snd(w.d(0, w.L, 5), { w: 'brass', n, h: 2.7, ws: wsOf(w, bR(w), 70), R: 60, s: 2 ** (-(p - 1 + (f ? 5 : 0)) / 12), em: [[U * 362, U * 20, 0, U * 106]] }); }
    return o;
  }
  const bu = (x, y) => [BU * x, BU * y];
  reg('trombon', { title: 'Trombon: snižec a polohy', ch: 'ni-natrubkove', U: BU, W: 660, H: 192, X0: -122, Y0: -44, pic: () => tbPic(0, false, true, 0, 1),
    views: [['nátrubek a začátek snižce', BX4(BU, -60, 120, 330, 220)], ['ladicí oblouk a kvartventil', BX4(BU, -310, -60, 520, 290)], ['ozvučník a 3. poloha', BX4(BU, 120, -100, 440, 460)], ['konec snižce', BX4(BU, 560, 110, 830, 240)]],
    parts: [[...bu(-30, 240), 'nátrubek', 'Kotlík má vnitřní průměr kolem 25 mm, tedy asi o polovinu víc než u trubky.'], [...bu(150, 160), 'vnitřní trubky', 'Pevné, vrtání kolem 13,9 mm (orchestrální nástroj). Po nich se snižec posouvá.'], [...bu(700, 205), 'snižec', 'Pohyblivá vnější trubka ve tvaru U. Vysunutím se délka mění na obou ramenech zároveň.'], [...bu(196, 200), 'příčka snižce', 'Za ni hráč snižec drží. Číselná stupnice ukazuje, kde je příčka v jednotlivých polohách.'], [...bu(-270, 40), 'ladicí oblouk', 'Je za hlavou hráče; dolaďuje celý nástroj.'], [...bu(-282, 110), 'protizávaží', 'Vyvažuje váhu snižce (mají ho jen některé nástroje).'], [...bu(345, 20), 'ozvučník', 'Průměr asi 21 cm. Příčka je ve třetí poloze zhruba u jeho okraje.'], [...bu(-20, 160), 'kvartventil', 'Palcem se zapojí asi 0,9 m trubice a nástroj klesne o kvartu z B do F. Má ho většina dnešních orchestrálních tenortrombonů.'], [...bu(100, 94), 'trubice kvartventilu', 'Přidaná délka; bez stisknuté páčky v ní vzduch stojí.']],
    wid() {
      const s = REG.trombon, st = duo(s); let p = 1, f = false, n = 3, e = 0; const HT = { 2: 46, 3: 53, 4: 58, 5: 62, 6: 65, 8: 70 }, out = wout(), ton = () => HT[n] - p + 1 - (f ? 5 : 0), sd = sound('trombone', ton);
      const inp = h('input', { type: 'range', min: 0, max: 600, step: 1, value: 0, 'aria-label': 'Vysunutí snižce v milimetrech', oninput: ev => { e = +ev.target.value; upd(); } }), jump = h('div', { class: 'wctl' });
      const upd = force => {
        const sm = 12 * Math.log2(1 + 2 * e / (BL * (f ? 2 ** (5 / 12) : 1))), old = p; p = Math.max(1, Math.min(7, Math.round(sm) + 1)); const c = Math.round((sm - (p - 1)) * 100);
        st.set(tbPic(e, f, false, n, p), tbPic(e, f, true, n, p)); inp.value = e; if (old !== p || force) sd.ch();
        jump.innerHTML = ''; for (let i = 1; i <= 7; i++) if (extOf(i, f) <= 605) jump.append(h('button', { class: 'chip' + (i === p && Math.abs(c) < 4 ? ' on' : ''), type: 'button', onclick: () => { e = Math.min(600, Math.round(extOf(i, f))); upd(true); } }, `${i}. poloha`));
        out.innerHTML = `Snižec je vysunutý o <b>${String(r1(e / 10)).replace('.', ',')} cm</b>, trubice o dvojnásobek. Nejblíž je <b>${p}. poloha</b>${Math.abs(c) > 3 ? `, tón je proti ní o ${Math.abs(c)} centů ${c > 0 ? 'nízko' : 'vysoko'}` : ''}. Tón <b>${nm(ton())}</b>${f ? ' (kvartventil)' : ''}.`;
      };
      upd();
      return Wid(s.title, h('label', { class: 'simr' }, h('span', {}, 'Snižec (0–60 cm)'), inp), jump, chipRow([[false, 'bez kvartventilu'], [true, 'kvartventil']], () => f, x => { f = x; e = Math.min(600, Math.round(extOf(Math.min(p, f ? 6 : 7), f))); upd(true); }), st.el, out, h('div', { class: 'wctl' }, harm([2, 3, 4, 5, 6, 8], () => n, x => { n = x; upd(true); }), ...sd.els), st.legend,
        note('V měřítku. Doložené: účinná délka asi 2,69 m, vrtání 13,9 mm, ozvučník 214 mm, kvartventil asi 0,9 m, největší vysunutí kolem 60 cm. Vzdálenosti poloh jsou spočítané (1.–2. asi 8 cm, 6.–7. asi 11 cm); s kvartventilem jsou delší a vejde se jich jen šest. Zvuk odpovídá nejbližší poloze. Rozteč ramen a tvar části s ozvučníkem jsou odhad; ve skutečnosti leží v jiné rovině než snižec.')); } });

  /* ==================== lesní roh ==================== */
  const HU = .62, HX = [52, 102, 152], HV = [2, 1, 3], HLF = 3700, HLB = 2770;
  const hBell = tab([[0, 155], [8, 128], [20, 102], [45, 74], [80, 54], [140, 38], [250, 26], [450, 17], [800, 11], [1400, 5.9]]), hLead = tab([[0, 8.5], [18, 2.3], [70, 3.4], [500, 5.9]]);
  /* složená smyčka: N dvojic ramen, celková délka len */
  const fold = (x, y, g, len, N, t, gap) => {
    const M = 2 * N - 1, H = (len - M * Math.PI * t) / (2 * N) + gap * (N - 1) / N, p = [], X0 = x - M * t;
    for (let k = 0; k < 2 * N; k++) {
      const X = X0 + 2 * t * k, far = y + g * H, near = y + g * (k === 0 || k === M ? 0 : gap), [a, b] = k % 2 ? [far, near] : [near, far];
      p.push([X, a], [X, b]); if (k < M) for (let q = 1; q <= 8; q++) { const th = Math.PI * q / 8; p.push([X + t - t * Math.cos(th), b + (k % 2 ? -g : g) * t * Math.sin(th)]); }
    }
    return p;
  };
  const HLEN = (i, b) => (b ? HLB : HLF) * (2 ** (HV[i] / 12) - 1), hFold = (i, b) => fold(HX[i], 5, b ? 1 : -1, HLEN(i, b), HLEN(i, b) > 360 ? 2 : 1, 7, 26);
  function hoBore(b, v) {
    const s = [['l', 260], ['a', 150, 200], ['a', 70, 160], ['p', [[5, 5]]]];
    if (!b) [78, 70].forEach(R => s.push(['p', Array.from({ length: 36 }, (_, i) => { const t = (i + 1) / 18 * Math.PI; return [5 - R + R * Math.cos(t), 5 - R * Math.sin(t)]; })]));
    HX.forEach((x, i) => { s.push(['p', [[x - 18, 5]]]); if (v[i]) s.push(['p', hFold(i, b)]); s.push(['p', [[x + 18, 5]]]); });
    s.push(['p', [[178, 5]]], ['a', 22, 90], ['a', 165, 405], ['a', 420, 34], ['l', 190]);
    return bore(HU, [-260, -145, 0], s);
  }
  const hoR = b => d => b.L - d < 1400 ? hBell(b.L - d) : hLead(d), sumHV = v => HV.reduce((a, x, i) => a + (v[i] ? x : 0), 0);
  const H0 = hoBore(false, [false, false, false]);
  function hoPic(b, v, sect, n) {
    const U = HU, w = H0, R = hoR(w), L = w.L, body = 22 * Math.PI / 2 + 165 * 405 * RAD + 420 * 34 * RAD + 190, sA = 260 + 150 * 200 * RAD; let o = '';
    o += pipe(w, R, L - body - 8, L, { w: .8, st: 6 }) + pipe(w, R, 45, sA + 5, { w: .8 }) + pipe(w, 5.9, sA, sA + 70 * 160 * RAD + 30, { w: .9 });
    const coil = bore(U, [5, 5, -90], [['a', 78, -360], ['a', 70, -360]]); o += pipe(coil, 5.9, 0, coil.L, { w: .9, c: b ? 'metal' : 'metal2' });
    HX.forEach((x, i) => [false, true].forEach(bb => { const p = hFold(i, bb), q = bore(U, [...p[0], 0], [['p', p.slice(1)]]); o += pipe(q, 4.8, 12, q.L - 12, { w: .8, in: 0, c: v[i] && bb === b ? 'metal2' : 'metal' }); }));
    const rail = bore(U, [-20, 5, 0], [['p', [[178, 5]]]]); o += pipe(rail, 5.9, 0, rail.L, { w: .9 });
    const rot = (x, l, on, dir, vi = l - 1) => cir(U, x, 5, 20, "case") + `<g class="rotor2" data-v="${vi}">` + cir(U, x, 5, 16, "pist") + `<path class="chan2" style="stroke-width:${r2(8 * U)}" d="${on ? `M${U * (x - 16)} ${U * 5}Q${U * (x - 4)} ${U * 5} ${U * (x - 5)} ${U * (5 + dir * 15)}M${U * (x + 16)} ${U * 5}Q${U * (x + 4)} ${U * 5} ${U * (x + 5)} ${U * (5 + dir * 15)}` : `M${U * (x - 16)} ${U * 5}H${U * (x + 16)}`}"/>` + "</g>" + txt(r2(U * x), r2(U * 10), l, 'middle', 'sm');
    o += rot(5, b ? "B" : "F", !b, -1, 9) + HX.map((x, i) => rot(x, i + 1, v[i], b ? 1 : -1)).join('');
    o += poly(U, refl([[-260, 12], [-255, 12], [-238, 8], [-205, 4.6], [-190, 4.4]], -145), 'metal') + (sect ? poly(U, refl([[-260, 8.7], [-252, 6], [-240, 2.4], [-190, 3.6]], -145), 'vr') : '');
    const E = w.at(L); o += `<g transform="translate(${r2(U * E[0])} ${r2(U * E[1])}) rotate(${r2(E[2] + 180)})"><path class="skin n" d="M${-70 * U} ${-34 * U}Q${20 * U} ${-50 * U} ${96 * U} ${-20 * U}Q${120 * U} 0 ${92 * U} ${14 * U}Q${20 * U} ${40 * U} ${-70 * U} ${34 * U}Z"/></g>`;
    if (n) { const q = hoBore(b, v), Z = q.at(q.L); o += snd(q.d(0, q.L, 5), { w: 'brass', n, h: 3.4, ws: wsOf(q, hoR(q), 80), R: 46, s: (b ? 1.335 : 1) * 2 ** (-sumHV(v) / 12), em: [[U * Z[0], U * Z[1], Z[2], U * 150]] }); }
    return o;
  }
  const hu = (x, y) => [HU * x, HU * y];
  reg('roh', { title: 'Dvojitý lesní roh: strana F a strana B', ch: 'ni-natrubkove', U: HU, W: 480, H: 420, X0: -270, Y0: -120, pic: () => hoPic(false, [false, false, false], true, 0),
    views: [['ventily', BX4(HU, -60, -190, 270, 360)], ['nátrubek', BX4(HU, -275, -190, 150, 90)], ['ozvučník a ruka', BX4(HU, -420, 120, 440, 320)], ['stočení trubice', BX4(HU, -180, -190, 560, 560)]],
    parts: [[...hu(-246, -145), 'nátrubek', 'Úzký, trychtýřovitý; podporuje měkkou barvu. Hrdlo kolem 4,5 mm.'], [...hu(5, 5), 'palcový ventil', 'Přepíná mezi dlouhou stranou F (asi 3,7 m) a kratší stranou B (asi 2,8 m).'], [...hu(-140, 5), 'závity strany F', 'Asi 0,9 m trubice, kterou vzduch na straně B obejde.'], [...hu(152, -120), 'smyčky strany F', 'Delší, protože i základní trubice je delší.'], [...hu(152, 110), 'smyčky strany B', 'Kratší; každý ventil má proto smyčky dvě.'], [...hu(-250, 300), 'ozvučník', 'Průměr kolem 30 cm, míří dozadu.'], [...hu(-330, 330), 'pravá ruka', 'Je v ozvučníku: ovlivňuje barvu a ladění, úplným zakrytím vznikne krytý tón.'], [...hu(100, -110), 'ústní trubice', 'Zvolna se rozšiřuje a vede po obvodu k ventilům.']],
    wid() {
      const s = REG.roh, st = duo(s); let b = false, v = [false, false, false], n = 4; const o = wout(), ton = () => (b ? 34 : 29) + OFF[n] - sumHV(v), sd = sound('french_horn', ton);
      const up = () => { st.set(hoPic(b, v, false, n), hoPic(b, v, true, n)); sd.ch(); const k = sumHV(v), add = HV.reduce((a, x, i) => a + (v[i] ? HLEN(i, b) : 0), 0), L = b ? HLB : HLF, c = Math.round(1200 * Math.log2(L * 2 ** (k / 12) / (L + add))); o.innerHTML = `Strana <b>${b ? 'B' : 'F'}</b>, účinná délka asi ${b ? '2,8' : '3,7'} m${k ? ` + ${Math.round(add / 10)} cm smyček (o ${pul(k)} níž${c > 1 ? `, podle délky o ${c} centů vysoko` : ''})` : ', bez ventilů'}. ${n}. harmonický zní <b>${nm(ton())}</b>, v partu in F je to <b>${nm(ton() + 7)}</b>.`; }; up();
      return Wid(s.title, chipRow([[false, 'strana F'], [true, 'strana B (palec)']], () => b, x => { b = x; up(); }), chipset(['1. ventil', '2. ventil', '3. ventil'], i => v[i], i => { v[i] = !v[i]; up(); }), st.el, o, h('div', { class: 'wctl' }, harm([2, 3, 4, 5, 6, 8, 9, 10, 12], () => n, x => { n = x; up(); }), ...sd.els), st.legend, note('V měřítku: délky jsou spočítané z výšky základního tónu (F asi 3,7 m, B asi 2,8 m) a smyčky ventilů z nich, ozvučník má 31 cm. Způsob stočení se u modelů liší a tady je zjednodušený: palcový ventil ve skutečnosti přepíná průchod všemi smyčkami najednou. Vysoké harmonické leží blízko sebe, proto je trefit jednotlivé tóny na rohu těžké.')); } });

  /* ==================== tuba ==================== */
  const GU = .42, GV = [2, 1, 3, 5], GL = 5900, GX = [0, 62, 124, 186], gLen = i => GL * (2 ** (GV[i] / 12) - 1);
  const gBell = tab([[0, 221], [25, 165], [70, 120], [160, 88], [350, 66], [700, 52], [1300, 40], [2300, 26], [3400, 15], [4300, 9.3]]), gLead = tab([[0, 16], [30, 4], [120, 6.5], [500, 9.3]]);
  const gFold = i => fold(GX[i], 360, 1, gLen(i), gLen(i) > 1500 ? 3 : gLen(i) > 600 ? 2 : 1, 10, 40);
  function tuBore(v) {
    const s = [['l', 90], ['a', 60, 90], ['p', [[-60, 330]]], ['a', 30, -90]];
    GX.forEach((x, i) => { s.push(['p', [[x - 24, 360]]]); if (v[i]) s.push(['p', gFold(i)]); s.push(['p', [[x + 24, 360]]]); });
    s.push(['p', [[220, 360]]], ['a', 30, -90], ['p', [[250, 250]]], ['a', 45, -180], ['p', [[160, 640]]], ['a', 65, 180], ['p', [[30, 260]]], ['a', 130, 180], ['p', [[290, 700]]], ['a', 190, 180], ['p', [[-90, 330]]], ['a', 900, -4], ['l', 330]);
    return bore(GU, [-210, 150, 0], s);
  }
  const G0 = tuBore([false, false, false, false]), gR = b => d => b.L - d < 4300 ? gBell(b.L - d) : gLead(d), sumGV = v => GV.reduce((a, x, i) => a + (v[i] ? x : 0), 0);
  function tuPic(v, sect, n) {
    const U = GU, b = G0, R = gR(b), sv = b.segs.filter(g => g.t === 'a' && g.R === 30)[0].s; let o = pipe(b, R, sv + 30 * Math.PI / 2 + 260, b.L, { w: 1.4, st: 8 });
    GX.forEach((x, i) => { const p = gFold(i), q = bore(U, [...p[0], 0], [['p', p.slice(1)]]); o += pipe(q, 7.2, 14, q.L - 14, { w: 1.2, in: 0, c: v[i] ? 'metal2' : 'metal' }); });
    o += pipe(b, R, 40, sv + 30 * Math.PI / 2 + 270, { w: 1.2 });
    GX.forEach((x, i) => { o += cir(U, x, 360, 30, "case") + `<g class="rotor2" data-v="${i}">` + cir(U, x, 360, 24, "pist") + `<path class="chan2" style="stroke-width:${r2(13 * U)}" d="${v[i] ? `M${U * (x - 24)} ${U * 360}Q${U * (x - 6)} ${U * 360} ${U * (x - 8)} ${U * 383}M${U * (x + 24)} ${U * 360}Q${U * (x + 6)} ${U * 360} ${U * (x + 8)} ${U * 383}` : `M${U * (x - 24)} ${U * 360}H${U * (x + 24)}`}"/>` + "</g>" + txt(r2(U * x), r2(U * 320), i + 1, 'middle', 'sm'); });
    o += poly(U, refl([[-210, 20], [-204, 20], [-180, 15], [-150, 7], [-120, 8]], 150), 'metal') + (sect ? poly(U, refl([[-210, 16.5], [-200, 15], [-184, 9], [-172, 4.2], [-120, 6.5]], 150), 'vr') : '');
    if (n) { const q = tuBore(v), Z = q.at(q.L); o += snd(q.d(0, q.L, 8), { w: 'brass', n, h: 4, ws: wsOf(q, gR(q), 90), R: 40, s: .6 * 2 ** (-sumGV(v) / 12), em: [[U * Z[0], U * Z[1], Z[2], U * 215]] }); }
    return o;
  }
  const gu = (x, y) => [GU * x, GU * y];
  reg('tuba', { title: 'Tuba: ventily a délka trubice', ch: 'ni-natrubkove', U: GU, W: 420, H: 520, X0: -190, Y0: -130, pic: () => tuPic([false, false, false, false], true, 0),
    views: [['ventily a smyčky', BX4(GU, -60, 290, 320, 360)], ['nátrubek', BX4(GU, -240, 80, 260, 150)], ['ozvučník', BX4(GU, -420, -240, 620, 340)], ['závity', BX4(GU, -180, 120, 560, 820)]],
    parts: [[...gu(-190, 150), 'nátrubek', 'Velký kotlík, u okraje asi 32 až 34 mm.'], [...gu(93, 300), 'otočné ventily', 'Tady čtyři. U jiných typů jsou písty.'], [...gu(0, 480), 'smyčka 1. ventilu', 'Asi 72 cm, celý tón.'], [...gu(62, 440), 'smyčka 2. ventilu', 'Asi 35 cm, půltón.'], [...gu(124, 520), 'smyčka 3. ventilu', 'Asi 112 cm, malá tercie.'], [...gu(186, 560), 'smyčka 4. ventilu', 'Asi 2 m, kvarta.'], [...gu(100, 890), 'spodní oblouk', 'Nejširší oblouk; na něm nástroj stojí.'], [...gu(-100, -150), 'ozvučník', 'Průměr asi 44 cm.'], [...gu(290, 480), 'kuželovitá trubice', 'Na rozdíl od trubky se rozšiřuje po většině délky, odtud plná, měkká barva.']],
    wid() {
      const s = REG.tuba, st = duo(s); let v = [false, false, false, false], n = 4; const o = wout(), ton = () => 22 + OFF[n] - sumGV(v), sd = sound('tuba', ton);
      const up = () => { st.set(tuPic(v, false, n), tuPic(v, true, n)); sd.ch(); const k = sumGV(v), add = GV.reduce((a, x, i) => a + (v[i] ? gLen(i) : 0), 0), c = Math.round(1200 * Math.log2(GL * 2 ** (k / 12) / (GL + add))); o.innerHTML = `${n}. harmonický: <b>${nm(ton())}</b>. ${k ? `Ventily přidaly asi ${Math.round(add / 10)} cm a mají snížit tón o ${pul(k)}. ${c > 1 ? `Přidané trubky jsou ale dohromady krátké a tón je o <b>${c} centů</b> vysoko.` : 'Délka vychází přesně.'}` : 'Bez ventilů; účinná délka asi 5,9 m.'}`; }; up();
      return Wid(s.title, P_('Každý ventil je naladěný sám pro sebe. Když se jich stiskne víc, je základ už delší a přidané trubky by musely být delší taky. Zkus 1 + 3 a proti tomu samotný čtvrtý.'), chipset(['1. ventil', '2. ventil', '3. ventil', '4. ventil'], i => v[i], i => { v[i] = !v[i]; up(); }), st.el, o, h('div', { class: 'wctl' }, harm([2, 3, 4, 5, 6, 8], () => n, x => { n = x; up(); }), ...sd.els), st.legend, note('V měřítku: kontrabasová tuba in B. Účinná délka (asi 5,9 m) i smyčky jsou spočítané z výšky základního tónu; vrtání 18,5 mm a ozvučník 443 mm odpovídají údajům výrobce (Yamaha YBB-201). Počet a vedení závitů se u modelů liší, tady jsou zjednodušené a kreslené do roviny. Čtvrtý ventil nahrazuje spoj 1 + 3, zbylé odchylky řeší další ventily, vysouvání snižců nebo kompenzační systém.')); } });
})();
