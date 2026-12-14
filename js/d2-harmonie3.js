/* Díl II – Harmonie: kapitoly 10–13 (melodické tóny, generálbas, harmonizace melodie, sekvence a modulace) */
'use strict';
const HX3 = (() => {
  /* ---------- melodické tóny ---------- */
  const MT = { pruchod: 'průchod', stridavy: 'střídavý tón', prutah: 'průtah', anticipace: 'anticipace' };
  const inChord = (p, s) => s.tn.some(t => H.same(t, p));
  const parallel = (X, Y) => { for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) { const a = H.isP(X[i], X[j]); if (a && a === H.isP(Y[i], Y[j]) && !T.eq(X[i], Y[i]) && !T.eq(X[j], Y[j])) return true; } return false; };
  /* najde ve vzorovém řešení místo, kam jde daný melodický tón vložit */
  function melodic(type, o = {}) {
    for (let k = 0; k < 60; k++) {
      const tk = H.task({ level: o.level || 3, n: 5, mode: 'dur', accs: o.accs || [-2, -1, 0, 1, 2] });
      if (!tk) continue;
      const found = [];
      const diat = d => T.fromDia(d, T.keyAlt(tk.K.acc, ((d % 7) + 7) % 7));
      for (let c = 0; c < tk.sol.length - 1; c++) for (let v = 0; v < 3; v++) {
        const X = tk.sol[c][v], Y = tk.sol[c + 1][v], sx = tk.specs[c], sy = tk.specs[c + 1];
        const dd = T.dia(Y) - T.dia(X);
        const add = (tone, at) => {
          const col = tk.sol[at].slice(); col[v] = tone;
          // mezi sousedními hlasy a bez paralel s okolím
          if ((v > 0 && T.midi(tone) >= T.midi(col[v - 1])) || T.midi(tone) <= T.midi(col[v + 1])) return;
          if (at === c ? parallel(col, tk.sol[c + 1]) : parallel(tk.sol[c], col)) return;
          found.push({ c, v, tone, at });
        };
        if (type === 'pruchod' && Math.abs(dd) === 2) { const m = diat(T.dia(X) + dd / 2); if (!inChord(m, sx)) add(m, c); }
        if (type === 'stridavy' && T.eq(X, Y)) for (const s of [1, -1]) { const m = diat(T.dia(X) + s); if (!inChord(m, sx)) add(m, c); }
        if (type === 'prutah' && dd === -1 && !inChord(X, sy) && tk.sol[c + 1].filter((p, i) => i !== v && i < 3 && H.same(p, Y)).length === 0) add(X, c + 1);
        if (type === 'anticipace' && v === 0 && dd !== 0 && Math.abs(dd) <= 2 && !inChord(Y, sx)) add(Y, c);
      }
      if (found.length) return { ...tk, ...pick(found), type };
    }
    return null;
  }
  /* sloupce k vykreslení: prázdné hlavičky = akordy, plná = melodický tón */
  function melCols(m) {
    const out = [];
    m.sol.forEach((v, c) => {
      const col = v.map((p, i) => ({ ...p, st: i < 2 ? 0 : 1 }));
      const mark = { ...m.tone, st: m.v < 2 ? 0 : 1, black: true, color: 'var(--accent)' };
      if (c === m.at && m.type === 'prutah') {
        out.push({ ps: col.map((p, i) => i === m.v ? mark : p), lab: H.label(m.specs[c]) }, { ps: [col[m.v]], lab: '' });
      } else {
        out.push({ ps: col, lab: H.label(m.specs[c]) });
        if (c === m.at) out.push({ ps: [mark], lab: '' });
      }
    });
    return out;
  }
  const melDraw = m => Staff.draw({ staves: [{ clef: 'g' }, { clef: 'f' }], key: m.K.acc, items: melCols(m).map(c => ({ t: 'n', d: 'w', ...c })), spacing: 4.6, fit: true, scale: 1.3 });
  function melPlay(m, cd = 1.3) {
    Snd.stopAll();
    m.sol.forEach((v, c) => v.forEach((p, i) => {
      const t = c * cd, mid = T.midi(p), vel = i === m.v ? 0.75 : 0.45;
      if (i === m.v && c === m.at) {
        if (m.type === 'prutah') { Snd.note(T.midi(m.tone), t, cd / 2, vel); Snd.note(mid, t + cd / 2, cd / 2, vel); }
        else { Snd.note(mid, t, cd / 2, vel); Snd.note(T.midi(m.tone), t + cd / 2, cd / 2, vel); }
      } else Snd.note(mid, t, cd * 0.95, vel);
    }));
  }
  function melDemo(type, cap) {
    const box = h('div', {}); let m = null;
    const gen = () => { m = melodic(type, { accs: [0] }); box.innerHTML = ''; if (m) { const w = h('div', { class: 'qstaff' }); w.append(melDraw(m)); box.append(w); } };
    gen();
    return Fig(h('div', {}, box, h('div', { class: 'row2' }, PlayBtn('Přehrát', () => m && melPlay(m)), h('button', { class: 'btn sm ghost', onclick: () => { Snd.stopAll(); gen(); } }, 'Jiný příklad'))), cap);
  }

  /* ---------- generálbas ---------- */
  const SIGN = { '-2': '𝄫', '-1': '♭', 0: '♮', 1: '♯', 2: '𝄪' };
  /* číslice nad basem pro daný akord (posuvka = tón mimo předznamenání) */
  function figures(s, prev) {
    let base = s.cad64 ? [6, 4] : s.sev ? [[7], [6, 5], [4, 3], [2]][s.inv] : [[], [6], [6, 4]][s.inv];
    if (!base.length && prev && prev.cad64) base = [5, 3];
    const bass = s.tn.find(t => t.role === H.bassRole(s));
    const map = new Map(base.map(n => [n, '']));
    s.tn.forEach(t => {
      const n = ((t.step - bass.step + 7) % 7) + 1;
      if (n === 1 || t.alt === T.keyAlt(s.K.acc, t.step)) return;
      map.set(n, SIGN[t.alt]);
    });
    return [...map].sort((a, b) => b[0] - a[0]).map(([n, z]) => n === 3 && z ? z : `${n}${z}`);
  }
  const figLab = (s, prev) => figures(s, prev).join('\n') || ' ';
  const withFigs = specs => specs.map((s, c) => { const f = figLab(s, c ? specs[c - 1] : null); return { ...s, lab: f, labDeg: f }; });
  // schopnost čtení číslic je mechanická: intervaly od basu v tónině
  const FIG = { '5/3': [1, 3, 5], 6: [1, 3, 6], '6/4': [1, 4, 6], 7: [1, 3, 5, 7], '6/5': [1, 3, 5, 6], '4/3': [1, 3, 4, 6], 2: [1, 2, 4, 6] };
  const FIGN = { '5/3': 'kvintakord (bez číslic)', 6: 'sextakord', '6/4': 'kvartsextakord', 7: 'septakord', '6/5': 'kvintsextakord', '4/3': 'terckvartakord', 2: 'sekundakord' };
  function figChord(acc, bass, f) { return FIG[f].map(n => { const d = T.dia(bass) + n - 1; return T.fromDia(d, T.keyAlt(acc, ((d % 7) + 7) % 7)); }); }

  /* ---------- harmonizace melodie: vlastní volba funkcí ---------- */
  const GRP = t => /^(T|T6|Tp)$/.test(t) ? 'T' : /^S/.test(t) ? 'S' : t === 'K64' ? 'K' : 'D';
  /* posouzení sledu funkcí: null = v pořádku */
  function succession(a, b) {
    if (a === b) return null;
    const A = GRP(a), B = GRP(b);
    if (a === 'K64') return b === 'D' || b === 'D7' ? null : ['chyba', 'po kadenčním kvartsextakordu následuje dominanta (D nebo D⁷) na stejném basu'];
    if (b === 'K64' && A === 'D') return ['chyba', 'kadenční kvartsextakord přichází před dominantou, ne po ní'];
    if (A === 'D' && B === 'S') return ['chyba', 'po dominantě nenásleduje subdominanta (D → S); dominanta směřuje do tóniky'];
    if (a === 'D2' && b !== 'T6' && B !== 'D') return ['chyba', 'sekundakord (septima v basu) se rozvádí do tónického sextakordu'];
    if (a === 'D65' && B !== 'D' && b !== 'T') return ['chyba', 'D⁶₅ má v basu citlivý tón, rozvádí se do T'];
    if (a === 'D6' && B !== 'D' && b !== 'T') return ['chyba', 'D⁶ má v basu citlivý tón, rozvádí se do T'];
    if (a === 'D43' && b === 'Tp') return ['chyba', 'D⁴₃ se rozvádí do T nebo T⁶'];
    if (a === 'D7' && b === 'T6') return ['varování', 'D⁷ → T⁶: septima by se rozváděla do tónu, který je už v basu'];
    if (A === 'S' && b === 'T' && a.startsWith('Sp')) return ['varování', 'Sp obvykle směřuje k dominantě, ne přímo do T'];
    return null;
  }
  function melodyQuiz(id, title, level, defMode) {
    return {
      id, title, desc: 'Je zadaný jen soprán. Ke každému tónu vyberte funkci. Správných řešení bývá víc, posuzuje se, jestli akord tón obsahuje a jestli je sled funkcí správný.',
      options: [{ key: 'what', label: 'Úkol', values: [['f', 'jen funkce'], ['fs', 'funkce i čtyřhlas']], def: defMode || 'f' }, { key: 'lv', label: 'Akordy', values: [[1, 'T, S, D'], [2, '+ obraty a K⁶₄'], [3, '+ D⁷ a obraty'], [4, '+ Sp, Tp']], def: level }, { key: 'n', label: 'Počet tónů', values: [[4, '4'], [6, '6'], [8, '8']], def: 6 }],
      gen: o => {
        const tk = H.task({ level: o.lv, n: o.n, mode: 'dur' });
        const K = tk.K, sop = tk.sol.map(v => v[0]);
        const toks = H.LEVEL[o.lv]; const lab = t => H.label(H.spec(t, K));
        const model = tk.toks.map(lab).join(' – ');
        const q = {
          html: `<b>${K.name}</b>: zharmonizujte melodii.`,
          explain: `jedno z možných řešení: ${model}`,
          play: () => { Snd.stopAll(); Snd.melody(sop.map(T.midi), 0.7, 0.65); },
          solutionPlay: () => Satb.play(tk.sol),
          custom: (host, finish, onClean) => {
            const chosen = sop.map(() => '');
            const sw = h('div', { class: 'qstaff' }); const msg = h('div', { class: 'satberr', 'aria-live': 'polite' }); const ed = h('div', {});
            const draw = () => { sw.innerHTML = ''; sw.append(Staff.draw({ staves: [{ clef: 'g' }], key: K.acc, spacing: 5, fit: true, scale: 1.4, items: sop.map((p, i) => ({ t: 'n', d: 'w', ps: [p], lab: chosen[i] ? lab(chosen[i]) : '?' })) })); };
            const grid = h('div', { class: 'fngrid' });
            sop.forEach((p, i) => grid.append(h('label', {}, h('span', {}, `${i + 1}. ${T.name(p)}`), h('select', { onchange: e => { chosen[i] = e.target.value; msg.innerHTML = ''; draw(); } }, h('option', { value: '' }, '–'), ...toks.map(t => h('option', { value: t }, lab(t)))))));
            const check = () => {
              msg.innerHTML = '';
              if (chosen.some(c => !c)) { msg.append(h('div', {}, 'Vyberte funkci ke všem tónům.')); return; }
              const E = [], W2 = []; const specs = chosen.map(t => H.spec(t, K));
              specs.forEach((s, i) => { if (!s.tn.some(t => H.same(t, sop[i]))) E.push([`${i + 1}. tón`, `${T.name(sop[i], { oct: false })} nepatří do akordu ${lab(chosen[i])} (${s.tn.map(t => T.base(t.step, t.alt)).join(', ')})`]); });
              if (chosen[0] !== 'T') E.push(['začátek', 'melodie má začít tónikou v základním tvaru']);
              const last = chosen[chosen.length - 1], pen = chosen[chosen.length - 2];
              if (last !== 'T') E.push(['závěr', 'melodie má končit tónikou v základním tvaru']);
              else if (pen !== 'D' && pen !== 'D7' && pen !== 'S') E.push(['závěr', 'před závěrečnou tónikou má být D, D⁷ (autentický závěr) nebo S (plagální závěr)']);
              for (let i = 1; i < chosen.length; i++) { const r = succession(chosen[i - 1], chosen[i]); if (r) (r[0] === 'chyba' ? E : W2).push([`${i}.→${i + 1}.`, r[1]]); }
              const ul = h('ul', {}); E.forEach(([a, b]) => ul.append(h('li', { class: 'e' }, h('b', {}, a + ': '), b))); W2.forEach(([a, b]) => ul.append(h('li', { class: 'w' }, h('b', {}, a + ': '), b)));
              if (E.length) { msg.append(ul); return; }
              const sol = H.solve(specs, K, sop.map(p => ({ 0: p })));
              msg.append(h('div', { class: 'okmsg' }, 'Funkce jsou zvolené správně ✓'), ul);
              if (!sol) msg.append(h('p', { class: 'hint' }, 'S tímto sopránem ale nevychází čtyřhlas bez chyby ve vedení hlasů. Zkuste někde zaměnit základní tvar za obrat nebo jinou funkci.'));
              if (o.what === 'f' || !sol) {
                if (sol) { const w = h('div', { class: 'qstaff sol' }); w.append(Satb.draw(sol, { K, specs, scale: 1.2 })); msg.append(h('p', { class: 'hint' }, 'Vaše harmonizace ve čtyřhlasu:'), w, PlayBtn('Přehrát', () => Satb.play(sol))); q.explain = 'vaše volba funkcí je správná'; finish(true); }
                return;
              }
              grid.querySelectorAll('select').forEach(s => { s.disabled = true; }); chk.disabled = true;
              const e2 = Satb.editor(ed, { K, specs, fixed: sop.map(p => [p, null, null, null]), sol, onSolved: ok => { q.explain = ok ? 'funkce i sazba jsou správně' : 'zobrazeno vzorové řešení sazby'; finish(ok); } });
              onClean(e2.destroy);
            };
            const chk = h('button', { class: 'btn primary', onclick: check }, 'Zkontrolovat funkce');
            draw();
            host.append(sw, grid, h('div', { class: 'row2' }, chk), msg, ed);
          },
        };
        return q;
      }
    };
  }

  /* ---------- sekvence a modulace ---------- */
  /* diatonická sekvence: model dvou akordů se posouvá o stupeň dolů (kvintový sled) */
  function sequence(acc) {
    const K = H.key(acc, 'dur'); const t = K.tonic.step; const off = t > 3 ? t - 7 : t; // posun proti C dur
    const al = d => T.fromDia(d, T.keyAlt(acc, ((d % 7) + 7) % 7));
    const C = [[35, 32, 30, 28], [35, 33, 31, 24]]; // c² g¹ e¹ c¹ → c² a¹ f¹ f
    const cols = [], labs = [];
    const DEG = ['T', 'S', 'VII5', 'Dp', 'Tp', 'Sp', 'D', 'T'];
    for (let r = 0; r < 4; r++) C.forEach(ch => cols.push(ch.map(d => al(d + off - r))));
    DEG.forEach(x => labs.push(H.spec(x, K)));
    return { K, cols, labs };
  }
  const tailOf = B => pick([['S', 'D7', 'T'], ['S', 'K64', 'D', 'T']]).map(t => H.spec(t, B));
  /* chromatická modulace: tónika → D⁷ nové tóniny s chromatickým krokem v jednom hlase */
  function chromMod() {
    for (let k = 0; k < 80; k++) {
      const A = H.key(pick([-2, -1, 0, 1, 2]), pick(['dur', 'moll']));
      const kb = pick(T.KEYS.filter(x => Math.abs(x.acc) <= 4 && Math.abs(x.acc - A.acc) >= 2)); const B = H.key(kb.acc, kb.mode);
      const [d, r] = pick([['D7', 'T'], ['D65', 'T'], ['D43', 'T'], ['D2', 'T6']]);
      const pre = ['T', 'S', 'D', 'T'].map(t => H.spec(t, A));
      const specs = [...pre, H.spec(d, B, { lab: `${H.fnLabel(H.spec(d, B))}`, pivot: true }), H.spec(r, B), ...tailOf(B)];
      const sol = H.solve(specs); if (!sol) continue;
      const X = sol[3], Y = sol[4];
      const ch = [0, 1, 2, 3].find(i => X[i].step === Y[i].step && X[i].alt !== Y[i].alt);
      if (ch == null || H.check(sol, specs).some(x => x.type === 'nepravy' || x.sev === 'chyba')) continue;
      return { K: A, K2: B, specs, sol, at: 4, txt: `chromatický krok ${T.name(X[ch], { oct: false })} → ${T.name(Y[ch], { oct: false })} (${H.VNAME[ch]})` };
    }
    return null;
  }
  /* přepis týchž kláves do jiného pravopisu podle tónů akordu */
  function respell(v, s) {
    const out = v.map(p => { for (const t of s.tn) for (let oc = 0; oc < 8; oc++) { const q = T.P(t.step, t.alt, oc); if (T.midi(q) === T.midi(p)) return q; } return null; });
    return out.every(Boolean) ? out : null;
  }
  function enhMod(kind) {
    for (let k = 0; k < 120; k++) {
      const kd = kind || pick(['dim', 'ger']);
      const A = H.key(pick([-2, -1, 0, 1, 2]), pick(['dur', 'moll']));
      const aTok = kd === 'dim' ? 'VII7' : 'Ger6';
      const preS = ['T', 'S', aTok].map(t => H.spec(t, A));
      const solA = H.solve(preS); if (!solA) continue;
      const v = solA[2];
      const cand = shuffle(T.KEYS.filter(x => Math.abs(x.acc) <= 4 && x.name !== A.name));
      for (const kb of cand) {
        const B = H.key(kb.acc, kb.mode);
        if (kd === 'dim' && T.midi(B.tonic) % 12 === T.midi(A.tonic) % 12) continue;
        let sB = H.spec(kd === 'dim' ? 'VII7' : 'D7', B);
        const v2 = respell(v, sB); if (!v2 || new Set(v2.map(p => p.step)).size < 4) continue;
        const role = sB.tn.find(t => H.same(t, v2[3])).role; const inv = ['1', '3', '5', '7'].indexOf(role);
        if (kd === 'ger' && inv !== 0) continue;
        sB = H.spec(kd === 'dim' ? 'VII7' : 'D7', B, { inv, lab: '= ' + H.fnLabel(sB), labDeg: '= ' + H.degLabel(sB) });
        for (const r of shuffle(['T', 'T6'])) {
          const specs = [sB, H.spec(r, B), ...tailOf(B)];
          const sol = H.solve(specs, B, [{ all: v2 }]);
          if (!sol) continue;
          const same4 = v.map((p, i) => T.eq(p, v2[i]) ? null : `${T.name(p, { oct: false })} = ${T.name(v2[i], { oct: false })}`).filter(Boolean);
          if (!same4.length) continue;
          return { K: A, K2: B, kind: kd, specs: [...preS, ...specs], sol: [...solA, ...sol], at: 3, txt: `${kd === 'dim' ? 'zmenšený septakord' : 'německý zvětšený sextakord'} se přepíše: ${same4.join(', ')}` };
        }
      }
    }
    return null;
  }
  function modWidget(title, make) {
    const host = h('div', {}), out = h('div', { class: 'wout' }); let m = null;
    const gen = () => {
      Snd.stopAll(); m = make(); host.innerHTML = '';
      if (!m) { out.textContent = 'Nepodařilo se sestavit, zkuste to znovu.'; return; }
      const w = h('div', { class: 'qstaff' });
      w.append(Satb.draw(m.sol, { K: m.K, specs: m.specs, scale: 1.2, colors: m.sol.map((_, c) => c === m.at || (m.kind && c === m.at - 1) ? Array(4).fill('var(--accent)') : null) }));
      host.append(w); out.innerHTML = `<b>${m.K.name}</b> → <b>${m.K2.name}</b>: ${m.txt}`;
    };
    setTimeout(gen);
    return Wid(title, h('div', { class: 'wctl' }, h('button', { class: 'btn sm', onclick: gen }, 'Nová ukázka'), PlayBtn('Přehrát', () => m && Satb.play(m.sol))), host, out);
  }
  return { MT, melodic, melDraw, melPlay, melDemo, figures, figLab, withFigs, FIG, FIGN, figChord, succession, melodyQuiz, sequence, chromMod, enhMod, modWidget };
})();

