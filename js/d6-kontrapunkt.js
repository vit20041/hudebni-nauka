/* Díl VI – Kontrapunkt: pravidla, řešitel, editor, kapitoly */
'use strict';
const CP = (() => {
  /* ---------- mody a cantus firmus ---------- */
  const MODE = { dor: ['dórský', 1, 'dor'], fryg: ['frygický', 2, 'fryg'], mix: ['mixolydický', 4, 'mix'], aiol: ['aiolský', 5, 'aiol'], ion: ['jónský', 0, 'dur'] };
  const P = (d, alt = 0) => T.fromDia(d, alt); // bez předznamenání: mody na bílých klávesách
  const mi = T.midi, dia = T.dia;
  const mel = (a, b) => T.interval(a, b);
  /* melodicky dovolený krok: 2, 3, 4, 5, 8, malá sexta nahoru */
  function melOK(a, b) { const iv = mel(a, b); if (!iv.q || ['zv', 'zm', 'dzv', 'dzm'].includes(iv.q) && iv.num > 1) return false; if (iv.num === 1) return iv.q === 'č'; if (iv.num === 6) return iv.q === 'm' && mi(b) > mi(a); return [2, 3, 4, 5, 8].includes(iv.num); }
  function cfIssues(ps, fin) {
    const out = []; const n = ps.length;
    if (dia(ps[0]) % 7 !== fin) out.push('nezačíná finálou modu'); if (dia(ps[n - 1]) % 7 !== fin) out.push('nekončí finálou modu');
    if (dia(ps[n - 2]) - dia(ps[n - 1]) !== 1) out.push('do závěru nejde krokem shora (clausula)');
    for (let i = 1; i < n; i++) { const iv = mel(ps[i - 1], ps[i]); if (iv.num === 1) out.push('opakovaný tón'); else if (!melOK(ps[i - 1], ps[i])) out.push(iv.num === 7 ? 'skok o septimu' : iv.num === 6 ? 'nedovolený skok o sextu' : iv.num > 8 ? 'skok větší než oktáva' : `nezpěvný skok (${iv.name})`); }
    for (let i = 2; i < n; i++) { const a = dia(ps[i - 1]) - dia(ps[i - 2]), b = dia(ps[i]) - dia(ps[i - 1]); if (Math.abs(a) >= 3 && Math.abs(b) >= 2 && Math.sign(a) === Math.sign(b)) out.push('dva skoky za sebou stejným směrem'); else if (Math.abs(a) >= 4 && Math.sign(a) === Math.sign(b)) out.push('velký skok není vyrovnaný protisměrem'); }
    const hi = Math.max(...ps.map(dia)), lo = Math.min(...ps.map(dia)); if (hi - lo > 9) out.push('rozsah větší než decima'); if (ps.filter(p => dia(p) === hi).length > 1) out.push('vrchol zazní víckrát');
    const tri = T.interval(ps.reduce((a, p) => mi(p) < mi(a) ? p : a), ps.reduce((a, p) => mi(p) > mi(a) ? p : a)); if (['zv', 'zm'].includes(tri.q)) out.push('krajní tóny tvoří tritón');
    return [...new Set(out)];
  }
  function cantus(mode, low = true, n = 8) {
    const fin = MODE[mode][1]; const base = fin + 7 * (low ? 3 : 4); const f0 = fin >= 4 && low ? base - 7 : base;
    for (let k = 0; k < 4000; k++) {
      const ds = [f0]; let ok = true;
      while (ds.length < n - 2) { const m = pick([1, 1, 1, -1, -1, -1, 2, -2, 3, -3, 4]); const d = ds[ds.length - 1] + m; if (d < f0 - 2 || d > f0 + 7) { ok = false; break; } ds.push(d); }
      if (!ok) continue; ds.push(f0 + 1, f0); const ps = ds.map(d => P(d));
      if (cfIssues(ps, fin).length) continue; if (Math.max(...ds) - f0 < 3) continue; let steps = 0; for (let i = 1; i < n; i++) if (Math.abs(ds[i] - ds[i - 1]) === 1) steps++; if (steps < n * 0.5) continue;
      return ps;
    }
    return [0, 2, 1, 3, 4, 2, 1, 0].map(x => P(f0 + x));
  }
  /* ---------- svislé vztahy ---------- */
  const vert = (hi, lo) => { const iv = T.interval(lo, hi); const n = ((iv.num - 1) % 7) + 1; return { n, q: iv.q, num: iv.num, perf: iv.q === 'č' && (n === 1 || n === 5), cons: iv.q === 'č' && (n === 1 || n === 5) || (iv.q === 'v' || iv.q === 'm') && (n === 3 || n === 6), txt: iv.name }; };
  /* pravidla pro kontrapunkt k CF; cp = pole tónů po slotech (null = pomlka/prázdno), k = not na takt, above = kontrapunkt nad CF */
  function check(cp, cf, k, above, mode, syn) {
    const out = []; const add = (s, sev, msg) => out.push({ s, sev, msg }); const N = cf.length, S = (N - 1) * k + 1; const cfAt = s => cf[Math.min(N - 1, Math.floor(s / k))];
    const pr = s => above ? [cp[s], cfAt(s)] : [cfAt(s), cp[s]]; const bar = s => Math.floor(s / k) + 1; const wh = s => k > 1 ? `${bar(s)}. takt, ${s % k + 1}. nota: ` : `${bar(s)}. tón: `;
    const first = syn ? 1 : 0;
    for (let s = first; s < S; s++) if (!cp[s]) add(s, 'chyba', wh(s) + 'chybí nota'); if (out.length) return out;
    const V = cp.map((p, s) => p ? vert(...pr(s)) : null);
    for (let s = first; s < S; s++) { const [h2, l2] = pr(s); if (mi(h2) < mi(l2)) add(s, 'chyba', wh(s) + 'křížení hlasů'); else if (T.interval(l2, h2).num > 12) add(s, 'varování', wh(s) + 'hlasy jsou dál než duodecima'); }
    // začátek a konec
    if (!(V[first].perf && (above || V[first].n === 1))) add(first, 'chyba', `začátek má být ${above ? 'prima, kvinta nebo oktáva' : 'prima nebo oktáva'}`);
    if (!(V[S - 1].n === 1 && V[S - 1].q === 'č')) add(S - 1, 'chyba', 'závěr má být prima nebo oktáva');
    if (S > 1) { const iv = mel(cp[S - 2], cp[S - 1]); if (iv.num !== 2) add(S - 1, 'chyba', 'do závěru jde kontrapunkt krokem'); else if (above && mode !== 'fryg' && !(iv.q === 'm' && mi(cp[S - 1]) > mi(cp[S - 2])) && mi(cp[S - 1]) > mi(cp[S - 2])) add(S - 2, 'varování', 'v závěru zvyšte VII. stupeň (subsemitonium modi)'); const a = above ? [6] : [3, 10]; const v = V[S - 2]; if (!(above ? v.n === 6 : v.n === 3)) add(S - 2, 'varování', above ? 'klasický závěr je velká sexta → oktáva' : 'klasický závěr je malá tercie → prima (decima → oktáva)'); }
    // svislé
    for (let s = first; s < S; s++) {
      const strong = s % k === 0, v = V[s]; if (v.cons) { if (v.num === 1 && s !== first && s !== S - 1 && strong) add(s, 'varování', wh(s) + 'prima uprostřed na těžké době'); continue; }
      const prev = cp[s - 1], nx = cp[s + 1];
      if (syn) {
        if (strong) { const prep = prev && T.eq(prev, cp[s]) && V[s - 1] && V[s - 1].cons; const res = nx && dia(nx) - dia(cp[s]) === -1 && V[s + 1] && V[s + 1].cons; if (!prep) add(s, 'chyba', wh(s) + `disonance (${v.txt}) není připravená ligaturou`); else if (!res) add(s, 'chyba', wh(s) + `disonance (${v.txt}) se musí rozvést krokem dolů do konsonance`); } else add(s, 'chyba', wh(s) + `na lehké době musí být konsonance (${v.txt})`);
      } else if (k === 1 || strong) add(s, 'chyba', wh(s) + `disonance ${k > 1 ? 'na těžké době ' : ''}(${v.txt})`);
      else { const a = prev ? dia(cp[s]) - dia(prev) : 9, b = nx ? dia(nx) - dia(cp[s]) : 9; const pass = Math.abs(a) === 1 && a === b, neigh = k > 2 && Math.abs(a) === 1 && a === -b; if (!pass && !neigh) add(s, 'chyba', wh(s) + `disonance (${v.txt}) smí být jen průchod${k > 2 ? ' nebo střídavý tón' : ''}`); }
    }
    // melodie
    for (let s = first + 1; s < S; s++) {
      const a = cp[s - 1], b = cp[s]; const iv = mel(a, b);
      if (iv.num === 1 && T.eq(a, b)) { if (!(syn && s % k === 0)) add(s, k === 1 ? 'varování' : 'chyba', wh(s) + 'opakovaný tón'); }
      else if (!melOK(a, b)) add(s, 'chyba', wh(s) + (iv.num === 7 ? 'skok o septimu' : iv.num === 6 ? 'skok o sextu (dovolena jen malá nahoru)' : iv.q === 'zv' || iv.q === 'zm' ? `skok ${iv.name}` : 'skok větší než oktáva'));
      if (s >= first + 2) { const x = dia(cp[s - 1]) - dia(cp[s - 2]), y = dia(b) - dia(a); if (Math.abs(x) >= 3 && Math.abs(y) >= 2 && Math.sign(x) === Math.sign(y)) add(s, 'varování', wh(s) + 'dva skoky za sebou stejným směrem'); }
    }
    // paralely a přímý pohyb
    for (let s = first + 1; s < S; s++) {
      const a = V[s - 1], b = V[s]; const mv1 = Math.sign(mi(cp[s]) - mi(cp[s - 1])), mv2 = Math.sign(mi(cfAt(s)) - mi(cfAt(s - 1)));
      if (b.perf && a.perf && a.n === b.n && mv1 && mv2) add(s, 'chyba', wh(s) + `paralelní ${b.n === 5 ? 'kvinty' : 'oktávy (primy)'}`);
      else if (b.perf && mv1 && mv1 === mv2 && !(s === S - 1)) add(s, k === 1 ? 'chyba' : 'varování', wh(s) + `přímý pohyb do ${b.n === 5 ? 'kvinty' : 'oktávy (primy)'}`);
    }
    if (k > 1 && !syn) for (let s = k; s < S; s += k) { const a = V[s - k], b = V[s]; if (a.perf && b.perf && a.n === b.n && !T.eq(cp[s], cp[s - k])) add(s, 'varování', wh(s) + `${b.n === 5 ? 'kvinty' : 'oktávy'} na sousedních těžkých dobách`); }
    if (k === 1) { let run = 1; for (let s = 1; s < S; s++) { if (!V[s].perf && V[s].n === V[s - 1].n) { run++; if (run === 4) add(s, 'varování', wh(s) + 'víc než tři stejné nedokonalé konsonance za sebou'); } else run = 1; } }
    const hi = Math.max(...cp.filter(Boolean).map(dia)), lo = Math.min(...cp.filter(Boolean).map(dia)); if (hi - lo > 9) add(S - 1, 'varování', 'rozsah kontrapunktu je větší než decima');
    return out;
  }
  /* řešitel: hledání do hloubky s náhodným pořadím */
  function solve(cf, k, above, mode, syn, tries = 60) {
    const N = cf.length, S = (N - 1) * k + 1, first = syn ? 1 : 0; const fin = MODE[mode][1];
    for (let t = 0; t < tries; t++) {
      const cp = Array(S).fill(null); let nodes = 0;
      const cfd = s => dia(cf[Math.min(N - 1, Math.floor(s / k))]);
      const rec = s => {
        if (s === S) { return !check(cp, cf, k, above, mode, syn).some(x => x.sev === 'chyba'); }
        if (++nodes > 350) return false; // raději nový náhodný pokus než dlouhé hledání
        let c = []; const base = cfd(s);
        if (syn && s % k === 0 && s < S - 1 && s > 0) { const p = cp[s - 1]; c = [p, ...shuffle([-1, 1, -2, 2]).map(x => P(dia(p) + x))]; }
        else { for (let d = above ? base : base - 11; d <= (above ? base + 11 : base); d++) c.push(P(d)); const pv = cp[s - 1]; c = shuffle(c); if (pv) c.sort((x, y) => (Math.abs(dia(x) - dia(pv)) + Math.random() * 1.6 + (dia(x) === dia(pv) ? 3 : 0)) - (Math.abs(dia(y) - dia(pv)) + Math.random() * 1.6 + (dia(y) === dia(pv) ? 3 : 0))); }
        if (s === S - 2 && above && mode !== 'fryg') { const l = fin - 1; c = c.map(p => p.step === (l + 7) % 7 ? T.P(p.step, [1, 4, 5].includes(fin) ? 1 : 0, p.oct) : p); }
        for (const p of c) {
          if (mi(p) < (above ? 53 : 40) || mi(p) > (above ? 81 : 67)) continue; const v = above ? vert(p, cf[Math.min(N - 1, Math.floor(s / k))]) : vert(cf[Math.min(N - 1, Math.floor(s / k))], p);
          if (above ? mi(p) < mi(cf[Math.min(N - 1, Math.floor(s / k))]) : mi(p) > mi(cf[Math.min(N - 1, Math.floor(s / k))])) continue;
          const strong = s % k === 0; if (!v.cons) { if (k === 1 || (!syn && strong) || (syn && !strong)) continue; if (!syn && cp[s - 1] && Math.abs(dia(p) - dia(cp[s - 1])) !== 1) continue; }
          if (v.num === 1 && s !== first && s !== S - 1) continue; if (cp[s - 1] && !T.eq(cp[s - 1], p) && !melOK(cp[s - 1], p)) continue; if (cp[s - 1] && T.eq(cp[s - 1], p) && !(syn && strong)) continue;
          if (s === first && !(v.perf && (above || v.n === 1))) continue; if (s === S - 1 && !(v.n === 1 && v.q === 'č' && Math.abs(dia(p) - dia(cp[s - 1])) === 1)) continue;
          if (s === S - 2 && S > 2 && Math.abs(dia(p) - fin) % 7 !== 1 && Math.abs(dia(p) - fin) % 7 !== 6) continue;
          cp[s] = p; if (s > first) { const a = check2(cp, cf, k, above, s); if (a) { cp[s] = null; continue; } }
          if (rec(s + 1)) return true; cp[s] = null;
        }
        return false;
      };
      if (rec(first)) return cp;
    }
    return null;
  }
  /* rychlá kontrola paralel a přímého pohybu pro řešitel */
  function check2(cp, cf, k, above, s) { const at = x => cf[Math.min(cf.length - 1, Math.floor(x / k))]; const vv = x => above ? vert(cp[x], at(x)) : vert(at(x), cp[x]); const a = vv(s - 1), b = vv(s); if (!b.perf) return false; if (k > 1 && s % k === 0 && cp[s - k]) { const z = vv(s - k); if (z.perf && z.n === b.n && !T.eq(cp[s], cp[s - k])) return true; } const m1 = Math.sign(mi(cp[s]) - mi(cp[s - 1])), m2 = Math.sign(mi(at(s)) - mi(at(s - 1))); if (a.perf && a.n === b.n && m1 && m2) return true; return m1 && m1 === m2 && s !== (cf.length - 1) * k; }

  /* ---------- kreslení a editor ---------- */
  const NAME = k => ({ 1: 'w', 2: 'h', 3: 'h', 4: 'q' }[k]);
  function draw(cp, cf, k, above, o = {}) {
    const S = (cf.length - 1) * k + 1; const items = [];
    for (let s = 0; s < S; s++) {
      const ps = []; const p = cp[s], st = above ? 0 : 1; const last = s === S - 1;
      if (p) ps.push({ ...p, st, hd: last ? 'w' : NAME(k), color: o.colors && o.colors[s] });
      if (s % k === 0) ps.push({ ...cf[s / k], st: above ? 1 : 0, hd: 'w', color: o.cfColor || 'var(--mut)' });
      const lab = o.ints && p ? String(T.interval(...(above ? [cf[Math.min(cf.length - 1, Math.floor(s / k))], p] : [p, cf[Math.min(cf.length - 1, Math.floor(s / k))]])).num) : undefined;
      items.push({ t: 'n', d: last ? 'w' : NAME(k), ps, lab: lab ?? (o.ints ? ' ' : undefined), tie: !!(o.syn && p && cp[s + 1] && s % k === k - 1 && T.eq(p, cp[s + 1])) });
      if ((s + 1) % k === 0 || last) items.push({ t: 'b', s: last ? '|.' : '|' });
    }
    const low = Math.max(...cf.map(mi)) < 62 || !above; const staves = above ? [{ clef: 'g' }, { clef: low ? 'f' : 'g' }] : [{ clef: 'g' }, { clef: 'f' }];
    const svg = Staff.draw({ staves, brace: false, key: 0, indep: false, items, spacing: k === 1 ? 4.6 : k === 4 ? 2.9 : 3.4, fit: true, scale: 1.35, minWidth: 380, interactive: o.interactive });
    svg._slot = []; let si = 0; items.forEach((it, i) => { if (it.t === 'n') svg._slot[si++] = svg._xs[i]; }); return svg;
  }
  function play(cp, cf, k, syn) { Snd.stopAll(); const bar = k === 1 ? 1.1 : 1.8, u = bar / k; cf.forEach((p, i) => Snd.note(mi(p), 0.1 + i * bar, bar * 0.97, 0.5)); for (let s = 0; s < cp.length; s++) { if (!cp[s]) continue; if (syn && s > 0 && s % k === 0 && cp[s - 1] && T.eq(cp[s - 1], cp[s])) continue; let len = s === cp.length - 1 ? bar : u; if (syn && cp[s + 1] && s % k === k - 1 && T.eq(cp[s], cp[s + 1])) len += u; Snd.note(mi(cp[s]), 0.1 + s * u, len * 0.95, 0.75); } }
  let focus = null;
  function editor(host, t) {
    const { cf, k, above, mode, syn } = t; const S = (cf.length - 1) * k + 1, first = syn ? 1 : 0; const cp = Array(S).fill(null); let cur = first, acc = null, colors = null, done = false, ints = true;
    const sw = h('div', { class: 'qstaff satb' }), msg = h('div', { class: 'satberr', 'aria-live': 'polite' }), aRow = h('div', { class: 'altrow' });
    const ACC = [[null, 'bez posuvky'], [-1, '♭'], [1, '♯']]; const ab = ACC.map(([a, l]) => h('button', { class: 'chip', type: 'button', onclick: () => { acc = a; if (a != null && last != null && cp[last]) { cp[last] = { ...cp[last], alt: a }; acc = null; } render(); } }, l)); let last = null;
    aRow.append(h('span', { class: 'hint' }, 'Posuvka poslední noty: '), ...ab);
    const put = p => { if (done) return; cp[cur] = p; last = cur; colors = null; msg.innerHTML = ''; Snd.note(mi(p), 0, 0.5); if (syn && cur % k === k - 1 && cur + 1 < S - 1 && !cp[cur + 1]) cp[cur + 1] = { ...p }; let n = cur + 1; while (n < S && cp[n]) n++; if (n < S) cur = n; render(); };
    function render() {
      const sl = sw.scrollLeft; sw.innerHTML = ''; const svg = draw(cp, cf, k, above, { colors, ints, syn, interactive: done ? null : { hint: true, staff: above ? 0 : 1, alt: () => acc ?? 0, onClick: (p, si, L) => { let b = first, bd = 1e9; svg._slot.forEach((x, i) => { if (i >= first && Math.abs(x - L.x) < bd) { bd = Math.abs(x - L.x); b = i; } }); cur = b; acc = null; put(p); } } });
      const NS = 'http://www.w3.org/2000/svg'; if (!done && svg._slot[cur] != null) { const r = document.createElementNS(NS, 'rect'); r.setAttribute('x', svg._slot[cur] - 13); r.setAttribute('width', 26); r.setAttribute('y', 0); r.setAttribute('height', svg.viewBox.baseVal.height); r.setAttribute('class', 'colhl'); svg.insertBefore(r, svg.firstChild); }
      sw.append(svg); sw.scrollLeft = sl; const kx = svg.getBoundingClientRect().width / svg._W, x = (svg._slot[cur] || 0) * kx; if (sw.clientWidth && (x < sw.scrollLeft + 30 || x > sw.scrollLeft + sw.clientWidth - 40)) sw.scrollLeft = Math.max(0, x - sw.clientWidth / 2); ab.forEach((b, i) => b.classList.toggle('on', ACC[i][0] === acc));
    }
    const nud = d => { if (done || last == null || !cp[last]) return; const old = cp[last]; cp[last] = P(dia(old) + d); if (syn && last % k === k - 1 && cp[last + 1] && T.eq(cp[last + 1], old)) cp[last + 1] = { ...cp[last] }; colors = null; Snd.note(mi(cp[last]), 0, 0.4); render(); };
    const B = (l, f, al) => h('button', { class: 'btn ghost sm', type: 'button', 'aria-label': al || l, onclick: f }, l);
    const evalu = () => { const r = check(cp, cf, k, above, mode, syn); colors = cp.map(() => null); r.forEach(x => { if (colors[x.s] !== 'var(--bad)') colors[x.s] = x.sev === 'chyba' ? 'var(--bad)' : 'var(--warn)'; }); const E = r.filter(x => x.sev === 'chyba'), W = r.filter(x => x.sev !== 'chyba'); msg.innerHTML = ''; if (!E.length) { msg.append(h('div', { class: 'okmsg' }, W.length ? `Bez chyb ✓ (${W.length} upozornění)` : 'Bez chyb ✓ Výborně.')); if (t.onDone) done = true; } render(); if (r.length) msg.append(h('ul', {}, ...[...E, ...W].slice(0, 14).map(x => h('li', { class: x.sev === 'chyba' ? 'e' : 'w' }, x.msg)))); if (!E.length && t.onDone) t.onDone(true); };
    const off = Bus.on('on', ({ m, src }) => { if (done || focus !== host || !host.isConnected || src === 'click') return; const c = []; for (let d = 14; d < 49; d++) for (const a of [0, 1, -1]) { const p = P(d, a); if (mi(p) === m) c.push(p); } c.sort((x, y) => Math.abs(x.alt) - Math.abs(y.alt) || y.alt - x.alt); if (c[0]) put(c[0]); });
    focus = host; host.addEventListener('pointerdown', () => { focus = host; });
    host.append(h('p', { class: 'hint' }, `Klikněte do ${above ? 'horní' : 'spodní'} osnovy${syn ? '; začíná se půlovou pomlkou, nota na lehké době se sama přiváže přes taktovou čáru (kliknutím na těžkou dobu ji změníte)' : ''}. Čísla pod osnovou jsou intervaly k cantu firmu.`), aRow, sw, h('div', { class: 'row2' }, h('button', { class: 'btn primary', type: 'button', onclick: evalu }, 'Zkontrolovat'), B('▲', () => nud(1), 'poslední notu výš'), B('▼', () => nud(-1), 'poslední notu níž'), B('▶ Přehrát', () => play(cp, cf, k, syn)), B('⌫ Smazat poslední', () => { if (done || last == null) return; cp[last] = null; cur = last; last = null; colors = null; render(); }), B('Vymazat vše', () => { if (done) return; cp.fill(null); cur = first; last = null; colors = null; msg.innerHTML = ''; render(); })), msg);
    render(); return { destroy: off, cp };
  }
  function task(k, o, syn) {
    const t0 = performance.now();
    for (let i = 0; i < 200 && performance.now() - t0 < 400; i++) { const mode = o.mode === 'mixr' ? pick(Object.keys(MODE)) : o.mode; const above = o.pos === 'a' || (o.pos === 'r' && Math.random() < 0.5); const cf = cantus(mode, above, o.n || 8); const sol = solve(cf, k, above, mode, syn, 2); if (sol) return { cf, k, above, mode, syn, sol }; }
    return null;
  }
  const OPT = [{ key: 'mode', label: 'Modus', values: [['dor', 'dórský'], ['aiol', 'aiolský'], ['ion', 'jónský'], ['mix', 'mixolydický'], ['fryg', 'frygický'], ['mixr', 'náhodně']] }, { key: 'pos', label: 'Kontrapunkt', values: [['a', 'nad CF'], ['b', 'pod CF']] }, { key: 'n', label: 'Délka CF', values: [[6, '6'], [8, '8'], [10, '10']], def: 6 }];
  function quiz(id, title, k, syn, desc) {
    return { id, title, desc, options: OPT, gen: o => { let t = task(k, o, syn); for (let i = 0; i < 4 && !t; i++) t = task(k, { ...o, n: i ? 6 : 8 }, syn); while (!t) t = task(k, { ...o, n: 6, mode: 'dor', pos: 'a' }, syn); const q = { html: `Modus <b>${MODE[t.mode][0]}</b>, kontrapunkt <b>${t.above ? 'nad' : 'pod'}</b> cantem firmem (šedě).`, explain: 'sazba je bez chyb', node: PlayBtn('Přehrát cantus firmus', () => play([], t.cf, 1)), solutionPlay: () => play(t.sol, t.cf, k, syn), after: fb => { const w = h('div', { class: 'qstaff' }); w.append(draw(t.sol, t.cf, k, t.above, { ints: true, syn })); fb.append(h('div', { class: 'hint' }, 'Jedno z možných řešení:'), w); }, custom: (host, fin, oc) => { const e = editor(host, { ...t, onDone: ok => fin(ok) }); oc(e.destroy); q._t = t; } }; return q; } };
  }
  function demo(k, syn, mode, above, cap) { const box = h('div', {}); let t = null; const gen = () => { t = task(k, { mode, pos: above ? 'a' : 'b', n: 8 }, syn) || task(k, { mode, pos: above ? 'a' : 'b', n: 6 }, syn); box.innerHTML = ''; if (t) { const w = h('div', { class: 'qstaff' }); w.append(draw(t.sol, t.cf, k, above, { ints: true, syn })); box.append(w); } }; gen(); return Fig(h('div', {}, box, h('div', { class: 'row2' }, PlayBtn('Přehrát', () => t && play(t.sol, t.cf, k, syn)), h('button', { class: 'btn sm ghost', onclick: () => { Snd.stopAll(); gen(); } }, 'Jiný příklad'))), cap); }
  return { MODE, cantus, cfIssues, vert, check, solve, draw, play, editor, quiz, demo, task, melOK, P };
})();

