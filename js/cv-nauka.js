/* Cvičebnice: velké sady generovaných cvičení. Tento soubor: společné pomůcky, Všeobecná hudební nauka a Nauka o nástrojích.
   Kapitoly mají vlastní předmět v `k` (predmety.js ho nepřepíše). */
'use strict';
const CV = (() => {
  const nm = p => T.name(p, { oct: false });
  const Nm = p => T.cap(nm(p));
  const tone = (alt = true, oct = 4) => T.P(rnd(7), alt ? pick([-1, 0, 0, 0, 1]) : 0, oct);
  const semis = iv => T.midi(T.up(T.P(1, 0, 4), iv)) - T.midi(T.P(1, 0, 4));
  const plural = (n, a, b, c) => `${n} ${n === 1 ? a : n > 1 && n < 5 ? b : c}`;
  const pt = n => plural(n, 'půltón', 'půltóny', 'půltónů');
  /* otázky [otázka, správně, [špatně]] */
  const qa = (id, title, list, desc) => ({ id, title, desc: desc || `${list.length} otázek, pořadí náhodné.`, gen: () => { const [q, a, w] = pick(list); return { html: q, choices: shuffle([a, ...w]), answer: a, explain: a }; } });
  /* otázky [pojem, význam] obousměrně, špatné odpovědi ze stejné skupiny */
  function terms(id, title, list, desc) {
    return {
      id, title, desc: desc || `${list.length} pojmů, ptá se oběma směry.`,
      options: [{ key: 'dir', label: 'Směr', values: [['mix', 'náhodně'], ['p', 'pojem → význam'], ['v', 'význam → pojem']] }],
      gen: o => {
        const [a, v, g] = pick(list);
        const same = list.filter(x => x[2] === g && x[0] !== a), pool = same.length >= 3 ? same : list.filter(x => x[0] !== a);
        const dir = o.dir === 'mix' ? pick(['p', 'v']) : o.dir;
        const wr = shuffle(pool).slice(0, 3);
        return dir === 'p'
          ? { html: `Co znamená <b>${a}</b>?`, choices: shuffle([v, ...wr.map(x => x[1])]), answer: v, explain: `${a} = ${v}` }
          : { html: `Jak se řekne <b>${v}</b>?`, choices: shuffle([a, ...wr.map(x => x[0])]), answer: a, explain: `${v} = ${a}` };
      },
    };
  }
  /* kapitola cvičebnice */
  function chapter(o) {
    const defs = o.sets.flatMap(s => s[2]);
    Chapters.push({
      id: o.id, part: o.part, subj: o.k, n: 0, title: o.title, short: o.short, lead: o.lead,
      quizzes: defs.map(d => d.id),
      render(b) {
        b.append(Box('tip', `<p>${defs.length} cvičení, většina se generuje znovu při každém příkladu, takže se neopakují. U každého cvičení lze zadat hodnocení nebo připomínku.${o.tip ? ' ' + o.tip : ''}</p>`));
        o.sets.forEach(([sid, t, ds, intro]) => b.append(Sec(sid, t, intro ? P_(intro) : null, ...ds.map(Ex))));
      },
    });
    (CV.byK[o.k] = CV.byK[o.k] || []).push(...defs);
    if (o.ear) App.EarSets.push(...o.ear);
  }
  /* tóny vedle správného: stejný kmen s jinou posuvkou a sousední kmeny */
  function nearTones(p) {
    const c = [-1, 0, 1].filter(a => a !== p.alt).map(a => ({ ...p, alt: a }));
    c.push({ ...T.fromDia(T.dia(p) + 1), alt: p.alt }, { ...T.fromDia(T.dia(p) - 1), alt: p.alt });
    return c;
  }
  /* akord bez pádu: když tón nejde zapsat (víc než dvě posuvky), vrátí [null] */
  const chord = (r, k, i = 0) => { if (!r) return [null]; try { return T.chord(r, k, i); } catch { return [null]; } };
  return { nm, Nm, tone, semis, plural, pt, qa, terms, chapter, nearTones, chord, byK: {} };
})();