/* ============ II.10 Melodické tóny ============ */
const MEL_TYP = {
  id: 'h-mel-typ', title: 'Určete melodický tón', desc: 'Plná červená hlavička je melodický tón. Určete jeho druh podle toho, jak k němu hlas přichází a jak ho opouští.',
  gen: () => {
    let m = null; while (!m) m = HX3.melodic(pick(Object.keys(HX3.MT)), { level: 4 });
    return {
      html: `<b>${m.K.name}</b>: jaký je to melodický tón?`,
      node: (() => { const w = h('div', { class: 'qstaff' }); w.append(HX3.melDraw(m)); return w; })(),
      play: () => HX3.melPlay(m), choices: Object.values(HX3.MT), answer: HX3.MT[m.type],
      explain: `${HX3.MT[m.type]} ${T.name(m.tone, { oct: false })} (${H.VNAME[m.v]})`,
    };
  }
};
Chapters.push({
  id: 'h-melodicke', part: 2, n: 10, title: 'Melodické tóny', short: 'průchod, střídavý tón, průtah, anticipace, následný tón, prodleva',
  lead: 'Hlasy nemusí zpívat jen tóny akordů. Melodické (neakordické) tóny je spojují a zdobí. Každý druh poznáte podle toho, jak k němu hlas přichází a jak z něj odchází.',
  quizzes: ['h-mel-typ', 'h-mel-druh', 'h-mel-pojmy'],
  render(b) {
    b.append(Sec('prehled', 'Přehled',
      Tbl(['Druh', 'Příchod', 'Odchod', 'Doba'], [
        ['<b>průchod</b>', 'krokem', 'krokem stejným směrem', 'obvykle lehká'],
        ['<b>střídavý tón</b>', 'krokem', 'krokem zpět na tentýž tón', 'obvykle lehká'],
        ['<b>průtah</b>', 'tón zůstane ležet z předchozího akordu (příprava)', 'krokem, nejčastěji dolů (rozvod)', 'těžká'],
        ['<b>anticipace</b>', 'krokem nebo skokem', 'tón se zopakuje v následujícím akordu (opuštěná odskočí)', 'lehká, těsně před změnou'],
        ['<b>následný tón</b>', 'skokem z jiného tónu téhož akordu', 'volně', 'lehká'],
        ['<b>prodleva</b>', 'tón akordu', 'leží (většinou v basu), zatímco se akordy nad ním mění', 'přes víc dob'],
      ]),
      Box('def', '<p>V ukázkách jsou <b>tóny akordů prázdné hlavičky</b>, melodický tón je <b>plná červená hlavička</b>. Zapsané jsou výšky, ne přesné délky; délky uslyšíte při přehrání.</p>')));
    b.append(Sec('pruchod', 'Průchod a střídavý tón',
      P_('<b>Průchod</b> vyplní tercii mezi dvěma akordickými tóny. <b>Střídavý tón</b> (svrchní nebo spodní) se od akordického tónu odchýlí o krok a vrátí se.'),
      h('div', { class: 'rgrid' }, HX3.melDemo('pruchod', 'průchod'), HX3.melDemo('stridavy', 'střídavý tón'))));
    b.append(Sec('prutah', 'Průtah a anticipace',
      P_('<b>Průtah</b> má tři fáze: <b>přípravu</b> (tón je součástí předchozího akordu), <b>vlastní průtah</b> (tón zůstane na těžké době v novém akordu, kam nepatří) a <b>rozvod</b> krokem. Označuje se intervaly nad basem, například <b>4–3</b>, <b>7–6</b>, <b>9–8</b>. Volný průtah nastupuje bez přípravy.'),
      P_('Rozvodný tón průtahu nemá zároveň znít v jiném horním hlase, průtah by ztratil smysl.'),
      P_('<b>Anticipace</b> předjímá tón následujícího akordu, typicky v sopránu před závěrečnou tónikou.'),
      h('div', { class: 'rgrid' }, HX3.melDemo('prutah', 'průtah'), HX3.melDemo('anticipace', 'anticipace'))));
    b.append(MT2.section());
    const K = H.key(0, 'dur'); const P = T.P;
    const ped = [[P(0, 0, 5), P(4, 0, 4), P(2, 0, 4), P(0, 0, 3)], [P(0, 0, 5), P(5, 0, 4), P(3, 0, 4), P(0, 0, 3)], [P(6, 0, 4), P(4, 0, 4), P(3, 0, 4), P(0, 0, 3)], [P(0, 0, 5), P(4, 0, 4), P(2, 0, 4), P(0, 0, 3)]];
    b.append(Sec('prodleva', 'Prodleva',
      P_('<b>Prodleva</b> je dlouho držený tón, nejčastěji tónika nebo dominanta v basu. Začíná a končí jako akordický tón, mezitím nemusí do akordů patřit. <b>Tónická prodleva</b> potvrzuje závěr, <b>dominantní prodleva</b> stupňuje napětí (například před reprízou sonátové formy).'),
      HX2.show(K, ['T', 'S', 'D⁷', 'T'].map(l => ({ lab: l, labDeg: l, tn: [] })), ped, 'Tónická prodleva c: T – S – D⁷ – T nad ležícím basem (ve třetím akordu c do D⁷ nepatří).')));
    b.append(Sec('cviceni', 'Cvičení', Ex(MEL_TYP), Ex(MT2.quiz),
      Ex(F3TERMS('h-mel-pojmy', 'Pojmy', [['průchod', 'krokem přijde a stejným směrem krokem odejde'], ['střídavý tón', 'krokem se odchýlí a vrátí na tentýž tón'], ['průtah', 'tón z předchozího akordu zůstane a krokem se rozvede'], ['anticipace', 'předjímá tón následujícího akordu'], ['následný tón', 'další tón téhož akordu dosažený skokem'], ['opuštěný melodický tón', 'odejde skokem místo kroku'], ['volně nastupující tón', 'nastoupí bez přípravy nebo skokem'], ['nepravidelný průtah', 'průtah na lehké době'], ['prodleva', 'držený tón, nad kterým se mění akordy'], ['příprava průtahu', 'tón je součástí předchozího akordu'], ['rozvod průtahu', 'krok z disonance do akordického tónu']]))));
  }
});
/* cvičení na pojmy (díl III se načítá později, proto vlastní verze) */
function F3TERMS(id, title, list) {
  return { id, title, gen: () => { const [a, c] = pick(list); return { html: `Co je <b>${a}</b>?`, choices: makeChoices(c, list.map(x => x[1]), 4), answer: c, explain: `${a} – ${c}` }; } };
}