/* ============ VI.1 Základy a cantus firmus ============ */
Chapters.push({
  id: 'k-cf', part: 6, n: 1, title: 'Vokální kontrapunkt a cantus firmus', short: 'pojmy, modalita, pravidla melodie', lead: 'Kontrapunkt je umění spojit samostatné melodie. Učí se nejdřív na vokální polyfonii 16. století.',
  quizzes: ['k-int', 'k-cf-chyba', 'k-pojmy'],
  render(b) {
    b.append(Sec('pojmy', 'Základní pojmy', h('ul', {}, h('li', { html: '<b>kontrapunkt</b> (punctus contra punctum, nota proti notě): samostatné vedení hlasů,' }), h('li', { html: '<b>cantus firmus (CF)</b>: daná melodie v dlouhých hodnotách, k níž se tvoří další hlas,' }), h('li', { html: '<b>vokální kontrapunkt</b>: modální, klenutá zpěvná melodie, převaha kroků, přísně ošetřená disonance (Palestrina, Lasso),' }), h('li', { html: '<b>instrumentální kontrapunkt</b>: tonální, latentní harmonie, motivická práce, generálbas (Bach).' })),
      Tbl(['Svislé intervaly', 'Hodnocení'], [['prima, kvinta, oktáva (čisté)', 'dokonalá konsonance'], ['tercie, sexta (velké, malé)', 'nedokonalá konsonance'], ['sekunda, septima, <b>kvarta k basu</b>, zvětšené a zmenšené', 'disonance']])));
    const w = (() => { let m = 'dor', cf = null; const box = h('div', {}); const gen = () => { cf = CP.cantus(m, false, 10); box.innerHTML = ''; const s = h('div', { class: 'qstaff' }); s.append(Staff.draw({ staves: [{ clef: 'g' }], items: cf.map(p => ({ t: 'n', d: 'w', ps: [p] })), fit: true, minWidth: 420, scale: 1.4 })); box.append(s); }; gen(); return Wid('Generátor cantu firmu', h('div', { class: 'wctl' }, h('label', {}, 'Modus', h('select', { onchange: e => { m = e.target.value; gen(); } }, ...Object.entries(CP.MODE).map(([k, v]) => h('option', { value: k }, v[0])))), h('button', { class: 'btn sm', onclick: () => { Snd.stopAll(); gen(); } }, 'Nový'), PlayBtn('Přehrát', () => CP.play([], cf, 1))), box); })();
    b.append(Sec('cf', 'Pravidla cantu firmu', h('ul', {}, h('li', {}, 'začíná a končí finálou modu, do závěru jde krokem shora,'), h('li', {}, 'převažují kroky, skoky jsou 3, 4, 5, 8 a malá sexta nahoru; po velkém skoku protisměr,'), h('li', {}, 'nejsou zvětšené a zmenšené intervaly ani septimy,'), h('li', {}, 'jeden melodický vrchol, rozsah nejvýš decima, bez opakovaných tónů.')), w));
    b.append(Sec('cviceni', 'Cvičení',
      Ex({ id: 'k-int', title: 'Konsonance, nebo disonance?', gen: () => { const lo = CP.P(21 + rnd(6)), d = rnd(12) + 1; const hi = CP.P(T.dia(lo) + d); const v = CP.vert(hi, lo); const a = v.perf ? 'dokonalá konsonance' : v.cons ? 'nedokonalá konsonance' : 'disonance'; return { html: 'Svislý interval dvou hlasů je v kontrapunktu…', staff: { staves: [{ clef: 'g' }, { clef: 'f' }], items: [{ t: 'n', d: 'w', ps: [{ ...hi, st: T.midi(hi) >= 60 ? 0 : 1 }, { ...lo, st: T.midi(lo) >= 60 ? 0 : 1 }] }], minWidth: 180 }, choices: ['dokonalá konsonance', 'nedokonalá konsonance', 'disonance'], answer: a, solutionPlay: () => Snd.chord([T.midi(lo), T.midi(hi)]), explain: v.txt }; } }),
      Ex({ id: 'k-cf-chyba', title: 'Co je v cantu firmu špatně?', gen: () => { for (let z = 0; z < 400; z++) { const m = pick(['dor', 'aiol', 'ion', 'mix']); const cf = CP.cantus(m, false, 8); const good = Math.random() < 0.2; if (!good) { const i = 1 + rnd(6); cf[i] = CP.P(T.dia(cf[i]) + pick([-5, -4, -3, 3, 4, 5, 6, -1, 1])); } const is = CP.cfIssues(cf, CP.MODE[m][1]); if (good ? is.length : is.length !== 1) continue; const L = ['bez chyby', 'opakovaný tón', 'skok o septimu', 'nedovolený skok o sextu', 'vrchol zazní víckrát', 'dva skoky za sebou stejným směrem', 'velký skok není vyrovnaný protisměrem', 'rozsah větší než decima', 'krajní tóny tvoří tritón', 'do závěru nejde krokem shora (clausula)']; const a = good ? 'bez chyby' : is[0]; return { html: `Modus <b>${CP.MODE[m][0]}</b>. Která zásada je porušená?`, staff: { staves: [{ clef: 'g' }], items: cf.map(p => ({ t: 'n', d: 'w', ps: [p] })), fit: true, minWidth: 420 }, choices: makeChoices(a, L, 5), answer: a, solutionPlay: () => CP.play([], cf, 1), explain: a }; } } }),
      Ex(JX.terms('k-pojmy', 'Pojmy', [['cantus firmus', 'daná melodie, k níž se tvoří kontrapunkt'], ['subsemitonium modi', 'zvýšený citlivý tón v závěru'], ['finála', 'závěrečný tón modu'], ['clausula', 'závěrový melodický obrat'], ['tempus perfectum', 'trojdobé dělení (menzurální hudba)'], ['proposta', 'první, napodobovaný hlas imitace'], ['risposta', 'odpověď, napodobující hlas'], ['latentní harmonie', 'harmonie vyplývající z jediné melodie']]))));
  }
});
/* ============ VI.2 Nota proti notě ============ */
/* najděte chybu ve dvojhlase 1 : 1 */
const K_CHYBA = { id: 'k-chyba', title: 'Najděte chybu ve dvojhlase', desc: 'Nota proti notě. Která chyba se vyskytuje?', gen: () => { const key = m => /paraleln/.test(m) ? m.replace(/.*(paralelní \S+).*/, '$1') : /přímý/.test(m) ? 'přímý pohyb do dokonalé konsonance' : /disonance/.test(m) ? 'disonance' : /křížení/.test(m) ? 'křížení hlasů' : /skok/.test(m) ? 'nedovolený skok' : /závěr/.test(m) ? 'nesprávný závěr' : null; for (let z = 0; z < 300; z++) { const t = CP.task(1, { mode: pick(['dor', 'ion', 'aiol']), pos: 'a', n: 6 }); if (!t) continue; const cp = t.sol.slice(); const good = Math.random() < 0.2; if (!good) { const i = 1 + rnd(4); cp[i] = CP.P(T.dia(cp[i]) + pick([-4, -3, -2, -1, 1, 2, 3, 4])); } const E = CP.check(cp, t.cf, 1, true, t.mode).filter(x => x.sev === 'chyba'); const ks = [...new Set(E.map(x => key(x.msg)))]; if (good ? E.length : ks.length !== 1 || !ks[0]) continue; const a = good ? 'bez chyby' : ks[0]; return { html: 'Která chyba se vyskytuje?', node: (() => { const w = h('div', { class: 'qstaff' }); w.append(CP.draw(cp, t.cf, 1, true, { cfColor: null })); return w; })(), choices: ['bez chyby', 'paralelní kvinty', 'paralelní oktávy', 'přímý pohyb do dokonalé konsonance', 'disonance', 'nedovolený skok', 'křížení hlasů'].includes(a) ? ['bez chyby', 'paralelní kvinty', 'paralelní oktávy', 'přímý pohyb do dokonalé konsonance', 'disonance', 'nedovolený skok', 'křížení hlasů'] : ['bez chyby', a, 'disonance', 'paralelní kvinty'], answer: a, solutionPlay: () => CP.play(cp, t.cf, 1), explain: E.length ? E.map(x => x.msg).join('; ') : 'dvojhlas je správně' }; } return null; } };
Chapters.push({
  id: 'k-11', part: 6, n: 2, title: 'Dvojhlas nota proti notě (1 : 1)', short: 'stejný kontrapunkt', lead: 'Každé notě cantu firmu odpovídá jedna nota kontrapunktu. Jen konsonance.',
  quizzes: ['k-q11', 'k-chyba'],
  render(b) {
    b.append(Sec('pravidla', 'Pravidla', Tbl(['Pravidlo', 'Hodnocení'], [['jen konsonance; začátek 1, 5, 8 (pod CF jen 1, 8), závěr 1 nebo 8 krokem', '<span class="e">chyba</span>'], ['paralelní kvinty, oktávy, primy', '<span class="e">chyba</span>'], ['přímý pohyb do dokonalé konsonance', '<span class="e">chyba</span>'], ['křížení hlasů, nezpěvné skoky', '<span class="e">chyba</span>'], ['víc než tři stejné tercie (sexty) za sebou, prima uprostřed, velká vzdálenost, dva skoky jedním směrem', '<span class="w">upozornění</span>'], ['závěr nad CF: velká sexta → oktáva; pod CF: tercie → prima (decima → oktáva)', '<span class="w">upozornění</span>']]), P_('Nejlepší je <b>protipohyb</b>. Dokonalé konsonance střídejte s nedokonalými. Zvýšený VII. stupeň (kromě frygického) pište v závěru jako posuvku.'), h('div', { class: 'rgrid' }, CP.demo(1, false, 'dor', true, 'dórský, kontrapunkt nad CF'), CP.demo(1, false, 'ion', false, 'jónský, kontrapunkt pod CF'))));
    b.append(Sec('cviceni', 'Cvičení', Ex(CP.quiz('k-q11', 'Napište kontrapunkt 1 : 1', 1)), Ex(K_CHYBA)));
  }
});
/* ============ VI.3 Nestejný kontrapunkt ============ */
Chapters.push({
  id: 'k-21', part: 6, n: 3, title: 'Nestejný kontrapunkt (2 : 1, 3 : 1, 4 : 1)', short: 'průchodné a střídavé disonance', lead: 'Na jednu notu cantu firmu připadají dvě, tři nebo čtyři noty. Na lehké době se objevuje disonance.',
  quizzes: ['k-q21', 'k-q31', 'k-q41'],
  render(b) {
    b.append(Sec('pravidla', 'Pravidla', h('ul', {}, h('li', { html: '<b>těžká doba</b> (první nota taktu) je vždy konsonance,' }), h('li', { html: '<b>2 : 1</b>: disonance na lehké době jen jako <b>průchod</b> (krokem přijde a stejným směrem odejde),' }), h('li', { html: '<b>3 : 1 a 4 : 1</b>: disonance jako průchod nebo <b>střídavý tón</b>,' }), h('li', { html: 'tóny se neopakují, kvinty a oktávy na sousedních těžkých dobách kontrola označí jako upozornění,' }), h('li', { html: 'poslední takt je celá nota. Poměr <b>6 : 1</b> funguje stejně (dvě trojice); v editoru zatím není.' })), h('div', { class: 'rgrid' }, CP.demo(2, false, 'dor', true, '2 : 1'), CP.demo(4, false, 'ion', true, '4 : 1'))));
    b.append(Sec('cviceni', 'Cvičení', Ex(CP.quiz('k-q21', 'Napište kontrapunkt 2 : 1', 2)), Ex(CP.quiz('k-q31', 'Napište kontrapunkt 3 : 1', 3, false, 'Tři půlové noty na jednu notu cantu firmu.')), Ex(CP.quiz('k-q41', 'Napište kontrapunkt 4 : 1', 4))));
  }
});
/* ============ VI.4 Synkopický ============ */
Chapters.push({
  id: 'k-syn', part: 6, n: 4, title: 'Synkopický, smíšený a volný kontrapunkt', short: 'ligatury a průtahy', lead: 'Nota na lehké době se váže přes taktovou čáru. Na těžké době tak vzniká připravená disonance – průtah.',
  quizzes: ['k-qsyn', 'k-prutah'],
  render(b) {
    b.append(Sec('pravidla', 'Pravidla synkopického kontrapunktu', h('ol', {}, h('li', { html: '<b>příprava</b>: nota na lehké době je konsonance,' }), h('li', { html: '<b>průtah</b>: zůstane ležet na těžkou dobu, kde smí být disonancí,' }), h('li', { html: '<b>rozvod</b>: krokem dolů do konsonance.' })), P_('Nad cantem firmem jsou typické průtahy <b>4–3</b> a <b>7–6</b>, pod ním <b>2–3</b>. Je-li těžká doba konsonantní, může hlas pokračovat volně.'), CP.demo(2, true, 'dor', true, 'Synkopický kontrapunkt, obloučky jsou ligatury'), P_('<b>Smíšený (květnatý, floridus)</b> kontrapunkt střídá všechny druhy. <b>Volný</b> kontrapunkt spojuje dvě samostatné rytmizované melodie bez cantu firmu.')));
    b.append(Sec('cviceni', 'Cvičení', Ex(CP.quiz('k-qsyn', 'Napište synkopický kontrapunkt', 2, true)), Ex(JX.qa('k-prutah', 'Průtahy – otázky', [['Kam se rozvádí průtahová disonance?', 'krokem dolů', ['krokem nahoru', 'skokem o tercii', 'zůstane ležet']], ['Čím musí být nota, která průtah připravuje?', 'konsonancí', ['disonancí', 'pomlkou', 'finálou']], ['Na které době zní průtahová disonance?', 'na těžké', ['na lehké', 'na předtaktí', 'nezáleží']], ['Typické průtahy nad cantem firmem?', '4–3 a 7–6', ['2–3 a 5–4', '6–7 a 3–4', '5–6 a 8–9']], ['Typický průtah pod cantem firmem?', '2–3', ['7–6', '4–5', '6–7']], ['Který kontrapunkt střídá všechny druhy?', 'smíšený (floridus)', ['synkopický', 'stejný', 'převratný']]]))));
  }
});
/* ============ VI.5 Převratný kontrapunkt a imitace ============ */
const IMIT = { kvinta: ['v horní kvintě', m => m.map(p => CP.P(T.dia(p) + 4))], kvarta: ['ve spodní kvartě', m => m.map(p => CP.P(T.dia(p) - 3))], oktava: ['ve spodní oktávě', m => m.map(p => CP.P(T.dia(p) - 7))], inv: ['v protipohybu (inverze) od téhož tónu', m => m.map(p => CP.P(2 * T.dia(m[0]) - T.dia(p)))], rak: ['račím pohybem', m => m.slice().reverse()] };
Chapters.push({
  id: 'k-imitace', part: 6, n: 5, title: 'Převratný kontrapunkt, imitace, kánon', short: 'dvojitý kontrapunkt, proposta a risposta', lead: 'Hlasy si vyměňují místo a napodobují se.',
  quizzes: ['k-prevrat', 'k-imit-pis', 'k-imit'],
  render(b) {
    b.append(Sec('prevrat', 'Převratný (dvojitý) kontrapunkt', P_('Dvojhlas je převratný, když lze spodní hlas přenést nad horní. Nejčastější je převrat <b>v oktávě</b>: součet intervalů je 9, takže <b>kvinta se změní v kvartu</b> (disonanci) a musí se s ní zacházet opatrně.'), Tbl(['Před převratem', '1', '2', '3', '4', '5', '6', '7', '8'], [['v oktávě', 8, 7, 6, 5, 4, 3, 2, 1], ['v decimě', 10, 9, 8, 7, 6, 5, 4, 3], ['v duodecimě', 12, 11, 10, 9, 8, 7, 6, 5]]), P_('V <b>decimě</b> nesmí být paralelní tercie a sexty (vznikly by oktávy a kvinty). V <b>duodecimě</b> se sexta mění v septimu.')));
    b.append(Sec('imitace', 'Imitace', Tbl(['Druh', 'Popis'], [['přísná / volná', 'zachovává intervaly přesně / obměňuje je'], ['reálná / tonální', 'přesná transpozice / upravená, aby zůstala v tónině'], ['přímá / v protipohybu', 'stejný směr / zrcadlově'], ['račí', 'od konce'], ['augmentační / diminuční', 'delší / kratší hodnoty'], ['kánon', 'nepřetržitá přísná imitace celého hlasu; nekonečný (cirkulární), záhadný, račí, zrcadlový']]), P_('První hlas je <b>proposta</b> (dux), odpověď <b>risposta</b> (comes). Vzdálenost nástupu se udává časem, výška intervalem. Kánon si poslechněte v <a href="#/f-polyfonie">Dílu III</a> (Bratře Kubo).')));
    const mk = () => { const cf = CP.cantus(pick(['ion', 'dor', 'aiol']), false, 6 + rnd(3)); return cf; };
    b.append(Sec('cviceni', 'Cvičení',
      Ex({ id: 'k-prevrat', title: 'Převrat intervalu', options: [{ key: 'i', label: 'Převrat', values: [[9, 'v oktávě'], [11, 'v decimě'], [13, 'v duodecimě']] }], gen: o => { const N = ['', 'prima', 'sekunda', 'tercie', 'kvarta', 'kvinta', 'sexta', 'septima', 'oktáva', 'nona', 'decima', 'undecima', 'duodecima']; const a = 1 + rnd(o.i - 5 > 8 ? 8 : 8), r = o.i - a; return { html: `Co vznikne převratem <b>${{ 9: 'v oktávě', 11: 'v decimě', 13: 'v duodecimě' }[o.i]}</b> z intervalu <b>${N[a]}</b>?`, choices: makeChoices(N[r], N.slice(1, o.i), 4), answer: N[r], explain: `${a} + ${r} = ${o.i}` }; } }),
      Ex({ id: 'k-imit-pis', title: 'Napište imitaci', desc: 'Zapište rispostu v celých notách.', options: [{ key: 'd', label: 'Druh', values: [...Object.keys(IMIT).map(k => [k, IMIT[k][0]]), ['r', 'náhodně']] }], gen: o => { const k = o.d === 'r' ? pick(Object.keys(IMIT)) : o.d; const m = mk(), r = IMIT[k][1](m); const x = { m: D5.met('4/4'), key: 0, kind: 'dur', clef: T.midi(r[0]) < 57 ? 'f' : 'g', bars: r.length, ev: r.map(p => ({ u: 192, r: false, p })) }; const q = { html: `Napište rispostu <b>${IMIT[k][0]}</b> (diatonicky, bez posuvek).`, explain: '', node: (() => { const w = h('div', { class: 'qstaff' }); w.append(Staff.draw({ staves: [{ clef: 'g' }], items: m.map(p => ({ t: 'n', d: 'w', ps: [p] })), fit: true, minWidth: 380, scale: 1.3 })); return h('div', {}, w, PlayBtn('proposta', () => CP.play([], m, 1))); })(), solutionPlay: () => CP.play([], r, 1), after: fb => fb.append(D5.draw(x, { per: 4 })), custom: (host, fin, oc) => { const e = D5.editor(host, x, { unit: 192, bpm: 120, onDone: ok => { q.explain = 'imitace je správně'; fin(ok); } }); oc(e.destroy); } }; return q; } }),
      Ex(JX.terms('k-imit', 'Pojmy', [['proposta', 'hlas, který téma uvádí'], ['risposta', 'hlas, který odpovídá imitací'], ['reálná imitace', 'přesná transpozice'], ['tonální imitace', 'upravená tak, aby zůstala v tónině'], ['augmentační imitace', 'v delších hodnotách'], ['diminuční imitace', 'v kratších hodnotách'], ['račí imitace', 'od konce k začátku'], ['nekonečný kánon', 'konec navazuje na začátek'], ['dvojitý kontrapunkt', 'hlasy lze prohodit']]))));
  }
});
/* ============ VI.6 Instrumentální kontrapunkt, fuga ============ */
Chapters.push({
  id: 'k-fuga', part: 6, n: 6, title: 'Instrumentální kontrapunkt a fuga', short: 'invence, fuga, passacaglia, triová sonáta', lead: 'Barokní kontrapunkt vychází z tonality, generálbasu a motivické práce.',
  quizzes: ['k-fuga-p', 'k-fuga-q', 'k-odpoved'],
  render(b) {
    b.append(Sec('principy', 'Principy', h('ul', {}, h('li', { html: '<b>tonalita</b> a latentní funkční harmonie,' }), h('li', { html: '<b>komplementární rytmus</b>: hlasy se rytmicky doplňují,' }), h('li', { html: '<b>generálbas</b> jako harmonická opora (viz <a href="#/h-generalbas">Díl II, kapitola 10</a>),' }), h('li', { html: 'motivická práce: imitace, sekvence, inverze, augmentace, stretta.' }))));
    b.append(Sec('formy', 'Formy', Tbl(['Forma', 'Charakteristika'], [['dvouhlasá invence', 'krátký motiv imitovaný v obou hlasech, modulace, návrat; Bach, 15 invencí'], ['triová sonáta', 'dva melodické hlasy a continuo'], ['concerto grosso', 'střídání sólové skupiny (concertino) a orchestru (ripieno)'], ['passacaglia, ciacona', 'variace nad ostinátním basem nebo harmonickým sledem'], ['preludium, toccata, fantazie', 'volnější úvodní formy'], ['chorální předehra', 'zpracování chorálu'], ['moteto, madrigal', 'vrcholné formy vokální polyfonie']])));
    b.append(Sec('fuga', 'Fuga', Tbl(['Pojem', 'Význam'], [['téma (subjekt), dux', 'téma v hlavní tónině'], ['comes (odpověď)', 'téma v dominantě, reálná nebo <b>tonální</b> (kvinta na začátku tématu se zamění za kvartu)'], ['kontrasubjekt', 'stálá protivěta, obvykle v převratném kontrapunktu'], ['expozice', 'téma postupně ve všech hlasech'], ['mezivěta (divertimento)', 'úsek bez celého tématu, moduluje'], ['reperkuse', 'další nástupy tématu po expozici; pořadí nástupů hlasů'], ['stretta (těsna)', 'nástupy tématu se překrývají'], ['prodleva', 'držený tón, obvykle dominantní nebo tónický před závěrem'], ['subdominantní vybočení', 'typické před koncem fugy']]), Tbl(['Druh', 'Popis'], [['dvojitá, vícenásobná', 'dvě a více témat'], ['fugetta', 'malá fuga'], ['fugato', 'fugový úsek v jiné formě'], ['zrcadlová', 'celá sazba jde převrátit'], ['vokální, chorální, instrumentální', 'podle obsazení a tématu']]), P_('Schéma expozice je v <a href="#/f-polyfonie">Dílu III, kapitole 7</a>.'), F3.listen([['Bach', 'Fuga C dur BWV 846', 'maturitní ukázka: 1. díl Temperovaného klavíru, bohatá na těsny'], ['Palestrina', 'Missa Papae Marcelli Agnus Dei', 'maturitní ukázka vokálního kontrapunktu'], ['Bach', 'Passacaglia a fuga c moll BWV 582', ''], ['Bach', 'Dvouhlasé invence', '']])));
    b.append(Sec('cviceni', 'Cvičení', Ex(JX.terms('k-fuga-p', 'Pojmy fugy', [['dux', 'téma v hlavní tónině'], ['comes', 'odpověď v dominantě'], ['kontrasubjekt', 'stálá protivěta k tématu'], ['mezivěta', 'úsek bez celého tématu'], ['stretta', 'překrývající se nástupy tématu'], ['reperkuse', 'další nástupy tématu po expozici'], ['fugato', 'fugový úsek v jiné formě'], ['fugetta', 'malá fuga'], ['concertino', 'sólová skupina v concertu grossu'], ['ripieno', 'orchestr v concertu grossu']])),
      Ex(JX.qa('k-fuga-q', 'Instrumentální kontrapunkt – otázky', [['Kolik hlasů má triová sonáta v melodické složce?', 'dva (a continuo)', ['jeden', 'čtyři', 'tři bez basu']], ['Co je typické pro závěr fugy?', 'subdominantní vybočení a prodleva', ['modulace do paralely bez návratu', 'nové téma', 'kadence sólisty']], ['Čím se liší tonální odpověď od reálné?', 'upravuje intervaly, aby zůstala v tónině', ['je v jiném rytmu', 'je v protipohybu', 'je o oktávu níž']], ['Jak se jmenuje forma s ostinátním basem?', 'passacaglia', ['invence', 'fugetta', 'toccata']], ['V jaké tónině nastupuje comes?', 'v dominantové', ['v subdominantové', 'v paralelní', 've stejné']], ['Kolik preludií a fug má každý díl Temperovaného klavíru?', '24', ['12', '15', '30']]])),
      Ex({ id: 'k-odpoved', title: 'Reálná odpověď', desc: 'Zapište odpověď na téma v horní kvintě (přesná transpozice). Téma je v C dur.', gen: () => { const d = [28, ...Array.from({ length: 4 }, () => 0)]; for (let i = 1; i < 5; i++) d[i] = Math.max(28, Math.min(35, d[i - 1] + pick([1, 2, -1, 3, -2, 1]))); const m = d.map(x => CP.P(x)), r = m.map(p => T.up(p, 'č5')); const x = { m: D5.met('4/4'), key: 1, kind: 'dur', clef: 'g', bars: 5, ev: r.map(p => ({ u: 192, r: false, p })) }; const q = { html: 'Téma (C dur). Zapište reálnou odpověď v G dur.', explain: '', node: (() => { const w = h('div', { class: 'qstaff' }); w.append(Staff.draw({ staves: [{ clef: 'g' }], items: m.map(p => ({ t: 'n', d: 'w', ps: [p] })), fit: true, minWidth: 320, scale: 1.3 })); return h('div', {}, w, PlayBtn('téma', () => CP.play([], m, 1))); })(), solutionPlay: () => CP.play([], r, 1), after: fb => fb.append(D5.draw(x, { per: 5 })), custom: (host, fin, oc) => { const e = D5.editor(host, x, { unit: 192, bpm: 120, onDone: ok => { q.explain = 'odpověď je správně'; fin(ok); } }); oc(e.destroy); } }; return q; } })));
  }
});