/* ================= Všeobecná hudební nauka ================= */
(() => {
  const { nm, Nm, tone, semis, pt, terms, chapter, nearTones } = CV;
  const SET = {
    zakl: ['m2', 'v2', 'm3', 'v3', 'č4', 'č5', 'm6', 'v6', 'm7', 'v7', 'č8'],
    alt: ['m2', 'v2', 'zv2', 'm3', 'v3', 'zm4', 'č4', 'zv4', 'zm5', 'č5', 'zv5', 'm6', 'v6', 'zv6', 'zm7', 'm7', 'v7', 'č8'],
    slozene: ['m9', 'v9', 'm10', 'v10', 'č11', 'zv11', 'č12', 'm13', 'v13', 'č15'],
  };
  const ivUrci = {
    id: 'cv-iv-zapis', title: 'Určete interval ze zápisu', desc: 'Dva tóny v osnově, melodicky nebo harmonicky.',
    options: [{ key: 'set', label: 'Intervaly', values: [['zakl', 'čisté, malé a velké'], ['alt', 'i zvětšené a zmenšené'], ['slozene', 'složené (nona až kvintdecima)']] }],
    gen: o => {
      let p, q, iv;
      do { iv = pick(SET[o.set]); p = o.set === 'slozene' ? T.P(rnd(5), pick([0, 0, -1, 1]), 4) : tone(o.set !== 'zakl'); q = T.up(p, iv); } while (!q || Math.abs(q.alt) > 1 || T.midi(q) > 91);
      const harm = Math.random() < 0.5;
      return {
        html: `Jaký interval je v osnově? <span class="mut">(${harm ? 'harmonicky' : 'melodicky'})</span>`,
        staff: { staves: [{ clef: 'g' }], items: harm ? [{ t: 'n', d: 'w', ps: [p, q] }] : [{ t: 'n', d: 'w', ps: [p] }, { t: 'n', d: 'w', ps: [q] }], minWidth: 240 },
        choices: makeChoices(T.ivName(iv), SET[o.set].map(T.ivName), 4), answer: T.ivName(iv),
        play: () => harm ? Snd.chord([T.midi(p), T.midi(q)]) : Snd.melody([T.midi(p), T.midi(q)], 0.7),
        explain: `${T.name(p)} – ${T.name(q)}: ${T.ivName(iv)}, ${pt(T.midi(q) - T.midi(p))}`,
      };
    },
  };
  const ivDolu = {
    id: 'cv-iv-dolu', title: 'Postavte interval nahoru i dolů', desc: 'Vyberte tón, nebo ho zapište do osnovy.',
    options: [{ key: 'dir', label: 'Směr', values: [['mix', 'náhodně'], ['1', 'nahoru'], ['-1', 'dolů']] }, { key: 'set', label: 'Intervaly', values: [['zakl', 'čisté, malé a velké'], ['alt', 'i zvětšené a zmenšené']] }],
    gen: o => {
      let p, q, iv, dir;
      do { dir = o.dir === 'mix' ? pick([1, -1]) : +o.dir; iv = pick(SET[o.set].filter(x => x !== 'č8')); p = T.P(rnd(7), pick([-1, 0, 0, 1]), dir > 0 ? 4 : 5); q = dir > 0 ? T.up(p, iv) : T.down(p, iv); } while (!q || Math.abs(q.alt) > 1);
      const ch = [q, ...shuffle(nearTones(q)).slice(0, 3)];
      return {
        html: `Postavte <b>${T.ivAcc(iv)}</b> ${dir > 0 ? 'nahoru' : 'dolů'} od tónu <b>${T.name(p)}</b>.`,
        choices: shuffle(ch.map(x => ({ label: T.name(x), value: T.name(x) }))), answer: T.name(q),
        write: { target: [q], items: [{ t: 'n', d: 'w', ps: [p] }], hint: `Zapište jen hledaný tón (${dir > 0 ? 'nad' : 'pod'} zadaný). Posuvku vyberte předem.` },
        play: () => Snd.melody([T.midi(p), T.midi(q)], 0.7),
        explain: `${T.name(p)} → ${T.name(q)} (${pt(Math.abs(T.midi(q) - T.midi(p)))})`,
      };
    },
  };
  const ivPul = {
    id: 'cv-iv-pultony', title: 'Kolik půltónů má interval', desc: 'A naopak: který interval má daný počet půltónů.',
    gen: () => {
      const iv = pick(SET.alt.filter(x => x !== 'č8').concat(['č8', 'v9', 'm10']));
      const s = semis(iv);
      if (s > 12 || Math.random() < 0.6) return { html: `Kolik půltónů má <b>${T.ivName(iv)}</b>?`, choices: makeChoices(String(s), [s - 2, s - 1, s + 1, s + 2].filter(x => x > 0).map(String), 4), answer: String(s), explain: `${T.ivName(iv)} = ${pt(s)}` };
      const ok = SET.alt.concat(['č8']).filter(x => semis(x) === s).map(T.ivName);
      const wr = SET.alt.filter(x => Math.abs(semis(x) - s) === 1 || Math.abs(semis(x) - s) === 2).map(T.ivName);
      const a = pick(ok);
      return { html: `Který interval má <b>${pt(s)}</b>?`, choices: makeChoices(a, wr, 4), answer: a, explain: `${pt(s)}: ${ok.join(', ')}` };
    },
  };
  const ENH = ['zv1', 'm2', 'v2', 'zm3', 'zv2', 'm3', 'v3', 'zm4', 'zv3', 'č4', 'zv4', 'zm5', 'č5', 'zm6', 'zv5', 'm6', 'v6', 'zm7', 'zv6', 'm7', 'v7', 'zm8'];
  const ivEnh = {
    id: 'cv-iv-enh', title: 'Enharmonicky stejné intervaly', desc: 'Intervaly, které znějí stejně, ale píšou se jinak.',
    gen: () => {
      let iv, same;
      do { iv = pick(ENH); same = ENH.filter(x => x !== iv && semis(x) === semis(iv)); } while (!same.length);
      const a = pick(same), wr = ENH.filter(x => semis(x) !== semis(iv) && Math.abs(semis(x) - semis(iv)) <= 2);
      return { html: `Který interval zní stejně jako <b>${T.ivName(iv)}</b>?`, choices: makeChoices(T.ivName(a), wr.map(T.ivName), 4), answer: T.ivName(a), explain: `oba mají ${pt(semis(iv))}: c – ${nm(T.up(T.P(0, 0, 4), iv))} a c – ${nm(T.up(T.P(0, 0, 4), a))}` };
    },
  };

  /* tóniny a stupnice */
  const KS = T.KEYS.filter(k => Math.abs(k.acc) <= 7);
  const kName = k => k.name;
  const tonPredz = {
    id: 'cv-ton-predz', title: 'Tónina → předznamenání', desc: 'Počet a druh předznamenání, pořadí křížků a béček.',
    gen: () => {
      const t = rnd(3);
      if (t === 0) { const k = pick(KS); return { html: `Kolik předznamenání má <b>${kName(k)}</b>?`, choices: makeChoices(T.accText(k.acc), [-3, -2, -1, 1, 2, 3].map(d => k.acc + d).filter(a => Math.abs(a) <= 7).map(T.accText), 4), answer: T.accText(k.acc), explain: `${kName(k)}: ${T.accText(k.acc)}${k.acc ? ' (' + T.accList(k.acc).join(', ') + ')' : ''}` }; }
      if (t === 1) { const sh = Math.random() < 0.5, n = 1 + rnd(7), L = T.accList(sh ? 7 : -7); return { html: `Který tón je <b>${n}. ${sh ? 'křížek' : 'béčko'}</b> v předznamenání?`, choices: makeChoices(L[n - 1], L, 4), answer: L[n - 1], explain: `pořadí: ${L.join(', ')}` }; }
      const k = pick(KS.filter(x => x.acc)), L = T.accList(k.acc), last = L[L.length - 1];
      return { html: `Které je <b>poslední</b> ${k.acc > 0 ? 'křížek' : 'béčko'} v předznamenání <b>${kName(k)}</b>?`, choices: makeChoices(last, T.accList(k.acc > 0 ? 7 : -7), 4), answer: last, explain: `${kName(k)}: ${L.join(', ')}` };
    },
  };
  const tonPrib = {
    id: 'cv-ton-pribuzne', title: 'Kvintový kruh a příbuzné tóniny', desc: 'Dominantová, subdominantová, paralelní a stejnojmenná tónina.',
    gen: () => {
      const k = pick(KS.filter(x => Math.abs(x.acc) <= 6));
      const rel = pick(['D', 'S', 'P', 'St']);
      let a;
      if (rel === 'D') a = T.keyByAcc(k.acc + 1, k.mode);
      if (rel === 'S') a = T.keyByAcc(k.acc - 1, k.mode);
      if (rel === 'P') a = T.keyByAcc(k.acc, k.mode === 'dur' ? 'moll' : 'dur');
      if (rel === 'St') a = KS.find(x => x.mode !== k.mode && x.tonic.step === k.tonic.step && x.tonic.alt === k.tonic.alt);
      if (!a) return tonPrib.gen();
      const wr = KS.filter(x => x !== a && x !== k && Math.abs(x.acc - k.acc) <= 3).map(kName);
      const L = { D: 'dominantová (o kvintu výš)', S: 'subdominantová (o kvintu níž)', P: 'paralelní (stejné předznamenání)', St: 'stejnojmenná (stejná tónika)' }[rel];
      return { html: `Která tónina je k <b>${kName(k)}</b> ${L}?`, choices: makeChoices(kName(a), wr, 4), answer: kName(a), explain: `${kName(a)} (${T.accText(a.acc)})` };
    },
  };
  const tonStupen = {
    id: 'cv-ton-stupen', title: 'Kolikátý stupeň', desc: 'Který tón je daným stupněm stupnice (dur, moll aiolská, harmonická, melodická).',
    gen: () => {
      const k = pick(KS.filter(x => Math.abs(x.acc) <= 6));
      const kind = k.mode === 'dur' ? 'dur' : pick(['aiol', 'harm', 'mel']);
      const sc = T.scale(k.tonic, kind), n = 2 + rnd(6), p = sc[n - 1];
      const ch = [p, ...shuffle(nearTones(p)).slice(0, 3)].map(nm);
      return { html: `Který tón je <b>${n}. stupněm</b> stupnice <b>${k.mode === 'dur' ? k.name : `${nm(k.tonic)} moll ${{ aiol: 'aiolská', harm: 'harmonická', mel: 'melodická (vzestupně)' }[kind]}`}</b>?`, choices: shuffle([...new Set(ch)]), answer: nm(p), explain: sc.slice(0, 7).map(nm).join(' – ') };
    },
  };
  const SC_SET = { dm: ['dur', 'aiol', 'harm', 'mel'], mody: ['dur', 'dor', 'fryg', 'lyd', 'mix', 'aiol', 'lokr'], vse: ['dur', 'aiol', 'harm', 'mel', 'dor', 'fryg', 'lyd', 'mix', 'lokr', 'pent', 'pentm', 'blues', 'celo'] };
  const stupZapis = {
    id: 'cv-stup-zapis', title: 'Poznejte stupnici ze zápisu', desc: 'Stupnice je napsaná bez předznamenání, s posuvkami u not.',
    options: [{ key: 'set', label: 'Stupnice', values: [['dm', 'dur a tři moll'], ['mody', 'církevní mody'], ['vse', 'všechny včetně pentatoniky, blues, celotónové']] }],
    gen: o => {
      let t, kind, sc;
      do { kind = pick(SC_SET[o.set]); t = T.P(rnd(7), pick([0, 0, 0, -1, 1]), 4); sc = T.scale(t, kind); } while (sc.some(p => !p || Math.abs(p.alt) > 1));
      return {
        html: `Jaká stupnice je v osnově? <span class="mut">(od tónu ${nm(t)})</span>`,
        staff: { staves: [{ clef: 'g' }], items: sc.map(p => ({ t: 'n', d: 'q', ps: [p] })), minWidth: 380 },
        choices: makeChoices(T.SCALES[kind].n, SC_SET[o.set].map(k => T.SCALES[k].n), 4), answer: T.SCALES[kind].n,
        play: () => Snd.melody(sc.map(T.midi), 0.32, 0.3), explain: `${nm(t)} ${T.SCALES[kind].n}: ${sc.map(nm).join(' ')}`,
      };
    },
  };

  /* akordy */
  const K3 = ['dur', 'moll', 'zv', 'zm'], K7 = ['v7', 'd7', 'm7', 'mv7', 'hz7', 'zm7', 'zv7'];
  const invN = (k, i) => (T.CHORDS[k].iv.length === 3 ? T.INV3 : T.INV4)[i];
  const lab = (r, k, i) => `${Nm(r)} – ${T.CHORDS[k].n}, ${invN(k, i)}`;
  const akUrci = {
    id: 'cv-ak-urci', title: 'Určete akord a jeho obrat', desc: 'Základní tón, druh a obrat kvintakordu nebo septakordu.',
    options: [{ key: 'set', label: 'Akordy', values: [['3', 'kvintakordy'], ['7', 'septakordy'], ['37', 'obojí']] }, { key: 'how', label: 'Zadání', values: [['staff', 'v osnově'], ['txt', 'názvy tónů'], ['mix', 'náhodně']] }],
    gen: o => {
      const kinds = o.set === '3' ? K3 : o.set === '7' ? K7 : [...K3, ...K7];
      let r, k, i, ps;
      do { k = pick(kinds); r = tone(); i = rnd(T.CHORDS[k].iv.length); ps = CV.chord(r, k, i); } while (ps.some(p => !p || Math.abs(p.alt) > 1));
      const ok = lab(r, k, i), n = T.CHORDS[k].iv.length;
      const wr = new Set([lab(r, pick(kinds.filter(x => x !== k && T.CHORDS[x].iv.length === n)), i), lab(r, k, (i + 1 + rnd(n - 1)) % n), lab(ps[0], k, 0), lab(r, pick(kinds.filter(x => x !== k && T.CHORDS[x].iv.length === n)), (i + 1) % n)]);
      wr.delete(ok);
      for (let g = 0; wr.size < 3 && g < 50; g++) { const k2 = pick(kinds), r2 = tone(), x = lab(r2, k2, rnd(T.CHORDS[k2].iv.length)); if (x !== ok) wr.add(x); }
      const how = o.how === 'mix' ? pick(['staff', 'txt']) : o.how;
      return {
        html: how === 'staff' ? 'Jaký akord je v osnově?' : `Jaký akord tvoří tóny <b>${ps.map(nm).join(' – ')}</b> (zdola nahoru)?`,
        staff: how === 'staff' ? { staves: [{ clef: 'g' }], items: [{ t: 'n', d: 'w', ps }], minWidth: 200 } : null,
        choices: shuffle([ok, ...[...wr].slice(0, 3)]), answer: ok, play: () => Snd.chord(ps.map(T.midi)),
        explain: `${ok}; základní tvar: ${CV.chord(r, k, 0).map(nm).join(' – ')}`,
      };
    },
  };
  const akStavba = {
    id: 'cv-ak-stavba', title: 'Stavba akordů z tercií', desc: 'Z jakých tercií se akord skládá a naopak.',
    gen: () => {
      const k = pick([...K3, ...K7]), ps = CV.chord(T.P(0, 0, 4), k);
      const st = ps.slice(1).map((p, j) => T.interval(ps[j], p).name.replace('tercie', 't.')).join(' + ');
      const kinds = T.CHORDS[k].iv.length === 3 ? K3 : K7;
      if (Math.random() < 0.5) return { html: `Akord složený z tercií <b>${st}</b> (zdola) je:`, choices: makeChoices(T.CHORDS[k].n, kinds.map(x => T.CHORDS[x].n), 4), answer: T.CHORDS[k].n, explain: `${T.CHORDS[k].n}: např. ${ps.map(nm).join(' – ')}` };
      const all = kinds.map(x => { const q = CV.chord(T.P(0, 0, 4), x); return q.slice(1).map((p, j) => T.interval(q[j], p).name.replace('tercie', 't.')).join(' + '); });
      return { html: `Z jakých tercií (zdola) se skládá <b>${T.CHORDS[k].n}</b>?`, choices: makeChoices(st, all, 4), answer: st, explain: `${T.CHORDS[k].n}: ${st}` };
    },
  };
  const akPostav = {
    id: 'cv-ak-postav', title: 'Postavte akord od tónu', desc: 'Vyberte správné tóny, nebo akord zahrajte či zapište.',
    options: [{ key: 'set', label: 'Akordy', values: [['3', 'kvintakordy'], ['7', 'septakordy']] }],
    gen: o => {
      const kinds = o.set === '3' ? K3 : K7;
      let r, k, ps;
      do { k = pick(kinds); r = tone(); ps = CV.chord(r, k); } while (ps.some(p => !p || Math.abs(p.alt) > 1));
      const txt = x => x.map(nm).join(' – ');
      const wr = kinds.filter(x => x !== k).map(x => CV.chord(r, x)).filter(x => x.every(Boolean)).map(txt);
      return {
        html: `Postavte <b>${T.CHORDS[k].n}</b> od tónu <b>${T.name(r)}</b> (základní tvar).`,
        choices: makeChoices(txt(ps), wr, 4), answer: txt(ps),
        expect: { notes: ps.map(T.midi), pc: true }, write: { target: ps, chord: true, hint: 'Zapište všechny tóny akordu nad sebe. Posuvku vyberte předem.' },
        play: () => Snd.chord(ps.map(T.midi)), explain: txt(ps),
      };
    },
  };

  /* rytmus a takt */
  const VAL = [['celá', 16], ['půlová', 8], ['čtvrťová', 4], ['osminová', 2], ['šestnáctinová', 1]];
  const dotN = [['', 1], [' s tečkou', 1.5], [' se dvěma tečkami', 1.75]];
  const rytmus = {
    id: 'cv-rytmus-pocty', title: 'Hodnoty not a takty', desc: 'Počítání hodnot, teček, druhů taktu.',
    gen: () => {
      const t = rnd(4);
      if (t === 0) {
        let v, d; do { v = pick(VAL.slice(0, 3)); d = pick(dotN); } while (v[1] * d[1] % 1);
        const u = pick(VAL.filter(x => x[1] < v[1] && (v[1] * d[1]) % x[1] === 0)), n = v[1] * d[1] / u[1];
        return { html: `Kolik ${u[0].replace(/á$/, 'ých')} not trvá jedna ${v[0]}${d[0]}?`, choices: makeChoices(String(n), [n - 1, n + 1, n * 2, n / 2, n - 2].filter(x => x > 0 && x % 1 === 0).map(String), 4), answer: String(n), explain: `${v[0]}${d[0]} = ${n} × ${u[0]}` };
      }
      if (t === 1) {
        const [num, den] = pick([[2, 4], [3, 4], [4, 4], [5, 4], [6, 8], [7, 8], [9, 8], [12, 8], [2, 2], [3, 8], [3, 2], [5, 8]]);
        const u = pick(VAL.filter(x => x[1] <= 16 / den));
        const n = num * (16 / den) / u[1];
        return { html: `Kolik ${u[0].replace(/á$/, 'ých')} not se vejde do taktu <b>${num}/${den}</b>?`, choices: makeChoices(String(n), [n - 1, n + 1, n * 2, n / 2, n + 2].filter(x => x > 0 && x % 1 === 0).map(String), 4), answer: String(n), explain: `${num}/${den} = ${num} × ${den === 4 ? 'čtvrťová' : den === 8 ? 'osminová' : 'půlová'} = ${n} × ${u[0]}` };
      }
      if (t === 2) {
        const L = [['2/4', 'jednoduchý, dvoudobý'], ['3/4', 'jednoduchý, třídobý'], ['4/4', 'složený, čtyřdobý (2 + 2)'], ['6/8', 'složený, šestidobý (3 + 3)'], ['9/8', 'složený, devítidobý (3 + 3 + 3)'], ['12/8', 'složený, dvanáctidobý (3 + 3 + 3 + 3)'], ['5/4', 'smíšený, pětidobý (2 + 3 nebo 3 + 2)'], ['7/8', 'smíšený, sedmidobý (např. 2 + 2 + 3)'], ['3/8', 'jednoduchý, třídobý']];
        const [m, a] = pick(L);
        return { html: `Jaký je takt <b>${m}</b>?`, choices: makeChoices(a, L.map(x => x[1]), 4), answer: a, explain: `${m}: ${a}` };
      }
      const L = [['trioly', 'tři noty místo dvou stejné hodnoty'], ['duoly', 'dvě noty místo tří (v trojdobém dělení)'], ['kvintoly', 'pět not místo čtyř'], ['sextoly', 'šest not místo čtyř'], ['synkopa', 'přenesení přízvuku z těžké doby na lehkou'], ['předtaktí', 'neúplný takt na začátku skladby'], ['ligatura', 'oblouk spojující dvě noty stejné výšky v jednu delší'], ['koruna (fermata)', 'prodloužení noty nebo pomlky podle uvážení']];
      const [m, a] = pick(L);
      return { html: `Co je <b>${m}</b>?`, choices: makeChoices(a, L.map(x => x[1]), 4), answer: a, explain: `${m}: ${a}` };
    },
  };

  /* hudební názvosloví – velký slovník */
  const TERMS = [
    ['largo', 'velmi pomalu, široce', 't'], ['lento', 'pomalu', 't'], ['adagio', 'pomalu, klidně', 't'], ['grave', 'vážně, velmi pomalu', 't'], ['larghetto', 'o něco rychleji než largo', 't'],
    ['andante', 'krokem, mírně', 't'], ['andantino', 'o něco rychleji než andante', 't'], ['moderato', 'mírně', 't'], ['allegretto', 'dost rychle, méně než allegro', 't'], ['allegro', 'rychle, vesele', 't'],
    ['vivace', 'živě', 't'], ['presto', 'velmi rychle', 't'], ['prestissimo', 'co nejrychleji', 't'], ['accelerando', 'zrychlovat', 'z'], ['ritardando', 'zpomalovat', 'z'], ['rallentando', 'zvolňovat', 'z'],
    ['ritenuto', 'náhle zdržet', 'z'], ['a tempo', 'v původním tempu', 'z'], ['tempo primo', 'jako na začátku', 'z'], ['rubato', 'volně v tempu, s pružným rytmem', 'z'], ['stringendo', 'zrychlovat a zesilovat napětí', 'z'], ['allargando', 'rozšiřovat, zpomalovat a zesilovat', 'z'], ['l’istesso tempo', 'stejné tempo', 'z'], ['meno mosso', 'méně pohyblivě', 'z'], ['più mosso', 'pohyblivěji', 'z'],
    ['pianissimo', 'velmi slabě', 'd'], ['piano', 'slabě', 'd'], ['mezzopiano', 'středně slabě', 'd'], ['mezzoforte', 'středně silně', 'd'], ['forte', 'silně', 'd'], ['fortissimo', 'velmi silně', 'd'],
    ['crescendo', 'zesilovat', 'd'], ['decrescendo', 'zeslabovat', 'd'], ['diminuendo', 'zeslabovat (i ubírat na výrazu)', 'd'], ['sforzato', 'náhlý důraz na jednom tónu', 'd'], ['fortepiano', 'silně a ihned slabě', 'd'], ['morendo', 'odumírajíc, slábnout až do ztracena', 'd'], ['subito piano', 'náhle slabě', 'd'], ['smorzando', 'utlumit, uhasínat', 'd'],
    ['legato', 'vázaně', 'a'], ['staccato', 'krátce, odraženě', 'a'], ['portato', 'nesené, mírně oddělené', 'a'], ['tenuto', 'podržet tón v plné délce', 'a'], ['marcato', 'zdůrazněně', 'a'], ['pizzicato', 'drnkat prsty (u smyčců)', 'a'],
    ['arco', 'smyčcem (po pizzicatu)', 'a'], ['col legno', 'dřevem smyčce', 'a'], ['sul ponticello', 'u kobylky', 'a'], ['sul tasto', 'nad hmatníkem', 'a'], ['con sordino', 's dusítkem', 'a'], ['senza sordino', 'bez dusítka', 'a'], ['glissando', 'klouzavě přes všechny tóny', 'a'], ['tremolo', 'rychlé opakování tónu', 'a'], ['divisi', 'rozdělit hlasy (smyčce)', 'a'], ['una corda', 'levý pedál klavíru', 'a'],
    ['cantabile', 'zpěvně', 'c'], ['dolce', 'sladce, něžně', 'c'], ['espressivo', 'výrazně', 'c'], ['grazioso', 'půvabně', 'c'], ['maestoso', 'majestátně, vznešeně', 'c'], ['scherzando', 'žertovně', 'c'], ['agitato', 'vzrušeně', 'c'], ['tranquillo', 'klidně', 'c'], ['animato', 'oživeně', 'c'], ['con brio', 's ohněm, svěže', 'c'], ['con fuoco', 'ohnivě', 'c'], ['lamentoso', 'naříkavě', 'c'], ['leggiero', 'lehce', 'c'], ['pesante', 'těžce', 'c'], ['sostenuto', 'zdrženlivě, vydržovaně', 'c'], ['giocoso', 'hravě, vesele', 'c'], ['misterioso', 'tajemně', 'c'], ['risoluto', 'rozhodně', 'c'], ['sotto voce', 'polohlasem, tlumeně', 'c'], ['mesto', 'smutně', 'c'],
    ['da capo (D.C.)', 'od začátku', 'r'], ['dal segno (D.S.)', 'od znaménka', 'r'], ['al fine', 'až do slova fine', 'r'], ['coda', 'závěrečný úsek skladby', 'r'], ['volta', 'koncovka opakování (1., 2. konec)', 'r'], ['attacca', 'navázat bez přestávky', 'r'], ['tacet', 'nehraje (celý úsek)', 'r'], ['simile', 'podobně, pokračovat stejně', 'r'], ['ad libitum', 'podle libosti', 'r'], ['ossia', 'nebo (jiné, obvykle snazší provedení)', 'r'], ['tutti', 'všichni', 'r'], ['solo', 'sám, jeden hráč', 'r'], ['ottava (8va)', 'hrát o oktávu výš, než je psáno', 'r'], ['loco', 'hrát, jak je psáno (po 8va)', 'r'],
    ['molto', 'velmi', 'm'], ['poco', 'trochu', 'm'], ['poco a poco', 'pozvolna, postupně', 'm'], ['assai', 'velmi, dosti', 'm'], ['non troppo', 'ne příliš', 'm'], ['sempre', 'stále', 'm'], ['più', 'více', 'm'], ['meno', 'méně', 'm'], ['quasi', 'jakoby, skoro', 'm'], ['subito', 'náhle', 'm'], ['ma non troppo', 'ale ne příliš', 'm'], ['con moto', 's pohybem', 'm'],
  ];
  const nazvo = terms('cv-nazvoslovi', 'Velký slovník hudebního názvosloví', TERMS, `${TERMS.length} italských výrazů: tempo, změny tempa, dynamika, artikulace, charakter, repetice, přívlastky.`);

  chapter({
    id: 'cv-hn', part: 1, k: 'hn', title: 'Cvičebnice nauky', short: 'intervaly, tóniny, stupnice, akordy, rytmus, názvosloví: stovky příkladů',
    lead: 'Velká sada cvičení k celé Všeobecné hudební nauce. Příklady se generují, takže se dá procvičovat donekonečna.',
    sets: [
      ['intervaly', 'Intervaly', [ivUrci, ivDolu, ivPul, ivEnh]],
      ['toniny', 'Tóniny a stupnice', [tonPredz, tonPrib, tonStupen, stupZapis]],
      ['akordy', 'Akordy', [akUrci, akStavba, akPostav]],
      ['rytmus', 'Rytmus a takt', [rytmus]],
      ['nazvoslovi', 'Názvosloví', [nazvo]],
    ],
  });
})();