/* ============ II.11 Generálbas ============ */
Chapters.push({
  id: 'h-generalbas', part: 2, n: 11, title: 'Generálbas', short: 'číslovaný bas a jeho realizace',
  lead: 'V baroku se zapisoval jen bas s číslicemi a hráč harmonii doplňoval sám. Číslice udávají intervaly nad basem. Dnes je generálbas výborné cvičení v rychlém myšlení v akordech.',
  quizzes: ['h-gb-cti', 'h-gb-znacka', 'h-gb-real'],
  render(b) {
    b.append(Sec('cislice', 'Co číslice znamenají',
      P_('Číslice pod basem říkají, které <b>intervaly nad basem</b> znějí (v tónině podle předznamenání). Samozřejmé intervaly se vynechávají:'),
      Tbl(['Zápis', 'Znamená', 'Akord'], [['bez číslic', '5, 3', 'kvintakord'], ['6', '6, 3', 'sextakord'], ['6 4', '6, 4', 'kvartsextakord'], ['7', '7, 5, 3', 'septakord'], ['6 5', '6, 5, 3', 'kvintsextakord'], ['4 3', '6, 4, 3', 'terckvartakord'], ['2 (nebo 4 2)', '6, 4, 2', 'sekundakord'], ['4 – 3', 'kvarta se rozvede do tercie', 'průtah 4–3']]),
      h('ul', {},
        h('li', { html: '<b>samotná posuvka</b> (♯, ♭, ♮) platí pro <b>tercii</b> nad basem,' }),
        h('li', { html: 'posuvka u číslice platí pro daný interval (6♯ = zvýšená sexta),' }),
        h('li', { html: 'oktávy nerozhodují: interval může ležet i o oktávu výš,' }),
        h('li', { html: 'po kadenčním 6 4 se píše 5 3, aby byl vidět pohyb hlasů.' }))));
    const demo = (toks, acc, mode, cap) => { const K = H.key(acc, mode); const specs = toks.map(t => H.spec(t, K)); const sol = H.solve(specs); return HX2.show(K, HX3.withFigs(specs), sol, cap); };
    b.append(Sec('ukazky', 'Ukázky realizace',
      h('div', { class: 'rgrid' }, demo(['T', 'S6', 'K64', 'D7', 'T'], 0, 'dur', 'C dur'), demo(['T', 'S', 'D', 'T'], -1, 'moll', 'd moll: posuvka ♯ zvyšuje tercii dominanty (cis)'), demo(['T', 'S6', 'D65', 'T'], -3, 'moll', 'c moll: citlivý tón h je v basu, píše se přímo u noty')), demo(['T', 'D65', 'T', 'D43', 'T6', 'S', 'D', 'T'], 0, 'dur', 'C dur s obraty D⁷'),
      Box('tip', '<p>Postup: 1. pod číslicí si představte základní tón akordu, 2. určete, které tóny zní, 3. spojte je s předchozím akordem nejkratší cestou a zkontrolujte paralely.</p>')));
    const ks = Object.keys(HX3.FIG);
    b.append(Sec('cviceni', 'Cvičení',
      Ex({
        id: 'h-gb-cti', title: 'Přečtěte číslice', desc: 'Které tóny zní nad zadaným basem?',
        gen: () => {
          const acc = pick([-3, -2, -1, 0, 1, 2, 3]), f = pick(ks), d = 16 + rnd(8); const bass = T.fromDia(d, T.keyAlt(acc, d % 7));
          const txt = x => HX3.figChord(acc, bass, x).map(p => T.name(p, { oct: false })).join(' – ');
          return {
            html: `Předznamenání ${T.accText(acc)}: které tóny zní?`,
            staff: { staves: [{ clef: 'f' }], key: acc, minWidth: 220, items: [{ t: 'n', d: 'w', ps: [bass], lab: f === '5/3' ? ' ' : f.split('/').join('\n') }] },
            choices: makeChoices(txt(f), ks.map(txt), 4), answer: txt(f),
            solutionPlay: () => Snd.chord(HX3.figChord(acc, bass, f).map((p, i) => T.midi(p) + (i ? 12 : 0))),
            explain: `${FIGTXT(f)}: ${txt(f)}`,
          };
        }
      }),
      Ex({
        id: 'h-gb-znacka', title: 'Doplňte číslice', desc: 'Jak se akord zapíše v generálbasu?',
        gen: () => {
          const acc = pick([-3, -2, -1, 0, 1, 2, 3]), f = pick(ks), d = 16 + rnd(7); const bass = T.fromDia(d, T.keyAlt(acc, d % 7));
          const ps = HX3.figChord(acc, bass, f).map((p, i) => i ? { ...p, oct: p.oct + 1 } : p).map((p, i) => ({ ...p, st: i ? 0 : 1 }));
          const L = x => x === '5/3' ? 'bez číslic' : x.split('/').join(' ');
          return { html: 'Jaké číslice patří pod tento bas?', staff: { staves: [{ clef: 'g' }, { clef: 'f' }], key: acc, minWidth: 220, items: [{ t: 'n', d: 'w', ps }] }, choices: makeChoices(L(f), ks.map(L), 4), answer: L(f), solutionPlay: () => Snd.chord(ps.map(T.midi)), explain: `${L(f)} – ${HX3.FIGN[f]}` };
        }
      }),
      Ex(Satb.quiz({
        id: 'h-gb-real', title: 'Realizujte generálbas', desc: 'Doplňte nad číslovaný bas soprán, alt a tenor. Funkce nejsou napsané, akordy čtěte z číslic.',
        options: [{ key: 'lv', label: 'Akordy', values: [[2, 'kvintakordy, 6, 6 4'], [3, '+ 7, 6 5, 4 3, 2'], [5, '+ vedlejší dominanty']] }, { key: 'mode', label: 'Tónina', values: [['dur', 'durová'], ['moll', 'mollová'], ['mix', 'náhodně']] }, { key: 'n', label: 'Počet akordů', values: [[4, '4'], [6, '6'], [8, '8']], def: 6 }],
        task: o => { const tk = H.task({ level: o.lv, n: o.n, mode: o.mode }); return { ...tk, specs: HX3.withFigs(tk.specs) }; },
        html: tk => `<b>${tk.K.name}</b>: realizujte číslovaný bas.`, given: 'B',
      }))));
  }
});
function FIGTXT(f) { return f === '5/3' ? 'bez číslic (5, 3)' : f.split('/').join(' ') + ' – ' + HX3.FIGN[f]; }

