/* Přijímačky: příprava k talentové zkoušce na Konzervatoř Jaroslava Ježka (obor Hudba a Zpěv, školní rok 2027/2028).
   Obsah podle dokumentů zveřejněných na kjj.cz (čteno 5. 12. 2026): přijímací řízení, požadavky zaměření,
   „Organizace, požadavky a kritéria hodnocení přijímací zkoušky – část hudebně teoretická“ a zkušební test s klíčem.
   Kapitoly mají předmět `pz` (záložka Přijímačky v predmety.js). Musí se načíst před predmety.js. */
'use strict';
const PZ = (() => {
  document.head.append(h('style', {}, '.pzrt{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.pzrtb{min-width:52px;justify-content:center}.pzrtb .smufl{font-family:Bravura;font-size:32px;line-height:1;display:inline-block;height:40px;padding-top:4px}.pzi{border-top:1px solid var(--rule);padding:10px 0}.pzi .wt{font:600 12px Inter,sans-serif;color:var(--accent2)}.pzh{margin-top:26px}'));
  const K = 'https://www.kjj.cz';
  const SRC = {
    rizeni: K + '/new2018/uchazeci/zajemci-o-studium-na-konzervatori/prijimaci-rizeni-do-1-rocniku-oboru-s-talentovou-zkouskou',
    ht: K + '/site/files/prijimaci_rizeni_HT_25_26.pdf',
    seminar: K + '/new2018/uchazeci/zajemci-o-studium-na-konzervatori/pripravny-seminar-hudebni-teorie',
    test: K + '/site/files/pripravne_kurzy/Zkusebni_test_z_hudebni_teorie.pdf',
    klic: K + '/site/files/pripravne_kurzy/Klic_k_testu_z_hudebni_teorie.pdf',
    obor: s => K + '/new2018/new2018/konzervator/zajemci-o-studium/pozadavky-' + s,
    muzikal: K + '/uchazeci/zajemci-o-studium-na-konzervatori/pozadavky-muzikal',
    vos: K + '/new2018/uchazeci/zajemci-o-studium-ve-vos/podminky-a-kriteria-hudba-zamereni-jazz',
  };
  const A = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
  const nm = p => T.name(p, { oct: false });
  const Nm = p => T.cap(nm(p));
  const seq = ps => ps.map(nm).join(' – ');
  const ok1 = ps => ps.every(p => p && Math.abs(p.alt) <= 1);
  const W = (ps, clef) => ({ staves: [{ clef }], items: ps.map(p => ({ t: 'n', d: 'w', ps: [p] })) });
  const lower = (ps, n = 1) => ps.map(p => T.P(p.step, p.alt, p.oct - n));
  /* zápis „melodicky v libovolné oktávě“: stejné názvy tónů ve stejném pořadí a stejné vzdálenosti mezi nimi */
  const relOk = (pl, tg) => pl.length === tg.length && pl.every((p, i) => p.step === tg[i].step && p.alt === tg[i].alt && (!i || T.dia(p) - T.dia(pl[i - 1]) === T.dia(tg[i]) - T.dia(tg[i - 1])));
  const CLEF = { key: 'clef', label: 'Klíč', values: [['g', 'houslový'], ['f', 'basový'], ['mix', 'střídat']] };
  const clefOf = o => o.clef === 'mix' ? pick(['g', 'f']) : (o.clef || 'g');
  const NAT = () => T.P(rnd(7), 0, 4);
  const ANY = () => T.P(rnd(7), pick([-1, 0, 0, 1]), 4);

  /* ================= PÍSEMNÁ ČÁST (podle zkušebního testu KJJ) ================= */
  const IV_Z = ['m2', 'v2', 'm3', 'v3', 'č4', 'č5', 'm6', 'v6', 'm7', 'v7', 'č8'];
  const IV_O = ['zv2', 'zm3', 'zv4', 'zm5', 'zv5', 'zm7', 'zv6', 'zm4'];
  const DIRW = { 1: 'nahoru', '-1': 'dolů' };
  const Q_IV = {
    id: 'pz-iv', title: 'Interval od zadaného tónu', desc: 'Jako ve zkušebním testu KJJ: od zadaného tónu vytvořit interval nahoru nebo dolů.',
    options: [{ key: 'dir', label: 'Směr', values: [['mix', 'nahoru i dolů'], [1, 'nahoru'], [-1, 'dolů']] }, { key: 'iv', label: 'Intervaly', values: [['z', 'velké, malé, čisté'], ['o', 'i zvětšené a zmenšené']] }, { key: 'st', label: 'Zadaný tón', values: [['n', 'bez posuvky'], ['a', 'i s posuvkou']] }, CLEF],
    gen: o => {
      let s, iv, dir, t, g = 0;
      do { s = o.st === 'a' ? ANY() : NAT(); iv = pick(o.iv === 'o' && Math.random() < 0.4 ? IV_O : IV_Z); dir = o.dir === 'mix' || o.dir == null ? pick([1, -1]) : +o.dir; t = dir > 0 ? T.up(s, iv) : T.down(s, iv); } while ((!t || Math.abs(t.alt) > 1) && g++ < 200);
      const clef = clefOf(o); if (clef === 'f') { s = lower([s])[0]; t = lower([t])[0]; }
      const name = T.ivName(iv), wrong = [T.P(t.step, t.alt + 1, t.oct), T.P(t.step, t.alt - 1, t.oct), T.fromDia(T.dia(t) + 1, t.alt), T.fromDia(T.dia(t) - 1, t.alt), dir > 0 ? T.down(s, iv) : T.up(s, iv)].filter(p => p && Math.abs(p.alt) <= 1).map(nm);
      return {
        html: `Od tónu <b>${nm(s)}</b> vytvořit <b>${T.ivAcc(iv)}</b> ${dir > 0 ? '↑ nahoru' : '↓ dolů'}.`,
        choices: makeChoices(nm(t), wrong, 4), answer: nm(t),
        write: { clef, items: [{ t: 'n', d: 'w', ps: [s] }], target: [t], hint: `Zapsat druhý tón intervalu (${DIRW[dir]} od zadaného). Posuvku vybrat předem tlačítkem.` },
        explain: `${name} ${DIRW[dir]} od ${nm(s)} = <b>${nm(t)}</b>`, solutionStaff: W([s, t], clef), solutionPlay: () => Snd.melody([T.midi(s), T.midi(t)]),
      };
    },
  };

  /* akordy: dur, moll a obraty, zmenšený a zvětšený kvintakord */
  const SIG = ['5', '6', '6/4'];
  const KNAME = { dur: 'dur', moll: 'moll', zm: 'zm', zv: 'zv' };
  const chName = (root, kind, inv) => `${kind === 'moll' ? nm(root) : Nm(root)} ${KNAME[kind]} ${SIG[inv]}`;
  const INV_LONG = ['kvintakord', 'sextakord', 'kvartsextakord'];
  const KLONG = { dur: 'durový', moll: 'mollový', zm: 'zmenšený', zv: 'zvětšený' };
  const pickChord = (o, kinds) => {
    let root, kind, inv, ps, g = 0;
    do { root = o.st === 'a' ? ANY() : pick([NAT(), NAT(), ANY()]); kind = pick(kinds); inv = kind === 'dur' || kind === 'moll' ? rnd(3) : 0; ps = T.chord(root, kind, inv); } while (!ok1(ps) && g++ < 200);
    return { root, kind, inv, ps };
  };
  const chordWrong = (root, kind, inv) => {
    const L = [];
    for (let i = 0; i < 3; i++) if (i !== inv && (kind === 'dur' || kind === 'moll')) L.push(T.chord(root, kind, i));
    ['dur', 'moll', 'zm', 'zv'].filter(k => k !== kind).forEach(k => L.push(T.chord(root, k, kind === 'dur' || kind === 'moll' ? inv : 0)));
    return L.filter(ok1).map(seq);
  };
  const Q_AKN = {
    id: 'pz-ak-nazev', title: 'Akord podle názvu', desc: 'Zapsat konkrétní durový, mollový, zmenšený nebo zvětšený kvintakord nebo jeho obrat (6 = sextakord, 6/4 = kvartsextakord). Zápis melodicky, noty za sebou.',
    options: [{ key: 'k', label: 'Akordy', values: [['all', 'dur, moll, zm, zv'], ['dm', 'jen dur a moll']] }, { key: 'st', label: 'Základní tón', values: [['m', 'většinou bez posuvky'], ['a', 'i s posuvkou']] }, CLEF],
    gen: o => {
      const { root, kind, inv, ps } = pickChord(o, o.k === 'dm' ? ['dur', 'moll'] : ['dur', 'dur', 'moll', 'moll', 'zm', 'zv']);
      const clef = clefOf(o), tg = clef === 'f' ? lower(ps) : ps;
      return {
        html: `Zapsat akord <b style="font-size:1.2em">${chName(root, kind, inv)}</b>.`,
        choices: makeChoices(seq(ps), chordWrong(root, kind, inv), 4), answer: seq(ps),
        write: { clef, target: tg, check: pl => relOk(pl, tg), hint: 'Tóny psát melodicky zdola nahoru (v libovolné oktávě), posuvku vybrat předem tlačítkem.' },
        explain: `${chName(root, kind, inv)} = ${KLONG[kind]} ${INV_LONG[inv]} od ${nm(root)}: <b>${seq(ps)}</b>`, solutionStaff: W(tg, clef), solutionPlay: () => Snd.chord(ps.map(T.midi)),
      };
    },
  };
  /* od nejnižšího tónu: intervaly horních tónů nad basem */
  const FROMB = { 'dur 5': ['v3', 'č5'], 'dur 6': ['m3', 'm6'], 'dur 6/4': ['č4', 'v6'], 'moll 5': ['m3', 'č5'], 'moll 6': ['v3', 'v6'], 'moll 6/4': ['č4', 'm6'], 'zm 5': ['m3', 'zm5'], 'zv 5': ['v3', 'zv5'] };
  const Q_AKT = {
    id: 'pz-ak-ton', title: 'Akord od zadaného tónu', desc: 'Zadaný tón je nejnižším tónem hledaného akordu. Akord nebo jeho obrat zapsat od zadaného tónu nahoru.',
    options: [{ key: 'k', label: 'Akordy', values: [['dm', 'dur a moll s obraty'], ['all', 'i zm a zv']] }, { key: 'st', label: 'Zadaný tón', values: [['n', 'bez posuvky'], ['a', 'i s posuvkou']] }, CLEF],
    gen: o => {
      const keys = Object.keys(FROMB).filter(k => o.k === 'all' || !/z/.test(k));
      let b, k, ps, g = 0;
      do { b = o.st === 'a' ? ANY() : NAT(); k = pick(keys); ps = [b, ...FROMB[k].map(iv => T.up(b, iv))]; } while (!ok1(ps) && g++ < 200);
      const clef = clefOf(o), tg = clef === 'f' ? lower(ps) : ps;
      const wrong = keys.filter(x => x !== k).map(x => [b, ...FROMB[x].map(iv => T.up(b, iv))]).filter(ok1).map(seq);
      const [kind, sig] = k.split(' '), inv = SIG.indexOf(sig);
      return {
        html: `Od tónu <b>${nm(b)}</b> nahoru: <b style="font-size:1.2em">${k}</b>`,
        choices: makeChoices(seq(ps), wrong, 4), answer: seq(ps),
        write: { clef, items: [{ t: 'n', d: 'w', ps: [tg[0]] }], target: tg.slice(1), hint: 'Zadaný tón je nejnižší. Zapsat zbylé dva tóny nad něj, zdola nahoru.' },
        explain: `${KLONG[kind]} ${INV_LONG[inv]} od ${nm(b)}: <b>${seq(ps)}</b>`, solutionStaff: W(tg, clef), solutionPlay: () => Snd.chord(ps.map(T.midi)),
      };
    },
  };
  /* akordové značky; ve zkušebním testu KJJ: A7, Dmi6, Edim7, Gmi7, F7, Hmi7 */
  const ZQ = [['maj', ''], ['mi', 'mi'], ['7', '7'], ['maj7', 'maj7'], ['mi7', 'mi7'], ['6', '6'], ['mi6', 'mi6'], ['dim', 'dim'], ['dim7', 'dim7'], ['aug', '+']];
  const rootName = (p, s) => s === 'int' ? 'CDEFGAB'[p.step] + (p.alt > 0 ? '#' : p.alt < 0 ? 'b' : '') : Nm(p);
  const Q_ZN = {
    id: 'pz-znacky', title: 'Tóny akordové značky', desc: 'Napsat tóny zadané akordové značky (zdola nahoru od základního tónu).',
    options: [{ key: 'nz', label: 'Názvy tónů', values: [['cz', 'české (H, B) jako v testu KJJ'], ['int', 'mezinárodní (B, Bb)']] }, { key: 'st', label: 'Základní tón', values: [['n', 'bez posuvky'], ['a', 'i s posuvkou']] }, CLEF],
    gen: o => {
      let r, q, s, ps, g = 0;
      do { r = o.st === 'a' ? ANY() : NAT(); [q, s] = pick(ZQ); ps = J.tones(r, q); } while (!ok1(ps) && g++ < 200);
      const sym = rootName(r, o.nz) + s, clef = clefOf(o), tg = clef === 'f' ? lower(ps) : ps;
      const wrong = ZQ.filter(x => x[0] !== q).map(x => J.tones(r, x[0])).filter(ok1).map(seq);
      return {
        html: `Tóny akordu <b style="font-size:1.4em">${sym}</b>`,
        choices: makeChoices(seq(ps), wrong, 4), answer: seq(ps),
        write: { clef, target: tg, check: pl => relOk(pl, tg), hint: 'Tóny psát melodicky od základního tónu nahoru (v libovolné oktávě).' },
        explain: `${sym} = <b>${seq(ps)}</b> (${J.Q[q].cz})${o.nz === 'cz' ? '' : '; české názvy tónů'}`, solutionStaff: W(tg, clef), solutionPlay: () => Snd.chord(ps.map(T.midi)),
      };
    },
  };
  /* stupnice + akord v ní; ve zkušebním testu: „E dur, tónický kvintakord“, „As dur, dominantní septakord“, „d moll harmonická, tónický sextakord“ */
  const MK = { aiol: 'přirozená', harm: 'harmonická', mel: 'melodická' };
  const CH_DUR = [['č1', 'dur', 0, 'tónický kvintakord'], ['č1', 'dur', 1, 'tónický sextakord'], ['č1', 'dur', 2, 'tónický kvartsextakord'], ['č4', 'dur', 0, 'subdominantní kvintakord'], ['č5', 'dur', 0, 'dominantní kvintakord'], ['č5', 'd7', 0, 'dominantní septakord (= septakord na 5. stupni)']];
  const CH_MOL = [['č1', 'moll', 0, 'tónický kvintakord'], ['č1', 'moll', 1, 'tónický sextakord'], ['č1', 'moll', 2, 'tónický kvartsextakord'], ['č4', 'moll', 0, 'subdominantní kvintakord']];
  const CH_MOLH = [['č5', 'dur', 0, 'dominantní kvintakord'], ['č5', 'd7', 0, 'dominantní septakord (= septakord na 5. stupni)']];
  function scaleTask(o) {
    const mode = o.m === 'mix' || !o.m ? pick(['dur', 'moll']) : o.m, n = +o.n || 7;
    const k = pick(T.KEYS.filter(x => x.mode === mode && Math.abs(x.acc) <= n));
    const kind = mode === 'dur' ? 'dur' : pick(['aiol', 'harm', 'harm', 'mel']);
    const L = mode === 'dur' ? CH_DUR : kind === 'aiol' ? CH_MOL : [...CH_MOL, ...CH_MOLH];
    const [iv, ck, inv, cn] = pick(L);
    const sc = T.scale(k.tonic, kind), ch = T.chord(T.up(k.tonic, iv), ck, inv);
    const name = k.name + (mode === 'moll' ? ' ' + MK[kind] : '');
    return { k, kind, mode, name, sc, ch, cn, L };
  }
  const Q_ST = {
    id: 'pz-stupnice', title: 'Stupnice a akord', desc: 'Zapsat stupnici vzestupně (posuvky přímo k notám) a za ni požadovaný akord melodicky. Stupnice dur a moll do 7 křížků a 7 béček.',
    options: [{ key: 'm', label: 'Stupnice', values: [['mix', 'dur i moll'], ['dur', 'jen dur'], ['moll', 'jen moll (přirozená, harmonická, melodická)']] }, { key: 'n', label: 'Předznamenání', values: [[7, 'do 7 ♯ / 7 ♭'], [4, 'do 4 ♯ / 4 ♭']] }, { key: 'co', label: 'Úkol', values: [['ob', 'stupnice i akord'], ['st', 'jen stupnice'], ['ak', 'jen akord']] }, CLEF],
    gen: o => {
      const S = scaleTask(o), clef = clefOf(o), co = o.co || 'ob';
      const sc = clef === 'f' ? lower(S.sc) : S.sc, ch = clef === 'f' ? lower(S.ch) : S.ch;
      const tg = co === 'st' ? sc : co === 'ak' ? ch : [...sc, ...ch];
      const check = pl => co === 'st' ? relOk(pl, sc) : co === 'ak' ? relOk(pl, ch) : relOk(pl.slice(0, 8), sc) && relOk(pl.slice(8), ch);
      let choices, answer;
      if (co === 'st') {
        answer = seq(S.sc.slice(0, 7));
        const alts = S.mode === 'dur' ? [T.scale(S.k.tonic, 'aiol'), T.scale(T.keyByAcc(S.k.acc + (S.k.acc < 7 ? 1 : -1), 'dur').tonic, 'dur')] : Object.keys(MK).filter(x => x !== S.kind).map(x => T.scale(S.k.tonic, x));
        alts.push(T.scale(S.k.tonic, S.mode === 'dur' ? 'mix' : 'dur'));
        choices = makeChoices(answer, alts.map(x => seq(x.slice(0, 7))), 4);
      } else {
        answer = seq(S.ch);
        choices = makeChoices(answer, S.L.map(([iv, ck, inv]) => seq(T.chord(T.up(S.k.tonic, iv), ck, inv))), 4);
      }
      const ask = co === 'st' ? `Stupnice <b>${S.name}</b> vzestupně.` : co === 'ak' ? `<b>${S.name}</b>: ${S.cn}.` : `<b>${S.name}</b>, ${S.cn}.`;
      return {
        html: ask + (co === 'ob' ? '<br><span class="mut">Zapsat nejdřív stupnici vzestupně (8 tónů), hned za ni akord melodicky zdola nahoru.</span>' : ''),
        choices, answer,
        write: { clef, target: tg, check, hint: co === 'ob' ? 'Stupnice (8 tónů) a za ní akord. Posuvky psát přímo k notám, vybrat je předem tlačítkem.' : 'Posuvky psát přímo k notám, vybrat je předem tlačítkem.' },
        explain: `${S.name}: ${seq(S.sc)}${co !== 'st' ? `; ${S.cn}: <b>${seq(S.ch)}</b>` : ''} (${T.accText(S.k.acc)})`, solutionStaff: W(tg, clef),
        solutionPlay: () => Snd.melody(tg.map(T.midi), 0.35, 0.33),
      };
    },
  };
  /* hlavní harmonické funkce */
  const Q_FCE = {
    id: 'pz-funkce', title: 'Hlavní harmonické funkce T, S, D', desc: 'Určit nebo zapsat kvintakord tóniky, subdominanty nebo dominanty v tónině (v moll s harmonickou dominantou).',
    options: [{ key: 'm', label: 'Tóniny', values: [['mix', 'dur i moll'], ['dur', 'jen dur'], ['moll', 'jen moll']] }, CLEF],
    gen: o => {
      const mode = o.m === 'mix' || !o.m ? pick(['dur', 'moll']) : o.m, k = pick(T.KEYS.filter(x => x.mode === mode));
      const F = [['tónika (T)', 'č1', mode], ['subdominanta (S)', 'č4', mode], ['dominanta (D)', 'č5', 'dur']];
      const all = [...F, ['II. stupeň', 'v2', mode === 'dur' ? 'moll' : 'zm'], ['VI. stupeň', mode === 'dur' ? 'v6' : 'm6', mode === 'dur' ? 'moll' : 'dur']];
      const ch = ([, iv, kd]) => T.chord(T.up(k.tonic, iv), kd);
      const f = pick(F), ps = ch(f), clef = clefOf(o), tg = clef === 'f' ? lower(ps) : ps;
      return {
        html: `<b>${f[0]}</b> v tónině <b>${k.name}</b>`,
        choices: makeChoices(seq(ps), all.map(ch).filter(ok1).map(seq), 4), answer: seq(ps),
        write: { clef, target: tg, check: pl => relOk(pl, tg), hint: 'Kvintakord v základním tvaru, zdola nahoru.' },
        explain: `${k.name}: T = ${seq(ch(F[0]))}, S = ${seq(ch(F[1]))}, D = ${seq(ch(F[2]))}`, solutionStaff: W(tg, clef), solutionPlay: () => Snd.chord(ps.map(T.midi)),
      };
    },
  };
  /* notopis v G- a F-klíči */
  const Q_NOT = {
    id: 'pz-notopis', title: 'Notopis v houslovém a basovém klíči', desc: 'Pojmenovat tón i s oktávou, nebo ho zapsat.',
    options: [CLEF, { key: 'a', label: 'Posuvky', values: [[0, 'bez posuvek'], [1, 'i s posuvkami']] }],
    gen: o => {
      const clef = clefOf(o), lo = clef === 'g' ? T.dia(T.P(0, 0, 4)) - 2 : T.dia(T.P(4, 0, 2)) - 1;
      const p = T.fromDia(lo + rnd(17), o.a ? pick([-1, 0, 0, 1]) : 0);
      const n = T.name(p), wrong = [T.P(p.step, p.alt, p.oct + 1), T.P(p.step, p.alt, p.oct - 1), T.fromDia(T.dia(p) + 2, p.alt), T.fromDia(T.dia(p) - 2, p.alt), T.fromDia(T.dia(p) + 1, p.alt)].map(x => T.name(x));
      return {
        html: 'Jak se tón jmenuje (i s oktávou)?', staff: { staves: [{ clef }], items: [{ t: 'n', d: 'w', ps: [p] }] },
        choices: makeChoices(n, wrong, 4), answer: n,
        explain: `${n} (${T.octName(p.oct)} oktáva)`, solutionPlay: () => Snd.note(T.midi(p)),
      };
    },
  };
  const Q_NOTW = {
    id: 'pz-notopis-z', title: 'Zápis tónu do osnovy', desc: 'Zapsat zadaný tón do houslového nebo basového klíče ve správné oktávě.',
    options: [CLEF, { key: 'a', label: 'Posuvky', values: [[0, 'bez posuvek'], [1, 'i s posuvkami']] }],
    gen: o => {
      const clef = clefOf(o), lo = clef === 'g' ? T.dia(T.P(0, 0, 4)) - 2 : T.dia(T.P(4, 0, 2)) - 1;
      const p = T.fromDia(lo + rnd(17), o.a ? pick([-1, 0, 0, 1]) : 0);
      return { html: `Zapsat tón <b style="font-size:1.3em">${T.name(p, { html: true })}</b> (${T.octName(p.oct)} oktáva) do ${clef === 'g' ? 'houslového' : 'basového'} klíče.`, write: { clef, target: [p] }, explain: T.name(p), solutionStaff: W([p], clef) };
    },
  };

  /* doplnění rytmu: ze zadaných not a pomlk sestavit 2 úplné takty (zkušební test KJJ, část RYTMUS) */
  const GL = { w: '', h: '', q: '', 8: '', rw: '', rh: '', rq: '', r8: '', dot: '' };
  const VAL = { // délka v osminách
    'w': [8, 'w', 0, 0], 'h.': [6, 'h', 1, 0], 'h': [4, 'h', 0, 0], 'q.': [3, 'q', 1, 0], 'q': [2, 'q', 0, 0], '8': [1, '8', 0, 0],
    'rh': [4, 'h', 0, 1], 'rq': [2, 'q', 0, 1], 'r8': [1, '8', 0, 1],
  };
  const TS = { '2/4': [[2, 4], 4, ['h', 'q', 'q', '8', '8', 'q.', 'rq', 'r8']], '3/4': [[3, 4], 6, ['h.', 'h', 'q', 'q', '8', '8', 'q.', 'rq', 'rh', 'r8']], '4/4': [[4, 4], 8, ['w', 'h.', 'h', 'h', 'q', 'q', '8', '8', 'q.', 'rq', 'rh', 'r8']], '6/8': [[6, 8], 6, ['q.', 'q.', 'q', 'q', '8', '8', '8', 'rq', 'r8']] };
  const VNAME = { 'w': 'celá nota', 'h.': 'půlová s tečkou', 'h': 'půlová nota', 'q.': 'čtvrťová s tečkou', 'q': 'čtvrťová nota', '8': 'osminová nota', 'rh': 'půlová pomlka', 'rq': 'čtvrťová pomlka', 'r8': 'osminová pomlka' };
  const glyphOf = v => { const [, d, dot, r] = VAL[v]; return (r ? GL['r' + d] : GL[d]) + (dot ? GL.dot : ''); };
  const item = v => { const [, d, dots, r] = VAL[v]; return r ? { t: 'r', d, dots: dots || undefined } : { t: 'n', d, dots: dots || undefined, ps: [T.P(6, 0, 4)] }; };
  function rhythmBars(ts) {
    const [, bar, pool] = TS[ts];
    for (let g = 0; g < 400; g++) {
      const out = [];
      for (let b = 0; b < 2; b++) {
        let rem = bar;
        while (rem > 0) {
          const c = pool.filter(v => VAL[v][0] <= rem && !(VAL[v][0] === bar && out.length === 0) && (VAL[v][0] % 2 === 0 || ts === '6/8' || rem % 2 === 1 || Math.random() < 0.3));
          const v = c.length ? pick(c) : '8'; out.push(v); rem -= VAL[v][0];
        }
      }
      const rests = out.filter(v => v[0] === 'r').length;
      if (out.length >= 6 && out.length <= 9 && rests >= 1 && rests <= 3 && out[0][0] !== 'r') return out;
    }
    return ts === '6/8' ? ['q.', '8', 'q', 'q', 'rq', '8', '8'] : ['q', 'h', 'rq', '8', '8', 'h'];
  }
  const Q_RYT = {
    id: 'pz-rytmus', title: 'Doplnit rytmus do dvou taktů', desc: 'Ze zadaných not a pomlk sestavit dva úplné takty, v nichž žádná doba nechybí ani nepřebývá. Použít všechny zadané hodnoty, žádné vlastní. Úloha má víc správných řešení.',
    options: [{ key: 'ts', label: 'Takt', values: [['mix', 'střídat (3/4, 4/4, 6/8)'], ['2/4', '2/4'], ['3/4', '3/4'], ['4/4', '4/4'], ['6/8', '6/8']] }],
    gen: o => {
      const ts = o.ts === 'mix' || !o.ts ? pick(['3/4', '4/4', '6/8']) : o.ts, [time, bar] = TS[ts];
      const sol = rhythmBars(ts), first = sol[0], tokens = shuffle(sol.slice(1));
      const valid = seqv => { let c = 0, hit = false; for (const v of seqv) { c += VAL[v][0]; if (c === bar) hit = true; if (c > bar && !hit) return false; } return hit && c === 2 * bar; };
      const draw = (seqv, full) => { const its = []; let c = 0; seqv.forEach(v => { its.push(item(v)); c += VAL[v][0]; if (c === bar) its.push({ t: 'b', s: '|' }); }); if (full) its.push({ t: 'b', s: '|.' }); return Staff.draw({ staves: [{ clef: 'perc' }], time, items: its, minWidth: 380, fit: true }); };
      return {
        html: `Takt <b>${ts}</b>. První hodnota je daná, zbylé hodnoty seřadit tak, aby vznikly dva úplné takty.`,
        explain: `Jedno z možných řešení: ${sol.map(v => VNAME[v]).join(', ')}`, solutionStaff: { staves: [{ clef: 'perc' }], time, items: (() => { const its = []; let c = 0; sol.forEach(v => { its.push(item(v)); c += VAL[v][0]; if (c === bar) its.push({ t: 'b', s: '|' }); }); its.push({ t: 'b', s: '|.' }); return its; })() },
        custom: (host, finish) => {
          const placed = [first], used = tokens.map(() => false), order = [];
          const sw = h('div', { class: 'qstaff' }), tk = h('div', { class: 'pzrt' }), info = h('p', { class: 'hint' });
          const redraw = () => {
            sw.innerHTML = ''; sw.append(draw(placed, placed.length === sol.length));
            const sum = placed.reduce((a, v) => a + VAL[v][0], 0);
            info.textContent = `Doplněno ${sum} z ${2 * bar} osmin` + (sum > bar && !placed.some((v, i) => placed.slice(0, i + 1).reduce((a, x) => a + VAL[x][0], 0) === bar) ? ' · pozor: hodnota přesahuje taktovou čáru' : '');
            $$('button', tk).forEach((b, i) => { b.disabled = used[i]; });
          };
          tokens.forEach((v, i) => tk.append(h('button', { class: 'btn pzrtb', type: 'button', title: VNAME[v], 'aria-label': VNAME[v], onclick: () => { if (used[i]) return; used[i] = true; order.push(i); placed.push(v); redraw(); if (placed.length === sol.length) finish(valid(placed)); } }, h('span', { class: 'smufl' }, glyphOf(v)))));
          const back = h('button', { class: 'btn ghost sm', type: 'button', onclick: () => { if (!order.length || placed.length === sol.length) return; used[order.pop()] = false; placed.pop(); redraw(); } }, 'Zpět');
          host.append(sw, h('p', { class: 'hint' }, 'Kliknutím na hodnotu ji připsat na konec. Taktová čára se objeví, když je první takt přesně plný.'), tk, h('div', { class: 'row2' }, back), info);
          redraw();
        },
      };
    },
  };

  /* ================= ÚSTNÍ ČÁST ================= */
  /* intonace */
  const Q_SIV = {
    id: 'pz-sl-iv', title: 'Určit interval sluchem', options: [{ key: 'w', label: 'Způsob', values: [['mix', 'náhodně'], ['up', 'melodicky nahoru'], ['dn', 'melodicky dolů'], ['h', 'současně']] }, { key: 'iv', label: 'Intervaly', values: [['z', 'velké, malé, čisté'], ['t', 'i tritón']] }],
    gen: o => {
      const L = [...IV_Z, ...(o.iv === 't' ? ['zv4'] : [])], iv = pick(L), b = 52 + rnd(14), s = T.spellMidi(b), m2 = T.midi(T.up(s, iv)), w = o.w === 'mix' ? pick(['up', 'dn', 'h']) : o.w;
      const ms = w === 'dn' ? [m2, b] : [b, m2];
      return { html: 'Jaký interval zazněl?', play: () => w === 'h' ? Snd.chord(ms, 0, 2) : Snd.melody(ms, 0.8, 0.8), choices: L.map(x => ({ value: x, label: T.ivName(x) })), answer: iv, explain: `${T.ivName(iv)}: ${T.name(T.spellMidi(ms[0]))} – ${T.name(T.spellMidi(ms[1]))}`, solutionPlay: () => Snd.melody(ms, 0.8, 0.8) };
    },
  };
  const AKL = [];
  ['dur', 'moll'].forEach(k => [0, 1, 2].forEach(i => AKL.push([k, i, `${KLONG[k]} ${INV_LONG[i]}`])));
  const Q_SAK = {
    id: 'pz-sl-ak', title: 'Určit akord sluchem (kvintakord a obraty)', options: [{ key: 's', label: 'Výběr', values: [['dm', 'dur a moll s obraty'], ['zz', 'i zmenšený a zvětšený']] }],
    gen: o => {
      const L = [...AKL, ...(o.s === 'zz' ? [['zm', 0, 'zmenšený kvintakord'], ['zv', 0, 'zvětšený kvintakord']] : [])], [k, i, lab] = pick(L);
      const ms = T.chord(T.spellMidi(50 + rnd(12)), k, i).map(T.midi);
      return { html: 'Jaký akord zazněl?', play: () => Snd.chord(ms, 0, 2.2), choices: L.map(x => x[2]), answer: lab, explain: lab, solutionPlay: () => { Snd.chord(ms, 0, 1.4); Snd.melody(ms, 0.5, 0.5, 1.6); } };
    },
  };
  const Q_POC = {
    id: 'pz-sl-pocet', title: 'Určit počet znějících tónů',
    gen: () => { const n = 1 + rnd(4); let ms, g = 0; do { ms = [...new Set(Array.from({ length: n }, () => 50 + rnd(24)))].sort((a, b) => a - b); } while ((ms.length < n || ms.some((m, i) => i && m - ms[i - 1] < 3)) && g++ < 200); return { html: 'Kolik různých tónů zní současně?', play: () => Snd.chord(ms, 0, 2.4), choices: [1, 2, 3, 4], answer: n, solutionPlay: () => Snd.melody(ms, 0.6), explain: ms.map(m => T.name(T.spellMidi(m))).join(', ') }; },
  };
  const Q_ZT = {
    id: 'pz-zp-ton', title: 'Zopakovat zahraný tón, přenést ho do své polohy', desc: 'Zazní tón, zazpívat ho ve vlastní hlasové poloze (oktáva nerozhoduje). Potřeba mikrofon.',
    options: [{ key: 'p', label: 'Poloha tónu', values: [['s', 'střední'], ['x', 'mimo hlasovou polohu (hluboko i vysoko)']] }],
    gen: o => { const m = o.p === 'x' ? pick([31 + rnd(12), 79 + rnd(12)]) : 50 + rnd(20); return { html: 'Zazpívat zahraný tón.', play: () => Snd.note(m, 0, 1.6), sing: { notes: [m], labels: ['tón'] }, explain: T.name(T.spellMidi(m)), solutionPlay: () => Snd.note(m, 0, 1.6) }; },
  };
  const Q_ZS = {
    id: 'pz-zp-souzvuk', title: 'Zazpívat tón intervalu nebo akordu', desc: 'Zazní interval nebo kvintakord (i v obratu). Zazpívat požadovaný tón: vrchní, prostřední nebo spodní.',
    options: [{ key: 's', label: 'Souzvuk', values: [['mix', 'interval i akord'], ['iv', 'interval'], ['ak', 'kvintakord a obraty']] }],
    gen: o => {
      const s = o.s === 'mix' ? pick(['iv', 'ak']) : o.s, b = T.spellMidi(50 + rnd(10));
      const ms = s === 'iv' ? [T.midi(b), T.midi(T.up(b, pick(['m3', 'v3', 'č4', 'č5', 'm6', 'v6', 'č8'])))] : T.chord(b, pick(['dur', 'moll']), rnd(3)).map(T.midi);
      const names = ms.length === 2 ? ['spodní', 'vrchní'] : ['spodní', 'prostřední', 'vrchní'], i = rnd(ms.length);
      return { html: `Zazpívat <b>${names[i]}</b> tón.`, play: () => Snd.chord(ms, 0, 2.2), sing: { notes: [ms[i]], labels: [names[i]] }, solutionPlay: () => { Snd.chord(ms, 0, 1.5); Snd.note(ms[i], 1.7, 1.4); }, explain: ms.map(m => T.name(T.spellMidi(m))).join(' – ') };
    },
  };
  /* rytmická složka zahrané melodie */
  const Q_RMEL = {
    id: 'pz-ryt-mel', title: 'Rytmus zahrané melodie', desc: 'Po taktu počítání zazní krátká melodie. Vybrat zápis jejího rytmu.',
    options: [{ key: 'lv', label: 'Obtížnost', values: [[1, 'lehká'], [2, 'střední']] }, { key: 'bpm', label: 'Tempo', values: [[66, '66'], [80, '80'], [96, '96']], def: 80 }],
    gen: o => {
      const bars = [RH.gen(4, o.lv), RH.gen(4, o.lv)], g = [...bars[0], ...bars[1]], r = RH.items(g);
      const keys = new Set([RH.key(g)]), alts = []; let guard = 0;
      while (alts.length < 3 && guard++ < 300) { const m = [...RH.mutate(bars[0], o.lv), ...bars[1]]; const m2 = Math.random() < 0.5 ? m : [...bars[0], ...RH.mutate(bars[1], o.lv)]; const k = RH.key(m2); if (!keys.has(k)) { keys.add(k); alts.push(m2); } }
      const opts = shuffle([g, ...alts]);
      const k = pick(T.KEYS.filter(x => x.mode === 'dur' && Math.abs(x.acc) <= 3)), sc = T.scale(k.tonic, 'dur').map(T.midi);
      let d = 0; const mel = r.onsets.map(() => { d = Math.max(0, Math.min(7, d + pick([-2, -1, -1, 0, 1, 1, 2]))); return sc[d] - 12; });
      const drawG = x => { const out = []; let s = 0; x.forEach(k2 => { const r2 = RH.items([k2]); out.push(...r2.items); s += r2.len; if (s === 16) out.push({ t: 'b', s: '|' }); }); out.push({ t: 'b', s: '|.' }); return Staff.draw({ staves: [{ clef: 'perc' }], time: [4, 4], items: out, minWidth: 380, fit: true }).outerHTML; };
      const play = () => { const sp = 60 / o.bpm / 4, t0 = 0.15; for (let i = 0; i < 4; i++) Snd.click(t0 + i * 4 * sp, i === 0); const st = t0 + 16 * sp; r.onsets.forEach((on, i) => { const nx = i + 1 < r.onsets.length ? r.onsets[i + 1] : r.len; Snd.note(mel[i], st + on * sp, Math.max(0.12, (nx - on) * sp * 0.9)); }); };
      return { html: 'Který zápis odpovídá rytmu melodie?', play, choices: opts.map((x, i) => ({ label: drawG(x), value: i })), answer: opts.indexOf(g), explain: 'správný zápis je zvýrazněn zeleně' };
    },
  };
  /* hudební nauka ústně */
  const KEYS7 = () => T.KEYS.filter(x => Math.abs(x.acc) <= 7);
  const Q_NAU = {
    id: 'pz-nauka', title: 'Hudební nauka: otázky k ústní části', desc: 'Předznamenání, tóniny, paralelní tóniny, intervaly a jejich obraty, dominantní septakord. Generované otázky.',
    gen: () => {
      const t = rnd(7), k = pick(KEYS7());
      if (t === 0) return { html: `Kolik předznamenání má <b>${k.name}</b>?`, choices: makeChoices(T.accText(k.acc), [k.acc + 1, k.acc - 1, -k.acc, k.acc + 2].filter(a => Math.abs(a) <= 7).map(T.accText), 4), answer: T.accText(k.acc), explain: `${k.name}: ${T.accText(k.acc)}${k.acc ? ' (' + T.accList(k.acc).join(', ') + ')' : ''}` };
      if (t === 1) { const L = T.KEYS.filter(x => x.mode === k.mode); return { html: `Která ${k.mode === 'dur' ? 'durová' : 'mollová'} tónina má <b>${T.accText(k.acc)}</b>?`, choices: makeChoices(k.name, L.map(x => x.name), 4), answer: k.name, explain: `${T.accText(k.acc)}: ${T.KEYS.filter(x => x.acc === k.acc).map(x => x.name).join(' a ')}` }; }
      if (t === 2) { const p = T.keyByAcc(k.acc, k.mode === 'dur' ? 'moll' : 'dur'), L = T.KEYS.filter(x => x.mode === p.mode && Math.abs(x.acc - k.acc) <= 3); return { html: `Která tónina je paralelní k <b>${k.name}</b>?`, choices: makeChoices(p.name, L.map(x => x.name), 4), answer: p.name, explain: `${k.name} a ${p.name} mají stejné předznamenání (${T.accText(k.acc)}).` }; }
      if (t === 3) { const iv = pick([...IV_Z.filter(x => x !== 'č8'), 'zv4', 'zm5']), inv = T.invert(iv); return { html: `Jaký interval vznikne obratem intervalu <b>${T.ivName(iv)}</b>?`, choices: makeChoices(T.ivName(inv), [...IV_Z, 'zv4', 'zm5', 'zv5'].map(T.ivName), 4), answer: T.ivName(inv), explain: `${T.ivName(iv)} → ${T.ivName(inv)} (součet čísel intervalů je 9, velký ↔ malý, čistý zůstává čistý, zvětšený ↔ zmenšený)` }; }
      if (t === 4) { const iv = pick([...IV_Z, 'zv4', 'zm5', 'zv2', 'zv5']), c = T.P(0, 0, 4), s = T.midi(T.up(c, iv)) - T.midi(c); return { html: `Kolik půltónů má <b>${T.ivName(iv)}</b>?`, choices: makeChoices(String(s), [s - 1, s + 1, s + 2, s - 2].filter(x => x > 0 && x <= 12).map(String), 4), answer: String(s), explain: `${T.ivName(iv)} = ${s} půltónů (např. c – ${nm(T.up(c, iv))})` }; }
      if (t === 5) { const kd = pick(T.KEYS.filter(x => x.mode === 'dur')), d7 = T.chord(T.up(kd.tonic, 'č5'), 'd7'); return { html: `Které tóny tvoří dominantní septakord v <b>${kd.name}</b>?`, choices: makeChoices(seq(d7), [T.chord(T.up(kd.tonic, 'č4'), 'd7'), T.chord(T.up(kd.tonic, 'č5'), 'm7'), T.chord(kd.tonic, 'd7'), T.chord(T.up(kd.tonic, 'č5'), 'v7')].filter(ok1).map(seq), 4), answer: seq(d7), explain: `D7 v ${kd.name} stojí na 5. stupni (${nm(d7[0])}): ${seq(d7)}` }; }
      const iv = pick([...IV_Z, 'zv4']), c = T.consonance(iv).replace(/ \(.*\)/, '');
      return { html: `Je <b>${T.ivName(iv)}</b> konsonance, nebo disonance?`, choices: ['dokonalá konsonance', 'nedokonalá konsonance', 'konsonance', 'disonance'], answer: c, explain: `${T.ivName(iv)}: ${T.consonance(iv)}` };
    },
  };
  const Q_TERM = CV.terms('pz-termin', 'Italská hudební terminologie', [...TERMS.tempo.map(x => [...x, 't']), ...TERMS.dyn.map(x => [...x, 'd']), ...TERMS.pred.map(x => [...x, 'p'])], 'Tempo, dynamika a přednes (požadavek ústní části: „základní italská hudební terminologie“).');
  const Q_PREH = CV.qa('pz-prehled', 'Dějiny hudby, pop a jazz: základní přehled', [
    ['Do kterého slohového období patří J. S. Bach?', 'baroko', ['klasicismus', 'romantismus', 'renesance']],
    ['Do kterého slohového období patří W. A. Mozart?', 'klasicismus', ['baroko', 'romantismus', 'impresionismus']],
    ['Které slohové období následuje po baroku?', 'klasicismus', ['romantismus', 'renesance', 'gotika']],
    ['Kdo složil cyklus symfonických básní Má vlast?', 'Bedřich Smetana', ['Antonín Dvořák', 'Leoš Janáček', 'Bohuslav Martinů']],
    ['Kdo složil Symfonii č. 9 „Z Nového světa“?', 'Antonín Dvořák', ['Bedřich Smetana', 'Ludwig van Beethoven', 'Zdeněk Fibich']],
    ['Kdo složil operu Prodaná nevěsta?', 'Bedřich Smetana', ['Antonín Dvořák', 'Leoš Janáček', 'Josef Suk']],
    ['Kdo složil operu Rusalka?', 'Antonín Dvořák', ['Bedřich Smetana', 'Leoš Janáček', 'Bohuslav Martinů']],
    ['Kdo složil operu Její pastorkyňa?', 'Leoš Janáček', ['Antonín Dvořák', 'Bedřich Smetana', 'Josef Bohuslav Foerster']],
    ['Kdo složil 9. symfonii se sborovým finále na Schillerovu Ódu na radost?', 'Ludwig van Beethoven', ['Joseph Haydn', 'W. A. Mozart', 'Franz Schubert']],
    ['Který skladatel je hlavním představitelem hudebního impresionismu?', 'Claude Debussy', ['Richard Wagner', 'Johannes Brahms', 'Joseph Haydn']],
    ['Kterým slohovým obdobím se v Evropě zhruba označují léta 1600–1750?', 'baroko', ['renesance', 'klasicismus', 'romantismus']],
    ['Kolik taktů má základní bluesová forma?', '12', ['8', '16', '32']],
    ['Kolik taktů má typická forma AABA jazzového standardu?', '32', ['12', '16', '24']],
    ['Ve kterém městě vznikl tradiční jazz?', 'New Orleans', ['Los Angeles', 'Detroit', 'Seattle']],
    ['Na jaký nástroj hrál Louis Armstrong?', 'trubka', ['saxofon', 'klavír', 'kontrabas']],
    ['Na jaký nástroj hrál Charlie Parker?', 'altový saxofon', ['trubka', 'klavír', 'kytara']],
    ['Se kterým jazzovým stylem 40. let je spojen Charlie Parker?', 'bebop', ['swing', 'dixieland', 'fusion']],
    ['Jak se říká jazzu éry velkých orchestrů (big bandů) 30. let?', 'swing', ['bebop', 'cool jazz', 'free jazz']],
    ['Jak se nazývá zpěv beze slov na slabiky v jazzu?', 'scat', ['walking', 'riff', 'break']],
    ['Jak se nazývá basová linka v pochodu čtvrťových not po tónech akordu a průchodných tónech?', 'walking bass', ['boogie-woogie', 'scat', 'stop-time']],
    ['Z kterého města pocházela skupina The Beatles?', 'Liverpool', ['Londýn', 'Dublin', 'Glasgow']],
    ['Komu se říkalo „král rokenrolu“?', 'Elvis Presley', ['Frank Sinatra', 'Bob Dylan', 'Mick Jagger']],
    ['Se kterým divadlem je spojeno dílo Jaroslava Ježka?', 'Osvobozené divadlo (Voskovec a Werich)', ['Národní divadlo', 'divadlo Semafor', 'Divadlo Járy Cimrmana']],
    ['Kdo založil divadlo Semafor spolu s Jiřím Suchým?', 'Jiří Šlitr', ['Jaroslav Ježek', 'Karel Gott', 'Jan Werich']],
  ], 'Požadavky ústní části: „základní orientace v dějinách hudby“ a „základní přehled v oblasti hudby popu a jazzu“. Ukázkové otázky, škola své otázky nezveřejňuje.');

  /* ================= cvičný test podle zkušebního testu KJJ ================= */
  const PLAN = [
    ['Intervaly nahoru', 'Od zadaného tónu vytvořit interval. Zápis v libovolném klíči.', Q_IV, { dir: 1, iv: 'z', st: 'n', clef: 'mix' }, 5],
    ['Intervaly dolů', '', Q_IV, { dir: -1, iv: 'z', st: 'n', clef: 'mix' }, 5],
    ['Akordy podle názvu', 'Dur, moll, zmenšený a zvětšený kvintakord nebo obrat (6 = sextakord, 6/4 = kvartsextakord), melodicky.', Q_AKN, { k: 'all', st: 'm', clef: 'g' }, 6],
    ['Akordy od zadaného tónu nahoru', 'Zadaný tón je nejnižším tónem akordu.', Q_AKT, { k: 'dm', st: 'n', clef: 'g' }, 6],
    ['Akordové značky', 'Napsat tóny zadaných akordových značek.', Q_ZN, { nz: 'cz', st: 'n', clef: 'g' }, 6],
    ['Stupnice + akord', 'Stupnici vzestupně a za ni akord; dvě v houslovém klíči, jedna v basovém.', Q_ST, { m: 'mix', n: 7, co: 'ob' }, 3],
    ['Rytmus', 'Ze zadaných hodnot sestavit dva úplné takty.', Q_RYT, {}, 3],
  ];
  function exam() {
    const box = h('div', { class: 'pzexam' });
    const L = store.get('pz-test', []);
    const intro = h('div', {}, h('p', {}, 'Stejné složení jako zkušební test zveřejněný školou: 10 intervalů, 6 akordů podle názvu, 6 akordů od tónu, 6 akordových značek, 3 stupnice s akordem a 3 rytmy (celkem 34 úloh). Všechno se zapisuje do osnovy. Výsledek se ukáže až po vyhodnocení.'),
      h('div', { class: 'row2' }, h('button', { class: 'btn primary', onclick: build }, 'Začít cvičný test')),
      L.length ? h('p', { class: 'hint' }, 'Poslední výsledky: ' + L.slice(-5).map(x => `${x[1]}/34`).join(', ')) : '');
    box.append(intro);
    function build() {
      Snd.stopAll(); box.innerHTML = ''; const res = [], items = []; const t0 = Date.now();
      let i = 0, clefN = 0; const seen = new Set();
      PLAN.forEach(([t, d, def, o, n]) => {
        box.append(h('h3', { class: 'pzh' }, t), d ? h('p', { class: 'mut' }, d) : '');
        for (let j = 0; j < n; j++) {
          const k = i++, oo = { ...o }; if (def === Q_ST) oo.clef = clefN++ === 2 ? 'f' : 'g'; if (def === Q_RYT) oo.ts = ['3/4', '4/4', '6/8'][j];
          let q = def.gen(oo); for (let g = 0; g < 20 && seen.has(q.html); g++) q = def.gen(oo);
          seen.add(q.html); delete q.choices; res[k] = null;
          const host = h('div', { class: 'pzi' }, h('div', { class: 'wt' }, `${k + 1}.`));
          const d2 = { id: 'pzt-' + k, title: '', gen: () => q, exam: { silent: true, done: ok => { res[k] = ok; upd(); }, next: () => { }, last: () => false } };
          Quiz.mount(host, d2).next(); box.append(host); items.push({ q, host });
        }
      });
      const prog = h('span', { class: 'hint' }), out = h('div', { class: 'wout', 'aria-live': 'polite' });
      const upd = () => { prog.textContent = `vyplněno ${res.filter(x => x !== null).length} z ${res.length}`; };
      const sub = h('button', { class: 'btn primary', onclick: () => {
        sub.disabled = true; Snd.stopAll();
        const ok = res.filter(Boolean).length, by = [];
        let k = 0; PLAN.forEach(([t, , , , n]) => { let a = 0; for (let j = 0; j < n; j++, k++) if (res[k]) a++; by.push(`${t}: ${a}/${n}`); });
        items.forEach(({ q, host }, k2) => { $$('.qctrl', host).forEach(c => c.remove()); const fb = h('div', { class: 'qfb ' + (res[k2] ? 'good' : 'bad') }, h('b', {}, res[k2] ? 'Správně' : res[k2] === null ? 'Nevyplněno' : 'Špatně'), h('span', { html: ' · ' + (q.explain || '') })); if (!res[k2] && q.solutionStaff) { const w = h('div', { class: 'qstaff sol' }); w.append(Staff.draw({ scale: 1.2, ...q.solutionStaff })); fb.append(w); } host.append(fb); });
        const sec = Math.round((Date.now() - t0) / 1000);
        out.innerHTML = `<b>${ok} z ${res.length} úloh správně</b> (orientačně ${Math.round(20 * ok / res.length)} z 20 bodů písemné části; škola hodnotí vlastním klíčem)<br>${by.join(' · ')}<br><span class="mut">Čas ${Math.floor(sec / 60)} min ${sec % 60} s</span>`;
        const H = store.get('pz-test', []); H.push([Date.now(), ok]); store.set('pz-test', H.slice(-20)); out.scrollIntoView({ block: 'center' });
      } }, 'Vyhodnotit test');
      upd();
      box.append(h('div', { class: 'row2' }, sub, prog), out, h('div', { class: 'row2' }, h('button', { class: 'btn ghost', onclick: () => { build(); box.scrollIntoView(); } }, 'Nový test')));
    }
    return box;
  }

  /* ================= přehled oborů ================= */
  // [zaměření, odkaz, míst, 1. a 2. termín, praktická část (max / minimum), stupnice a akordy v praktické části, další teorie]
  const OBORY = [
    ['Skladba', 'skladba', '5', '7. 1. / 14. 1.', '60 / 30', '–', 'písemně doplnit šestitaktovou melodii a jednoduše ji harmonizovat (20 b.); 4–5 vlastních skladeb, z toho aspoň 2 melodie s akordickými značkami; pohovor: formy, dějiny (důraz na jazz a pop), notografie; klavír: 2 skladby'],
    ['Dirigování', 'dirigovani', '2', '11. 1. / 12. 1.', '60 / 30', '–', 'intonace a sluchová analýza 20 b. (intervaly, doškálné kvintakordy a obraty, paměťová reprodukce); pohovor: stupnice, intervaly, akordy, akordické značky, terminologie, formy, dějiny'],
    ['Klavír', 'klavir', '4', '11. 1. / 12. 1.', '80 / 40', 'jedny stupnice dur a stejnojmenné moll v oktávách kombinovaným pohybem, akordy velkým rozkladem', 'hra podle akordických značek, stylizace standardu; doporučená skripta teorie J. Neužil a M. Benko'],
    ['Kytara (klasik, latin / jazz / rock)', 'kytara', '1 / 2 / 4', 'klasik a jazz 11. 1. / 12. 1., rock 7. 1. / 14. 1.', '80 / 40', 'všechny stupnice dur a moll (aspoň 2 oktávy), T, S, D; u jazzu sazby v septakordech', 'hra podle akordových značek; mimo klasiku improvizace na 12taktové blues v různých tóninách'],
    ['Basová kytara', 'basova-kytara', '3', '6. 1. / 12. 1.', '80 / 40', 'jedna dur a jedna moll ve 2 oktávách, rozložený kvintakord', 'doprovod standardu z rozložených akordů nebo walking bass'],
    ['Housle', 'housle', '3', '11. 1. / 14. 1.', '80 / 40', 'jedna dur a jedna moll ve 3 oktávách s rozloženými kvintakordy a obraty', 'hra zpaměti'],
    ['Viola', 'viola', '1', '11. 1. / 14. 1.', '80 / 40', 'jedna dur a jedna moll do 3 oktáv s rozloženými kvintakordy a obraty', 'zkoušku lze udělat na violu nebo housle'],
    ['Violoncello', 'violoncello', '2', '11. 1. / 14. 1.', '80 / 40', 'jedna dur a jedna moll ve 2 oktávách s rozloženými kvintakordy a obraty', 'hra zpaměti'],
    ['Kontrabas', 'kontrabas', '2', '7. 1. / 13. 1.', '80 / 40', 'jedna dur a jedna moll v 1 oktávě, rozložený kvintakord', 'nepovinně doprovod standardu nebo blues pizzicato'],
    ['Flétna', 'fletna', '2', '6. 1. / 12. 1.', '80 / 40', 'dur i moll do 4 ♯ a 4 ♭ v celém rozsahu; kvintakordy a dominantní septakordy v obratech po 4 tónech', 'hra z listu, improvizace'],
    ['Saxofon', 'saxofon', '4', '11. 1. / 14. 1.', '80 / 40', 'dur a moll v celém rozsahu; kvintakordy a dominantní septakordy v obratech po čtyřech', 'dvě jazzové etudy, hra z listu'],
    ['Trubka', 'trubka', '4', '6. 1. / 12. 1.', '80 / 40', 'dur do 4 ♯ a 4 ♭, moll do 3 ♯ a 3 ♭, rozložené akordy', 'improvizace, znalost taneční nebo jazzové hudby'],
    ['Trombon', 'trombon', '3', '6. 1. / 12. 1.', '80 / 40', 'dur a moll do 4 ♯ a 4 ♭, rozložené akordy', 'improvizace'],
    ['Bicí nástroje', 'bici-nastroje', '2', '8. 1. / 13. 1.', '80 / 40', '–', 'hra z listu: půlové až šestnáctinové noty a pomlky, synkopy, čtvrťové a půlové trioly; reprodukce dvoutaktových rytmů; cítění čtyřtaktové fráze a malých forem (blues, AABA)'],
    ['Akordeon', 'akordeon', '1', '6. 1. / 12. 1.', '80 / 40', 'stupnice dur a moll v kombinovaném pohybu a akordy', 'hra podle akordických značek, jednoduchá harmonizace národní písně'],
  ];
  /* kde je látka v učebnici */
  const KDE = [
    ['Notopis v G- a F-klíči', ['ton']], ['Intervaly vzestupné a sestupné, základní a odvozené v oktávě', ['intervaly']], ['Stupnice dur a moll (přirozená, harmonická, melodická) do 7 ♯ a 7 ♭', ['stupnice', 'posuvky']],
    ['Kvintakordy a obraty, dominantní septakord', ['akordy']], ['Hlavní harmonické funkce T, S, D', ['h-funkce']], ['Akordové značky', ['j-znacky']], ['Rytmus a takt', ['rytmus', 's-rytmus']],
    ['Intonace: intervaly a akordy sluchem, zpěv', ['s-akordy', 's-intonace']], ['Italská terminologie', ['prednes']], ['Dějiny hudby, pop a jazz', ['dh-prehled', 'j-dejiny']],
  ];
  const chapLink = id => { const c = Chapters.find(x => x.id === id); return c ? `<a href="#/${id}">${c.title}</a>` : ''; };
  const testLink = (n, ids, k) => '#/testy/' + Testy.enc(Testy.clean({ ...Testy.NEW(), n, s: ids.map(i => 'q:' + i), c: 20, m: 'z', t: 0, k, e: 1, o: 'u' }));

  function prehled(b) {
    b.append(Box('pozor', `<p>Shrnutí dokumentů zveřejněných na ${A(K, 'kjj.cz')} pro přijímací řízení do 1. ročníku ve školním roce <b>2027/2028</b> (stav k 5. 12. 2026). Závazné jsou vždy dokumenty školy; při rozporu platí ony. Cvičení na webu jsou vlastní, sestavená podle zveřejněných požadavků a zkušebního testu.</p>`));
    b.append(Sec('terminy', 'Termíny 1. kola', Tbl(['Co', 'Kdy'], [
      ['Přihláška (listinně řediteli školy, nebo přes systém DIPSY)', '1.–30. 11. 2026'],
      ['Přípravný seminář hudební teorie (placený, přihláška do 27. 10.)', '27. 11. 2026'],
      ['Talentové zkoušky obor Hudba', '6.–14. 1. 2027 podle zaměření, dva termíny (tabulka níže)'],
      ['Talentové zkoušky Populární zpěv a Muzikál', '1. termín 6. a 7. 1. 2027, 2. termín 12. a 13. 1. 2027'],
      ['Náhradní termín (jen po řádné omluvě do 3 pracovních dnů)', '27. 1. 2027'],
      ['Nahlédnutí do spisu', '4. 2. 2027'],
      ['Zveřejnění výsledků', '8. 2. 2027 v systému DIPSY a ve škole'],
    ]), P_('Zvolený termín zkoušky se píše do nadpisu životopisu (např. „Požadovaný termín v 1. kole – 2. termín“); v přihlášce na něj kolonka není. K přihlášce patří stručný životopis, hodnocení z vysvědčení posledních dvou ročníků, případně maturitní vysvědčení. Lze podat nejvýš dvě přihlášky (dvě konzervatoře nebo dva obory či zaměření), pořadí vyjadřuje prioritu.'),
      P_(`Zdroj: ${A(SRC.rizeni, 'Přijímací řízení do 1. ročníku oborů s talentovou zkouškou')}, ${A(SRC.seminar, 'Přípravný seminář hudební teorie')}.`)));
    b.append(Sec('ht', 'Hudebně teoretická zkouška', P_('Koná se v oborech <b>Hudba</b> (všechna zaměření) a <b>Zpěv</b> (populární zpěv). Písemnou část píší uchazeči skupinově, ústní je individuální.'),
      Tbl(['Část', 'Obsah', 'Body'], [
        ['<b>Písemná</b> (test)', 'notopis v G- a F-klíči · intervaly vzestupné a sestupné · základní kvintakordy a jejich obraty, dominantní septakord · základní akordické značky · durové a mollové stupnice · hlavní harmonické funkce (T, S, D)', 'max. 20'],
        ['<b>Ústní – intonace</b>', 'zpěv národní písně a cappella · zopakování zahraného tónu · přenesení slyšeného tónu do své hlasové polohy · určení intervalu sluchem · zazpívání vrchního a spodního tónu intervalu · určení akordu (kvintakord a obraty) sluchem · zazpívání vrchního, prostředního a spodního tónu akordu · určení počtu znějících tónů', 'max. 7'],
        ['<b>Ústní – rytmus</b>', 'rytmická složka zahrané melodie · zopakování předvedeného rytmického modelu · rytmus ze zápisu', 'max. 6'],
        ['<b>Ústní – hudební nauka</b>', 'notové písmo, čtení a zápis v F- a G-klíči · základní a odvozené intervaly v oktávě · stupnice dur a moll (přirozená, harmonická, melodická) do 7 ♯ a 7 ♭ · kvintakordy s obraty, dominantní septakord · hlavní funkce · základní akordické značky · základní italská terminologie · orientace v dějinách hudby · přehled v hudbě popu a jazzu', 'max. 7'],
      ]),
      P_('Celkem <b>max. 40 bodů</b>, k úspěchu v teoretické části je potřeba <b>aspoň 20</b>.'),
      P_(`Doporučené učebnice podle školy: Věra Grigová – <i>Všeobecná hudební nauka</i>; Luděk Zenkl – <i>ABC hudební nauky</i>.`),
      P_(`Zdroj: ${A(SRC.ht, 'Organizace, požadavky a kritéria hodnocení přijímací zkoušky – část hudebně teoretická (PDF)')}; škola k němu zveřejnila ${A(SRC.test, 'zkušební test z hudební teorie')} a ${A(SRC.klic, 'klíč k testu')}.`)));
    b.append(Sec('test', 'Jak vypadá zkušební test školy', Tbl(['Úloha', 'Počet', 'Zadání (příklady z testu)', 'Cvičení'], [
      ['Intervaly', '10', 'od zadaného tónu vytvořit interval, 5× nahoru a 5× dolů (např. e m3, f č5 nahoru; h v7, c č4 dolů); libovolná oktáva i klíč', chapLink('pz-pisemna')],
      ['Akordy podle názvu', '6', 'zapsat např. f moll 6, G dur 6/4, E zm 5 melodicky (noty za sebou)', chapLink('pz-pisemna')],
      ['Akordy od tónu', '6', 'zadaný tón je nejnižší: moll 6, dur 6/4 … zapsat od něj nahoru', chapLink('pz-pisemna')],
      ['Akordické značky', '6', 'napsat tóny značek A7, Dmi6, Edim7, Gmi7, F7, Hmi7', chapLink('pz-pisemna')],
      ['Stupnice + akord', '3', 'E dur s tónickým kvintakordem, As dur s dominantním septakordem, d moll harmonická s tónickým sextakordem; dvě v houslovém, jedna v basovém klíči', chapLink('pz-pisemna')],
      ['Rytmus', '3', 'v taktu 3/4, 4/4 a 6/8 doplnit zadané noty a pomlky do dvou úplných taktů; řešení je víc', chapLink('pz-pisemna')],
    ]), h('p', {}, h('a', { class: 'btn primary', href: '#/pz-test' }, 'Cvičný test se stejným složením'))));
    b.append(Sec('obory', 'Hudba: zaměření, místa a praktická část', P_('Obor 82-44-M,P/01 Hudba přijímá celkem <b>45</b> uchazečů. Ke každému zaměření patří hudebně teoretická zkouška (40 b., minimum 20) a praktická část v hlavním oboru. U nástrojů je celkem max. 120 bodů, u skladby a dirigování 100.'),
      Tbl(['Zaměření', 'Míst', 'Termín 1 / 2 (2027)', 'Praktická max / min', 'Stupnice a akordy v praktické části', 'Navíc k teorii'], OBORY.map(([n, s, m, t, p, st, x]) => [A(SRC.obor(s), n), m, t, p, st, x])),
      P_(`Zdroj: požadavky jednotlivých zaměření na stránkách školy (odkaz v názvu zaměření) a ${A(SRC.rizeni, 'přijímací řízení 2027/2028')}.`)));
    b.append(Sec('zpev', 'Populární zpěv a Muzikál', Tbl(['Zaměření', 'Míst', 'Průběh', 'Body'], [
      [A(SRC.obor('popularni-zpev'), 'Populární zpěv') + ' (obor Zpěv)', '5', '1. den jen zpěv (1 píseň v cizím a 1 v českém jazyce, zpaměti); 2. den hudebně teoretická zkouška a znovu zpěv (1 cizojazyčná a 2 české písně, nesmí se opakovat z 1. dne)', '1. část max. 25, postup od 16; 2. část teorie 40 (min. 20) + zpěv 25 (min. 16), k přijetí aspoň 36'],
      [A(SRC.muzikal, 'Muzikál') + ' (obor Hudebně dramatické umění)', '10', '1. den pěvecká zkouška; 2. den taneční, herecká (2 monology) a pěvecká zkouška, pohovor', 'bez hudebně teoretické zkoušky'],
    ])));
    b.append(Sec('vos', 'VOŠ – Hudba zaměření Jazz', P_(`Pro tříleté pomaturitní studium je zkouška jiná: písemný test z hudební teorie (20 minut: stupnice, intervaly, akordy, analýza harmonických značek, všeobecný přehled) a sluchová analýza (rozpoznávání intervalů, trojzvuků a čtyřzvuků), každé za max. 20 bodů z celkových 100; k přijetí je potřeba 70. Zdroj: ${A(SRC.vos, 'Podmínky a kritéria Hudba zaměření Jazz')}. Ke sluchové části se hodí cvičení ${chapLink('s-akordy')}.`)));
    b.append(Sec('kde', 'Kde je látka v učebnici', Tbl(['Okruh', 'Kapitoly'], KDE.map(([t, ids]) => [t, ids.map(chapLink).filter(Boolean).join(', ') || '–']))));
  }

  const PIS = [Q_IV, Q_AKN, Q_AKT, Q_ZN, Q_ST, Q_FCE, Q_NOT, Q_NOTW, Q_RYT];
  const UST = [Q_SIV, Q_SAK, Q_POC, Q_ZT, Q_ZS, Q_RMEL, Q_NAU, Q_TERM, Q_PREH];
  const ids = L => L.map(d => d.id);
  Chapters.push(
    { id: 'pz-prehled', part: 1, subj: 'pz', n: 0, title: 'Přijímací zkouška na KJJ', short: 'termíny 2027, obsah hudebně teoretické zkoušky, požadavky zaměření', lead: 'Co se zkouší při talentové zkoušce na Konzervatoř Jaroslava Ježka: hudebně teoretická část (písemná a ústní) a požadavky jednotlivých zaměření, se zdroji na webu školy.', quizzes: [], render: prehled },
    {
      id: 'pz-pisemna', part: 1, subj: 'pz', n: 0, title: 'Písemná část: cvičení podle testu', short: 'intervaly, akordy, značky, stupnice, funkce, rytmus', lead: 'Cvičení generují úlohy stejného typu jako zkušební test zveřejněný školou. Odpovídat lze výběrem z možností nebo zápisem do osnovy, jak se píše u zkoušky.', quizzes: ids(PIS),
      render(b) {
        b.append(Box('tip', `<p>Nejbližší skutečné zkoušce je režim <b>Zápis do osnovy</b> (přepínač nad úlohou). Ve zkušebním testu se tóny akordů píšou melodicky v celých notách, posuvky přímo k notám, v libovolném klíči a oktávě. Zadání převzaté z ${A(SRC.test, 'zkušebního testu KJJ')}.</p>`));
        b.append(Sec('iv', 'Intervaly', Ex(Q_IV)), Sec('ak', 'Akordy a obraty', Ex(Q_AKN), Ex(Q_AKT)), Sec('zn', 'Akordové značky', Ex(Q_ZN)), Sec('st', 'Stupnice a akordy v tónině', Ex(Q_ST), Ex(Q_FCE)),
          Sec('not', 'Notopis', Ex(Q_NOT), Ex(Q_NOTW)), Sec('ryt', 'Rytmus', Ex(Q_RYT)),
          Sec('testy', 'Náhodný test', P_('Úlohy ze všech cvičení písemné části v náhodném pořadí, výsledek až na konci; odkaz lze poslat dál.'), h('a', { class: 'btn', href: testLink('Přijímačky KJJ – písemná část', ids(PIS), ['vyberte', 'zapis', 'ukol']) }, 'Otevřít v Testech')));
      },
    },
    {
      id: 'pz-ustni', part: 1, subj: 'pz', n: 0, title: 'Ústní část: intonace, rytmus, nauka', short: 'intervaly a akordy sluchem, zpěv, rytmus, otázky z nauky', lead: 'Úkoly ústní části podle dokumentu školy. Ke zpěvu je potřeba mikrofon, k rytmu klávesa mezerník nebo dotyk.', quizzes: ids(UST),
      render(b) {
        const ext = (...L) => L.filter(x => typeof x !== 'undefined').map(Ex);
        b.append(Sec('int', 'Intonace (max. 7 bodů)', P_('Zpěv národní písně a cappella si připravit předem: jednu lidovou píseň zpaměti, čistě a v pohodlné tónině.'), Ex(Q_ZT), Ex(Q_SIV), Ex(Q_ZS), Ex(Q_SAK), Ex(Q_POC)),
          Sec('ryt', 'Rytmus (max. 6 bodů)', Ex(Q_RMEL), ...ext(typeof S_ECHO !== 'undefined' ? S_ECHO : undefined, typeof S_CTI !== 'undefined' ? S_CTI : undefined), P_(`Další rytmická cvičení: ${chapLink('s-rytmus')}, ${chapLink('rytmus')}.`)),
          Sec('nauka', 'Hudební nauka (max. 7 bodů)', Ex(Q_NAU), Ex(Q_TERM), Ex(Q_PREH)),
          Sec('testy', 'Náhodný test', h('a', { class: 'btn', href: testLink('Přijímačky KJJ – ústní část', ids(UST), ['vyberte', 'zpev', 'ukol']) }, 'Otevřít v Testech')));
      },
    },
    { id: 'pz-test', part: 1, subj: 'pz', n: 0, title: 'Cvičný písemný test podle vzoru', short: '34 úloh se stejným složením jako test školy', lead: 'Písemná část nanečisto: složení podle zkušebního testu zveřejněného Konzervatoří Jaroslava Ježka.', quizzes: [], render: b => b.append(Sec('t', 'Test', exam())) },
  );
  return { SRC, PLAN, Q_RYT, rhythmBars, VAL, TS };
})();
