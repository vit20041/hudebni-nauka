/* Cvičebnice harmonie: akordy na stupních, vedlejší dominanty, rozvody D⁷, generálbas, alterace, příbuznost tónin, pojmy */
'use strict';
(() => {
  const { nm, Nm, qa, terms, chapter } = CV;
  const KS = T.KEYS.filter(k => Math.abs(k.acc) <= 6);
  const RN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
  const FN = { dur: ['T', 'Sp', 'Dp', 'S', 'D', 'Tp', 'VII'], moll: ['T', 'II', 'III', 'S', 'D', 'Tp', 'VII'] };
  const kn = k => k.mode === 'dur' ? k.name : `${nm(k.tonic)} moll`;
  /* stupnice tóniny přes dvě oktávy (moll harmonická) */
  const ext = k => { const s = T.scale(k.tonic, k.mode === 'dur' ? 'dur' : 'harm').slice(0, 7); return [...s, ...s.map(p => ({ ...p, oct: p.oct + 1 }))]; };
  const tri = (e, d) => [e[d], e[d + 2], e[d + 4]];
  const sev = (e, d) => [e[d], e[d + 2], e[d + 4], e[d + 6]];
  const tx = ps => ps.map(nm).join(' – ');
  const ok1 = ps => ps.every(p => p && Math.abs(p.alt) <= 2);
  const fill = (ok, set, gen) => { set.delete(ok); for (let g = 0; set.size < 3 && g < 60; g++) { const x = gen(); if (x && x !== ok) set.add(x); } return shuffle([ok, ...shuffle([...set]).slice(0, 3)]); };
  const kName = k => kn(k);

  const stupne = {
    id: 'cv-h-stupne', title: 'Akordy na stupních tóniny', desc: 'Z jakých tónů je akord na daném stupni, a naopak, na kterém stupni akord leží. V moll se počítá s harmonickou mollovou.',
    options: [{ key: 'dir', label: 'Otázka', values: [['mix', 'náhodně'], ['ton', 'stupeň → tóny'], ['st', 'tóny → stupeň']] }, { key: 'sept', label: 'Akordy', values: [[0, 'kvintakordy'], [1, 'septakordy']] }],
    gen: o => {
      const k = pick(KS), e = ext(k);
      const degs = k.mode === 'dur' ? [0, 1, 2, 3, 4, 5, 6] : [0, 1, 3, 4, 5, 6];
      const d = pick(degs), f = o.sept ? sev : tri, ps = f(e, d);
      const dir = o.dir === 'mix' ? pick(['ton', 'st']) : o.dir;
      const lab = i => `${RN[i]}. stupeň${['T', 'S', 'D'].includes(FN[k.mode][i]) ? ` (${FN[k.mode][i]})` : ''}`;
      if (dir === 'st') return { html: `Na kterém stupni leží akord <b>${tx(ps)}</b> v tónině <b>${kn(k)}</b>?`, choices: makeChoices(lab(d), degs.map(lab), 4), answer: lab(d), play: () => Snd.chord(ps.map(T.midi)), explain: `${kn(k)}: ${lab(d)} = ${tx(ps)}` };
      const ch = fill(tx(ps), new Set(degs.filter(x => x !== d).map(x => tx(f(e, x)))), () => tx(f(e, pick(degs))));
      return { html: `Z jakých tónů je ${o.sept ? 'septakord' : 'akord'} na <b>${lab(d).replace('stupeň', 'stupni')}</b> v tónině <b>${kn(k)}</b>?`, choices: ch, answer: tx(ps), play: () => Snd.chord(ps.map(T.midi)), explain: `${tx(ps)}` };
    },
  };

  const ktereTon = {
    id: 'cv-h-kde', title: 'Ve které tónině je akord dominantou nebo subdominantou?', desc: 'Durový kvintakord je dominantou v dur i v moll (harmonické), subdominantou v dur.',
    gen: () => {
      let r; do { r = T.P(rnd(7), pick([-1, 0, 0, 1]), 4); } while (!T.up(r, 'č4') || Math.abs(T.up(r, 'č4').alt) > 1 || !T.down(r, 'č4') || Math.abs(T.down(r, 'č4').alt) > 1);
      const t = rnd(3);
      const durMoll = p => `${Nm(p)} dur a ${nm(p)} moll`;
      if (t === 0) {
        const a = T.up(r, 'č4');
        return { html: `Ve kterých tóninách je akord <b>${Nm(r)} dur</b> dominantou?`, choices: fill(durMoll(a), new Set([durMoll(T.down(r, 'č4')), durMoll(r), durMoll(T.up(r, 'v2'))].filter(x => !x.includes('undefined'))), () => durMoll(T.P(rnd(7), 0, 4))), answer: durMoll(a), explain: `${Nm(r)} dur je V. stupněm v ${durMoll(a)}` };
      }
      const moll = t === 2, a = T.down(r, 'č4'), A = moll ? `${nm(a)} moll` : `${Nm(a)} dur`;
      const wr = new Set([moll ? `${nm(T.up(r, 'č4'))} moll` : `${Nm(T.up(r, 'č4'))} dur`, moll ? `${nm(r)} moll` : `${Nm(r)} dur`, moll ? `${Nm(a)} dur` : `${nm(a)} moll`]);
      return { html: `Ve které tónině je akord <b>${moll ? nm(r) + ' moll' : Nm(r) + ' dur'}</b> subdominantou?`, choices: fill(A, wr, () => `${Nm(T.P(rnd(7), 0, 4))} dur`), answer: A, explain: `${moll ? nm(r) + ' moll' : Nm(r) + ' dur'} je IV. stupněm v ${A}` };
    },
  };

  const vedlD = {
    id: 'cv-h-vedlejsi-d', title: 'Vedlejší (mimotonální) dominanty', desc: 'Dominantní septakord k vedlejšímu stupni durové tóniny.',
    gen: () => {
      const k = pick(KS.filter(x => x.mode === 'dur')), e = ext(k), d = pick([1, 2, 3, 4, 5]);
      const r = T.up(e[d], 'č5'), ps = CV.chord(r, 'd7');
      if (!ok1(ps)) return vedlD.gen();
      const wr = new Set([tx(sev(e, (d + 4) % 7)), ...[1, 2, 3, 4, 5].filter(x => x !== d).map(x => { const q = CV.chord(T.up(e[x], 'č5'), 'd7'); return ok1(q) ? tx(q) : null; }).filter(Boolean)]);
      return { html: `Z jakých tónů je <b>D⁷ k ${RN[d]}. stupni</b> (${tx(tri(e, d))}) v <b>${k.name}</b>?`, choices: fill(tx(ps), wr, () => null), answer: tx(ps), play: () => Snd.chord(ps.map(T.midi)), solutionPlay: () => { Snd.chord(ps.map(T.midi), 0, 1.1); Snd.chord(tri(e, d).map(T.midi), 1.2, 1.4); }, explain: `${tx(ps)} → ${tx(tri(e, d))}; nový citlivý tón ${nm(ps[1])}` };
    },
  };

  const d7roz = {
    id: 'cv-h-d7-rozvod', title: 'Rozvod dominantního septakordu', desc: 'Kam vede citlivý tón, septima a ostatní tóny D⁷ do tóniky.',
    gen: () => {
      const k = pick(KS), e = ext(k), D = sev(e, 4);
      const q = pick([['citlivý tón', D[1], e[7]], ['septima', D[3], e[2]], ['kvinta', D[2], e[0]], ['základní tón', D[0], e[0]]]);
      const a = `${nm(q[1])} → ${nm(q[2])}`;
      const wr = new Set([`${nm(q[1])} → ${nm(T.fromDia(T.dia(q[1]) + 1, 0))}`, `${nm(q[1])} → ${nm(e[4])}`, `${nm(D[1])} → ${nm(e[5])}`, `${nm(D[3])} → ${nm(e[4])}`].filter(x => x !== a));
      const tip = { 'citlivý tón': 'stoupá o půltón do tóniky', septima: 'klesá krokem do tercie tóniky', kvinta: 'klesá do základního tónu tóniky', 'základní tón': 'v basu skočí o kvintu dolů (kvartu nahoru) do základního tónu tóniky' }[q[0]];
      return { html: `D⁷ v <b>${kn(k)}</b> je <b>${tx(D)}</b>. Kam se rozvede <b>${q[0]}</b>?`, choices: fill(a, wr, () => null), answer: a, solutionPlay: () => { Snd.chord(D.map(T.midi), 0, 1.1); Snd.chord(tri(e, 0).map(T.midi), 1.2, 1.4); }, explain: `${q[0]} ${tip}: ${a}` };
    },
  };

  const FIG = [['5', [3, 5], 'kvintakord'], ['6', [3, 6], 'sextakord'], ['6/4', [4, 6], 'kvartsextakord'], ['7', [3, 5, 7], 'septakord'], ['6/5', [3, 5, 6], 'kvintsextakord'], ['4/3', [3, 4, 6], 'terckvartakord'], ['2', [2, 4, 6], 'sekundakord']];
  const figTxt = f => ({ '6/4': '⁶₄', '6/5': '⁶₅', '4/3': '⁴₃' }[f] || f);
  const gb = {
    id: 'cv-h-generalbas', title: 'Generálbas: tóny nad basem', desc: 'Doplňte tóny podle číslování nad diatonickým basem (moll harmonická).',
    gen: () => {
      const k = pick(KS.filter(x => Math.abs(x.acc) <= 4)), e = ext(k), d = rnd(7), f = pick(FIG);
      const up = f[1].map(n => e[d + n - 1]);
      const wr = new Set(FIG.filter(x => x !== f).map(x => tx(x[1].map(n => e[d + n - 1]))));
      return { html: `<b>${kn(k)}</b>: bas <b>${nm(e[d])}</b>, číslování <b>${figTxt(f[0])}</b>. Které tóny zazní nad basem?`, choices: fill(tx(up), wr, () => null), answer: tx(up), play: () => Snd.chord([T.midi(e[d]) - 12, ...up.map(T.midi)]), explain: `${f[2]}: nad basem ${f[1].join(', ')}. interval → ${tx(up)}` };
    },
  };
  const gbOznac = {
    id: 'cv-h-cislovani', title: 'Generálbas: jaké číslování?', desc: 'Podle tónu v basu určete obrat a číslování akordu.',
    gen: () => {
      const k = pick(KS.filter(x => Math.abs(x.acc) <= 4)), e = ext(k), d = pick([0, 3, 4]);
      const s7 = d === 4 && Math.random() < 0.6;
      const ch = s7 ? sev(e, d) : tri(e, d), inv = rnd(ch.length);
      const F = s7 ? ['7', '6/5', '4/3', '2'] : ['5', '6', '6/4'];
      const bass = ch[inv];
      return { html: `<b>${kn(k)}</b>: akord <b>${s7 ? 'D⁷' : FN[k.mode][d]}</b> (${tx(ch)}) má v basu <b>${nm(bass)}</b>. Jak se označí?`, choices: (s7 ? F : [...F, '7']).map(figTxt), answer: figTxt(F[inv]), explain: `${nm(bass)} je ${['základní tón', 'tercie', 'kvinta', 'septima'][inv]} → ${figTxt(F[inv])}` };
    },
  };

  const ALT = [
    ['neapolský sextakord (N⁶)', k => CV.chord(T.up(k.tonic, 'm2'), 'dur', 1)],
    ['zmenšený septakord na VII. stupni', k => CV.chord(T.down(k.tonic, 'm2'), 'zm7')],
    ['D⁹ (dominantní nónový akord)', k => CV.chord(T.up(k.tonic, 'č5'), k.mode === 'dur' ? 'd9v' : 'd9m')],
    ['mollová subdominanta (v dur)', k => CV.chord(T.up(k.tonic, 'č4'), 'moll')],
    ['D⁷ k dominantě (dvojdominanta)', k => CV.chord(T.up(k.tonic, 'v2'), 'd7')],
  ];
  const alter = {
    id: 'cv-h-alterace', title: 'Alterované a nónové akordy v tónině', desc: 'N⁶, zmenšený septakord, D⁹, mollová subdominanta, dvojdominanta.',
    gen: () => {
      const k = pick(KS.filter(x => Math.abs(x.acc) <= 5)), L = ALT.filter(a => k.mode === 'dur' || !a[0].includes('v dur'));
      const [n, f] = pick(L), ps = f(k);
      if (!ok1(ps)) return alter.gen();
      const wr = new Set(L.filter(a => a[0] !== n).map(a => { const q = a[1](k); return ok1(q) ? tx(q) : null; }).filter(Boolean));
      return { html: `Z jakých tónů je <b>${n}</b> v <b>${kn(k)}</b>?`, choices: fill(tx(ps), wr, () => null), answer: tx(ps), play: () => Snd.chord(ps.map(T.midi)), explain: tx(ps) };
    },
  };
  const pribuz = {
    id: 'cv-h-pribuznost', title: 'Příbuznost tónin', desc: 'Tóniny příbuzné v 1. stupni se liší nejvýše o jedno předznamenání.',
    gen: () => {
      const k = pick(KS.filter(x => Math.abs(x.acc) <= 5));
      const rel = KS.filter(x => x !== k && Math.abs(x.acc - k.acc) <= 1), far = KS.filter(x => Math.abs(x.acc - k.acc) >= 3 && Math.abs(x.acc - k.acc) <= 5);
      const a = pick(rel);
      return { html: `Která tónina je s <b>${kName(k)}</b> příbuzná v 1. stupni?`, choices: shuffle([kName(a), ...shuffle(far).slice(0, 3).map(kName)]), answer: kName(a), explain: `příbuzné v 1. stupni: ${rel.map(kName).join(', ')}` };
    },
  };
  const POJ = [
    ['autentická kadence', 'závěr D – T', 'k'], ['plagální kadence', 'závěr S – T', 'k'], ['polovičná (otevřená) kadence', 'závěr na dominantě', 'k'], ['klamný spoj', 'D – Tp (VI. stupeň) místo tóniky', 'k'],
    ['frygický závěr', 'polovičný závěr v moll: S⁶ – D se sestupem basu o půltón', 'k'], ['pikardská tercie', 'durová tónika na konci mollové skladby', 'k'], ['úplná kadence', 'T – S – D – T', 'k'],
    ['kadenční kvartsextakord', 'K⁶₄ na těžké době před D, zdržuje D', 'a'], ['průchodný kvartsextakord', 'kvartsextakord mezi dvěma polohami akordu, bas jde krokem', 'a'], ['střídavý kvartsextakord', 'kvartsextakord nad ležícím basem (T – S⁶₄ – T)', 'a'],
    ['paralelní kvinty', 'dva hlasy jdou souběžně v čistých kvintách, zakázáno', 'p'], ['skryté oktávy', 'krajní hlasy jdou stejným směrem do oktávy, horní skokem', 'p'], ['protipohyb', 'hlasy jdou opačným směrem', 'p'], ['boční pohyb', 'jeden hlas stojí, druhý se pohybuje', 'p'],
    ['citlivý tón', 'VII. stupeň o půltón pod tónikou, stoupá do ní', 'p'], ['přísný spoj', 'společný tón zůstane ve stejném hlase, ostatní jdou krokem', 'p'], ['volný spoj', 'společný tón se neudrží, hlasy jdou volněji', 'p'],
    ['průtažný tón', 'nepřipravená disonance na těžké době, rozvádí se krokem', 'm'], ['průchodný tón', 'tón mezi dvěma akordickými tóny krokem', 'm'], ['prodleva', 'připravená disonance (tón přidržený z předchozího akordu) na těžké době', 'm'], ['anticipace', 'předjímka tónu následujícího akordu', 'm'], ['ležící tón (pedál)', 'tón držený v basu přes různé akordy', 'm'],
    ['modulace diatonická', 'přes akord společný oběma tóninám', 'o'], ['modulace chromatická', 'přes chromatickou změnu tónu', 'o'], ['modulace enharmonická', 'přes enharmonické přeznačení akordu (např. zmenšeného septakordu)', 'o'], ['tonikalizace', 'krátké vybočení k vedlejšímu stupni bez upevnění nové tóniny', 'o'], ['sekvence', 'opakování modelu na jiném stupni', 'o'],
  ];
  const pojmy = terms('cv-h-pojmy', 'Pojmy z harmonie', POJ);

  chapter({
    id: 'cv-har', part: 2, k: 'har', title: 'Cvičebnice harmonie', short: 'stupně, funkce, D⁷, vedlejší dominanty, generálbas, alterace, pojmy',
    lead: 'Rychlá cvičení k harmonii bez psaní celé sazby: akordy na stupních všech tónin, rozvody, číslování, alterované akordy a pojmy.',
    tip: 'Čtyřhlasou sazbu s kontrolou vedení hlasů najdete v kapitolách harmonie.',
    sets: [
      ['stupne', 'Stupně a funkce', [stupne, ktereTon, pribuz]],
      ['dominanta', 'Dominanta a vedlejší dominanty', [d7roz, vedlD]],
      ['gb', 'Generálbas', [gb, gbOznac]],
      ['alterace', 'Alterace a nónové akordy', [alter]],
      ['pojmy', 'Pojmy', [pojmy]],
    ],
  });
})();
