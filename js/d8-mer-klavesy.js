/* Díl VIII – klávesové nástroje v měřítku: křídlo, mechanika křídla a pianina, cembalo, varhanní píšťaly.
   Načítá se po d8-sim2.js (kvůli mechanice křídla) a přidává pohled celek + detail. */
'use strict';
MER.scene = (id, o) => {
  const { reg, REG, note } = SIM, { duo, sound, wout } = MER;
  return reg(id, { ...o, pic: o.q === false ? null : () => o.draw({ ...o.s }, true), wid() {
    const s = REG[id], st = duo(s), S = { ...o.s }, out = wout(), sd = o.smp ? sound(o.smp, () => o.midi(S)) : null;
    const up = quiet => { st.set(o.draw(S, false), o.draw(S, true)); out.innerHTML = o.say ? o.say(S) : ''; if (sd && !quiet) sd.ch(); };
    const loops = o.anim ? [SIM.loop(st, t => { S.t = t; st.set(o.draw(S, false), o.draw(S, true)); })] : [];
    const ctl = o.ctl ? o.ctl(S, up, st, out) : []; up(true);
    return Wid(s.title, o.intro ? P_(o.intro) : null, ...ctl, st.el, o.say ? out : null, sd || loops.length ? h('div', { class: 'wctl' }, ...(sd ? sd.els : []), ...loops) : null, st.legend, o.note ? note(o.note) : null);
  } });
};
MER.slider = (lab, a, b, v, st, f) => { const i = h('input', { type: 'range', min: a, max: b, step: st, value: v, 'aria-label': lab, oninput: e => f(+e.target.value) }); const l = h('label', { class: 'simr' }, h('span', {}, lab), i); l.inp = i; return l; };
(() => {
  const { REG, txt, r1, nm, chipRow } = SIM, { scene, slider, cir, rec, poly, lin, r2, RAD } = MER, BX = (U, x, y, w, hh) => [U * x, U * y, U * w, U * hh], cm = v => String(r1(v / 10)).replace('.', ',') + ' cm';

  /* ---------- mechanika křídla: dosavadní kresba má zhruba měřítko, přibývá detail a stupnice ---------- */
  Object.assign(REG.klavir, { U: 1.08, X0: 0, Y0: 0, v0: 0, views: [['trn, váleček, vybavení', [232, 140, 190, 170]], ['kladívko a chytač', [400, 80, 130, 140]], ['dusítko a struna', [470, 10, 110, 130]], ['klávesa a pilota', [0, 264, 400, 88]], ['ladicí kolík a agrafa', [172, 16, 130, 110]]] });

  /* ---------- křídlo shora ---------- */
  const KU = .2, XK = k => 170 + k * 13.96, LEN = k => k >= 20 ? 52 * 1.896 ** ((87 - k) / 12) : 2010 - k * 27, N3 = k => k < 8 ? 1 : k < 13 ? 2 : 3;
  const ANG = k => k < 20 ? 13 : -7 * (87 - k) / 67, SY = 2740 - 590, kEnd = k => [XK(k) + LEN(k) * Math.sin(ANG(k) * RAD), SY - LEN(k) * Math.cos(ANG(k) * RAD)];
  const isB = k => [1, 4, 6, 9, 11].includes(k % 12), WN = k => { let n = 0; for (let i = 0; i < k; i++) if (!isB(i)) n++; return n; };
  const rim = i => `M${KU * (1570 - i)} ${KU * 2740}V${KU * 1740}C${KU * (1570 - i)} ${KU * 1240} ${KU * (1080 - i)} ${KU * 1240} ${KU * (960 - i)} ${KU * 640}S${KU * (800 - i)} ${KU * i} ${KU * 450} ${KU * i}H${KU * 220}Q${KU * i} ${KU * i} ${KU * i} ${KU * 240}V${KU * 2740}Z`;
  const DX = 1900, DY = 1900; // výřez: tři sbory strun zepředu ve skutečné velikosti
  function grand(S, det) {
    const U = KU, up = i => S.p === 's' || (S.p === 'm' && i === 1), sh = S.p === 'u' ? 2.5 : 0; let o = `<path class="black n" d="${rim(0)}"/><path class="wood n" d="${rim(45)}"/>`;
    const strs = (a, b) => { let d = ''; for (let k = a; k < b; k++) for (let j = 0; j < N3(k); j++) { const [x, y] = kEnd(k), dx = (j - (N3(k) - 1) / 2) * 4; d += `M${r2(U * (XK(k) + dx))} ${U * SY}L${r2(U * (x + dx))} ${r2(U * y)}`; } return d; };
    const pts = (a, b, ex) => { let d = ''; for (let k = a; k < b; k++) { const [x, y] = kEnd(k); d += (k > a ? 'L' : 'M') + r2(U * x) + ' ' + r2(U * (y - ex)); } return d; };
    o += `<path class="n kob" style="stroke-width:${U * 32}" d="${pts(20, 88, 0)}"/><path class="n kob" style="stroke-width:${U * 32}" d="${pts(0, 20, 0)}"/>`;
    o += `<path class="n st" d="${strs(20, 88)}"/><path class="n st cu" d="${strs(0, 20)}"/>`;
    o += rec(U, 60, 2740 - 560, 1440, 170, 'metal', 4); let pins = ''; for (let k = 0; k < 88; k++) for (let j = 0; j < N3(k); j++) pins += `M${r2(U * XK(k))} ${r2(U * (2740 - 540 + j * 42))}h.01`; o += `<path class="pins" d="${pins}"/>`;
    o += `<path class="line n" d="M${U * 150} ${U * SY}H${U * 1410}"/>` + rec(U, 45, 2740 - 375, 1480, 20, 'felt', 1);
    { const [x, y] = kEnd(S.k); o += `<path class="str on n" style="stroke-width:2.5" d="M${r2(U * XK(S.k))} ${U * SY}L${r2(U * x)} ${r2(U * y)}"/>`; }
    o += rec(U, 45, 2740 - 190, 1480, 190, 'black', 2);
    for (let k = 0; k < 88; k++) if (!isB(k)) o += rec(U, 174 + WN(k) * 23.5, 2740 - 160, 23, 150, k === S.k ? 'felt' : 'keybone', 2);
    for (let k = 0; k < 88; k++) if (isB(k)) o += rec(U, 174 + WN(k) * 23.5 - 6 + ([1, 6].includes(k % 12) ? 0 : 1), 2740 - 160, 11, 95, k === S.k ? 'felt' : 'black', 1);
    // sbory zepředu
    o += rec(U, DX - 70, DY - 60, 140, 140, 'case', 4);
    [-1, 0, 1].forEach((g, i) => { const X = DX + g * 33; for (let j = 0; j < 3; j++) o += cir(U, X + (j - 1) * 4, DY, .6, S.p === 'u' && j === 0 ? 'strd' : 'strd on'); const dy = up(i) ? -8 : 0; o += rec(U, X - 6, DY - 7 + dy, 12, 6, 'felt', 1) + rec(U, X - 6, DY - 24 + dy, 12, 17, 'black', 1) + `<path class="felt n" d="M${U * (X - 5 + sh)} ${U * (DY + 34)}V${U * (DY + 16)}Q${U * (X + sh)} ${U * (DY + 2)} ${U * (X + 5 + sh)} ${U * (DY + 16)}V${U * (DY + 34)}Z"/>` + rec(U, X - 3 + sh, DY + 34, 6, 40, 'wood', 0); });
    return o;
  }
  const KDT = { n: 'Bez pedálu: dusítka leží na strunách, kladívko zasáhne všechny tři struny sboru.', s: '<b>Pravý pedál</b> zvedá všechna dusítka. Tóny znějí dál a rozeznívají se i struny, které nikdo nezahrál.', u: '<b>Levý pedál (una corda)</b> posune u křídla celou klaviaturu s mechanikou. Kladívko mine jednu strunu sboru a udeří méně slehlým místem plsti: zvuk je slabší a měkčí. U pianina levý pedál jen přiblíží kladívka ke strunám.', m: '<b>Prostřední pedál (sostenuto)</b> podrží jen ta dusítka, která byla zvednutá ve chvíli sešlápnutí; tady prostřední tón. U pianin mívá prostřední pedál jinou funkci, často jde o tlumicí plst.' };
  const ku = (x, y) => [KU * x, KU * y];
  scene('kridlo', { title: 'Křídlo: stavba, struny a pedály', ch: 'ni-uderne', U: KU, W: 470, H: 580, X0: -10, Y0: -10, s: { k: 39, p: 'n' }, smp: 'acoustic_grand_piano', midi: S => 21 + S.k,
    views: [['basové struny', BX(KU, 60, 60, 820, 700)], ['sbory strun a pedály', BX(KU, DX - 75, DY - 65, 150, 150)], ['ladicí kolíky', BX(KU, 560, 2120, 420, 330)], ['klaviatura', BX(KU, 500, 2360, 560, 390)], ['diskant', BX(KU, 1020, 1500, 560, 760)]], draw: grand,
    parts: [[...ku(20, 1400), 'plášť (rám)', 'Ohýbané dřevo, drží tvar a nese litinový rám (ten tu kreslený není).'], [...ku(800, 1100), 'ozvučná deska', 'Tenká smrková deska pod strunami. Zesiluje jejich kmity.'], [...ku(1300, 1960), 'kobylka diskantu', 'Přenáší kmity strun na desku.'], [...ku(620, 250), 'basová kobylka', 'Basové struny vedou křížem nad ostatními, aby byly delší a ležely blíž středu desky.'], [...ku(250, 500), 'basové struny', 'Opředené mědí. Nejhlubší tóny mají jedinou strunu, další dvě.'], [...ku(700, 2240), 'ladicí kolíky', 'Pro každou strunu jeden, celkem přes 220.'], [...ku(760, 2660), 'klaviatura', '88 kláves, A₂ až c⁵; šířka asi 122 cm.'], [...ku(DX + 33, DY - 18), 'dusítko', 'Nejvyšší tóny je nemají, dozní samy.'], [...ku(DX + 33, DY + 26), 'kladívko', 'Pohled od hráče na tři sbory strun ve stejném měřítku jako nástroj.']],
    say: S => `<b>${nm(21 + S.k)}</b>: ${N3(S.k) === 1 ? 'jedna struna' : N3(S.k) === 2 ? 'dvě struny' : 'tři struny'}, kmitající délka asi ${cm(LEN(S.k))}${S.k < 20 ? ', opředená mědí' : ''}. ${KDT[S.p]}`,
    ctl: (S, up) => [slider('Klávesa (A₂ až c⁵)', 0, 87, 39, 1, v => { S.k = v; up(); }), chipRow([['n', 'bez pedálu'], ['s', 'pravý'], ['m', 'prostřední'], ['u', 'levý']], () => S.p, x => { S.p = x; up(true); })],
    note: 'Koncertní křídlo shora v měřítku, 274 × 157 cm. Doložené: celkové rozměry velkého koncertního křídla, 88 kláves po asi 23,5 mm, počet strun 243 (8 jednoduchých, 5 dvojitých a 75 trojitých sborů). Délky strun jsou odhad: nejvyšší asi 5 cm, nejdelší asi 2 m a mezi nimi plynulý růst. Kdyby se délka s každou oktávou zdvojnásobila, musela by nejhlubší struna měřit víc než 6 metrů; proto jsou basové struny kratší a těžší.' });

  /* ---------- pianino ---------- */
  const PU = 1.1, rot = (a, x, y, c) => `<g transform="rotate(${r2(a)} ${r2(PU * x)} ${r2(PU * y)})">${c}</g>`;
  function upr({ k = 0, ha = 0, j = 0, vib = 0 }) {
    const U = PU, w = k * 3.7, d = Math.max(0, k - .45) * 9; let o = rec(U, -10, 45, 560, 14, 'wood dark', 1) + rec(U, 205, 28, 22, 18, 'wood dark', 1) + rec(U, 4, 34, 40, 12, 'felt', 1);
    o += rot(-2.65 * k, 215, 28, rec(U, 0, 0, 150, 26, 'keybone', 2) + rec(U, 148, 0, 232, 26, 'wood', 1) + rec(U, 338, -12, 10, 13, 'metal', 3) + cir(U, 180, 13, 6, 'metal')) + rec(U, 212, -2, 5, 32, 'metal', 2);
    o += rec(U, 455, -235, 14, 160, 'metal', 2) + rec(U, 520, -420, 30, 460, 'wood', 2) + lin(U, [[[478, -420], [478, 30]]], `str big ${vib ? 'on' : ''}`);
    // zvedák s trnem, chytačem a lžičkou
    o += rot(w, 448, -95, rec(U, 338, -100, 116, 12, 'wood', 2) + rec(U, 338, -89, 24, 77, 'wood', 1) + rec(U, 364, -118, 14, 18, 'wood dark', 1) + lin(U, [[[346, -100], [346, -165]]], 'line') + rec(U, 340, -182, 10, 20, 'felt', 2) + lin(U, [[[354, -100], [350, -135]], [[446, -100], [446, -122], [452, -128]]], 'line')
      + rot(-j, 385, -108, rec(U, 380, -190, 9, 86, 'wood dark', 1) + rec(U, 358, -116, 24, 9, 'wood dark', 1)) + cir(U, 385, -108, 2.4, 'dot'));
    o += cir(U, 448, -95, 2.8, 'dot') + rec(U, 340, -162, 14, 6, 'metal', 1, 'opacity="0"') + rec(U, 362, -146, 8, 10, 'felt', 1) + lin(U, [[[366, -146], [366, -170], [440, -170]]], 'line') + rec(U, 436, -178, 24, 14, 'wood dark', 1);
    // kladívko
    o += rot(-14 + ha, 400, -200, poly(U, [[380, -190], [410, -190], [412, -218], [396, -228], [384, -214]], 'wood') + rec(U, 380, -196, 16, 7, 'felt', 2) + rec(U, 397, -330, 6, 108, 'wood', 1) + rec(U, 346, -208, 38, 5, 'wood', 1) + rec(U, 338, -216, 12, 18, 'felt', 2) + rec(U, 388, -336, 24, 18, 'wood dark', 2) + `<path class="felt n" d="M${U * 410} ${U * -340}H${U * 436}Q${U * 456} ${U * -338} ${U * 456} ${U * -327}Q${U * 456} ${U * -316} ${U * 436} ${U * -314}H${U * 410}Z"/>`);
    o += cir(U, 400, -200, 2.8, 'dot') + rec(U, 352, -318, 18, 22, 'felt', 4) + lin(U, [[[361, -296], [361, -260], [455, -232]]], 'line');
    // dusítko
    o += rot(-d * 1.1, 440, -205, rec(U, 437, -205, 5, 88, 'wood', 1) + rec(U, 437, -290, 5, 86, 'wood', 1) + rec(U, 440, -292, 22, 34, 'wood dark', 1) + rec(U, 462, -292, 15, 34, 'felt', 1)) + cir(U, 440, -205, 2.6, 'dot');
    if (vib) o += lin(U, [[[478, -420], [478 + vib * 6, -200], [478, 30]]], 'str on');
    return o;
  }
  const pu = (x, y) => [PU * x, PU * y], uSlow = k => ({ k, ha: k < .86 ? 18 * k / .86 : k < .93 ? 18 - 90 * (k - .86) : 11.7, j: k < .86 ? 0 : Math.min(9, (k - .86) * 110) });
  const UF = [[0, 0, 0, 0, 0, 'Klávesa se rozjíždí.'], [.9, .86, 18, 0, 0, 'Trn tlačí na patu kladívka.'], [1.15, .95, 20, 8, .3, '<b>Vybavení:</b> patka trnu narazila na plstěný knoflík, trn vyklouzl a kladívko letí samo.'], [1.5, 1, 9, 9, 1, 'Úder a odskok. Chytač zachytí protipatku kladívka.'], [2.8, 1, 9, 9, .7, 'Klávesa drží dole, dusítko je odklopené a struna zní.'], [3.4, 0, 0, 0, 0, 'Klávesa se vrací, dusítko dosedá na struny.']];
  scene('pianino', { title: 'Pianino: svislá mechanika', ch: 'ni-uderne', U: PU, W: 640, H: 545, X0: -20, Y0: -470, s: { k: 0, ha: 0, j: 0, vib: 0 }, draw: upr, smp: 'upright_piano', midi: () => 60,
    views: [['trn a pata kladívka', BX(PU, 330, -240, 140, 150)], ['kladívko a dusítko', BX(PU, 335, -355, 160, 130)], ['klávesa', BX(PU, -10, -30, 400, 100)], ['zvedák a lžička', BX(PU, 330, -190, 150, 190)]],
    parts: [[...pu(60, 12), 'klávesa', 'Stejná dvojramenná páka jako u křídla.'], [...pu(343, -6), 'pilota', 'Šroub, kterým klávesa zvedá mechaniku; seřizuje se jím vůle.'], [...pu(410, -94), 'zvedák', 'Nese trn, chytač a lžičku dusítka.'], [...pu(385, -150), 'trn', 'Zvedá patu kladívka a těsně před úderem vyklouzne.'], [...pu(366, -141), 'vybavovací knoflík', 'O něj se zastaví patka trnu, a ten proto vyklouzne.'], [...pu(350, -172), 'chytač', 'Zachytí odražené kladívko.'], [...pu(344, -206), 'protipatka', 'Část kladívka, kterou chytač zachytí. Pásek od ní pomáhá kladívko vrátit.'], [...pu(425, -330), 'kladívko', 'Kmitá vodorovně, tíže ho proto nevrací tak jako u křídla; pomáhá pružinka a pásek.'], [...pu(361, -306), 'opěrná lišta', 'Kladívka se o ni opírají. Levý pedál ji přiblíží ke strunám.'], [...pu(460, -275), 'dusítko', 'Stojí před strunami, na stejné straně jako kladívko. Odklápí ho lžička na zvedáku.'], [...pu(450, -122), 'lžička', 'Zhruba v polovině stisku začne tlačit na páčku dusítka.'], [...pu(478, -380), 'struny', 'Stojí svisle a v basu se kříží.'], [...pu(535, -60), 'ozvučná deska', 'Stojí svisle za strunami.']],
    ctl: (S, up, st, out) => { let A = 0; const sl = slider('Pomalý stisk klávesy', 0, 1, 0, .01, v => { A = 0; Object.assign(S, uSlow(v), { vib: 0 }); up(true); out.innerHTML = v < .05 ? 'Klávesa v klidu, dusítko leží na strunách.' : v < .45 ? 'Klávesa zvedá přes pilotu zvedák, trn tlačí na patu kladívka.' : v < .86 ? 'Lžička odklápí dusítko. Kladívko je stále pod kontrolou klávesy.' : '<b>Vybavení:</b> trn vyklouzl. Při pomalém stisku kladívko ke struně nedoletí.'; });
      return [sl, h('div', { class: 'wctl' }, h('button', { class: 'chip', type: 'button', onclick: () => { const t0 = performance.now(); A = t0; const step = () => { if (A !== t0 || !st.el.isConnected) return; const t = (performance.now() - t0) / 1000, i = UF.findIndex(f => f[0] > t); if (i < 1) { Object.assign(S, { k: 0, ha: 0, j: 0, vib: 0 }); up(true); out.innerHTML = 'Klávesa v klidu, struna je utlumená.'; return; } const a = UF[i - 1], b = UF[i], u = (t - a[0]) / (b[0] - a[0]), m = q => a[q] + (b[q] - a[q]) * u; Object.assign(S, { k: m(1), ha: m(2), j: m(3), vib: m(1) > .5 ? m(4) : 0 }); up(true); out.innerHTML = b[5]; requestAnimationFrame(step); }; step(); } }, 'úder zpomaleně'))]; },
    say: () => '', note: 'Boční řez v měřítku, vlevo hráč. Díly a pořadí dějů odpovídají běžné svislé mechanice; ponor klávesy asi 10 mm a dráha kladívka asi 45 mm jsou obvyklé hodnoty, ostatní rozměry odhad. Vynechané jsou pružinky. Bez repetiční páky se klávesa musí před opakováním vrátit výš než u křídla.' });

  /* ---------- cembalo ---------- */
  const CU = 1.15;
  function cemb({ k = 0, dn = false }) {
    const U = CU, y = -12 * k, hit = k > .52 && !dn, bend = !dn && k > .22 && k <= .52 ? (k - .22) * 12 : 0, piv = dn && k > .18 && k < .5 ? 26 : 0; let o = rec(U, -10, 34, 560, 14, 'wood dark') + rec(U, 222, 24, 16, 12, 'wood dark');
    o += `<g transform="rotate(${r2(-3 * k)} ${U * 230} ${U * 24})">` + rec(U, 0, 4, 110, 20, 'keybone', 1) + rec(U, 108, 4, 332, 20, 'wood', 1) + '</g>' + rec(U, 228, 0, 4, 28, 'metal');
    o += rec(U, 380, -70, 20, 8, 'wood dark') + rec(U, 418, -70, 40, 8, 'wood dark') + rec(U, 380, -152, 21, 10, 'wood dark') + rec(U, 416, -152, 42, 10, 'wood dark') + rec(U, 480, -230, 14, 262, 'wood') + rec(U, 360, -232, 120, 14, 'wood dark', 2) + rec(U, 372, -218, 96, 6, 'felt', 1);
    o += `<g transform="translate(0 ${r2(U * y)})">` + rec(U, 402, -196, 13, 198, 'wood', 1) + rec(U, 405.5, -190, 6, 34, 'case', 0) + `<g transform="rotate(${-piv} ${U * 408} ${U * -158})">` + rec(U, 405.8, -188, 5.4, 32, 'wood dark', .5) + `<path class="black n" d="M${U * 406} ${U * -179}H${U * 421.5}L${U * 421.5} ${U * (-178.4 + bend)}L${U * 412} ${U * -176.8}H${U * 406}Z"/></g>` + cir(U, 408, -158, .8, 'dot') + rec(U, 414, -197, 1, 14, 'felt', 0) + `<path class="felt n" d="M${U * 411} ${U * -200}H${U * 422}V${U * -185.5}H${U * 417.5}V${U * -194}H${U * 411}Z"/></g>`;
    return o + cir(U, 419.5, -184.6 + (hit ? .8 * Math.sin((performance.now() / 60)) : -bend * .5), .7, hit ? 'strd on' : 'strd') + cir(U, 419.5, -184.6, 3.4, 'ln', 'opacity=".5"');
  }
  const cu = (x, y) => [CU * x, CU * y];
  scene('cembalo', { title: 'Cembalo: skokan a brk', ch: 'ni-drnkaci', U: CU, W: 600, H: 350, X0: -20, Y0: -280, s: { k: 0, dn: false }, draw: cemb, smp: 'harpsichord', midi: () => 60,
    views: [['brk a struna', BX(CU, 388, -214, 60, 64)], ['skokan', BX(CU, 360, -240, 130, 260)], ['klávesa', BX(CU, -10, -30, 470, 90)]],
    parts: [[...cu(60, 14), 'klávesa', 'Zvedne skokan. Síla stisku hlasitost téměř neovlivní.'], [...cu(408, -100), 'skokan', 'Dřevěná lišta, která stojí na konci klávesy.'], [...cu(416, -178), 'brk', 'Dřív z ptačího brku nebo kůže, dnes často plast; přesahuje pod strunu jen o pár milimetrů a drnkne o ni.'], [...cu(408, -168), 'jazýček', 'Otočný držák brku: při návratu uhne, aby brk nedrnkl podruhé.'], [...cu(414, -199), 'dusítko', 'Plstěný praporek, který po návratu strunu utlumí.'], [...cu(419.5, -184.6), 'struna', 'V řezu, v kroužku; tenký kovový drát.'], [...cu(440, -147), 'posuvná lišta', 'Posunutím řady skokanů se zapíná nebo vypíná rejstřík.'], [...cu(420, -226), 'krycí lišta', 'Zastaví skokan, aby nevyskočil.']],
    say: S => S.k < .06 ? 'Skokan dole, dusítko leží na struně.' : !S.dn ? S.k < .22 ? 'Skokan stoupá, dusítko opouští strunu.' : S.k < .52 ? 'Brk se opřel o strunu zespodu a nadzvedává ji.' : '<b>Drnknutí:</b> brk přeskočil nad strunu a ta kmitá.' : S.k > .5 ? 'Skokan klesá, brk se blíží ke struně shora.' : S.k > .18 ? 'Jazýček se vyklonil a brk propluje kolem struny bez drnknutí.' : 'Skokan dosedá, dusítko tlumí strunu.',
    ctl: (S, up) => [slider('Klávesa: stisknout a pustit', 0, 1, 0, .01, v => { S.dn = v < S.k ? true : v > S.k ? false : S.dn; const was = S.k; S.k = v; up(!(was <= .52 && v > .52)); })],
    note: 'Boční řez v měřítku, vlevo hráč. Rozměry skokanu (asi 20 cm vysoký), zdvihu a přesahu brku jsou odhad podle běžných nástrojů; struna je kreslená silnější. Se zapnutým „hrát při každé změně“ zazní tón právě při drnknutí.' });

  /* ---------- varhanní píšťaly ---------- */
  const OU = .095, HZ = m => 440 * 2 ** ((m - 69) / 12), RK = [['16′', -12, 0], ['8′', 0, 0], ['8′ krytá', 0, 1], ['4′', 12, 0], ['2⅔′', 19, 0], ['2′', 24, 0]];
  const pL = (m, st) => 345000 / HZ(m) / (st ? 4 : 2);
  function pips(S, det) {
    const U = OU; let o = `<path class="line n" d="M${U * -300} 0H${U * 6200}"/>`;
    RK.forEach(([l, d, st], i) => { const L = pL(S.m + d, st), x = 300 + i * 950, w = Math.max(14, 155 * (L * (st ? 2 : 1) / 2640) ** .75), y = -200; o += poly(U, [[x - 18, 0], [x + 18, 0], [x + w / 2, y], [x - w / 2, y]], 'metal') + rec(U, x - w / 2, y - L, w, L, 'metal', 0) + rec(U, x - w * .36, y - w * .28, w * .72, w * .24, 'hole', 0) + (st ? rec(U, x - w / 2 - 8, y - L - 20, w + 16, 90, 'black', 1) : ''); o += `<text class="sm" x="${r2(U * x)}" y="18" text-anchor="middle">${l}</text>`; });
    const X = 5900; return o + `<g class="pan">${cir(U, X, -1630, 110, 'skin')}<path class="skin n" d="M${U * (X - 200)} ${U * -1460}Q${U * X} ${U * -1540} ${U * (X + 200)} ${U * -1460}L${U * (X + 150)} ${U * -800}L${U * (X + 120)} 0H${U * (X + 20)}L${U * X} ${U * -760}L${U * (X - 20)} 0H${U * (X - 120)}L${U * (X - 150)} ${U * -800}Z"/></g>`;
  }
  scene('pistaly', { title: 'Varhanní píšťaly: co znamenají stopy', ch: 'ni-vicehlase', q: false, U: OU, W: 640, H: 570, X0: -20, Y0: -535, s: { m: 36 }, draw: pips, smp: 'church_organ', midi: S => S.m,
    views: [['ústí píšťaly 8′', BX(OU, 1000, -640, 500, 680)], ['krytá a 4′', BX(OU, 1900, -1800, 1500, 1900)], ['nejkratší', BX(OU, 3800, -1300, 1500, 1400)]], parts: [[OU * 1250, OU * -225, 'výřez a hrana', 'Vzduch tu naráží na horní ret a rozkmitá sloupec.'], [OU * 1250, OU * -80, 'noha píšťaly', 'Přivádí vzduch, na výšku tónu vliv nemá.'], [OU * 2200, OU * -1480, 'kryt', 'Uzavřená píšťala je poloviční, přesto zní stejně vysoko jako otevřená 8′; má slabší sudé harmonické.']],
    say: S => `Klávesa <b>${nm(S.m)}</b>. ` + RK.map(([l, d, st]) => `${l}: ${String(r1(pL(S.m + d, st) / 1000 * 10) / 10).replace('.', ',')} m, zní ${nm(S.m + d)}`).join('; ') + '.',
    ctl: (S, up) => [slider('Klávesa (C až c³)', 36, 84, 36, 1, v => { S.m = v; up(); })],
    note: 'V měřítku, postava má 170 cm. Délky jsou spočítané jako polovina vlnové délky (u kryté čtvrtina), bez opravy na ústí; skutečné píšťaly jsou o něco kratší. Stopa udává přibližnou délku otevřené píšťaly pro klávesu C: 8 stop je asi 2,5 m. Zvuk je osmistopý varhanní rejstřík.' });
})();