/* ================= Nauka o nástrojích: transpozice a otázky ================= */
(() => {
  const { chapter, qa } = CV;
  /* nástroj, o kolik zní níž (−) nebo výš (+) než zápis */
  const TR = [
    ['klarinet in B', 'v2', -1], ['klarinet in A', 'm3', -1], ['klarinet in Es', 'm3', 1], ['basklarinet in B', 'v9', -1], ['trubka in B', 'v2', -1], ['křídlovka in B', 'v2', -1],
    ['lesní roh in F', 'č5', -1], ['anglický roh (in F)', 'č5', -1], ['altová flétna (in G)', 'č4', -1], ['sopránový saxofon in B', 'v2', -1], ['altový saxofon in Es', 'v6', -1],
    ['tenorový saxofon in B', 'v9', -1], ['barytonový saxofon in Es', 'v13', -1], ['pikola', 'č8', 1], ['kontrabas', 'č8', -1], ['kytara', 'č8', -1], ['zvonkohra', 'č15', 1], ['celesta', 'č8', 1], ['kontrafagot', 'č8', -1],
  ];
  const transp = {
    id: 'cv-transpozice', title: 'Transpoziční nástroje', desc: 'Co zazní ze zapsaného tónu a jak zapsat tón, který má znít.',
    options: [{ key: 'dir', label: 'Otázka', values: [['mix', 'náhodně'], ['zni', 'zapsáno → zní'], ['zap', 'má znít → zapíšu']] }],
    gen: o => {
      const [ins, iv, d] = pick(TR);
      const dir = o.dir === 'mix' ? pick(['zni', 'zap']) : o.dir;
      let w, s;
      do { w = T.P(rnd(7), pick([-1, 0, 0, 1]), 4 + rnd(2)); s = d > 0 ? T.up(w, iv) : T.down(w, iv); } while (!s || Math.abs(s.alt) > 1);
      const [given, ans] = dir === 'zni' ? [w, s] : [s, w];
      const other = ['v2', 'm3', 'č4', 'č5', 'v6', 'č8'].filter(x => x !== iv);
      const nmOk = q => q && q.oct >= 1 && q.oct <= 8 ? T.name(q) : null; // mimo rozsah zápisu (víc než pět čárek) se tón nenabízí
      const wr = new Set([T.name(given), ...other.map(x => nmOk(dir === 'zni' ? (d > 0 ? T.up(w, x) : T.down(w, x)) : (d > 0 ? T.down(s, x) : T.up(s, x)))), nmOk(dir === 'zni' ? (d > 0 ? T.down(w, iv) : T.up(w, iv)) : (d > 0 ? T.up(s, iv) : T.down(s, iv)))]);
      wr.delete(T.name(ans)); wr.delete(undefined); wr.delete(null);
      return {
        html: dir === 'zni' ? `<b>${ins}</b>: zapsané <b>${T.name(w)}</b> – jaký tón skutečně zazní?` : `<b>${ins}</b>: má znít <b>${T.name(s)}</b> – jaký tón zapíšete?`,
        choices: shuffle([T.name(ans), ...shuffle([...wr]).slice(0, 3)]), answer: T.name(ans),
        explain: `${ins} zní o ${T.ivName(iv)} ${d > 0 ? 'výš' : 'níž'}, než se píše: zápis ${T.name(w)} → zní ${T.name(s)}`,
      };
    },
  };
  const NAN_QA = [
    ['Do které skupiny patří saxofon podle způsobu tvoření tónu?', 'dřevěné dechové (jednoplátkový jazýček)', ['žesťové', 'dvouplátkové', 'retné']], ['Který nástroj má dvojitý plátek?', 'hoboj', ['klarinet', 'saxofon', 'příčná flétna']],
    ['Který dechový nástroj přefukuje do duodecimy?', 'klarinet', ['hoboj', 'fagot', 'flétna']], ['Čím se mění výška tónu u trombonu?', 'snižcem (tahem)', ['ventily', 'klapkami', 'pedály']],
    ['Kolik strun má běžný kontrabas v orchestru?', '4 (některé 5)', ['6', '3', '7']], ['Jak jsou laděny housle?', 'g – d¹ – a¹ – e²', ['c – g – d¹ – a¹', 'e – a – d¹ – g¹', 'G – D – A – E']],
    ['Jak je laděna viola?', 'c – g – d¹ – a¹', ['g – d¹ – a¹ – e²', 'C – G – d – a', 'E – A – D – G']], ['Jak je laděno violoncello?', 'C – G – d – a', ['c – g – d¹ – a¹', 'E₁ – A₁ – D – G', 'g – d¹ – a¹ – e²']],
    ['Jak je laděna kytara (zvukově)?', 'E – A – d – g – h – e¹', ['E – A – D – G – B – E v jedné oktávě', 'g – d¹ – a¹ – e²', 'D – A – d – g – h – d¹']], ['Ve kterém klíči hraje viola?', 'v altovém', ['v houslovém', 'v basovém', 'v tenorovém']],
    ['Kolik pedálů má koncertní harfa?', '7', ['3', '5', '12']], ['Co je hmatník?', 'deska na krku smyčcového nástroje, na kterou se tisknou struny', ['podpěra strun u kobylky', 'zvuková deska', 'ozvučný otvor']],
    ['Který nástroj nepatří mezi žestě?', 'saxofon', ['tuba', 'lesní roh', 'trubka']], ['Které bicí nástroje mají určitou výšku tónu?', 'tympány, xylofon, zvonkohra', ['malý buben, činely, triangl', 'velký buben, tamburína', 'kastaněty, tam-tam']],
    ['Jak se ladí tympány?', 'napětím blány (šrouby nebo pedálem)', ['velikostí paliček', 'množstvím vody', 'nelze je ladit']], ['Do které skupiny patří klavír podle Hornbostela a Sachse?', 'chordofony', ['idiofony', 'aerofony', 'membranofony']],
    ['Kam patří xylofon podle Hornbostela a Sachse?', 'idiofony', ['membranofony', 'chordofony', 'aerofony']], ['Kam patří varhany podle Hornbostela a Sachse?', 'aerofony', ['chordofony', 'idiofony', 'elektrofony']],
    ['Co je flažolet?', 'tón vzniklý lehkým dotykem struny v uzlu, zní alikvota', ['dvojhmat', 'trylek', 'tremolo smyčcem']], ['Kolik ventilů má obvykle trubka?', '3', ['4', '2', '5']],
    ['Jak se nazývá nejmenší flétna orchestru?', 'pikola', ['zobcová flétna', 'altová flétna', 'piccolo trubka']], ['Co dělá pravý pedál klavíru?', 'zvedne dusítka, struny doznívají', ['ztiší zvuk posunem mechaniky', 'podrží jen stisknuté tóny', 'transponuje o oktávu']],
    ['Kolik kláves má moderní klavír?', '88', ['76', '61', '92']], ['Jaký je nejnižší tón klavíru?', 'A₂', ['C₁', 'E₁', 'C₂']],
    ['Jak se jmenuje rozdělení smyčců na dvě skupiny v partituře?', 'divisi', ['tutti', 'unisono', 'col legno']], ['Pořadí skupin v partituře shora:', 'dřeva – žestě – bicí – (harfa, klavír) – sólisté/sbor – smyčce', ['smyčce – dřeva – žestě – bicí', 'žestě – dřeva – smyčce – bicí', 'bicí – žestě – dřeva – smyčce']],
    ['Co je komorní orchestr?', 'menší orchestr převážně smyčců, případně s několika dechy', ['orchestr bez smyčců', 'big band', 'dechová hudba']], ['Které nástroje tvoří smyčcové kvarteto?', '2 housle, viola, violoncello', ['housle, viola, violoncello, kontrabas', '2 housle, 2 violy', 'housle, violoncello, klavír, viola']],
    ['Jaké je obsazení klavírního tria?', 'klavír, housle, violoncello', ['klavír, viola, kontrabas', 'dva klavíry a housle', 'klavír, flétna, klarinet']], ['Co je big band?', 'jazzový orchestr: saxofony, trubky, trombony a rytmika', ['symfonický orchestr bez žesťů', 'smyčcový orchestr', 'dechová hudba s tubou']],
    ['Který nástroj ladí orchestr (dává a¹)?', 'hoboj', ['klarinet', 'první housle', 'fagot']], ['Kde vzniká tón u retných nástrojů (flétna)?', 'rozrážením proudu vzduchu o hranu', ['kmitáním plátku', 'kmitáním rtů v nátrubku', 'kmitáním blány']],
  ];
  chapter({
    id: 'cv-nan', part: 8, k: 'nan', title: 'Cvičebnice nástrojů', short: 'transpozice, ladění, skupiny, obsazení',
    lead: 'Transpoziční nástroje oběma směry a otázky ke stavbě nástrojů, ladění, třídění a obsazení těles.',
    sets: [['transpozice', 'Transpozice', [transp]], ['otazky', 'Otázky', [qa('cv-nan-qa', 'Nástroje a tělesa – otázky', NAN_QA)]]],
  });
})();
