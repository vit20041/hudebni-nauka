/* Cvičebnice sluchu (IRSA): septakordy, obraty D⁷, kadence, mody, takt, změna v melodii, složené intervaly */
'use strict';
(() => {
  const { chapter, pt } = CV;
  const semi = iv => T.midi(T.up(T.P(0, 0, 4), iv)) - 60;
  const ivs = k => T.CHORDS[k].iv.map(semi);

  const S7 = { zakl: ['v7', 'd7', 'm7', 'hz7', 'zm7'], vse: ['v7', 'd7', 'm7', 'mv7', 'hz7', 'zm7', 'zv7'] };
  const sept = {
    id: 'cv-s-septakordy', title: 'Septakordy sluchem', desc: 'Druh septakordu v základním tvaru. Odpovězte výběrem, nebo akord zahrajte.',
    options: [{ key: 'set', label: 'Septakordy', values: [['zakl', 'pět nejčastějších'], ['vse', 'všech sedm']] }, { key: 'how', label: 'Způsob', values: [['harm', 'současně'], ['arp', 'rozloženě nahoru'], ['mix', 'náhodně']] }],
    gen: o => {
      const k = pick(S7[o.set]), r = 48 + rnd(10), ms = ivs(k).map(x => r + x);
      const arp = o.how === 'arp' || (o.how === 'mix' && Math.random() < 0.5);
      return { html: 'Jaký septakord zazněl?', play: () => arp ? Snd.melody(ms, 0.4, 1.2) : Snd.chord(ms, 0, 2), choices: S7[o.set].map(x => ({ label: T.CHORDS[x].n, value: x })), answer: k, expect: { notes: ms, pc: true }, explain: `${T.CHORDS[k].n}: ${ms.map(m => T.name(T.spellMidi(m))).join(' – ')}` };
    },
  };
  const obr7 = {
    id: 'cv-s-obraty-d7', title: 'Obraty dominantního septakordu sluchem', desc: 'Poznáte podle basu: septima v basu = sekundakord, kvinta = terckvartakord…',
    gen: () => {
      const r = 50 + rnd(8), base = ivs('d7').map(x => r + x), inv = rnd(4);
      const ms = base.map((m, i) => i < inv ? m + 12 : m).sort((a, b) => a - b);
      const play = () => Snd.chord(ms, 0, 2);
      return { html: 'Který tvar D⁷ zazněl?', play, solutionPlay: () => Snd.melody(ms, 0.35, 0.9), choices: T.INV4.map((l, i) => ({ label: l, value: i })), answer: inv, explain: `${T.INV4[inv]}, v basu ${['základní tón', 'tercie', 'kvinta', 'septima'][inv]}` };
    },
  };
  /* kadence: akordy jako stupně v dur, jednoduchá sazba nad basem */
  const DEG = { I: [0, 'dur'], II: [2, 'moll'], IV: [5, 'dur'], V: [7, 'dur'], V7: [7, 'd7'], VI: [9, 'moll'] };
  function voice(t, deg, prev) {
    const [o, k] = DEG[deg], root = t + o, pcs = ivs(k).map(x => (root + x) % 12);
    const bass = root - 12 - (o > 6 ? 12 : 0);
    let best = null;
    for (let lo = 60; lo <= 67; lo++) { // tři horní hlasy, spodní mezi g a g¹
      const up = []; let m = lo;
      while (up.length < 3 && m < 84) { if (pcs.includes(m % 12) && !(k === 'd7' ? false : up.some(x => x % 12 === m % 12))) up.push(m); m++; }
      if (up.length < 3) continue;
      const cost = prev ? up.reduce((s, x, i) => s + Math.abs(x - prev[i + 1]), 0) : Math.abs(up[0] - 64);
      if (!best || cost < best.c) best = { c: cost, v: [bass, ...up] };
    }
    return best.v;
  }
  const KAD = [['autentická (D – T)', ['I', 'IV', 'V', 'I']], ['autentická s D⁷', ['I', 'II', 'V7', 'I']], ['plagální (S – T)', ['I', 'IV', 'I']], ['polovičná (na D)', ['I', 'IV', 'V']], ['klamná (D – Tp)', ['I', 'IV', 'V7', 'VI']]];
  const kad = {
    id: 'cv-s-kadence', title: 'Kadence sluchem', desc: 'Autentická, plagální, polovičná, klamná.',
    gen: () => {
      const t = 57 + rnd(8), [n, L] = pick(KAD);
      const vs = []; L.forEach(d => vs.push(voice(t, d, vs[vs.length - 1])));
      const typ = n.split(' (')[0].replace(' s D⁷', '');
      const ch = ['autentická', 'plagální', 'polovičná', 'klamná'];
      return { html: 'Jaký závěr (kadence) zazněl?', play: () => vs.forEach((v, i) => Snd.chord(v, i * 1.1, i === vs.length - 1 ? 2 : 1.05)), choices: ch, answer: typ, explain: `${n}: ${L.join(' – ')}` };
    },
  };
  const MODY = ['dur', 'dor', 'fryg', 'lyd', 'mix', 'aiol', 'lokr'];
  const mody = {
    id: 'cv-s-mody', title: 'Církevní mody sluchem', desc: 'Stupnice od stejného tónu; všímejte si charakteristického tónu.',
    options: [{ key: 'set', label: 'Mody', values: [['4', 'dur, dórský, mixolydický, aiolský'], ['7', 'všech sedm']] }, { key: 'how', label: 'Jak', values: [['up', 'nahoru'], ['updown', 'nahoru a dolů']] }],
    gen: o => {
      const set = o.set === '4' ? ['dur', 'dor', 'mix', 'aiol'] : MODY, k = pick(set), t = 55 + rnd(9);
      const ms = T.SCALES[k].iv.map(semi).concat(12).map(x => t + x), seq = o.how === 'updown' ? [...ms, ...ms.slice(0, -1).reverse()] : ms;
      return { html: 'Který modus zazněl?', play: () => { Snd.note(t - 12, 0, seq.length * 0.34 + 0.5, 0.4); Snd.melody(seq, 0.34, 0.32); }, choices: set.map(x => ({ label: T.SCALES[x].n, value: x })), answer: k, explain: T.SCALES[k].n };
    },
  };
  const TAKT = [['2/4', 2, 1, 0.55], ['3/4', 3, 1, 0.55], ['4/4', 4, 1, 0.5], ['6/8', 6, 2, 0.28]];
  const takt = {
    id: 'cv-s-takt', title: 'Poznejte takt', desc: 'Těžká doba má bas a silnější akord. Ve 4/4 je vedlejší přízvuk na 3. době, v 6/8 na 4. osmině.',
    gen: () => {
      const [m, n, , step] = pick(TAKT), t = 55 + rnd(6), ch = [t + 12, t + 16, t + 19], bars = 4;
      const play = () => {
        for (let b = 0; b < bars; b++) for (let i = 0; i < n; i++) {
          const at = (b * n + i) * step, strong = i === 0, half = (n === 4 && i === 2) || (n === 6 && i === 3);
          if (strong) Snd.note(t - 12, at, step * 0.9, 0.9);
          ch.forEach(x => Snd.note(x, at, step * 0.8, strong ? 0.75 : half ? 0.42 : 0.2));
        }
      };
      return { html: 'Jaký takt slyšíte?', play, choices: TAKT.map(x => x[0]), answer: m, explain: `${m}: ${n} ${n < 5 ? 'doby' : 'dob'} v taktu` };
    },
  };
  const zmena = {
    id: 'cv-s-zmena', title: 'Který tón se změnil?', desc: 'Melodie zazní dvakrát; ve druhém přehrání je jeden tón jinak.',
    options: [{ key: 'n', label: 'Délka', values: [[4, '4 tóny'], [5, '5 tónů'], [6, '6 tónů']] }],
    gen: o => {
      const n = +o.n || 5, t = 60 + rnd(5), SC = [0, 2, 4, 5, 7, 9, 11, 12, 14];
      let d = 2 + rnd(3); const deg = [];
      for (let i = 0; i < n; i++) { deg.push(d); d = Math.max(0, Math.min(8, d + pick([-2, -1, -1, 1, 1, 2]))); }
      const a = deg.map(x => t + SC[x]), pos = 1 + rnd(n - 1), b = a.slice();
      b[pos] = t + SC[pick([-2, -1, 1, 2].map(x => deg[pos] + x).filter(x => x >= 0 && x <= 8))];
      const play = () => { Snd.melody(a, 0.5, 0.48); Snd.melody(b, 0.5, 0.48, n * 0.5 + 0.9); };
      return { html: 'Kolikátý tón se ve druhém přehrání změnil?', play, choices: Array.from({ length: n }, (_, i) => ({ label: `${i + 1}.`, value: i })), answer: pos, explain: `${pos + 1}. tón: ${T.name(T.spellMidi(a[pos]))} → ${T.name(T.spellMidi(b[pos]))}` };
    },
  };
  const SL = ['m9', 'v9', 'm10', 'v10', 'č11', 'č12', 'm13', 'v13', 'm14', 'v14', 'č15'];
  const slozene = {
    id: 'cv-s-slozene', title: 'Složené intervaly sluchem', desc: 'Intervaly větší než oktáva, melodicky i harmonicky.',
    gen: () => {
      const iv = pick(SL), s = semi(iv), lo = 43 + rnd(8), harm = Math.random() < 0.5;
      return { html: `Jaký interval zazněl? <span class="mut">(${harm ? 'současně' : 'nahoru'})</span>`, play: () => harm ? Snd.chord([lo, lo + s], 0, 2) : Snd.melody([lo, lo + s], 0.8, 0.8), choices: SL.map(x => ({ label: T.ivName(x), value: x })), answer: iv, expect: { notes: [lo, lo + s], seq: !harm, range: [36, 84] }, explain: `${T.ivName(iv)} (${pt(s)}) = oktáva + ${T.ivName(T.parseIv(iv).q + (T.parseIv(iv).num - 7))}` };
    },
  };
  const DT = [['dur', 'durový'], ['moll', 'mollový'], ['zm', 'zmenšený'], ['zv', 'zvětšený']];
  const triObr = {
    id: 'cv-s-kvintakordy-obraty', title: 'Kvintakord: druh i obrat najednou', desc: 'Určete druh kvintakordu a co je v basu.',
    gen: () => {
      const [k, n] = pick(DT), r = 52 + rnd(8), inv = rnd(3);
      const ms = ivs(k).map((x, i) => r + x + (i < inv ? 12 : 0)).sort((a, b) => a - b);
      const lab = (a, i) => `${a}, ${['základní tvar', 'sextakord', 'kvartsextakord'][i]}`;
      const all = DT.flatMap(([, a]) => [0, 1, 2].map(i => lab(a, i)));
      return { html: 'Jaký kvintakord zazněl a v jakém tvaru?', play: () => Snd.chord(ms, 0, 2), solutionPlay: () => Snd.melody(ms, 0.35, 0.9), choices: makeChoices(lab(n, inv), all, 6), answer: lab(n, inv), expect: { notes: ms }, explain: lab(n, inv) };
    },
  };

  chapter({
    id: 'cv-irsa', part: 5, k: 'irsa', title: 'Cvičebnice sluchu', short: 'septakordy, obraty, kadence, mody, takt, paměť, složené intervaly',
    lead: 'Další sluchová cvičení k Intonaci, rytmu a sluchové analýze. Pouštěj si příklad, kolikrát potřebujete; ve sluchátkách se poznává lépe.',
    sets: [
      ['akordy', 'Akordy', [sept, obr7, triObr]],
      ['souvislosti', 'Kadence a mody', [kad, mody]],
      ['intervaly', 'Intervaly', [slozene]],
      ['rytmus', 'Takt a paměť', [takt, zmena]],
    ],
    ear: [['Cvičebnice sluchu', [sept, obr7, triObr, kad, mody, slozene, takt, zmena]]],
  });
})();