/* ============ II.12 Harmonizace melodie ============ */
Chapters.push({
  id: 'h-melodie', part: 2, n: 12, title: 'Harmonizace melodie', short: 'vlastní volba funkcí k danému sopránu',
  lead: 'Dosud byly funkce předepsané. Teď je volíte podle sebe: ke každému tónu melodie najdete akord, který ho obsahuje a logicky navazuje.',
  quizzes: ['h-mel-f', 'h-mel-fs'],
  render(b) {
    const K = H.key(0, 'dur'); const ROWS = K.sc.map((c, i) => [T.base(c.step, c.alt), ...['T', 'S', 'D', 'Sp', 'Tp', 'D7'].map(t => { const r = H.spec(t, K).tn.find(x => H.same(x, c)); return r ? ({ 1: 'základ', 3: 'tercie', 5: 'kvinta', 7: 'septima' }[r.role]) : '–'; })]);
    b.append(Sec('postup', 'Jak postupovat',
      h('ol', {},
        h('li', { html: '<b>Začátek a konec:</b> začněte i skončete T, před koncem určete závěr (D – T, S – T, případně K⁶₄ – D – T).' }),
        h('li', { html: '<b>Možnosti:</b> ke každému tónu si vypište akordy, které ho obsahují.' }),
        h('li', { html: '<b>Sled:</b> vybírejte tak, aby harmonie směřovala T → S → D → T. Po dominantě nenásleduje subdominanta.' }),
        h('li', { html: '<b>Bas:</b> snažte se o plynulý bas v protipohybu k sopránu, použijte obraty.' }),
        h('li', { html: '<b>Citlivý tón a septima</b> v melodii musí mít kam jít: h → c, f → e nad D⁷.' })),
      Tbl(['Tón v C dur', 'T', 'S', 'D', 'Sp', 'Tp', 'D⁷'], ROWS),
      Box('tip', '<p>Melodii c – d – c můžete podložit T – D⁶ – T: bas c – h – c jde v protipohybu.</p>'),
      Box('def', '<p>Kontrola posuzuje, jestli akord tón obsahuje, začátek, závěr a sled funkcí. Řešení bývá víc, posuzuje se vaše volba, ne shoda se vzorem.</p>')));
    b.append(Sec('cviceni', 'Cvičení', Ex(HX3.melodyQuiz('h-mel-f', 'Vyberte funkce k melodii', 1, 'f')), Ex(HX3.melodyQuiz('h-mel-fs', 'Vyberte funkce a napište čtyřhlas', 2, 'fs'))));
  }
});

