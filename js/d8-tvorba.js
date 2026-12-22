/* Díl VIII – jak vzniká tón: rty v nátrubku, jednoduchý a dvojitý plátek, proud vzduchu na hraně.
   Každý děj má čtyři fáze jednoho kmitu, pohled zepředu a graf otvoru a tlaku.
   Fáze f = 0–1: 0 otevřeno, .5 zavřeno. Tlak v krátkém úseku u zdroje je všude skoro stejný, proto má jednu barvu. */
'use strict';
(() => {
  const { REG, reg, stage, loop, range, chipRow, note, r1, txt } = SIM, PI2 = 2 * Math.PI, cos = f => Math.cos(PI2 * f), cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const sat = (x, k) => Math.tanh(k * x) / Math.tanh(k);
  const AX = 112; // osa nástroje

  /* ---------- průběhy: g = otvor (0–1), p = tlak u zdroje (−1 až 1), a = síla dechu ---------- */
  const FN = {
    rty: { g: (f, a) => cl(.5 + .5 * cos(f)) * (.45 + .55 * a) + .04 * (1 - a), p: (f, a) => (.35 + .65 * a) * (cos(f) + .35 * a * Math.cos(2 * PI2 * f)) / (1 + .35 * a) },
    platek: { g: (f, a) => cl(.5 + (.22 + .85 * a) * cos(f) * .75), p: (f, a) => (.35 + .65 * a) * sat(cos(f), .6 + 3 * a) },
    /* kuželové nástroje: zavřeno jen menší část kmitu, tlak při tom prudce klesne */
    strojek: { g: (f, a) => 1 - (.45 + .55 * a) * bump(f, .2), p: (f, a) => (.4 + .6 * a) * (.36 - 1.36 * bump(f, .2)) },
    hrana: { g: f => sat(cos(f), 1.4), p: (f, a) => (.4 + .6 * a) * cos(f) },
  };
  function bump(f, w) { const d = Math.abs(((f % 1) + 1) % 1 - .5), x = cl((w + .07 - d) / .14); return x * x * (3 - 2 * x); }

  /* kuličky vzduchu: za jeden kmit se posunou právě o jeden rozestup, nejvíc při otevřeném otvoru */
  function dots(P, f, flow, sp = 15) {
    const N = 40; let all = 0, now = 0; const ph = ((f % 1) + 1) % 1; for (let i = 0; i < N; i++) { const v = flow((i + .5) / N); all += v; if ((i + 1) / N <= ph) now += v; else if (i / N < ph) now += v * (ph * N - i); }
    const S = [0]; for (let i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const L = S[S.length - 1]; let o = '';
    for (let s = sp * now / (all || 1); s < L; s += sp) { let i = 1; while (S[i] < s) i++; const t = (s - S[i - 1]) / (S[i] - S[i - 1]); o += `<circle class="dot" cx="${r1(P[i - 1][0] + (P[i][0] - P[i - 1][0]) * t)}" cy="${r1(P[i - 1][1] + (P[i][1] - P[i - 1][1]) * t)}" r="2.6"/>`; }
    return o;
  }
  const pres = (d, p) => `<path class="t1f" d="${d}"/><path d="${d}" style="fill:var(${p > 0 ? '--accent' : '--accent2'});opacity:${(Math.abs(p) * .62).toFixed(2)}"/>`;
  const mouth = d => `<path class="hl-f" style="stroke:none" d="${d}"/><path d="${d}" style="fill:var(--accent);opacity:.26"/>`;
  const front = (inner, cap = 'zepředu') => `<circle cx="424" cy="206" r="34" style="fill:var(--paper);stroke:var(--accent2);stroke-width:2"/>${inner}${txt(382, 238, cap, 'end', 'sm')}`;
  const tooth = (x, y, s) => `<path class="keybone" d="M${x} ${y} H${x + 17} Q${x + 19} ${y + s * 26} ${x + 12} ${y + s * 38} Q${x + 5} ${y + s * 40} ${x + 2} ${y + s * 30} Z"/>`;

  /* ---------- rty v nátrubku ---------- */
  const CUP = { m: [192, 'C168 44 184 22', 'mělký kotlík (trubka)'], h: [236, 'C196 46 224 26', 'hluboký kotlík (trombon)'], t: [270, 'C160 28 226 13', 'trychtýř (lesní roh)'] };
  function rty(f, a, v) {
    const g = FN.rty.g(f, a), p = FN.rty.p(f, a), T = CUP[v][0], c = CUP[v][1].match(/[\d.]+/g).map(Number), y = (s, d) => r1(AX + s * d), up = 11 * g, lo = 6 * g, fw = 7 * g;
    const inn = s => `C${c[0]} ${y(s, c[1])} ${c[2]} ${y(s, c[3])} ${T} ${y(s, 7)}`, wall = s => `<path class="metal2" d="M114 ${y(s, 45)} ${inn(s)} L480 ${y(s, 13)} V${y(s, 25)} L${T + 34} ${y(s, 20)} C${T + 4} ${y(s, 22)} ${T - 10} ${y(s, 52)} 142 ${y(s, 59)} L120 ${y(s, 62)} Q107 ${y(s, 61)} 107 ${y(s, 53)} Q107 ${y(s, 45)} 114 ${y(s, 45)} Z"/>`;
    return mouth(`M0 66 H102 V158 H0 Z`) + pres(`M108 ${AX - 45} H114 ${inn(-1)} L480 ${AX - 13} V${AX + 13} L${T} ${AX + 7} C${c[2]} ${AX + c[3]} ${c[0]} ${AX + c[1]} 114 ${AX + 45} H108 Z`, p)
      + `<path class="hl-t" d="M0 146 Q34 124 54 140 Q62 156 44 176 H0 Z"/>` + tooth(56, 62, 1) + tooth(56, 162, -1)
      + `<path class="hl-s" d="M0 4 H70 Q92 10 97 34 L104 52 L78 66 H0 Z M0 220 H70 Q92 214 97 190 L104 172 L78 158 H0 Z"/>`
      + `<path class="hl-m" d="M76 62 Q92 40 106 50 Q${r1(116 + fw)} 78 ${r1(107 + fw)} ${r1(AX - up)} Q${r1(97 + fw * .7)} ${r1(AX + 3 - up)} ${r1(86 + fw * .4)} ${r1(AX - 5 - up * .9)} Q76 92 76 62 Z"/><path class="hl-m" d="M76 162 Q92 184 106 174 Q${r1(115 + fw * .7)} 148 ${r1(106 + fw * .7)} ${r1(AX + 1 + lo)} Q${r1(97 + fw * .5)} ${r1(AX - 2 + lo)} ${r1(86 + fw * .3)} ${r1(AX + 6 + lo * .9)} Q76 132 76 162 Z"/>`
      + wall(-1) + wall(1) + dots([[0, 112], [84, 112], [120, 112], [T, 112], [480, 112]], f, z => FN.rty.g(z, a) + .02)
      + front(`<circle class="metal2" cx="424" cy="206" r="32"/><circle class="hl-s" cx="424" cy="206" r="25"/><path class="hl-m" d="M400 205 Q412 ${r1(190 - 4 * g)} 424 ${r1(195 - 5 * g)} Q436 ${r1(190 - 4 * g)} 448 205 Q436 ${r1(222 + 3 * g)} 424 ${r1(222 + 3 * g)} Q412 ${r1(222 + 3 * g)} 400 205 Z"/><ellipse class="hole" cx="424" cy="206" rx="${r1(3 + 11 * Math.sqrt(g))}" ry="${r1(.6 + 6.5 * g)}"/>`);
  }

  /* ---------- jednoduchý plátek na hubičce ---------- */
  function platek(f, a) {
    const g = FN.platek.g(f, a), p = FN.platek.p(f, a), Y = 142, LX = 204, top = x => x > LX ? Y : Y - (1 - g) * 12 * ((LX - x) / (LX - 92)) ** 2, th = x => x < 236 ? 2 + 12 * ((x - 92) / 144) ** 1.1 : 14, X = []; for (let x = 92; x <= 236; x += 8) X.push(x); X.push(330);
    const tp = X.map(x => `${x} ${r1(top(x))}`), bt = [...X].reverse().map(x => `${x} ${r1(top(x) + th(x))}`), lip = top(122) + th(122);
    return mouth(`M0 62 H120 V190 H0 Z`) + pres(`M92 129 Q140 112 208 98 H480 V126 H238 L228 ${Y} L${[...tp.slice(0, 17)].reverse().join(' L')} Z`, p)
      + `<path class="hl-t" d="M0 170 Q40 146 66 156 Q80 164 60 186 L40 200 H0 Z"/>`
      + `<path class="black" d="M92 126 L238 54 H336 V66 H352 V98 H208 Q140 111 92 129 Z M238 126 H352 V148 H336 V${Y} H228 Z"/><path class="reed" d="M352 66 H372 V98 H352 Z M352 126 H372 V148 H352 Z"/><path class="black" d="M372 58 H480 V98 H372 Z M372 126 H480 V160 H372 Z"/>`
      + `<path class="line thin dash" d="M92 129 Q150 139 ${LX} ${Y}"/><path class="reed" d="M${tp.join(' L')} L${bt.join(' L')} Z"/>`
      + `<path class="metal2" d="M262 47 H306 V54 H262 Z M262 156 H306 V163 H262 Z"/><path class="metal2" d="M268 163 h8 v9 h-8 Z M292 163 h8 v9 h-8 Z"/>`
      + tooth(116, 74, 1) + `<path class="hl-s" d="M0 4 H86 Q124 12 134 50 L112 74 H0 Z"/><path class="hl-m" d="M108 74 Q122 44 142 58 Q152 72 146 94 Q140 100 134 96 Q138 82 134 74 Z"/>`
      + tooth(98, 200, -1) + `<path class="hl-s" d="M0 226 H90 Q126 220 136 198 L112 190 H0 Z"/><path class="hl-m" d="M106 196 Q98 ${r1(lip + 12)} 112 ${r1(lip + 3)} Q124 ${r1(lip - 2)} 138 ${r1(top(138) + th(138) + 1)} Q152 172 142 194 Q128 208 106 196 Z"/>`
      + dots([[0, 134], [84, 137], [108, r1((top(100) + 128) / 2)], [150, 126], [232, 112], [480, 112]], f, z => FN.platek.g(z, a) + .02)
      + front(`<path class="black" d="M396 204 Q398 184 424 182 Q450 184 452 204 Q424 198 396 204 Z"/><path class="hole" d="M399 203 Q424 197 449 203 V${r1(204 + 9 * g)} H399 Z"/><rect class="reed" x="397" y="${r1(204 + 9 * g)}" width="54" height="7" rx="2"/>`);
  }

  /* ---------- dvojitý plátek ---------- */
  function strojek(f, a, v) {
    const fg = v === 'f', g = FN.strojek.g(f, a), p = FN.strojek.p(f, a), XE = fg ? 218 : 226, hh = x => { const u = (x - 92) / (XE - 92); return (fg ? 7 : 5.5) * g * (1 - u) ** 1.4 + (fg ? 15 : 8.5) * Math.sin(Math.PI / 2 * Math.min(1, u * 1.25)) * (fg ? 1 - .42 * Math.max(0, u - .6) / .4 : 1); }, th = x => 1.4 + 5.6 * (x - 92) / (XE - 92), X = []; for (let x = 92; x <= XE; x += 6) X.push(x); if (X[X.length - 1] !== XE) X.push(XE);
    const y = (s, d) => r1(AX + s * d), side = (F, s) => X.map(x => `${x} ${y(s, F(x))}`), blade = s => `<path class="reed" d="M${side(hh, s).join(' L')} L${side(x => hh(x) + th(x), s).reverse().join(' L')} Z"/>`, e = hh(XE), B = fg ? 11 : 8;
    const lp = hh(128) + th(128), lip = s => `<path class="hl-m" d="M104 ${y(s, 60)} Q98 ${y(s, 34)} 106 ${y(s, lp + 12)} Q114 ${y(s, lp)} 128 ${y(s, lp - .5)} Q146 ${y(s, lp + 3)} 148 ${y(s, 34)} Q146 ${y(s, 58)} 128 ${y(s, 66)} Z"/>`;
    return mouth(`M0 58 H112 V166 H0 Z`) + pres(`M${side(hh, -1).join(' L')} L${XE + 20} ${AX - B} H480 V${AX + B} H${XE + 20} L${side(hh, 1).reverse().join(' L')} Z`, p)
      + `<path class="hl-t" d="M0 152 Q36 130 62 142 Q74 152 52 170 H0 Z"/>` + blade(-1) + blade(1)
      + [-1, 1].map(s => fg ? `<path class="metal2" d="M${XE - 4} ${y(s, e + 1)} L${XE + 22} ${y(s, B)} H480 V${y(s, B + 5)} H${XE + 26} Z"/>` : `<path class="metal2" d="M${XE - 14} ${y(s, 5)} L346 ${y(s, B)} V${y(s, B + 3)} L${XE - 14} ${y(s, 8)} Z"/><path class="wood" d="M${XE + 34} ${y(s, B + 2)} H346 V${y(s, 24)} H${XE + 34} Z"/><path class="black" d="M346 ${y(s, B)} H480 V${y(s, 36)} H352 V${y(s, 25)} H346 Z"/>`).join('')
      + `<path class="felt" d="M${XE - 16} ${AX - e - 9} Q${XE + 6} ${AX - e - (fg ? 18 : 12)} ${XE + (fg ? 24 : 34)} ${AX - B - 8} V${AX + B + 8} Q${XE + 6} ${AX + e + (fg ? 18 : 12)} ${XE - 16} ${AX + e + 9} Z" style="fill-opacity:.94"/>${[0, 1, 2, 3, 4, 5].map(i => `<path class="line thin" style="opacity:.45" d="M${XE - 10 + i * (fg ? 6 : 8)} ${AX - e - 8} V${AX + e + 8}"/>`).join('')}`
      + (fg ? [176, 192].map(x => `<rect class="metal" x="${x}" y="${r1(AX - hh(x) - th(x) - 3)}" width="5" height="${r1(2 * (hh(x) + th(x) + 3))}" rx="2.5"/>`).join('') : '')
      + tooth(100, 38, 1).replace('keybone"', 'keybone" transform="translate(-14 0)"') + tooth(100, 186, -1).replace('keybone"', 'keybone" transform="translate(-14 0)"') + `<path class="hl-s" d="M0 4 H92 Q128 10 134 46 L106 56 L84 58 H0 Z M0 220 H92 Q128 214 134 178 L106 168 L84 166 H0 Z"/>` + lip(-1) + lip(1)
      + dots([[0, 112], [90, 112], [160, 112], [480, 112]], f, z => FN.strojek.g(z, a) - .4 * (1 - a) + .02, fg ? 15 : 12)
      + front(`<path class="hole" d="M396 206 Q424 ${r1(205 - 17 * g)} 452 206 Q424 ${r1(207 + 17 * g)} 396 206 Z"/><path class="reed" d="M394 206 Q424 ${r1(205 - 17 * g)} 454 206 Q424 ${r1(195 - 17 * g)} 394 206 Z M394 206 Q424 ${r1(207 + 17 * g)} 454 206 Q424 ${r1(217 + 17 * g)} 394 206 Z"/>`);
  }

  /* ---------- proud vzduchu a hrana ---------- */
  /* proud: vlní se čím dál víc směrem k hraně; za hranou se dělí ven a dovnitř podle fáze */
  function jet([x0, y0], [x1, y1], f, a, w) {
    const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, U = [], D = []; for (let i = 0; i <= 14; i++) { const u = i / 14, q = (8 + 6 * a) * u ** 1.6 * Math.cos(PI2 * (f + .45 * (1 - u))), h = w * (.5 + .35 * u), X = x0 + ux * L * u, Y = y0 + uy * L * u; U.push(`${r1(X - uy * (q - h))} ${r1(Y + ux * (q - h))}`); D.unshift(`${r1(X - uy * (q + h))} ${r1(Y + ux * (q + h))}`); }
    return `<path d="M${U.join(' L')} L${D.join(' L')} Z" style="fill:var(--accent);opacity:.6"/>`;
  }
  const arr = (d, o) => `<path d="${d}" style="fill:none;stroke:var(--accent);stroke-width:5;stroke-linecap:round;opacity:${cl(o, .06, .85).toFixed(2)}"/>`;
  function hrana(f, a, v) {
    const j = FN.hrana.g(f, a), p = FN.hrana.p(f, a), inn = cl(.5 + .5 * j), ou = 1 - inn;
    if (v === 'p') { // příčná flétna: řez napříč trubicí v místě ústního otvoru
      const cx = 290, cy = 164, R = 50, Ro = 56;
      return mouth('M0 53 H178 V74 H206 V86 H176 V97 L120 123 H0 Z') + pres(`M262 92 H318 V${cy - 40} A${R} ${R} 0 1 1 262 ${cy - 40} Z`, p)
        + `<path class="metal2" d="M262 ${cy - 48} A${Ro} ${Ro} 0 1 0 318 ${cy - 48} L318 ${cy - 41} A${R} ${R} 0 1 1 262 ${cy - 41} Z"/><path class="metal2" d="M206 104 Q232 90 262 88 V${cy - 42} H254 V100 Q230 104 210 114 Z M318 88 Q352 90 384 110 L378 118 Q352 102 328 100 L326 ${cy - 42} H318 Z"/>`
        + `<path class="hl-t" d="M0 98 Q60 76 116 80 Q136 84 120 98 L60 118 H0 Z"/>` + tooth(142, 42, 1).replace('keybone"', 'keybone" transform="translate(0 0)"') + `<path class="hl-s" d="M0 2 H150 Q176 8 184 34 L176 54 H0 Z M0 122 H120 L176 96 L206 108 Q214 128 196 148 Q176 176 186 200 Q180 222 150 230 H0 Z"/><path class="hl-m" d="M160 52 Q180 24 198 40 Q212 58 211 70 Q204 79 186 75 Q166 70 160 52 Z M164 100 Q166 86 188 84 Q208 81 213 87 Q230 100 212 114 Q190 122 164 100 Z"/>`
        + jet([206, 80], [318, 91], f, a, 6) + arr('M326 80 Q350 72 382 84', ou) + arr(`M308 100 Q300 128 312 160 Q306 190 280 192`, inn)
        + txt(408, 82, 'ven', 'middle', 'sm') + txt(cx, 238, 'řez napříč trubicí', 'middle', 'sm');
    }
    return mouth('M0 92 H28 V126 H0 Z') + pres('M162 118 H480 V188 H162 Z', p)
      + `<path class="wood" d="M20 100 Q22 80 60 74 H162 V104 H20 Z"/><path class="wood" d="M234 117 L312 78 H480 V117 Z"/><path class="wood dark" d="M22 114 H162 V188 H70 Q26 160 22 114 Z"/><path class="wood" d="M58 188 H480 V206 H84 Q66 202 58 188 Z"/><path class="line thin" d="M150 188 V114 M162 74 V104"/>`
      + `<path class="hl-m" d="M0 62 Q26 56 40 72 Q46 88 34 98 Q18 100 0 96 Z M0 124 Q20 118 34 124 Q44 138 34 152 Q20 162 0 158 Z"/><path d="M28 104 H162 V114 H28 Z" style="fill:var(--accent);opacity:.5"/>`
      + jet([162, 109], [234, 116], f, a, 7) + arr('M240 104 Q276 78 318 64', ou) + arr('M240 128 Q272 140 306 138 Q330 134 326 150', inn)
      + dots([[0, 109], [160, 109]], f * 2, () => 1) + txt(346, 60, 'ven', 'start', 'sm') + txt(360, 158, 'dovnitř', 'start', 'sm');
  }

  /* ---------- graf dvou kmitů ---------- */
  const PIC = { rty, platek, strojek, hrana }, LAB = { rty: ['otvor mezi rty', 'tlak v nátrubku'], platek: ['štěrbina', 'tlak v hubičce'], strojek: ['štěrbina', 'tlak ve strojku'], hrana: ['proud: nahoře dovnitř, dole ven', 'tlak v trubici'] };
  function graph(k, f, a) {
    const X0 = 12, W = 456, F = FN[k], line = (fn, y0, y1) => { let d = ''; for (let i = 0; i <= 96; i++) d += (i ? 'L' : 'M') + r1(X0 + W * i / 96) + ' ' + r1(y1 + (y0 - y1) * fn(i / 48)); return d; }, g = z => k === 'hrana' ? .5 + .5 * F.g(z, a) : F.g(z, a), p = z => .5 + .5 * F.p(z, a), ph = ((f % 2) + 2) % 2, x = r1(X0 + W * ph / 2);
    const A = line(g, 276, 306), B = line(p, 334, 370);
    return txt(X0 + 6, 266, LAB[k][0], 'start', 'sm') + txt(X0 + 6, 326, LAB[k][1], 'start', 'sm') + `<path d="${A} V306 H${X0} Z" style="fill:var(--accent2);opacity:.18"/><path class="line thin" d="M${X0} 306 H${X0 + W}"/><path class="line thin dash" d="M${X0} 352 H${X0 + W}"/><path class="line b3" d="${A}"/><path class="line b2" d="${B}"/><path class="line thin" d="M${x} 270 V374"/><circle cx="${x}" cy="${r1(306 - 30 * g(ph))}" r="4.5" style="fill:var(--accent2)"/><circle cx="${x}" cy="${r1(370 - 36 * p(ph))}" r="4.5" style="fill:var(--accent)"/>`;
  }

  /* ---------- texty ---------- */
  const PH = { rty: ['otevřeno', 'zavírá se', 'zavřeno', 'otevírá se'], hrana: ['proud dovnitř', 'přechází ven', 'proud ven', 'přechází dovnitř'] }; PH.platek = PH.strojek = PH.rty;
  const D = {
    rty: { t: 'Rty v nátrubku', ch: 'ni-natrubkove', vs: [['m', CUP.m[2]], ['h', CUP.h[2]], ['t', CUP.t[2]]],
      in: 'Tón vzniká kmitáním rtů, nátrubek je opora a první kousek vzduchového sloupce. Rty nekmitají proto, že by je hráč sám otevíral a zavíral: rozevírá je tlak vzduchu a zpátky je vrací jejich pružnost.',
      ph: ['Otvor je největší. Do kotlíku proudí nejvíc vzduchu a tlak v něm je nejvyšší.', 'Napjaté rty se vracejí k sobě a průchod se zužuje. Tlak v kotlíku klesá.', 'Rty jsou téměř nebo úplně u sebe a proud se skoro zastaví. V ústech je pořád přetlak.', 'Přetlak v ústech tlačí rty dopředu a od sebe, vzduch začíná znovu proudit.'],
      parts: [[128, 26, 'rty', 'Kmitá hlavně jejich vnitřní okraj uvnitř nátrubku. Horní ret mívá výkyv větší.'], [158, 90, 'kotlík', 'Mělký kotlík podporuje vyšší složky zvuku a jasnější barvu, hluboký a trychtýřovitý barvu temnější.'], [300, 70, 'zúžení a dřík', 'Nejužší místo. Dál se vrtání rozšiřuje a navazuje ústní trubice.'], [28, 190, 'ústa', 'Přetlak z plic. Jazyk jen začíná a odděluje tóny, sám nekmitá.']],
      no: 'Vzduchový sloupec vrací k rtům tlakovou vlnu a drží je v rytmu blízkém některému z přirozených tónů. Napětím rtů hráč volí, kterému.' },
    platek: { t: 'Jednoduchý plátek (klarinet, saxofon)', ch: 'ni-jednoplatkove',
      in: 'Plátek je v klidu od hubičky trochu odkloněný, vzduch tedy může dovnitř. Přetlak v ústech ho k hubičce přitlačuje, tlak uvnitř ho odtlačuje. Funguje jako ventil, který otevírá a zavírá tlaková vlna z trubice.',
      ph: ['Tlak uvnitř je vysoký a pomáhá držet štěrbinu otevřenou. Vzduch proudí do hubičky.', 'Z trubice se vrací zředění. Tlak uvnitř klesá a přetlak v ústech plátek přitiskne.', 'Štěrbina je zavřená, při slabém dechu jen zúžená. Vzduch téměř neproudí.', 'Vrací se zhuštění. Tlak uvnitř stoupne a spolu s pružností třtiny plátek odkloní.'],
      parts: [[178, 178, 'plátek', 'Z třtiny. Kmitá tenká špička, silný konec je pevně přitažený.'], [214, 34, 'hubička', 'Dráha pod plátkem se ke špičce mírně zakřivuje (čárkovaně). Na zakřivení a otevření špičky záleží, jak snadno nástroj odpovídá.'], [284, 188, 'strojek (ligatura)', 'Drží plátek na rovné ploše hubičky.'], [116, 218, 'spodní ret', 'Leží přes zuby, podpírá plátek a tlumí ho. Horní zuby se opírají o hubičku.'], [420, 78, 'soudek', 'Další díl trubice. Část vrtání, kterou se vlna vrací k plátku.']],
      no: 'U klarinetu je při silnějším hraní štěrbina otevřená zhruba polovinu kmitu. Saxofon má trubici kuželovou a průběh má blíž k dvojitému plátku.' },
    strojek: { t: 'Dvojitý plátek (hoboj, fagot)', ch: 'ni-dvouplatkove', vs: [['o', 'hoboj'], ['f', 'fagot']],
      in: 'Místo hubičky jsou tu dva plátky proti sobě. Oba se zároveň přibližují a vzdalují a mezi nimi zůstává úzká štěrbina ve tvaru oka.',
      ph: ['Plátky jsou od sebe a vzduch proudí dovnitř. V tomto stavu jsou větší část kmitu.', 'Z trubice se vrací zředění, tlak ve strojku prudce klesne a plátky se k sobě přitisknou.', 'Štěrbina se na krátko zavře, při slabém dechu jen zúží. Tlak ve strojku je nejnižší.', 'Tlak ve strojku znovu stoupne a pružnost třtiny plátky rozevře.'],
      parts: [[176, 74, 'dva plátky', 'Z jednoho přeloženého a rozříznutého kusu třtiny.'], [244, 66, 'omotání', 'Nit drží plátky pohromadě. Fagotový strojek má navíc drátky, kterými se upravuje otevření.'], [318, 66, 'trubička', 'U hoboje kovová trubička s korkem zasunutá do nástroje, u fagotu se strojek nasazuje na eso.'], [132, 196, 'oba rty', 'Zahnuté přes zuby, podpírají strojek shora i zdola.']],
      no: 'Štěrbina je malá, proto je potřeba velký tlak, ale málo vzduchu. Kratší zavřená část kmitu souvisí s kuželovým vrtáním a dává zvuk bohatý na vyšší složky.' },
    hrana: { t: 'Proud vzduchu a hrana (flétny, retné píšťaly)', ch: 'ni-hranove', vs: [['z', 'zobcová flétna'], ['p', 'příčná flétna']],
      in: 'Tady nekmitá nic pevného. Tenký proud vzduchu míří na ostrou hranu a střídavě se láme dovnitř do trubice a ven. Rytmus mu dává vzduchový sloupec: rozkmitaný vzduch v otvoru proud vychyluje na jednu a na druhou stranu.',
      ph: ['Proud se láme pod hranu dovnitř a dodá sloupci energii ve chvíli, kdy je v trubici zhuštění.', 'Vzduch v otvoru se začne pohybovat ven a proud s sebou vychýlí.', 'Proud jde nad hranu ven. V trubici je zředění.', 'Vzduch v otvoru se obrací dovnitř a proud se vrací pod hranu.'],
      parts: [[96, 88, 'kanálek nebo rty', 'U zobcové flétny proud tvaruje pevný kanálek nad špalíkem, u příčné ho tvarují jen hráčovy rty.'], [200, 72, 'okénko', 'Volný prostor, který proud přeletí. Vlnění se na něm směrem k hraně zvětšuje.'], [304, 101, 'hrana (labium)', 'Rozdělí proud. U příčné flétny je to protější okraj ústního otvoru.'], [430, 134, 'vzduchový sloupec', 'Určuje, jak rychle se proud překlápí, a tím výšku tónu.']],
      pp: [[176, 22, 'rty', 'Tvarují úzký proud a určují jeho směr i vzdálenost od hrany.'], [244, 62, 'proud vzduchu', 'Letí přes ústní otvor. Vlnění se na něm směrem k hraně zvětšuje.'], [346, 124, 'hrana', 'Protější okraj ústního otvoru. Rozdělí proud dovnitř a ven.'], [262, 176, 'vzduchový sloupec', 'Trubice je tu vidět v řezu napříč, sloupec pokračuje před nákres a za něj.']],
      no: 'Rychlejší proud překlopí dřív. Když je dost rychlý, sloupec přejde do vyššího způsobu kmitání a flétna se přefoukne do oktávy.' },
  };

  Object.entries(D).forEach(([k, d]) => {
    const pic = (f, a, v) => PIC[k](f, a, v) + graph(k, f, a), v0 = d.vs ? d.vs[0][0] : '';
    reg('exc-' + k, {
      title: 'Jak vzniká tón: ' + d.t, ch: d.ch, W: 480, H: 384, parts: d.parts, pic: () => pic(0, .7, v0),
      wid() {
        const s = REG['exc-' + k], out = h('div', { class: 'wout' }), box = h('div', {}), slot = h('div', {}); let v = v0, a = .7, sp = 1, cyc = 0, last = 0, q = -1, st, b;
        const say = () => { const n = Math.floor((((cyc % 1) + 1) % 1) * 4 + .5) % 4; if (n !== q) { q = n; out.innerHTML = `<b>${PH[k][n][0].toUpperCase() + PH[k][n].slice(1)}.</b> ${d.ph[n]}`; if (row) row.draw(); } };
        const draw = () => { st.set(pic(cyc, a, v)); say(); };
        const stop = () => { if (/zastavit/.test(b.textContent)) b.click(); };
        let row = null;
        const mount = () => { const run = b ? /zastavit/.test(b.textContent) : true; st = stage(v === 'p' ? { ...s, parts: d.pp } : s); last = 0; b = loop(st, t => { cyc += Math.max(0, t - last) * .55 * sp; last = t; draw(); }); if (!run) stop(); box.replaceChildren(st.el); slot.replaceChildren(st.legend, h('div', { class: 'row2' }, b)); };
        mount(); row = chipRow([0, 1, 2, 3].map(i => [i, `${i + 1}. ${PH[k][i]}`]), () => q, i => { stop(); cyc = i / 4; draw(); });
        return Wid(s.title, P_(d.in), d.vs ? chipRow(d.vs, () => v, x => { v = x; mount(); draw(); }) : null, box, row, out,
          range('Síla dechu', 0, 1, .7, .05, x => { a = x; draw(); }), k === 'rty' ? range('Napětí rtů (výška tónu)', .6, 1.8, 1, .1, x => { sp = x; }) : k === 'hrana' ? chipRow([[1, 'základní tón'], [2, 'přefouknutí do oktávy']], () => sp, x => { sp = x; if (x === 2 && a < .8) { a = .9; draw(); } }) : null,
          slot, note(`Červená je vyšší tlak, modrá nižší. ${k === 'hrana' ? 'Červený pruh je proud vzduchu.' : 'Tečky jsou vzduch.'} Klepnutím na fázi se pohyb zastaví a jde krokovat. ${d.no} Pohyb je mnohonásobně zpomalený, výchylky zvětšené a průběhy zjednodušené.`));
      },
    });
  });
})();
