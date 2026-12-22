/* Díl VIII – simulace nástrojů, 1. část: společný základ, žestě, dřevěné dechové (řezy, cesta vzduchu, hmaty) */
'use strict';
const SIM = (() => {
  const REG = {}; // id → { title, ch, W, H, parts, pic, wid }
  const nm = m => N8.nm(m);
  const r1 = x => Math.round(x * 10) / 10;
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* trubka v řezu: obrys, světlo trubice a podle potřeby proud vzduchu */
  const tube = (d, w = 18, cls = '') => `<path class="t0 ${cls}" d="${d}" stroke-width="${w}"/><path class="t1" d="${d}" stroke-width="${w - 5}"/><path class="t2" d="${d}" stroke-width="${r1((w - 5) * .3)}"/>`;
  const air = (d, cls = '') => `<path class="air ${cls}" d="${d}"/>`;
  const snd = SIMW.snd;
  const txt = (x, y, t, a = 'middle', cls = '') => `<text x="${x}" y="${y}" text-anchor="${a}" class="${cls}">${t}</text>`;
  const marks = (parts, W = 480) => parts.map((p, i) => `<g class="mk" data-i="${i}" transform="translate(${p[0]} ${p[1]}) scale(${W > 520 ? 1.15 : 1})"><circle r="12"/><text y="5" text-anchor="middle">${i + 1}</text></g>`).join('');
  const svgStr = (s, inner, mk) => `<svg class="sim" viewBox="${s.X0 || 0} ${s.Y0 || 0} ${s.W} ${s.H}" role="img" aria-label="${s.title}"><g class="sb">${inner}</g>${mk}</svg>`;

  /* plocha s obrázkem a očíslovanými částmi */
  function stage(s) {
    if (s.views) return MER.duo(s);
    const el = h('div', { class: 'simbox', html: svgStr(s, '', marks(s.parts, s.W)) }), body = el.querySelector('.sb');
    const info = h('p', { class: 'simi', 'aria-live': 'polite' }, 'Klepněte na číslo a dozvíte se, co která část dělá.');
    const chips = h('div', { class: 'simp' }, ...s.parts.map((p, i) => h('button', { class: 'chip', type: 'button', onclick: () => show(i) }, `${i + 1} ${p[2]}`)));
    const ms = [...el.querySelectorAll('.mk')];
    const show = i => { ms.forEach((m, j) => m.classList.toggle('on', i === j)); [...chips.children].forEach((c, j) => c.classList.toggle('on', i === j)); info.innerHTML = `<b>${s.parts[i][2]}</b>: ${s.parts[i][3]}`; };
    ms.forEach((m, i) => m.addEventListener('click', () => show(i)));
    const st = { el, set: x => { body.innerHTML = x; st.scan(); }, $: q => body.querySelector(q), legend: s.parts.length ? h('div', {}, chips, info) : null };
    st.scan = SIMW.attach(st, body); return st;
  }
  /* smyčka animace: běží jen když je vidět; jde pozastavit */
  function loop(st, fn) {
    st.looped = true; let on = false, pause = calm(), raf = 0, last = 0, t = 0;
    const tick = n => { raf = 0; if (!st.el.isConnected) { io.disconnect(); return; } if (!on || pause) return; t += Math.min(50, n - last) / 1000; last = n; fn(t); raf = requestAnimationFrame(tick); };
    const go = () => { if (on && !pause && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    const io = new IntersectionObserver(e => { on = e[e.length - 1].isIntersecting; go(); }); io.observe(st.el);
    const btn = h('button', { class: 'btn sm ghost', type: 'button', onclick: () => { pause = !pause; st.el.classList.toggle('paused', pause); btn.textContent = pause ? 'spustit pohyb' : 'zastavit pohyb'; go(); st.go(); } }, pause ? 'spustit pohyb' : 'zastavit pohyb');
    st.el.classList.toggle('paused', pause); fn(0);
    return btn;
  }
  const chipRow = (vals, get, set) => { const el = h('div', { class: 'wctl' }); const draw = () => { el.innerHTML = ''; vals.forEach(([v, l]) => el.append(h('button', { class: 'chip' + (get() === v ? ' on' : ''), type: 'button', 'aria-pressed': String(get() === v), onclick: () => { set(v); draw(); } }, l))); }; draw(); el.draw = draw; return el; };
  const range = (lab, min, max, val, step, f) => h('label', { class: 'simr' }, h('span', {}, lab), h('input', { type: 'range', min, max, step, value: val, 'aria-label': lab, oninput: e => f(+e.target.value) }));
  const play = (smp, m, st) => PlayBtn('přehrát tón', () => { const x = typeof m === 'function' ? m() : m; if (x != null) NZ.play(smp, [[NZ.clamp(smp, x), 0, 1.6]], st); });
  const reg = (id, s) => { REG[id] = { id, ...s }; return REG[id]; };
  const note = t => P_(`<span class="mut">${t}</span>`);

  /* ---------- trubka (pohled z boku, ventily v řezu) ---------- */
  const VX = [205, 262, 319], VS = [2, 1, 3]; // osy pístů, půltóny
  const HP = { 2: 60, 3: 67, 4: 72, 5: 76, 6: 79, 8: 84 }; // zapsané přirozené tóny in B
  /* průchody ve stisknutém pístu: vlevo/vpravo ve výši 230 je hlavní trubice, ve 204 a 178 vývody cuku */
  const vIn = (i, x) => [`C${x + 4} 230 ${x + 16} 178 ${x - 20} 178`, `C${x + 8} 230 ${x + 2} 224 ${x + 2} 206`, `C${x + 2} 230 ${x + 2} 204 ${x + 20} 204`][i];
  const vOut = (i, x) => [`C${x - 2} 204 ${x - 2} 230 ${x - 20} 230`, `C${x - 16} 176 ${x - 4} 230 ${x - 20} 230`, `C${x - 16} 178 ${x - 4} 230 ${x - 20} 230`][i];
  const vFrom = (i, x) => [`${x - 20} 204`, `${x + 2} 178`, `${x + 20} 178`][i];
  const VLOOP = [x => `H134 A13 13 0 0 0 134 204 H${x - 20}`, x => `L${x + 2} 178`, x => `H409 A13 13 0 0 0 409 178 H${x + 20}`];
  const trPath = v => {
    let d = 'M10 118 H390 A56 56 0 0 1 390 230';
    [2, 1, 0].forEach(i => { const x = VX[i]; d += ` H${x + 20} ` + (v[i] ? vIn(i, x) + ' ' + VLOOP[i](x) + ' ' + vOut(i, x) : `H${x - 20}`); });
    return d + ' H140 A71 71 0 0 1 140 88 H544';
  };
  const trPic = (v, n = 3) => {
    let o = tube('M190 230 H140 A71 71 0 0 1 140 88 H420', 15) + '<path class="metal" d="M416 80.5 C470 80 508 74 548 32 V144 C508 102 470 96 416 95.5 Z"/><path class="t1f" d="M416 83 C472 83 512 76 544 44 V132 C512 100 472 93 416 93 Z"/>';
    o += tube('M335 204 H409 A13 13 0 0 0 409 178 H335', 12) + tube('M189 178 H134 A13 13 0 0 0 134 204 H189', 12) + '<circle class="line" cx="398" cy="156" r="9"/><path class="line" d="M398 165 V172 M120 168 q-12 -14 -2 -22"/>';
    o += tube('M50 118 H390 A56 56 0 0 1 390 230 H334', 14) + '<path class="line thick" d="M372 109 V127 M372 221 V239"/><path class="line" d="M352 104 q10 -26 30 -10"/><path class="metal" d="M4 104 Q18 118 4 132 L12 134 Q24 123 54 122 V114 Q24 113 12 102 Z"/>';
    VX.forEach((x, i) => {
      const on = v[i], dy = on ? 39 : 0;
      if (i) o += tube(`M${x - 38} 230 H${x - 19}`, 14);
      o += `<g class="valve" data-v="${i}"><rect class="metal" x="${x - 12}" y="296" width="24" height="14" rx="4"/><rect class="case" x="${x - 24}" y="56" width="48" height="244" rx="4"/><path class="line thin" d="M${x - 24} 72 H${x + 24} M${x - 24} 288 H${x + 24}"/>`;
      o += `<rect class="metal" x="${x - 3}" y="${18 + dy}" width="6" height="${50}"/><ellipse class="metal" cx="${x}" cy="${12 + dy}" rx="17" ry="6"/><rect class="metal" x="${x - 15}" y="${46}" width="30" height="12" rx="3"/>`;
      o += `<rect class="pist" x="${x - 20}" y="${125 + dy}" width="40" height="126" rx="2"/><path class="line thin" d="M${x - 16} ${125 + dy} V${68 + dy} H${x + 16} V${125 + dy}"/>`;
      const hh = on ? (118 - 70 - dy) / 8 : 6; let sp = `M${x - 9} 118`; for (let j = 1; j <= 8; j++) sp += ` L${x + (j % 2 ? 9 : -9)} ${r1(118 - j * hh)}`; o += `<path class="spring" d="${sp}"/><rect class="black" x="${x - 22}" y="118" width="44" height="4"/>`;
      o += `<g transform="translate(0 ${dy - 39})"><path class="chan ${on ? '' : 'off'}" d="M${x + 20} 230 ${vIn(i, x)} M${vFrom(i, x)} ${vOut(i, x)}"/></g><path class="chan ${on ? 'off' : ''}" d="M${x - 20} ${230 + dy} H${x + 20}"/>`;
      if (i === 1) o += `<rect class="line" x="${x - 7}" y="169" width="18" height="44" rx="9" ${on ? '' : 'style="stroke-dasharray:3 3"'}/>`;
      o += txt(x, 330, i + 1 + '.', 'middle', 'vn') + '</g>';
    });
    return o + snd(trPath(v), { w: 'brass', n, h: 3.6, be: [[0, 41], [26, 22], [55, 11], [128, 3.8]], R: 84, s: 2 ** (-semi(v) / 12), em: [[549, 88, 0, 52]], hide: VX.map(x => [x - 25, 56, x + 25, 124]) });
  };
  const VN = v => [1, 2, 3].filter((x, i) => v[i]).join(' + ') || 'žádný';
  const semi = v => VS.reduce((s, x, i) => s + (v[i] ? x : 0), 0);
  const TRP = [[30, 86, 'nátrubek', 'Rty se v něm rozkmitají. Kotlík a zúžení za ním ovlivňují barvu i snadnost nasazení.'], [100, 138, 'ústní trubice', 'Vede vzduch od nátrubku podél ventilů dopředu k ladicímu cuku (anglicky leadpipe).'], [446, 190, 'ladicí cuk', 'Vytažením se celá trubka prodlouží a ladění klesne.'], [354, 268, 'třetí ventil', 'Vzduch do něj vejde jako první, protože je nejdál od hráče. Stisknutím se přidá délka na malou tercii.'], [290, 268, 'druhý ventil', 'Nejkratší smyčka, sníží tón o půltón. Trčí do strany směrem k nám, proto je z ní vidět jen obloučkový konec.'], [170, 268, 'první ventil', 'Sníží tón o celý tón. Je nejblíž hráči a vzduch jím projde naposled.'], [420, 150, 'cuk třetího ventilu', 'Při hře se vysouvá prstem za kroužek, aby dolaďoval příliš vysoké spoje 1 + 3 a 1 + 2 + 3.'], [108, 190, 'cuk prvního ventilu', 'Míří k hráči. Bývá na něm spoušť nebo sedlo pro palec.'], [58, 214, 'oblouk korpusu', 'Za prvním ventilem se trubice u hráče obrací zpátky dopředu k ozvučníku.'], [500, 88, 'ozvučník', 'Roztrub, kterým se zvuk vyzařuje do prostoru; nejvíc vysoké tóny.'], [262, 92, 'pružina', 'Opírá se o pevné vodítko (tmavý proužek) a vrací píst nahoru.'], [319, 264, 'píst', 'Dutý váleček se třemi průchody: jedním rovným a dvěma, které se uplatní až po stisknutí.']];
  reg('trubka', {
    title: 'Trubka: písty a cesta vzduchu', ch: 'ni-natrubkove', W: 640, H: 340, parts: TRP, pic: () => trPic([false, false, false]),
    wid() {
      const s = REG.trubka, st = stage(s); let v = [false, false, false], n = 3; const out = h('div', { class: 'wout', 'aria-live': 'polite' }), zs = h('span', { class: 'mut', 'aria-live': 'polite' });
      const w = () => HP[n] - semi(v);
      const bt = h('div', { class: 'wctl' }), sel = h('select', { 'aria-label': 'Přirozený tón', onchange: e => { n = +e.target.value; upd(); } }, ...Object.keys(HP).map(k => h('option', { value: k, selected: +k === n }, `${k}. harmonický`)));
      const ton = h('select', { 'aria-label': 'Najít hmat pro tón', onchange: e => { const m = +e.target.value; if (!m) return; const H = Object.entries(HP).find(([, x]) => x >= m), d = H[1] - m; n = +H[0]; v = [[], [1], [0], [0, 1], [1, 2], [0, 2], [0, 1, 2]][d].reduce((a, i) => { a[i] = true; return a; }, [false, false, false]); sel.value = n; upd(true); } });
      const upd = keep => {
        st.set(trPic(v, n)); if (!keep) ton.value = '';
        st.el.querySelectorAll('.valve').forEach(g => g.addEventListener('click', () => { const i = +g.dataset.v; v[i] = !v[i]; upd(); }));
        bt.innerHTML = ''; [0, 1, 2].forEach(i => bt.append(h('button', { class: 'chip' + (v[i] ? ' on' : ''), type: 'button', 'aria-pressed': String(v[i]), onclick: () => { v[i] = !v[i]; upd(); } }, `${i + 1}. píst`)));
        const k = semi(v), real = 1 + VS.reduce((a, x, i) => a + (v[i] ? 2 ** (x / 12) - 1 : 0), 0), c = Math.round(1200 * Math.log2(2 ** (k / 12) / real));
        out.innerHTML = `Stisknuto: <b>${VN(v)}</b>. ${k ? `Trubice se prodlouží, tón klesne o ${k} ${k === 1 ? 'půltón' : k < 5 ? 'půltóny' : 'půltónů'}.` : 'Vzduch jde písty rovně, trubice je nejkratší (asi 148 cm).'} Zapsaný tón <b>${nm(w())}</b>, zní <b>${nm(w() - 2)}</b>.${c > 1 ? ` Kdyby byl každý cuk naladěný jen sám pro sebe, byl by tenhle spoj asi o ${c} centů vysoko.` : ''}${n === 5 ? ' Pátý harmonický je přirozeně asi o 14 centů nižší než temperovaný.' : ''}`;
      };
      ton.append(h('option', { value: '' }, 'najít hmat…')); for (let m = 54; m <= 84; m++) ton.append(h('option', { value: m }, T.name(NI.sp(m))));
      upd();
      return Wid(s.title, P_('Klepněte na píst. Sledujte, kudy jde vzduch: v klidu prochází pístem rovně, po stisknutí ho píst pošle oklikou přes cuk.'), bt, st.el, out, h('div', { class: 'wctl' }, h('label', {}, 'Rty naladí ', sel), h('label', {}, 'Zapsaný tón ', ton), play('trumpet', () => w() - 2, zs), zs), st.legend,
        note('Pohled z boku, ventily jsou v řezu. Ústní trubice vede ve skutečnosti vedle ventilů a průchody v pístu jsou natočené do různých stran, takže se do něj vejdou blíž k sobě a zdvih je kratší než tady. Pořadí, kterým vzduch ventily prochází (3, 2, 1), a poměr délek odpovídají běžné trubce in B.'));
    },
  });

  /* ---------- otočný ventil ---------- */
  const rotPic = a => {
    let o = tube('M20 150 H196', 22) + tube('M240 106 V40 Q240 20 260 20 H460', 22) + tube('M284 150 H380 Q410 150 410 180 V250 Q410 280 380 280 H270 Q240 280 240 250 V194', 22);
    o += '<circle class="case" cx="240" cy="150" r="52"/>';
    o += `<g class="rotor" style="transform:rotate(${a ? 90 : 0}deg)"><circle class="pist" cx="240" cy="150" r="46"/><path class="chan big" d="M194 150 Q240 150 240 104"/><path class="chan big" d="M286 150 Q240 150 240 196"/><circle class="dot" cx="240" cy="150" r="4"/></g>`;
    return o + snd(a ? 'M20 150 H194 Q240 150 240 196 V250 Q240 280 270 280 H380 Q410 280 410 250 V180 Q410 150 380 150 H286 Q240 150 240 104 V40 Q240 20 260 20 H460' : 'M20 150 H194 Q240 150 240 104 V40 Q240 20 260 20 H460', { w: 't', n: a ? 5 : 2.5, h: 7.5, R: 0, s: 1.4 });
  };
  reg('otocny', {
    title: 'Otočný ventil (roh, trubka německého typu, tuba)', ch: 'ni-natrubkove', W: 480, H: 310, parts: [[70, 180, 'přívod', 'Vzduch od nátrubku nebo od předchozího ventilu.'], [306, 96, 'plášť', 'Pevné pouzdro se čtyřmi otvory.'], [190, 210, 'rotor', 'Váleček se dvěma průchody. Páčka ho otočí o čtvrt otáčky.'], [440, 230, 'smyčka', 'Přídavná trubice, kterou rotor zapojí do cesty vzduchu.'], [420, 48, 'odvod', 'Pokračuje k dalšímu ventilu nebo k ozvučníku.']], pic: () => rotPic(false),
    wid() {
      const s = REG.otocny, st = stage(s); let a = false; const out = h('div', { class: 'wout', 'aria-live': 'polite' });
      st.set(rotPic(a));
      const row = chipRow([[false, 'páčka v klidu'], [true, 'páčka stisknutá']], () => a, x => { a = x; const r = st.$('.rotor'); r.style.transform = `rotate(${a ? 90 : 0}deg)`; const t = document.createElement('div'); t.innerHTML = `<svg>${rotPic(a)}</svg>`; st.$('.air').setAttribute('d', t.querySelector('.air').getAttribute('d')); st.$('.air').dataset.o = t.querySelector('.air').dataset.o; st.scan(); say(); });
      const say = () => { out.textContent = a ? 'Rotor se otočil o 90°: první průchod pošle vzduch do smyčky, druhý ho vrátí zpátky. Trubice je delší a tón klesne.' : 'Průchod spojuje přívod přímo s odvodem. Smyčka je oddělená, vzduch v ní jen stojí.'; };
      say();
      return Wid(s.title, row, st.el, out, st.legend, note('U dvojitého rohu přepíná palcový ventil mezi dlouhou trubicí in F a kratší in B; každý z ostatních ventilů má proto smyčky dvě. Tady je vidět princip jednoho ventilu.'));
    },
  });

  /* ---------- trombon ---------- */
  const TBE = p => 3.5 * 135 * (2 ** ((p - 1) / 12) - 1), PX = p => 365 + TBE(p);
  const tbAir = x => `M124 156 H${r1(x)} A20 20 0 0 0 ${r1(x)} 116 H56 A32 32 0 0 1 56 52 H241`;
  const tbPic = (p, n = 3) => {
    const e = TBE(p), x = r1(365 + e);
    let o = tube('M176 116 H56 A32 32 0 0 1 56 52 H120', 13) + '<path class="metal" d="M116 45.5 C180 44 222 38 246 6 V98 C222 66 180 60 116 58.5 Z"/><path class="t1f" d="M116 48 C182 47 226 41 242 18 V86 C226 63 182 57 116 56 Z"/><path class="line thick" d="M96 52 V116 M30 33 l10 8 M30 135 l10 -8"/><ellipse class="metal" cx="26" cy="84" rx="9" ry="20"/>';
    o += tube('M134 116 H360 M134 156 H360', 11) + '<path class="metal" d="M108 144 Q120 156 108 168 L116 168 Q124 161 138 160 V152 Q124 151 116 144 Z"/><rect class="metal" x="146" y="112" width="6" height="48"/>';
    o += tube(`M${r1(176 + e)} 116 H${x} A20 20 0 0 1 ${x} 156 H${r1(176 + e)}`, 15, 'sl') + `<rect class="metal" x="${r1(180 + e)}" y="112" width="7" height="48"/><path class="line" d="M${r1(382 + e)} 150 l10 12"/>`;
    for (let i = 1; i <= 7; i++) o += `<path class="line thin" ${i === p ? 'style="stroke:var(--accent);stroke-width:3"' : ''} d="M${r1(183 + TBE(i))} 176 v12"/>${txt(r1(183 + TBE(i)), 206, i, 'middle', i === p ? 'b' : 'sm')}`;
    return o + snd(tbAir(365 + e), { w: 'brass', n, h: 2.9, be: [[0, 31], [16, 17], [43, 9], [125, 3]], R: 80, s: 2 ** (-(p - 1) / 12), em: [[248, 52, 0, 42]] });
  };
  reg('trombon', {
    title: 'Trombon: snižec a polohy', ch: 'ni-natrubkove', W: 600, H: 216, parts: [[100, 178, 'nátrubek', 'Větší kotlík než u trubky.'], [156, 92, 'vnitřní trubky', 'Pevné, po nich se snižec posouvá.'], [330, 136, 'snižec', 'Pohyblivá vnější trubka ve tvaru U. Vysunutím se délka mění na obou ramenech zároveň.'], [206, 136, 'příčka snižce', 'Za ni hráč snižec drží. Čísla dole ukazují, kde je v jednotlivých polohách.'], [14, 50, 'ladicí oblouk', 'Je za hlavou hráče; dolaďuje celý nástroj.'], [58, 84, 'protizávaží', 'Vyvažuje váhu snižce (mají ho jen některé nástroje).'], [268, 52, 'ozvučník', 'Příčka je ve třetí poloze zhruba vedle jeho okraje.']], pic: () => tbPic(1),
    wid() {
      const s = REG.trombon, st = stage(s); let p = 1, n = 3; const HT = { 2: 46, 3: 53, 4: 58, 5: 62, 6: 65, 8: 70 }, out = h('div', { class: 'wout', 'aria-live': 'polite' }), zs = h('span', { class: 'mut', 'aria-live': 'polite' });
      const upd = () => { st.set(tbPic(p, n)); const cm = Math.round(270 * (2 ** ((p - 1) / 12) - 1) / 2); out.innerHTML = `<b>${p}. poloha</b>: snižec je vysunutý asi o ${cm} cm, trubice se prodlouží o dvojnásobek. Tón <b>${nm(HT[n] - p + 1)}</b>.`; };
      upd();
      return Wid(s.title, range('Poloha snižce', 1, 7, 1, 1, x => { p = x; upd(); }), st.el, out, h('div', { class: 'wctl' }, h('label', {}, 'Rty naladí ', h('select', { 'aria-label': 'Přirozený tón', onchange: e => { n = +e.target.value; upd(); } }, ...Object.keys(HT).map(k => h('option', { value: k, selected: +k === n }, `${k}. harmonický`)))), play('trombone', () => HT[n] - p + 1, zs), zs), st.legend,
        note('Část s ozvučníkem je nakreslená nad snižcem, ve skutečnosti jsou obě roviny pootočené proti sobě. Vzdálenosti jsou spočítané z délky trubice asi 270 cm (tenorový trombon in B). Každá další poloha je o kousek dál než předchozí, protože půltón je stálý poměr délek. V praxi hráč polohy dolaďuje sluchem.'));
    },
  });

  /* ---------- co kmitá: rty, plátek, strojek, hrana ---------- */
  const EXC = {
    rty: ['Rty v nátrubku', [[70, 60, 'rty', 'Přetlak je rozevře, napětí a proudění je zase zavřou.'], [190, 60, 'kotlík nátrubku', 'Tvar a hloubka ovlivňují barvu.'], [300, 170, 'zúžení a dřík', 'Vede do ústní trubice.']], 'Z úst proudí vzduch, rty ho v rychlém sledu pouštějí a zastavují. Výsledkem nejsou jednotlivé bubliny, ale tlakové pulzy. Vzduchový sloupec je vrací zpátky a drží rty v rytmu jedné ze svých vlastních výšek.'],
    platek: ['Jednoduchý plátek (klarinet, saxofon)', [[120, 206, 'plátek', 'Třtinový jazýček; tenký konec kmitá proti hubičce.'], [150, 60, 'hubička', 'Plátek je na ní připevněný strojkem (ligaturou).'], [250, 218, 'strojek hubičky', 'Objímka, která plátek drží. Také „ligatura“.']], 'Když tlak v ústech převýší tlak uvnitř, plátek se přimkne a průchod zúží. Vracející se tlaková vlna ho znovu otevře.'],
    strojek: ['Dvojitý plátek (hoboj, fagot)', [[110, 70, 'dva plátky', 'Kmitají proti sobě, mezera mezi nimi je úzká.'], [250, 70, 'trubička strojku', 'U hoboje se plátky vážou na kovovou trubičku s korkem, u fagotu se strojek nasazuje na eso.']], 'Oba plátky se zároveň přibližují a vzdalují. Průchod je malý, proto je potřeba velký tlak, ale málo vzduchu.'],
    hrana: ['Proud vzduchu a hrana (flétna, zobcová flétna, retné píšťaly)', [[90, 60, 'štěrbina nebo rty', 'U zobcové flétny usměrní proud kanálek, u příčné flétny sami hráčovy rty.'], [196, 190, 'hrana', 'Proud vzduchu se o ni střídavě láme dovnitř a ven.'], [380, 60, 'vzduchový sloupec', 'Určuje, jak rychle proud přeskakuje.']], 'Nic pevného tu nekmitá. Proud vzduchu střídavě vstupuje pod hranu a uniká nad ni, a tím rozkmitá sloupec v trubici.'],
  };
  function excPic(k, t) {
    const o = 0.5 + 0.5 * Math.sin(t * 5);
    const waves = (x0, y, hh) => { let d = ''; for (let x = x0; x < 476; x += 5) { const X = x + 8 * Math.sin((x - x0) * Math.PI / 30 - t * 5 + 1.5 * Math.PI); if (X > x0 - 2 && X < 478) d += `M${r1(X)} ${y - hh}V${y + hh}`; } return `<path class="pulse thin" d="${d}"/>`; };
    if (k === 'rty') { const g = 2 + 10 * o; return `<path class="t1f" d="M110 70 H150 C210 74 230 108 260 112 H480 V136 H260 C230 140 210 174 150 178 H110 Z"/><path class="line" d="M110 70 H150 C210 74 230 108 260 112 H480 M480 136 H260 C230 140 210 174 150 178 H110"/><path class="skin" d="M0 40 H84 Q126 ${64 - g / 2} 112 ${124 - g} Q96 ${126 - g} 70 ${112 - g} Q40 100 0 100 Z"/><path class="skin" d="M0 208 H84 Q126 ${184 + g / 2} 112 ${124 + g} Q96 ${122 + g} 70 ${136 + g} Q40 148 0 148 Z"/>${air('M0 124 H112')}${waves(130, 124, 10)}`; }
    if (k === 'platek') { const g = 3 + 13 * o; return `<path class="t1f" d="M60 150 L170 110 H480 V150 Z"/><path class="black" d="M40 150 Q60 120 190 60 H300 V76 H480 V106 H180 L64 148 Z"/><path class="reed" d="M60 ${150 + g} Q170 ${160 + g / 3} 230 160 L300 172 H300 V186 H220 Q140 178 60 ${153 + g} Z"/><path class="black" d="M214 160 H480 V186 H300 L230 160 Z"/><rect class="metal" x="226" y="52" width="16" height="140" rx="3" opacity=".75"/>${air(`M0 ${152 + g / 2} H66 L190 132`)}${waves(200, 130, 18)}`; }
    if (k === 'strojek') { const g = 2 + 9 * o; return `<path class="t1f" d="M60 124 Q160 108 230 112 H480 V136 H230 Q160 140 60 124 Z"/><path class="reed" d="M60 ${124 - g} Q150 ${106 - g / 3} 236 104 V113 Q150 ${114 - g / 3} 60 ${126 - g} Z"/><path class="reed" d="M60 ${124 + g} Q150 ${142 + g / 3} 236 144 V135 Q150 ${134 + g / 3} 60 ${122 + g} Z"/><path class="metal" d="M226 98 H480 V112 H226 Z M226 136 H480 V150 H226 Z"/>${air('M0 124 H100')}${waves(130, 124, 10)}`; }
    const y = 16 * Math.sin(t * 5); return `<path class="t1f" d="M130 124 H480 V190 H130 Z"/><path class="metal" d="M0 76 H120 V106 H0 Z M0 124 H120 V190 H0 Z"/><path class="metal" d="M0 190 H480 V206 H0 Z"/><path class="metal" d="M220 116 L300 92 H480 V124 H226 Z"/><path class="air jet" d="M0 115 H120 Q170 115 222 ${r1(116 + y)} T300 ${r1(116 + y * 2.6)}"/>${waves(240, 158, 26)}`;
  }
  Object.entries(EXC).forEach(([k, [title, parts, text]]) => reg('exc-' + k, {
    title: 'Co kmitá: ' + title, ch: { rty: 'ni-natrubkove', platek: 'ni-jednoplatkove', strojek: 'ni-dvouplatkove', hrana: 'ni-hranove' }[k], W: 480, H: 236, parts, pic: () => excPic(k, 1),
    wid() { const s = REG['exc-' + k], st = stage(s), b = loop(st, t => st.set(excPic(k, t))); return Wid(s.title, P_(text), st.el, st.legend, h('div', { class: 'row2' }, b), note('Pohyb je mnohonásobně zpomalený a výchylky zvětšené. Svislé čárky jsou vrstvy vzduchu: kde se nahustí, je vyšší tlak, a toto zhuštění postupuje trubicí. Samotné vrstvy se jen kývají sem a tam.')); },
  }));

  /* ---------- hmaty dřevěných ---------- */
  // klapky: [id, popis, x, y, druh] (o = otvor/hlavní klapka, k = postranní); hmaty: zapsaný tón → seznam
  const main = (xs, y = 70) => xs.map(([id, x]) => [id, '', x, y, 'o']);
  const HM = {};
  const L3 = [['1', 130], ['2', 165], ['3', 200]], R3 = [['4', 260], ['5', 295], ['6', 330]];
  const seq = s => s.split(' ');
  // flétna (Böhmův systém, nožka c); základní prstoklad první a druhé oktávy
  const FLB = { 60: '1 2 3 4 5 6 C', 61: '1 2 3 4 5 6 Cis', 62: '1 2 3 4 5 6', 63: '1 2 3 4 5 6 Es', 64: '1 2 3 4 5 Es', 65: '1 2 3 4 Es', 66: '1 2 3 6 Es', 67: '1 2 3 Es', 68: '1 2 3 Gis Es', 69: '1 2 Es', 70: '1 4 Es', 71: '1 Es' };
  const fl = {}; Object.entries(FLB).forEach(([m, s]) => { fl[m] = { k: ['P', ...seq(s)], n: 1 }; });
  fl[72] = { k: seq('1 Es'), n: 1 }; fl[73] = { k: ['Es'], n: 1 }; fl[74] = { k: seq('P 2 3 4 5 6'), n: 2 }; fl[75] = { k: seq('P 2 3 4 5 6 Es'), n: 2 };
  for (let m = 64; m <= 71; m++) fl[m + 12] = { k: fl[m].k, n: 2 }; fl[84] = { k: fl[72].k, n: 2 }; fl[85] = { k: fl[73].k, n: 2 };
  HM.fletna = { t: 'flétna', smp: 'flute', tr: 0, pipe: 'o', keys: [['P', 'palec', 115, 118, 'k'], ...main(L3), ['Gis', 'gis', 222, 112, 'k'], ...main(R3), ['Es', 'es', 356, 112, 'k'], ['Cis', 'cis', 392, 112, 'k'], ['C', 'c', 424, 112, 'k']], f: fl, note: 'Základní prstoklad první a druhé oktávy (Böhmův systém, nožka do c). Třetí oktáva má zvláštní hmaty a tady není. Ve druhé oktávě hráč stejný hmat přefoukne změnou proudu vzduchu.' };
  // saxofon
  const SXB = { 58: '1 2 3 4 5 6 C B', 59: '1 2 3 4 5 6 C H', 60: '1 2 3 4 5 6 C', 61: '1 2 3 4 5 6 C Cis', 62: '1 2 3 4 5 6', 63: '1 2 3 4 5 6 Es', 64: '1 2 3 4 5', 65: '1 2 3 4', 66: '1 2 3 5', 67: '1 2 3', 68: '1 2 3 Gis', 69: '1 2', 70: '1 2 bočníB', 71: '1', 72: '2', 73: '' };
  const sx = {}; Object.entries(SXB).forEach(([m, s]) => { sx[m] = { k: s ? seq(s) : [], n: 1 }; });
  for (let m = 62; m <= 73; m++) sx[m + 12] = { k: ['8', ...sx[m].k], n: 2 };
  HM.sax = { t: 'altsaxofon (zapsané tóny, hmaty jsou u všech saxofonů stejné)', smp: 'alto_sax', tr: -9, pipe: 'k', keys: [['8', 'oktáva', 95, 118, 'k'], ...main(L3), ['Gis', 'gis', 150, 118, 'k'], ['Cis', 'cis', 184, 118, 'k'], ['H', 'h', 218, 118, 'k'], ['B', 'b', 252, 118, 'k'], ['bočníB', 'boční b', 300, 118, 'k'], ...main(R3), ['Es', 'es', 354, 118, 'k'], ['C', 'c', 388, 118, 'k']], f: sx, note: 'Základní prstoklad od b do cis³. Nejvyšší tóny (d³ až f³) používají klapky pod levou dlaní a tady nejsou; pro b¹ existuje víc hmatů. Kuželová trubice s plátkem přefukuje do oktávy, pomáhá jí oktávová klapka.' };
  // klarinet (Böhmův systém)
  const KLB = { 52: 'P 1 2 3 4 5 6 E', 53: 'P 1 2 3 4 5 6 F', 54: 'P 1 2 3 4 5 6 Fis', 55: 'P 1 2 3 4 5 6', 56: 'P 1 2 3 4 5 6 As', 57: 'P 1 2 3 4 5', 58: 'P 1 2 3 4', 59: 'P 1 2 3 5', 60: 'P 1 2 3', 61: 'P 1 2 3 Cis', 62: 'P 1 2', 63: 'P 1 2 bočníEs', 64: 'P 1', 65: 'P', 66: '1', 67: '', 68: 'Gis', 69: 'A', 70: 'A R' };
  const kl = {}; Object.entries(KLB).forEach(([m, s]) => { kl[m] = { k: s ? seq(s) : [], n: 1 }; });
  for (let m = 52; m <= 65; m++) kl[m + 19] = { k: ['R', ...kl[m].k], n: 3 };
  HM.klarinet = { t: 'klarinet in B (zapsané tóny)', smp: 'clarinet', tr: -2, pipe: 'u', keys: [['R', 'rejstřík', 50, 118, 'k'], ['P', 'palec', 100, 118, 'k'], ['Gis', 'gis', 138, 118, 'k'], ['A', 'a', 170, 118, 'k'], ...main(L3), ['Cis', 'cis', 206, 118, 'k'], ['bočníEs', 'boční es', 256, 118, 'k'], ...main(R3), ['Fis', 'fis', 318, 118, 'k'], ['As', 'as', 350, 118, 'k'], ['E', 'e', 382, 118, 'k'], ['F', 'f', 414, 118, 'k']], f: kl, note: 'Základní prstoklad do c³, Böhmův systém. Rejstříková klapka přefoukne do duodecimy: stejný hmat dá tón o oktávu a kvintu výš. Nejvyšší rejstřík tady není; některé tóny mají víc hmatů a klapky pro malíčky jsou na obou stranách.' };
  // zobcová flétna sopránová, barokní prstoklad (½ = odkrytá polovina)
  const ZB = { 60: 'P 1 2 3 4 5 6 7', 61: 'P 1 2 3 4 5 6 7½', 62: 'P 1 2 3 4 5 6', 63: 'P 1 2 3 4 5 6½', 64: 'P 1 2 3 4 5', 65: 'P 1 2 3 4 6 7', 66: 'P 1 2 3 5 6', 67: 'P 1 2 3', 69: 'P 1 2', 70: 'P 1 3 4', 71: 'P 1', 72: 'P 2', 73: '1 2', 74: '2', 76: 'P½ 1 2 3 4 5', 77: 'P½ 1 2 3 4 6', 78: 'P½ 1 2 3 5', 79: 'P½ 1 2 3', 81: 'P½ 1 2' };
  const zb = {}; Object.entries(ZB).forEach(([m, s]) => { zb[m] = { k: seq(s), n: +m >= 76 ? 2 : 1 }; });
  HM.zobcova = { t: 'sopránová zobcová flétna (zní o oktávu výš)', smp: 'recorder', tr: 12, pipe: 'o', keys: [['P', 'palec', 115, 118, 'k'], ...main(L3), ...main([['4', 255], ['5', 290], ['6', 325], ['7', 360]])], f: zb, note: 'Barokní prstoklad, jen běžné tóny do a². Poloviční kolečko znamená napůl krytý otvor. Gis a es² se mezi nástroji a školami liší, proto tu nejsou; německý prstoklad má jiné f.' };
  function hmPic(I, m) {
    const x = I.f[m], on = id => x.k.includes(id), half = id => x.k.includes(id + '½'); let o = '';
    o += '<path class="body" d="M40 50 H440 V90 H40 Z"/>';
    I.keys.forEach(([id, l, X, Y, d]) => { const r = d === 'o' ? 13 : 10; o += `<circle class="key ${on(id) ? 'on' : half(id) ? 'half' : ''}" cx="${X}" cy="${Y}" r="${r}"/>`; if (half(id)) o += `<path class="keyh" d="M${X} ${Y - r} A${r} ${r} 0 0 0 ${X} ${Y + r} Z"/>`; o += d === 'o' ? txt(X, Y - 28, id) : txt(X, Y + 22, l, 'middle', 'sm'); });
    // vzduchový sloupec: délka z výšky základního tónu hmatu
    const f0 = I.f, lo = Math.min(...Object.keys(f0).map(Number)), base = m - { 1: 0, 2: 12, 3: 19 }[x.n], Lr = 2 ** (-(base - lo) / 12), L = 360 * Lr, n = x.n, cl = I.pipe === 'u';
    o += `<rect class="colbox" x="50" y="176" width="380" height="56" rx="4"/><rect class="col" x="50" y="176" width="${r1(L)}" height="56"/>`;
    const A = u => I.pipe === 'o' ? Math.abs(Math.cos(n * Math.PI * u)) : cl ? Math.abs(Math.sin(n * Math.PI / 2 * u)) : Math.abs(Math.sin(n * Math.PI * u) / (n * Math.PI * Math.max(u, 0.001)));
    let up = '', dn = ''; for (let i = 0; i <= 60; i++) { const u = i / 60, a = 25 * A(u); up += `${i ? 'L' : 'M'}${r1(50 + L * u)} ${r1(204 - a)} `; dn = `L${r1(50 + L * u)} ${r1(204 + a)} ` + dn; }
    return o + `<path class="wave" d="${up}${dn}Z"/>` + snd(`M50 204 H${r1(50 + L)}`, { w: { o: 'open', u: 'cu' }[I.pipe] || 'cone', flow: I.pipe === 'o' || cl, n, h: 28, A: 25, R: 0, s: 1 / Lr, full: 1 });
  }
  const addHm = (k, chp, I) => reg('hmat-' + k, {
    title: 'Hmaty: ' + I.t, ch: chp, W: 500, H: 244, parts: [], pic: null,
    wid() {
      const s = REG['hmat-' + k], st = stage(s), M = Object.keys(I.f).map(Number).sort((a, b) => a - b); let i = M.indexOf(67) < 0 ? 5 : M.indexOf(67); const out = h('div', { class: 'wout', 'aria-live': 'polite' }), zs = h('span', { class: 'mut', 'aria-live': 'polite' }), sw = h('div', { class: 'qstaff' });
      const sel = h('select', { 'aria-label': 'Tón', onchange: e => { i = M.indexOf(+e.target.value); upd(); } }, ...M.map(m => h('option', { value: m }, T.name(NI.sp(m)))));
      const upd = () => { const m = M[i], x = I.f[m]; sel.value = m; st.set(hmPic(I, m)); sw.innerHTML = ''; sw.append(Staff.draw({ staves: [{ clef: I.clef || 'g' }], items: [{ t: 'sp', w: 2 }, { t: 'n', d: 'w', ps: [NI.sp(m)] }, { t: 'sp', w: 2 }], minWidth: 120, fit: true }));
        out.innerHTML = `Zapsané <b>${nm(m)}</b>${I.tr ? `, zní <b>${nm(m + I.tr)}</b>` : ''}. ${x.n === 1 ? 'Kmitá základní tón sloupce.' : x.n === 2 ? 'Hmat je přefouknutý do oktávy (2. harmonický).' : 'Hmat je přefouknutý do duodecimy (3. harmonický).'}`; };
      upd();
      return Wid(s.title, h('div', { class: 'wctl' }, h('button', { class: 'btn sm', type: 'button', 'aria-label': 'O tón níž', onclick: () => { i = Math.max(0, i - 1); upd(); } }, '◀'), sel, h('button', { class: 'btn sm', type: 'button', 'aria-label': 'O tón výš', onclick: () => { i = Math.min(M.length - 1, i + 1); upd(); } }, '▶'), play(I.smp, () => M[i] + I.tr, zs), zs), h('div', { class: 'simh' }, sw, st.el), out,
        note(`Plné kolečko = zakrytý otvor nebo stisknutá klapka. Velká kolečka jsou hlavní otvory zleva od hlavice či hubičky, malá postranní klapky. Pás pod hmatem je kmitající vzduchový sloupec: délka je spočítaná z výšky tónu, obrys ukazuje, kde je střídání ${I.pipe === 'o' ? 'proudění vzduchu největší (na obou koncích)' : cl(I)}. ${I.note}`));
    },
  });
  Object.entries(HM).forEach(([k, I]) => addHm(k, { fletna: 'ni-hranove', zobcova: 'ni-hranove', sax: 'ni-jednoplatkove', klarinet: 'ni-jednoplatkove' }[k], I));
  function cl(I) { return I.pipe === 'u' ? 'proudění vzduchu největší (u plátku žádné, na konci největší)' : 'tlaku největší (u plátku; směrem k ozvučníku se kužel rozšiřuje a tlak slábne)'; }

  /* ---------- fagot ---------- */
  const FGP = 'M22 132 L40 126 Q64 96 78 122 Q82 130 82 150 V446 Q82 462 100 462 Q118 462 118 446 V16';
  const FL1 = [['1', 208], ['2', 240], ['3', 272]], FR1 = [['4', 352], ['5', 384], ['6', 416]];
  /* u = kmitající část trubice (0–1, null = neukazovat), on = funkce „je zakryté“ */
  const fgPic = (u, on, n = 1) => {
    let o = '<path class="reed" d="M2 136 L24 127 L27 136 L5 146 Z"/>' + tube('M24 132 L40 126 Q64 96 78 122 Q82 130 82 156', 7) + '<path class="wood" d="M70 150 H94 L96 330 H68 Z"/><path class="wood dark" d="M107 130 H129 L132 330 H104 Z"/><path class="wood dark" d="M110 60 Q104 30 106 8 H130 Q132 30 126 60 L129 128 H107 Z"/><path class="keybone" d="M104 6 H132 V14 H104 Z"/><path class="wood" d="M62 326 H138 V470 Q138 482 126 482 H74 Q62 482 62 470 Z"/><path class="metal" d="M60 324 H140 V334 H60 Z M60 466 H140 V474 H60 Z M104 125 H132 V134 H104 Z"/>';
    o += `<path class="t1" style="stroke:var(--soft)" d="M82 150 V446 Q82 462 100 462 Q118 462 118 446 V16" stroke-width="6"/>`;
    if (u != null) o += snd(FGP, { w: 'cone', n, h: 4, ws: [[0, .8], [112, 1.7], [280, 2.6], [460, 3.5], [780, 5], [886, 7]], u, R: 40, s: .4 / u, side: [58, 148], ...(u > .97 ? { em: [[118, 4, -90, 12]] } : {}) });
    [...FL1, ...FR1].forEach(([id, y]) => { const s = on ? (on(id) ? 'on' : on(id + '½') ? 'half' : '') : ''; o += `<circle class="key ${s}" cx="${+id < 4 ? 82 : 88}" cy="${y}" r="7"/>`; });
    [196, 224, 256, 292].forEach(y => { o += `<rect class="metal" x="134" y="${y}" width="12" height="16" rx="5"/>`; });
    return o + '<path class="line thin" d="M146 196 V308 M60 360 V440"/>';
  };
  const FGK = [['1', 200, 60], ['2', 236, 60], ['3', 272, 60], ['lEs', 312, 60, 'es'], ['lCis', 346, 60, 'cis'],
    ['lB', 200, 146, 'B₁'], ['lH', 234, 146, 'H₁'], ['lC', 268, 146, 'C'], ['lD', 302, 146, 'D'], ['fa', 346, 146, 'a'], ['Cis', 380, 146, 'cis'], ['W', 420, 146, 'piano'],
    ['4', 200, 250], ['5', 236, 250], ['6', 272, 250], ['F', 312, 250, 'f'], ['As', 346, 250, 'gis'],
    ['tB', 200, 336, 'b'], ['E', 234, 336, 'e'], ['Fis', 268, 336, 'fis']];
  const FGF = {}; Object.entries({ 34: 'lB lH lC lD 123 E 456 F', 35: 'lH lC lD 123 E 456 F', 36: 'lC lD 123 E 456 F', 37: 'lC lD 123 lCis E 456 F', 38: 'lD 123 E 456 F', 39: 'lD 123 lEs E 456 F', 40: 'W 123 E 456 F', 41: 'W 123 456 F', 42: 'W 123 Fis 456 F', 43: 'W 123 456', 44: 'W 123 456 As', 45: 'W 123 45', 46: 'W 123 tB 45', 47: 'W 123 4', 48: 'W 123', 49: 'lD Cis W 123', 50: 'W 12', 51: 'W 13', 52: 'W 1', 53: 'W', 54: 'W h23 Fis 456 F', 55: 'W h23 lEs 456', 56: 'W h23 456 As', 57: '123 45', 58: '123 tB 45', 59: '123 4', 60: '123', 61: 'lD Cis 123', 62: '12', 63: '12 456', 64: '13 lEs 456', 65: '13 lEs 45', 66: '23 lEs tB 45', 67: 'W h23 lEs 4 F', 68: 'W h23 lEs 6', 69: 'fa Cis 123 lEs 6', 70: 'fa Cis 123 lEs 45 F' }).forEach(([m, s]) => { FGF[m] = { n: +m < 54 ? 1 : +m < 63 ? 2 : 0, k: s.split(' ').flatMap(t => /^h?[1-6]+$/.test(t) ? (t[0] === 'h' ? ['1½', ...t.slice(1)] : [...t]) : [t]) }; });
  const FGU = [882, 800, 730, 690, 650, 615, 560, 520, 480, 440, 400, 366, 350, 334, 302, 260, 222, 206, 190, 158]; // kam až je trubice zakrytá (délky na obrázku, B₁ až f)
  const fgHm = (m, cx) => { const x = cx || FGF[m], on = id => x.k.includes(id), base = m - (x.n === 2 ? 12 : 0); let o = fgPic(x.n ? FGU[base - 34] / 882 : null, on, x.n || 1);
    o += txt(192, 30, 'levá ruka: prsty', 'start', 'sm') + txt(192, 116, 'levý palec', 'start', 'sm') + txt(192, 220, 'pravá ruka: prsty', 'start', 'sm') + txt(192, 306, 'pravý palec', 'start', 'sm');
    FGK.forEach(([id, X, Y, l]) => { const r = l ? 11 : 14, hf = on(id + '½'); o += `<g data-k="${id}"><circle class="key ${on(id) ? "on" : hf ? "half" : ""}" cx="${X}" cy="${Y}" r="${r}"/>${hf ? `<path class="keyh" d="M${X} ${Y - r} A${r} ${r} 0 0 0 ${X} ${Y + r} Z"/>` : ''}${l ? txt(X, Y + 28, l, 'middle', 'sm') : txt(X, Y + 5, id, 'middle', 'sm')}</g>`; });
    return o; };
  reg('hmat-fagot', { title: 'Hmaty fagotu', ch: 'ni-dvouplatkove', W: 450, H: 540, Y0: -50, parts: [], pic: null, wid() {
    const s = REG['hmat-fagot'], st = stage(s), M = Object.keys(FGF).map(Number); let i = M.indexOf(48), own = null; const out = h('div', { class: 'wout', 'aria-live': 'polite' }), zs = h('span', { class: 'mut', 'aria-live': 'polite' }), sw = h('div', { class: 'qstaff' });
    const sel = h('select', { 'aria-label': 'Tón', onchange: e => { i = M.indexOf(+e.target.value); own = null; upd(); } }, ...M.map(m => h("option", { value: m }, T.name(NI.sp(m)))));
    const tap = id => { const base = own ? own.k : FGF[M[i]].k.map(z => z.replace("½", "")), k = base.includes(id) ? base.filter(z => z !== id) : [...base, id], S = [...new Set(k)].sort().join(" "), hit = M.findIndex(m => [...new Set(FGF[m].k)].sort().join(" ") === S); if (hit >= 0) { own = null; i = hit; } else own = { k, n: 0 }; upd(); };
    st.el.addEventListener("click", e => { const g = e.target.closest("[data-k]"); if (g) tap(g.dataset.k); });
    const upd = () => { if (own) { st.set(fgHm(0, own)); sel.value = ""; sw.innerHTML = ""; out.innerHTML = "Vlastní hmat, v základní tabulce není. Délku sloupce tady simulace neurčí."; return; } const m = M[i], x = FGF[m]; sel.value = m; st.set(fgHm(m)); sw.innerHTML = ''; sw.append(Staff.draw({ staves: [{ clef: 'f' }], items: [{ t: 'sp', w: 2 }, { t: 'n', d: 'w', ps: [NI.sp(m)] }, { t: 'sp', w: 2 }], minWidth: 120, fit: true }));
      out.innerHTML = `<b>${nm(m)}</b>. ${x.n === 1 ? (m < 41 ? 'Hluboké tóny: prsty drží všechno zakryté a klapky levého palce přidávají basový díl a hlavici.' : 'Kmitá základní tón v části trubice, kde je vidět vlna.') : x.n === 2 ? (m < 57 ? 'Přefouknuto do oktávy. Levý ukazovák kryje otvor jen zčásti.' : 'Přefouknuto do oktávy stejným hmatem; klapka piano je puštěná.') : 'Vidlicový hmat: otevřené otvory uprostřed pomáhají vyšším harmonickým. Zakrytá část se tu nedá jednoduše vyznačit, proto v trubici vlna není.'}`; };
    upd();
    return Wid(s.title, h('div', { class: 'wctl' }, h('button', { class: 'btn sm', type: 'button', 'aria-label': 'O tón níž', onclick: () => { own = null; i = Math.max(0, i - 1); upd(); } }, '◀'), sel, h('button', { class: 'btn sm', type: 'button', 'aria-label': 'O tón výš', onclick: () => { own = null; i = Math.min(M.length - 1, i + 1); upd(); } }, '▶'), play("bassoon", () => own ? null : M[i], zs), zs), h('div', { class: 'simh' }, sw, st.el), out,
      note('Klepnutím na kolečko si složíte vlastní hmat. Německý (Heckelův) systém, celý běžný rozsah B₁ až b¹. Hmaty jsou porovnané se základní tabulkou The Woodwind Fingering Guide; u mnoha tónů existují další a hráč je volí podle nástroje a strojku. Poměry dílů odpovídají nástroji vysokému asi 134 cm s trubicí dlouhou asi 254 cm; šířka dílů je kvůli čitelnosti o něco větší. Vlna je nakreslená jen v té části, která kmitá, tedy kam až je trubice zakrytá; jde o schéma, skutečné otvory vedou dřevem šikmo. Klapky, které tady chybí, základní hmaty nepotřebují.'));
  } });

  /* ---------- z čeho se skládají ---------- */
  const joint = (x, w, hh, c = 'black', y = 70) => `<rect class="${c}" x="${x}" y="${y - hh / 2}" width="${w}" height="${hh}" rx="3"/>`;
  const keysRow = (a, b, n) => Array.from({ length: n }, (_, i) => `<circle class="key" cx="${r1(a + (b - a) * i / (n - 1))}" cy="70" r="6"/>`).join('');
  const PRT = {
    fletna: ['Flétna: části', 'ni-hranove', 140, () => joint(10, 130, 22, 'metal') + '<ellipse class="metal" cx="86" cy="66" rx="24" ry="14"/><ellipse class="hole" cx="86" cy="62" rx="8" ry="5"/>' + joint(144, 220, 22, 'metal') + joint(368, 100, 22, 'metal') + keysRow(170, 350, 10) + keysRow(384, 450, 4), [[40, 112, 'hlavice', 'Uvnitř je korková nebo jiná zátka; vysouváním hlavice se nástroj ladí.'], [104, 112, 'náustková destička', 'Hráč o ni opírá ret a fouká přes otvor na jeho protější hranu.'], [254, 112, 'střední díl', 'Většina klapek. Klapky uzavírají velké otvory, na které by prsty nestačily.'], [420, 112, 'nožka', 'Klapky pro pravý malíček; nožka do c nebo do h.']]],
    klarinet: ['Klarinet: části', 'ni-jednoplatkove', 140, () => '<path class="black" d="M8 78 L52 56 H60 V84 H8 Z"/><path class="reed" d="M10 80 L56 80 V86 H30 Z"/>' + joint(62, 40, 34) + joint(106, 140, 28) + joint(250, 140, 28) + '<path class="black" d="M394 56 H410 C440 56 452 40 470 30 V110 C452 100 440 84 410 84 H394 Z"/>' + keysRow(122, 232, 6) + keysRow(266, 376, 6), [[30, 118, 'hubička s plátkem', 'Plátek kmitá proti hraně hubičky.'], [82, 118, 'soudek', 'Krátký díl; povytažením se nástroj ladí.'], [176, 118, 'horní díl', 'Levá ruka, rejstříková klapka vzadu.'], [320, 118, 'dolní díl', 'Pravá ruka.'], [436, 124, 'ozvučník', 'Uplatní se hlavně u nejhlubších tónů, u ostatních zvuk vychází otvory.']]],
    hoboj: ['Hoboj: části', 'ni-dvouplatkove', 140, () => '<path class="reed" d="M8 64 L44 66 V74 L8 76 Z"/>' + joint(44, 24, 8, 'metal') + '<path class="black" d="M70 62 H226 V80 L70 76 Z"/><path class="black" d="M230 58 H376 V84 L230 80 Z"/><path class="black" d="M380 58 H400 C420 56 440 46 452 44 Q470 52 470 70 Q470 88 452 96 C440 94 420 84 400 84 H380 Z"/>' + keysRow(90, 212, 7) + keysRow(246, 362, 7), [[26, 108, 'strojek', 'Dva plátky z třtiny. Hráči si je často vyrábějí sami.'], [148, 112, 'horní díl', 'Kuželovité vrtání se zvolna rozšiřuje.'], [302, 116, 'dolní díl', 'Pravá ruka.'], [430, 124, 'ozvučník', 'U anglického rohu má hruškovitý tvar a strojek sedí na ohnutém esu.']]],
    sax: ['Saxofon: části a cesta vzduchu', 'ni-jednoplatkove', 330, n => '<path class="black" d="M20 52 L70 34 V56 L20 60 Z"/><path class="metal" d="M66 36 Q150 14 172 60 L180 64 L206 250 Q214 300 262 296 Q306 290 308 236 L330 120 Q340 84 400 72 L406 196 Q372 204 358 250 Q346 326 262 326 Q176 326 166 256 L150 72 Q140 50 66 56 Z"/>' + [90, 112, 134, 168, 190, 212].map((y, i) => `<circle class="key" cx="${164 + (y - 90) * .16 + 8}" cy="${y}" r="8"/>`).join('') + snd('M20 56 L70 46 Q146 30 162 66 L184 250 Q196 312 262 312 Q326 310 334 240 Q344 150 400 134', { w: 'cone', n: n || 2, h: 9, ws: [[0, 2], [50, 5], [100, 8], [150, 10], [336, 15], [441, 11], [549, 20], [610, 27], [680, 50]], R: 66, em: [[408, 134, 0, 58]] }), [[44, 86, 'hubička', 'Podobná klarinetové, ale s jiným vrtáním.'], [128, 24, 'eso', 'Kovový nástavec s korkem, na kterém se ladí posunutím hubičky. Je na něm horní oktávová klapka.'], [134, 190, 'korpus', 'Kuželová trubice s velkými otvory krytými klapkami.'], [262, 286, 'koleno', 'Spojuje korpus s ozvučníkem.'], [436, 130, 'ozvučník', 'Roztrub; nejvíc se uplatní u nejhlubších tónů.']]],
    fagot: ['Fagot: části a cesta vzduchu', 'ni-dvouplatkove', 490, n => `<g transform="translate(150 0)">${fgPic(null, null)}${snd(FGP, { w: 'cone', n: n || 2, h: 4, ws: [[0, .8], [112, 1.7], [280, 2.6], [460, 3.5], [780, 5], [886, 7]], R: 50, em: [[118, 4, -90, 12]] })}</g>`, [[164, 170, 'strojek', 'Dvojitý plátek, větší než u hoboje. Hráči si ho často vyrábějí sami.'], [206, 78, 'eso', 'Zahnutá kovová trubička s drobným otvorem, který zavírá klapka piano. Výměnou za jinou délku se ladí.'], [196, 240, 'křídlo', 'První, užší díl pro levou ruku. Otvory jsou vrtané šikmo, aby na ně prsty dosáhly.'], [196, 380, 'bota', 'Vrtání se v ní obrací o 180° a vede zpátky nahoru. Obsluhuje ji pravá ruka.'], [314, 440, 'spodní koleno', 'Kovový oblouk na dně boty, pod víčkem.'], [314, 150, 'basový díl', 'Širší stoupající díl.'], [314, 250, 'klapky levého palce', 'Přidávají nejhlubší tóny od D dolů.'], [300, 30, 'hlavice (ozvučník)', 'Vrchol nástroje. Celá trubice měří asi dva a půl metru.']]],
  };
  Object.entries(PRT).forEach(([k, [title, chp, H, pic, parts]]) => reg('cast-' + k, { title, ch: chp, W: 480, H: k === 'fagot' ? 550 : H, Y0: k === 'fagot' ? -60 : 0, parts, pic: () => pic(), wid() { const s = REG['cast-' + k], st = stage(s); let n = 2; st.set(pic(n)); return Wid(title, /sax|fagot/.test(k) ? chipRow([[1, 'základní tón'], [2, 'přefouknutí do oktávy'], [3, '3. harmonický']], () => n, x => { n = x; st.set(pic(n)); }) : null, st.el, st.legend); } }));

  return { REG, reg, addHm, stage, loop, tube, air, snd, txt, r1, nm, chipRow, range, play, note, svgStr, marks, EXC };
})();