/* ============ II.13 Sekvence, chromatická a enharmonická modulace ============ */
const ENH_KAM = {
  id: 'h-enh-kam', title: 'Kam vede enharmonická záměna?', desc: 'Výchozí tónina a přepsaný akord jsou vidět, závěr ne. Určete cílovou tóninu.',
  gen: () => {
    let m = null; while (!m) m = HX3.enhMod();
    const cut = m.sol.slice(0, m.at + 1), sp = m.specs.slice(0, m.at + 1).map((s, i) => i === m.at ? { ...s, lab: '= ?', labDeg: '= ?' } : s);
    const pool = T.KEYS.filter(k => Math.abs(k.acc) <= 4 && k.mode === m.K2.mode).map(k => k.name);
    return {
      html: `Z <b>${m.K.name}</b> přepsaným akordem (poslední sloupec) do…`,
      node: (() => { const w = h('div', { class: 'qstaff' }); w.append(Satb.draw(cut, { K: m.K, specs: sp, scale: 1.2 })); return w; })(),
      choices: makeChoices(m.K2.name, pool, 4), answer: m.K2.name,
      solutionPlay: () => Satb.play(m.sol),
      after: fb => { const w = h('div', { class: 'qstaff sol' }); w.append(Satb.draw(m.sol, { K: m.K, specs: m.specs, scale: 1.1 })); fb.append(w); },
      explain: m.txt,
    };
  }
};
Chapters.push({
  id: 'h-sekvence', part: 2, n: 13, title: 'Sekvence, chromatická a enharmonická modulace', short: 'kvintový sled, modulace do vzdálených tónin',
  lead: 'Sekvence posouvá krátký model po stupních. Chromatická a enharmonická modulace otevírají cestu do vzdálených tónin.',
  quizzes: ['h-sekv-q', 'h-enh-kam'],
  render(b) {
    const s = HX3.sequence(0);
    b.append(Sec('sekvence', 'Harmonická sekvence',
      P_('<b>Harmonická sekvence</b> je opakování krátkého harmonického modelu od jiného stupně. <b>Diatonická (tonální)</b> sekvence zůstává v tónině, takže se mění druh akordů. <b>Modulující (reálná)</b> sekvence zachovává intervaly přesně a přechází do jiných tónin.'),
      P_('Nejčastější je <b>sestupný kvintový sled</b>: základní tóny klesají po kvintách (nebo stoupají po kvartách). V C dur: C – F – h zm. – e – a – d – G – C.'),
      HX2.show(s.K, s.labs, s.cols, 'Kvintový sled v C dur: dvouakordový model se třikrát posune o stupeň níž.'),
      Box('def', '<p>V sekvenci se připouštějí výjimky, které by jinde byly chybou (kvintakord VII. stupně v základním tvaru, zdvojený citlivý tón, skok o zmenšenou kvintu v basu). Přednost má přesné opakování modelu.</p>')));
    b.append(Sec('chrom', 'Chromatická modulace',
      P_('Při <b>chromatické modulaci</b> chybí společný akord. Nová tónina nastupuje <b>chromatickým krokem</b> v jednom hlase, nejčastěji do dominantního septakordu nové tóniny. Krok má zůstat v jednom hlase, jinak vznikne nepravý vztah.'),
      HX3.modWidget('Chromatická modulace', HX3.chromMod)));
    b.append(Sec('enh', 'Enharmonická modulace',
      P_('<b>Enharmonická modulace</b> využívá akord, který zní v obou tóninách stejně, ale jinak se zapisuje a jinak rozvádí:'),
      h('ul', {},
        h('li', { html: '<b>zmenšený septakord</b> dělí oktávu na čtyři malé tercie, takže každý jeho tón může být citlivým tónem. Jeden zvukový tvar vede do čtyř dur a čtyř moll tónin,' }),
        h('li', { html: '<b>dominantní septakord</b> zní stejně jako <b>německý zvětšený sextakord</b>: as – c – es – ges (D⁷ v Des dur) = as – c – es – fis (Ger⁺⁶ v c moll a C dur),' }),
        h('li', { html: '<b>zvětšený kvintakord</b> dělí oktávu na tři velké tercie a vede podobně do více tónin.' })),
      HX3.modWidget('Enharmonická modulace zmenšeným septakordem', () => HX3.enhMod('dim')),
      HX3.modWidget('Enharmonická modulace: Ger⁺⁶ = D⁷', () => HX3.enhMod('ger')),
      Box('tip', '<p>Oba zvýrazněné sloupce znějí stejně, liší se jen zápis. Rozhoduje, který tón se stane citlivým.</p>')));
    b.append(Sec('cviceni', 'Cvičení', Ex(ENH_KAM),
      Ex({ id: 'h-sekv-q', title: 'Modulace a sekvence – otázky', gen: () => {
        const [q, a, w] = pick([
          ['Do kolika durových tónin může vést jeden zmenšený septakord (enharmonicky)?', 'do čtyř', ['do dvou', 'do tří', 'do dvanácti']],
          ['Se kterým akordem zní stejně dominantní septakord?', 's německým zvětšeným sextakordem', ['s neapolským sextakordem', 's italským zvětšeným sextakordem', 'se zmenšeným septakordem']],
          ['Jak se nazývá sekvence, která zůstává v tónině?', 'diatonická (tonální)', ['reálná (modulující)', 'enharmonická', 'chromatická']],
          ['Co chybí chromatické modulaci oproti diatonické?', 'společný akord', ['kadence v nové tónině', 'dominanta', 'výchozí tónina']],
          ['Jak postupují základní tóny v nejčastější harmonické sekvenci?', 'po kvintách dolů', ['po tritónech', 'po sekundách nahoru', 'po chromatických půltónech']],
          ['Co vznikne, když chromatický krok rozdělíme mezi dva hlasy?', 'nepravý vztah', ['paralelní kvinty', 'průtah', 'prodleva']],
        ]);
        return { html: q, choices: shuffle([a, ...w]), answer: a, explain: a };
      } })));
  }
});
App.EarSets.push(['Melodické tóny', [MEL_TYP]]);
