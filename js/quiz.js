/* Obecný rámec cvičení: volby, klaviatura/MIDI, zpěv do mikrofonu, zápis do osnovy */
'use strict';
const Stats = {
  get(id) { return store.get('st:' + id, { n: 0, ok: 0, hist: [] }); },
  add(id, ok) {
    const s = this.get(id); s.n++; if (ok) s.ok++;
    s.hist.push(ok ? 1 : 0); if (s.hist.length > 30) s.hist.shift();
    s.t = Date.now(); store.set('st:' + id, s); Bus.emit('stats', id); return s;
  },
  pct(id) { const s = this.get(id); return s.hist.length ? Math.round(100 * s.hist.reduce((a, b) => a + b, 0) / s.hist.length) : null; },
  mastered(id) { const s = this.get(id); return s.hist.length >= 20 && this.pct(id) >= 90; },
};
const ALL_QUIZZES = {};
/* přeškrtnuté funkce (písmeno + U+0338) v HTML textu */
const dslash = s => String(s).replace(/([A-Z])\u0338/g, '<span class="dsl">$1</span>');

const Quiz = (() => {
  let active = null;
  const MODE_LABEL = { choice: 'Výběr', piano: 'Klaviatura / MIDI', sing: 'Zpěv', write: 'Zápis do osnovy' };

  /* opakování: během jednoho cvičení (do obnovení stránky) se správně zodpovězený příklad nevrací,
     chybný přijde znovu po 3–5 dalších, a nikdy nepřijde stejný příklad dvakrát za sebou */
  const REP = {};
  const sig = q => { try { return JSON.stringify([q.html || '', q.answer ?? '', q.expect || '', q.staff || '', q.choices ? q.choices.map(c => typeof c === 'object' ? c.value : c).sort() : '']); } catch { return String(q.html); } };
  function pickQ(def, opts) {
    const R = REP[def.id] || (REP[def.id] = { ok: new Set(), bad: [], last: null, n: 0 });
    R.n++;
    const due = R.bad.findIndex(b => b.at <= R.n && b.sig !== R.last);
    if (due >= 0) {
      const b = R.bad.splice(due, 1)[0];
      if (!b.q.custom) return b.q; // stejný příklad znovu
      for (let k = 0, t = performance.now(); k < 40 && performance.now() - t < 80; k++) { const q = def.gen(opts); if (sig(q) === b.sig) return q; }
    }
    const pend = new Set(R.bad.map(b => b.sig)); let q = null, hitOk = 0, tries = 0;
    for (const t = performance.now(); tries < 30 && performance.now() - t < 80; tries++) {
      q = def.gen(opts); const s = sig(q);
      if (s === R.last || pend.has(s)) continue;
      if (R.ok.has(s)) { hitOk++; continue; }
      return q;
    }
    if (hitOk) { R.ok.clear(); for (let k = 0; k < 15; k++) { q = def.gen(opts); const s = sig(q); if (s !== R.last && !pend.has(s)) return q; } } // vše už bylo správně: nové kolo
    for (let k = 0; k < 10 && q && sig(q) === R.last; k++) q = def.gen(opts);
    return q;
  }
  function noteQ(def, q, ok) {
    const R = REP[def.id]; if (!R) return; const s = sig(q);
    R.bad = R.bad.filter(b => b.sig !== s);
    if (ok) R.ok.add(s); else R.bad.push({ sig: s, q, at: R.n + 3 + Math.floor(Math.random() * 3) });
  }

  function mount(host, def) {
    const X = def.exam || null; // běh testu: { silent, done(ok, odpověď), next(), last() }
    if (!X) ALL_QUIZZES[def.id] = def;
    const opts = {};
    (def.options || []).forEach(o => { opts[o.key] = store.get(`qo:${def.id}:${o.key}`, o.def ?? o.values[0][0]); });
    const box = h('div', { class: 'quiz', id: 'q-' + def.id });
    const head = h('div', { class: 'qhead' },
      h('div', {}, h('h4', {}, def.title), def.desc ? h('p', { class: 'qdesc', html: def.desc }) : null),
      h('div', { class: 'qscore' }));
    const optRow = h('div', { class: 'qopts' });
    (def.options || []).forEach(o => {
      if (o.multi) {
        /* více hodnot najednou: přepínací tlačítka, aspoň jedno zůstane zapnuté */
        if (!Array.isArray(opts[o.key])) opts[o.key] = o.def || [o.values[0][0]];
        const grp = h('div', { class: 'qmulti', role: 'group', 'aria-label': o.label });
        const sync = () => [...grp.children].forEach((b, i) => { const on = opts[o.key].includes(o.values[i][0]); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
        o.values.forEach(([v, l]) => grp.append(h('button', { class: 'chip', type: 'button', onclick: () => {
          const a = opts[o.key], i = a.indexOf(v);
          if (i >= 0) { if (a.length === 1) return; a.splice(i, 1); } else a.push(v);
          store.set(`qo:${def.id}:${o.key}`, a); sync(); if (box.classList.contains('live')) next();
        } }, l)));
        sync();
        optRow.append(h('div', { class: 'qopt qoptm' }, h('span', {}, o.label), grp));
        return;
      }
      const sel = h('select', { 'aria-label': o.label, onchange: () => { opts[o.key] = isNaN(+sel.value) || sel.value === '' ? sel.value : +sel.value; store.set(`qo:${def.id}:${o.key}`, opts[o.key]); next(); } },
        ...o.values.map(([v, l]) => h('option', { value: v, selected: String(v) === String(opts[o.key]) }, l)));
      optRow.append(h('label', { class: 'qopt' }, h('span', {}, o.label), sel));
    });
    const modeRow = h('div', { class: 'qmodes', role: 'tablist' });
    const body = h('div', { class: 'qbody' });
    const prompt = h('div', { class: 'qprompt' });
    const input = h('div', { class: 'qinput' });
    const fb = h('div', { class: 'qfb', 'aria-live': 'polite' });
    const ctrl = h('div', { class: 'qctrl' });
    body.append(prompt, input, fb, ctrl);
    const start = h('button', { class: 'btn primary', onclick: () => { box.classList.add('live'); start.remove(); next(); } }, 'Začít cvičení');
    if (X) box.classList.add('live', 'exam');
    box.append(...(X ? [modeRow, body] : [head, optRow, modeRow, body]));
    if (!X) body.append(start);
    if (!X && typeof Tester !== 'undefined') Tester.quizBar(def, box);
    host.append(box);
    let q = null, mode = null, done = false, cleanup = [], given = null, pendOk = null;
    let modePref = store.get('qm:' + def.id, def.mode || null);
    const score = () => {
      const s = Stats.get(def.id), p = Stats.pct(def.id);
      head.querySelector('.qscore').innerHTML = s.n ? `<b>${p} %</b><span>posledních ${s.hist.length} · celkem ${s.ok}/${s.n}</span>${Stats.mastered(def.id) ? '<i class="ok">zvládnuto</i>' : ''}` : '<span>zatím bez pokusu</span>';
    };
    if (!X) score();

    function clean() { cleanup.forEach(f => f()); cleanup = []; }
    function next() {
      if (!box.classList.contains('live')) return;
      clean(); done = false; given = pendOk = null;
      if (typeof FG !== 'undefined') FG.stop(); else Snd.stopAll(); // nový příklad: nic nehraje, dokud uživatel neklikne
      q = X ? def.gen(opts) : pickQ(def, opts); if (!X) REP[def.id].last = sig(q);
      prompt.innerHTML = ''; input.innerHTML = ''; fb.innerHTML = ''; fb.className = 'qfb'; ctrl.innerHTML = '';
      if (q.html) prompt.append(h('div', { class: 'qtext', html: q.html }));
      if (q.staff) { const w = h('div', { class: 'qstaff' }); w.append(Staff.draw({ scale: 1.5, ...q.staff })); prompt.append(w); }
      if (q.node) prompt.append(q.node);
      if (q.play) {
        const pb = h('button', { class: 'btn', onclick: () => { Snd.stopAll(); Snd.when(() => q.play(), pb); } }, '▶ Přehrát');
        prompt.append(pb);
      }
      const modes = [];
      if (q.choices) modes.push('choice');
      if (q.expect) modes.push('piano');
      if (q.write) modes.push('write');
      if (q.sing) modes.push('sing');
      if (q.custom) modes.length = 0;
      mode = q.custom ? 'custom' : modes.includes(modePref) ? modePref : modes[0];
      modeRow.innerHTML = '';
      if (modes.length > 1) modes.forEach(m => modeRow.append(h('button', {
        class: 'chip' + (m === mode ? ' on' : ''), role: 'tab', 'aria-selected': m === mode,
        onclick: () => { modePref = m; store.set('qm:' + def.id, m); mode = m; $$('.chip', modeRow).forEach(b => { b.classList.toggle('on', b.textContent === MODE_LABEL[m]); b.setAttribute('aria-selected', b.textContent === MODE_LABEL[m]); }); renderInput(); }
      }, MODE_LABEL[m])));
      renderInput();
      if (X && X.silent && mode === 'choice') ctrl.append(confirmBtn);
      ctrl.append(h('button', { class: 'btn ghost', onclick: () => { if (!done) { given = null; finish(false, true); } } }, X && X.silent ? 'Nevím, přeskočit' : 'Ukázat řešení'));
      active = api;
      if (innerWidth <= 640) { const r = prompt.getBoundingClientRect(); if (r.top < 64 || r.top > innerHeight * 0.6) prompt.scrollIntoView({ block: 'start' }); }
    }

    const confirmBtn = h('button', { class: 'btn primary', onclick: () => { if (!done && pendOk !== null) finish(pendOk); } }, 'Potvrdit');
    function renderInput() {
      pendOk = null; confirmBtn.disabled = true; confirmBtn.hidden = mode !== 'choice';
      clean(); input.innerHTML = '';
      if (done) return;
      if (mode === 'choice') {
        const wrap = h('div', { class: 'choices' + (q.choices.length > 6 ? ' many' : '') });
        q.choices.forEach(c => {
          const val = typeof c === 'object' ? c.value : c, lab = typeof c === 'object' ? c.label : c;
          wrap.append(h('button', { class: 'choice', html: dslash(lab), onclick: e => { if (done) return; const ok = Array.isArray(q.answer) ? q.answer.includes(val) : val === q.answer; given = lab; if (X && X.silent) { $$('.choice', wrap).forEach(b => b.classList.remove('sel')); e.currentTarget.classList.add('sel'); pendOk = ok; confirmBtn.disabled = false; return; } e.currentTarget.classList.add(ok ? 'good' : 'bad'); finish(ok); } }));
        });
        input.append(wrap);
      }
      if (mode === 'piano') pianoInput();
      if (mode === 'write') writeInput();
      if (mode === 'sing') singInput();
      if (mode === 'custom') q.custom(input, ok => finish(ok), f => cleanup.push(f));
    }

    function pianoInput() {
      const E = q.expect; const need = E.notes.length;
      const got = [];
      const show = h('div', { class: 'qgot' });
      const range = E.range || def.range || [48, 84];
      const pw = h('div', { class: 'qpiano' });
      input.append(h('p', { class: 'hint' }, E.hint || (need === 1 ? 'Zahrajte tón na klaviatuře, MIDI klávesách nebo na klávesnici počítače (A–K).' : E.seq ? `Zahrajte postupně ${need} tónů.` : `Zahrajte ${need} tóny (najednou nebo postupně).`)), show, pw);
      const pi = Piano.create(pw, { from: range[0], to: range[1] });
      cleanup.push(() => pi.destroy());
      const reset = h('button', { class: 'btn ghost sm', onclick: () => { got.length = 0; upd(); } }, 'Smazat');
      if (need > 1) input.append(reset);
      const upd = () => { show.textContent = got.length ? got.map(m => T.name(T.spellMidi(m))).join(' · ') : ' '; };
      upd();
      const off = Bus.on('on', ({ m }) => {
        if (done || active !== api) return;
        if (!E.seq && got.includes(m)) return;
        got.push(m); upd();
        if (got.length >= need) {
          const norm = a => E.pc ? a.map(x => ((x % 12) + 12) % 12) : a;
          let ok;
          if (E.seq) ok = norm(got).every((x, i) => x === norm(E.notes)[i]);
          else { const A = [...new Set(norm(got))].sort((a, b) => a - b), B = [...new Set(norm(E.notes))].sort((a, b) => a - b); ok = A.length === B.length && A.every((x, i) => x === B[i]); }
          E.notes.forEach(m2 => pi.mark(m2, 'want'));
          finish(ok);
        }
      });
      cleanup.push(off);
    }

    function writeInput() {
      const W = q.write;
      const placed = [];
      let alt = 0, pend = null; // pend = dotykem umístěný, ještě nepotvrzený tón
      const host2 = h('div', { class: 'qstaff write' });
      const altRow = h('div', { class: 'altrow' });
      const ALTS = [[-2, '𝄫 dvojbéčko'], [-1, '♭ béčko'], [0, 'bez posuvky'], [1, '♯ křížek'], [2, '𝄪 dvojkřížek']];
      const useKey = W.key != null && W.key !== 0;
      const altOf = step => alt === 0 && useKey ? T.keyAlt(W.key, step) : alt;
      /* zápis se vyhodnotí až tlačítkem Potvrdit; zapsanou notu lze vybrat klepnutím a posunout, změnit posuvku nebo smazat */
      let sel = null; // index vybrané zapsané noty
      const need = W.target.length;
      const commit = p => {
        pend = null; if (done) return;
        if (sel != null) placed[sel] = p; else if (placed.length < need) placed.push(p); else { info('Všechny noty jsou zapsané. Opravte je klepnutím na notu, nebo potvrďte.'); return; }
        Snd.note(T.midi(p)); redraw();
      };
      const nudge = d => {
        if (done) return;
        if (pend) { const q2 = T.fromDia(T.dia(pend) + d); pend = { ...q2, alt: altOf(q2.step) }; }
        else if (sel != null) { const q2 = T.fromDia(T.dia(placed[sel]) + d); placed[sel] = { ...q2, alt: altOf(q2.step) }; Snd.note(T.midi(placed[sel])); }
        redraw();
      };
      const delSel = () => { if (done) return; if (pend) pend = null; else if (sel != null) { placed.splice(sel, 1); sel = null; } else placed.pop(); redraw(); };
      const pad = h('div', { class: 'nudge' },
        h('button', { class: 'btn', type: 'button', 'aria-label': 'O stupeň výš', onclick: () => nudge(1) }, '▲'),
        h('button', { class: 'btn', type: 'button', 'aria-label': 'O stupeň níž', onclick: () => nudge(-1) }, '▼'),
        h('button', { class: 'btn primary', type: 'button', onclick: () => { if (pend && !done) commit(pend); } }, 'Zapsat'),
        h('button', { class: 'btn ghost', type: 'button', onclick: () => { pend = null; redraw(); } }, 'Zrušit'));
      const selPad = h('div', { class: 'nudge' },
        h('button', { class: 'btn', type: 'button', 'aria-label': 'Vybranou notu o stupeň výš', onclick: () => nudge(1) }, '▲'),
        h('button', { class: 'btn', type: 'button', 'aria-label': 'Vybranou notu o stupeň níž', onclick: () => nudge(-1) }, '▼'),
        h('button', { class: 'btn', type: 'button', onclick: delSel }, 'Smazat notu'),
        h('button', { class: 'btn ghost', type: 'button', onclick: () => { sel = null; redraw(); } }, 'Hotovo'));
      ALTS.forEach(([a, l]) => altRow.append(h('button', { class: 'chip' + (a === 0 ? ' on' : ''), onclick: e => {
        alt = a; if (pend) pend = { ...pend, alt: altOf(pend.step) }; else if (sel != null && !done) { placed[sel] = { ...placed[sel], alt: altOf(placed[sel].step) }; Snd.note(T.midi(placed[sel])); }
        redraw(); $$('.chip', altRow).forEach(b => b.classList.remove('on')); e.currentTarget.classList.add('on');
      } }, l)));
      const msg = h('p', { class: 'hint wmsg', 'aria-live': 'polite' }); const info = t => { msg.textContent = t; };
      const okBtn = h('button', { class: 'btn primary wok', type: 'button', onclick: () => { if (!done && placed.length === need) { pend = null; sel = null; check(); } } }, 'Potvrdit');
      /* klepnutí: na zapsanou notu = výběr, ve sloupci vybrané noty = přesun, jinde = nová nota */
      const hitNote = (p, L, svg) => {
        if (W.chord) { const i = placed.findIndex(x => T.dia(x) === T.dia(p)); return i; }
        const base = (W.items || []).length; let found = -1;
        placed.forEach((_, k) => { const g = svg.querySelector(`g.it[data-i="${base + k}"]`); if (!g) return; const b = g.getBBox(); if (L.x >= b.x - 6 && L.x <= b.x + b.width + 6) found = k; });
        return found;
      };
      const redraw = () => {
        const sl = host2.scrollLeft;
        pad.classList.toggle('show', !!pend && !done); selPad.classList.toggle('show', sel != null && !pend && !done);
        okBtn.disabled = done || placed.length !== need;
        if (!done) info(sel != null ? 'Nota je vybraná: klepněte jinam v jejím sloupci, posuňte ji šipkami, změňte posuvku, nebo ji smažte.' : `Zapsáno ${placed.length} z ${need}. ${placed.length === need ? 'Zkontrolujte zápis a stiskněte Potvrdit. Notu opravíte klepnutím na ni.' : 'Notu opravíte klepnutím na ni.'}`);
        const shown = [...placed.map((p, k) => ({ ...p, color: k === sel ? 'var(--accent2)' : 'var(--accent)' })), ...(pend ? [{ ...pend, color: 'var(--accent2)' }] : [])];
        host2.innerHTML = '';
        const items = (W.items || []).map(x => ({ ...x }));
        const slotItems = shown.map(p => ({ t: 'n', d: 'w', ps: [p] }));
        const svg = Staff.draw({
          staves: W.staves || [{ clef: W.clef || 'g' }], key: W.key || 0,
          items: W.chord ? [...items, ...(shown.length ? [{ t: 'n', d: 'w', ps: shown }] : [])] : [...items, ...slotItems],
          minWidth: 360, fit: true, scale: 1.6,
          interactive: {
            hint: false, // název tónu pod kurzorem by prozradil odpověď
            alt: altOf,
            onClick: (p, si, L) => {
              if (done) return;
              const i = hitNote(p, L, svg);
              if (W.chord) {
                if (sel == null && i >= 0) { sel = i; pend = null; redraw(); return; } // výběr noty akordu
                if (sel != null && i === sel) { sel = null; redraw(); return; }
              } else if (i >= 0 && i !== sel) { sel = i; pend = null; redraw(); return; } // výběr noty
              else if (i < 0 && sel != null) sel = null; // klepnutí jinam: nová nota
              if (L.touch) { pend = p; redraw(); } else commit(p);
            },
          },
        });
        host2.append(svg);
        host2.scrollLeft = host2.scrollWidth > host2.clientWidth ? (shown.length > 3 ? host2.scrollWidth : sl) : 0;
      };
      const check = () => {
        let ok;
        if (W.check) ok = W.check(placed);
        else if (W.chord) { const k = a => a.map(p => T.dia(p) * 10 + p.alt).sort((x, y) => x - y).join(); ok = k(placed) === k(W.target); }
        else ok = placed.every((p, i) => T.eq(p, W.target[i]));
        finish(ok, false, placed);
      };
      const keyDel = e => { if (!input.isConnected) { removeEventListener('keydown', keyDel); return; } if (done || /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || '')) return; if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); delSel(); } };
      addEventListener('keydown', keyDel); cleanup.push(() => removeEventListener('keydown', keyDel));
      input.append(h('p', { class: 'hint', html: W.hint || 'Klikněte do osnovy. Posuvku vyberte předem tlačítkem.' }), altRow, host2, pad, selPad, msg,
        h('div', { class: 'row2' }, okBtn,
          h('button', { class: 'btn ghost sm', type: 'button', onclick: () => { if (done) return; if (pend) pend = null; else { placed.pop(); sel = null; } redraw(); } }, 'Zpět'),
          h('button', { class: 'btn ghost sm', type: 'button', onclick: () => { if (done) return; placed.length = 0; pend = null; sel = null; redraw(); } }, 'Smazat vše')));
      redraw();
    }

    function singInput() {
      const Sg = q.sing; let idx = 0, since = 0;
      const tuner = h('div', { class: 'tuner' }, h('div', { class: 'tn' }, '–'), h('div', { class: 'tbar' }, h('i')), h('div', { class: 'tprog' }));
      const stBtn = h('button', { class: 'btn', onclick: async () => { const ok = await Mic.start(); stBtn.textContent = ok ? 'Mikrofon běží' : 'Mikrofon nepovolen'; stBtn.disabled = ok; } }, Mic.running ? 'Mikrofon běží' : '🎤 Zapnout mikrofon');
      if (Mic.running) stBtn.disabled = true;
      const toneBtn = h('button', { class: 'btn ghost', onclick: () => Snd.note(Sg.notes[idx], 0, 1.2) }, 'Zahrát tón, který mám zpívat');
      input.append(h('p', { class: 'hint', html: Sg.hint || 'Zazpívejte (nebo zahrajte na nástroj) požadovaný tón a chvíli ho držte. Oktáva nezáleží.' }), h('div', { class: 'row2' }, stBtn, toneBtn), tuner);
      const prog = () => { tuner.querySelector('.tprog').innerHTML = Sg.notes.map((m, i) => `<span class="${i < idx ? 'ok' : i === idx ? 'cur' : ''}">${Sg.labels ? Sg.labels[i] : T.name(T.spellMidi(m), { oct: false })}</span>`).join(''); };
      prog();
      const off = Mic.on(r => {
        if (done) return;
        const tn = tuner.querySelector('.tn'), bar = tuner.querySelector('.tbar i');
        if (!r) { tn.textContent = '–'; bar.style.left = '50%'; since = 0; return; }
        const tgt = Sg.notes[idx];
        // vzdálenost v centech od cíle, oktáva volná
        let diff = (r.midi - tgt) * 100;
        if (Sg.octFree !== false) diff = ((diff % 1200) + 1800) % 1200 - 600;
        tn.innerHTML = `${T.name(T.spellMidi(r.note))} <small>${r.cents > 0 ? '+' : ''}${r.cents} c</small>`;
        const c = Math.max(-100, Math.min(100, diff));
        bar.style.left = (50 + c / 2) + '%';
        bar.className = Math.abs(diff) < 40 ? 'good' : '';
        if (Math.abs(diff) < 40) {
          if (!since) since = performance.now();
          if (performance.now() - since > 400) { idx++; since = 0; prog(); if (idx >= Sg.notes.length) finish(true); }
        } else since = 0;
      });
      cleanup.push(off);
    }

    function finish(ok, gaveUp = false) {
      if (done) return; done = true;
      if (X) { if (q.onDone) q.onDone(ok); X.done(ok && !gaveUp, gaveUp ? null : given); if (X.silent) return; }
      else { Stats.add(def.id, ok && !gaveUp); score(); noteQ(def, q, ok && !gaveUp); }
      fb.className = 'qfb ' + (gaveUp ? 'show' : ok ? 'good' : 'bad');
      fb.innerHTML = `<b>${gaveUp ? 'Řešení' : ok ? 'Správně' : 'Špatně'}</b>${q.explain ? ' · ' + dslash(q.explain) : ''}`;
      if (q.after) q.after(fb);
      if (mode === 'choice' && q.choices) {
        $$('.choice', input).forEach((b, i) => { const c = q.choices[i]; const val = typeof c === 'object' ? c.value : c; if (Array.isArray(q.answer) ? q.answer.includes(val) : val === q.answer) b.classList.add('right'); b.disabled = true; });
      }
      if (q.solutionStaff) { const w = h('div', { class: 'qstaff sol' }); w.append(Staff.draw({ scale: 1.3, ...q.solutionStaff })); fb.append(w); }
      if (q.onDone && !X) q.onDone(ok);
      ctrl.innerHTML = '';
      const nb = h('button', { class: 'btn primary', onclick: X ? X.next : next }, X ? (X.last() ? 'Vyhodnotit test  ⏎' : 'Další otázka  ⏎') : 'Další příklad  ⏎');
      ctrl.append(nb);
      if (q.play) ctrl.append(h('button', { class: 'btn ghost', onclick: e => { const b = e.currentTarget; Snd.stopAll(); Snd.when(() => q.play(), b); } }, '▶ Přehrát'));
      if (q.solutionPlay) ctrl.append(h('button', { class: 'btn ghost', onclick: e => { const b = e.currentTarget; Snd.stopAll(); Snd.when(() => q.solutionPlay(), b); } }, '▶ Přehrát řešení'));
      nb.focus({ preventScroll: true });
      Bus.emit('quizDone', { id: def.id, ok });
    }
    box.addEventListener('pointerdown', () => { if (box.classList.contains('live')) active = api; });
    const api = { next, box, destroy: () => clean() };
    return api;
  }
  addEventListener('keydown', e => {
    if (e.key === 'Enter' && active && active.box.isConnected) {
      const nb = active.box.querySelector('.qctrl .btn.primary') || active.box.querySelector('.qinput .wok:not(:disabled)');
      if (nb && document.activeElement !== nb) { e.preventDefault(); nb.click(); }
    }
  });
  return { mount, get active() { return active; } };
})();

/* pomocník pro tvorbu možností: správná + náhodné jiné (bez duplicit) */
function makeChoices(correct, pool, n = 4) {
  const rest = shuffle([...new Set(pool)].filter(x => x !== correct)).slice(0, n - 1);
  return shuffle([correct, ...rest]);
}
