/* Zvuky nástrojů: nahrávky skutečných nástrojů ve složce zvuky/ (zdroje a licence: NZ.SRC, výpis v kapitole ni-atlas).
   Nástroje bez nahrávky hrají ze syntetické banky FluidR3 GM (Frank Wen, CC BY 3.0; MIDI.js Soundfonts) a označí se.
   Nic se nenačítá ani nehraje dopředu – až po kliknutí. Plus sinusové tóny pro akustiku. */
'use strict';
const NZ = (() => {
  const BASE = 'https://gleitz.github.io/midi-js-soundfonts/FluidR3_GM/';
  const PC = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
  /* nahrané tóny (MIDI); chybějící výšky se dopočítají posunem rychlosti nejbližšího tónu */
  const REAL = {
    accordion: [47, 50, 54, 57, 60, 64, 67, 71, 74, 79],
    acoustic_bass: [28, 30, 34, 36, 38, 40, 42, 44, 49, 52],
    acoustic_grand_piano: [24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 68, 72, 76, 80, 84, 88, 92, 96, 100, 104],
    acoustic_guitar_nylon: [31, 34, 37, 40, 43, 47, 50, 53, 57, 60, 63, 66, 69, 72, 75, 78, 81, 84],
    acoustic_guitar_steel: [37, 40, 45, 48, 51, 54, 57, 60, 63, 66, 69, 72, 75, 78, 81, 84],
    alto_sax: [49, 52, 55, 58, 61, 64, 67, 70, 73, 76, 79],
    bagpipe: [67, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79],
    banjo: [39, 42, 45, 49, 52, 55, 58, 61, 67, 70],
    baritone_sax: [36, 39, 42, 45, 48, 51, 54, 57, 60, 63, 66, 69],
    bassoon: [43, 45, 48, 55, 57, 60, 64, 67, 69, 72],
    cello: [36, 39, 42, 45, 48, 51, 54, 57, 60, 63, 66, 69, 72, 75, 78, 81, 84],
    church_organ: [36, 39, 42, 45, 48, 51, 54, 57, 60, 63, 66, 69, 72, 75, 78, 81, 84, 87, 90, 93, 96],
    clarinet: [50, 53, 58, 62, 65, 70, 74, 77, 82, 86, 89],
    contrabass: [30, 34, 36, 38, 40, 42, 44, 49, 52, 56, 59],
    distortion_guitar: [36, 40, 45, 48, 52, 55, 59, 64, 67, 71, 74, 77, 80, 85],
    electric_bass_finger: [25, 28, 33, 36, 39, 42, 45, 48, 51, 54, 57, 60, 63],
    electric_guitar_clean: [36, 40, 45, 48, 52, 55, 59, 64, 67, 71, 74, 77, 80, 85],
    electric_piano_1: [29, 35, 40, 45, 50, 55, 59, 62, 65, 71, 76, 81, 86, 91, 96],
    flute: [60, 64, 69, 72, 76, 81, 84, 88, 93, 96],
    french_horn: [33, 36, 39, 43, 46, 50, 53, 57, 60, 74, 77],
    glockenspiel: [79, 84, 91, 96, 103, 108],
    harmonica: [60, 64, 72, 76, 79, 84, 88, 91, 96],
    harpsichord: [26, 32, 36, 40, 44, 48, 52, 56, 60, 64, 68, 72, 76, 80, 84],
    kalimba: [59, 61, 63, 66, 68, 71, 73, 75, 78, 81],
    marimba: [41, 48, 55, 59, 65, 72, 79, 83, 89, 96],
    muted_trumpet: [58, 60, 63, 68, 70, 74, 77, 81],
    oboe: [58, 62, 65, 70, 74, 77, 82, 86, 89],
    orchestral_harp: [28, 31, 35, 38, 41, 45, 48, 52, 55, 59, 62, 65, 69, 72, 76, 79, 83, 86, 89, 93, 98, 101],
    piccolo: [79, 84, 91, 96, 103],
    pizzicato_strings: [55, 60, 64, 67, 72, 76, 79, 88, 93],
    recorder: [65, 68, 70, 72, 74, 76, 78, 80, 82, 84, 86, 88],
    soprano_sax: [56, 59, 62, 65, 68, 71, 74, 77, 80, 83, 86],
    steel_drums: [60, 63, 66, 69, 72, 75, 78, 81],
    string_ensemble_1: [55, 59, 62, 66, 69, 72, 76, 79, 83, 86],
    tenor_sax: [44, 47, 50, 53, 56, 59, 62, 65, 68, 71, 74],
    timpani: [39, 40, 42, 45, 46, 50, 53, 57],
    tremolo_strings: [55, 60, 64, 67, 72, 76, 79, 84, 88, 91, 96],
    trombone: [34, 37, 39, 41, 46, 50, 53, 60, 63, 65],
    trumpet: [53, 57, 60, 63, 65, 67, 70, 74, 77, 81, 84],
    tuba: [29, 34, 39, 41, 46, 50, 53, 58, 62],
    tubular_bells: [60, 62, 64, 66, 68, 70, 72, 74, 76],
    ukulele: [60, 62, 64, 66, 69, 71, 73, 75, 77, 79, 81, 84],
    vibraphone: [53, 57, 60, 64, 67, 71, 74, 77, 81, 84, 88],
    viola: [48, 50, 52, 55, 59, 62, 65, 69, 72, 76, 79, 83, 86],
    violin: [55, 60, 64, 67, 72, 76, 79, 84, 88, 91, 96],
    xylophone: [67, 72, 79, 84, 91, 96, 103, 108],

  };
  /* co je potřeba k nahrávce říct */
  const NOTE = {
    viola: 'skupina viol, ne sólový nástroj', cello: 'sólové violoncello', string_ensemble_1: 'skupina houslí', pizzicato_strings: 'sólové housle', tremolo_strings: 'sólové housle',
    muted_trumpet: 'dusítko harmon', church_organ: 'zní i tón o oktávu hlubší', acoustic_guitar_steel: 'jazzová kytara s klenutou deskou, snímaná mikrofonem', banjo: 'šestistrunné banjo s kytarovým laděním',
    electric_bass_finger: 'Squier Jazz Bass; zdroj neuvádí, zda se hrálo prsty, nebo trsátkem', accordion: 'knoflíkový akordeon', harmonica: 'diatonická harmonika v C', kalimba: 'mbira z Keni',
    electric_guitar_clean: 'kytara Fender', distortion_guitar: 'kytara Fender přes zkreslení', electric_piano_1: 'Rhodes Mark I z roku 1977', bagpipe: 'dudy v G, bez bordunů', ukulele: 'tenorové ukulele',
  };
  /* [název, odkaz, licence, autoři, nástroje] */
  const CC0 = 'CC0 (volné dílo)', BY = '<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>';
  const SRC = [
    ['VSCO 2 Community Edition', 'https://github.com/sgossner/VSCO-2-CE', CC0, 'Versilian Studios (Sam Gossner) a další', 'housle, viola (skupina), kontrabas, pizzicato, tremolo, skupina houslí, harfa, pikola, flétna, hoboj, klarinet, fagot, trubka, trubka s dusítkem, lesní roh, trombon, tuba'],
    ['VCSL', 'https://github.com/sgossner/VCSL', CC0, 'Versilian Studios a přispěvatelé', 'klavír, cembalo, varhany, zobcová flétna, vibrafon, marimba, xylofon, zvonkohra, trubicové zvony, foukací harmonika, mbira'],
    ['MTG Solo Saxophones', 'https://github.com/sfzinstruments/MTG.SoloSax', BY, 'MTG (Freesound), úprava kinwie', 'sopránsaxofon, altsaxofon, tenorsaxofon, barytonsaxofon'],
    ['jRhodes3d (verze jRhodes3c)', 'https://github.com/sfzinstruments/jlearman.jRhodes3d', BY, 'Jeffrey Learman', 'Rhodes'],
    ['Karoryfer × bigcat cello', 'https://github.com/sfzinstruments/karoryfer-bigcat.cello', CC0, 'Karoryfer Lecolds a bigcat instruments, hraje Kamila Borowiak', 'violoncello'],
    ['Karoryfer Shinyguitar', 'https://github.com/sfzinstruments/karoryfer.shinyguitar', CC0, 'Karoryfer Lecolds, hraje D. Smolken', 'jazzová kytara'],
    ['Karoryfer Growlybass', 'https://github.com/sfzinstruments/karoryfer.growlybass', CC0, 'Karoryfer Lecolds', 'baskytara'],
    ['Ganjo', 'https://github.com/sfzinstruments/ganjo', CC0, 'itsclipping', 'banjo'],
    ['jSteelDrum', 'https://github.com/sfzinstruments/jlearman.SteelDrum', 'Unlicense (volné dílo)', 'Jeffrey Learman', 'ocelové bubny'],
    ['Virtuosity Drums', 'https://github.com/sfzinstruments/virtuosity_drums', CC0, 'Virtuosity Musical Instruments, hraje Austin McMahon', 'bicí souprava a claves (doprovodná kapela a rytmické mřížky)'],
    ['FreePats', 'https://github.com/freepats', CC0, 'projekt FreePats: Roberto (zenvoid.org), Jeff Stauffer, Gilles Sadowski, Mateusz Dąbrowski', 'klasická kytara, elektrická kytara čistá i zkreslená, akordeon, dudy, ukulele, tympány (nahrávky z VCSL)'],
  ];
  const cache = new Map(); // "nástroj/tón" -> Promise<{b, t}|null>
  let out = null, token = 0;
  document.addEventListener('snd-stop', () => { token++; if (out) { out.disconnect(); out = null; } });
  function bus() { const c = Snd.ensure(); if (!out) { out = c.createGain(); out.gain.value = Snd.volume; out.connect(c.destination); } return out; }
  const real = smp => !!REAL[smp];
  /* který soubor zahraje výšku m: [tón nahrávky, rychlost] */
  const src = (smp, m) => {
    const L = REAL[smp]; if (!L) return [m, 1];
    let k = L[0]; for (const x of L) if (Math.abs(x - m) < Math.abs(k - m)) k = x;
    return [k, 2 ** ((m - k) / 12)];
  };
  /* MP3 má na začátku ticho: první vzorek nad 2 % špičky */
  function onset(b) {
    const d = b.getChannelData(0); let p = 0, i = 0; for (const v of d) { const a = Math.abs(v); if (a > p) p = a; }
    while (i < d.length && Math.abs(d[i]) < p * 0.02) i++;
    return Math.max(0, i / b.sampleRate - 0.006);
  }
  function load(smp, m) {
    const k = smp + '/' + m;
    if (!cache.has(k)) {
      const p = (async () => {
        try {
          const r = await fetch(real(smp) ? `zvuky/${smp}/${m}.mp3` : `${BASE}${smp}-mp3/${PC[m % 12]}${Math.floor(m / 12) - 1}.mp3`); if (!r.ok) throw 0;
          const b = await Snd.ensure().decodeAudioData(await r.arrayBuffer());
          return { b, t: real(smp) ? onset(b) : 0 };
        } catch { cache.delete(k); return null; }
      })();
      if (cache.size > 60) cache.delete(cache.keys().next().value);
      cache.set(k, p);
    }
    return cache.get(k);
  }
  /* nahrávka jedné výšky pro kapelu: Promise<{b, t, rate}|null> */
  const take = (smp, m) => { const [k, rate] = src(smp, m); return load(smp, k).then(x => x && { b: x.b, t: x.t, rate }); };
  /* notes: [[midi, začátek s, délka s]]; vrací true, když se podařilo přehrát */
  async function play(smp, notes, status) {
    Snd.stopAll(); Snd.ensure();
    const my = token, S = notes.map(n => src(smp, n[0]));
    if (status) status.textContent = 'načítám zvuk…';
    const bufs = await Promise.all(S.map(s => load(smp, s[0])));
    if (my !== token) { if (status) status.textContent = ''; return false; } // mezitím zastaveno
    if (bufs.some(b => !b)) { if (status) status.textContent = 'Zvuk se nepodařilo načíst. Zkontrolujte připojení k internetu a zkuste to znovu.'; return false; }
    if (status) status.textContent = '';
    const c = Snd.ctx, b = bus(), t0 = c.currentTime + 0.05;
    const chord = notes.length > 1 && notes[0][1] === notes[1][1];
    const lv = real(smp) ? (chord ? 0.45 : 0.9) : chord ? 2 : 5; // nahrávky jsou srovnané, vzorky FluidR3 tiché (špička asi 0,1)
    notes.forEach(([, t, d], i) => {
      const s = c.createBufferSource(), g = c.createGain(); s.buffer = bufs[i].b; s.playbackRate.value = S[i][1]; s.connect(g); g.connect(b);
      g.gain.setValueAtTime(lv, t0 + t); g.gain.setValueAtTime(lv, t0 + t + d); g.gain.linearRampToValueAtTime(0, t0 + t + d + 0.15);
      s.start(t0 + t, bufs[i].t); s.stop(t0 + t + d + 0.2);
    });
    return true;
  }
  /* popisek zdroje zvuku a rozsah, ve kterém nahrávka zní přirozeně */
  const info = smp => real(smp) ? 'živá nahrávka' + (NOTE[smp] ? ': ' + NOTE[smp] : '') : 'syntetický zvuk';
  const span = smp => real(smp) ? [REAL[smp][0] - 3, REAL[smp][REAL[smp].length - 1] + 3] : [0, 127];
  const clamp = (smp, m) => Math.max(span(smp)[0], Math.min(span(smp)[1], m));
  const fit = (smp, m) => Math.max(span(smp)[0], Math.min(span(smp)[1] - 12, m)); // začátek fráze v rozsahu oktávy
  /* krátká vlastní fráze v rámci rozsahu */
  const PHR = [[0, 2, 4, 7, 12], [0, 4, 7, 4, 0], [12, 7, 4, 2, 0], [0, 3, 7, 10, 12], [7, 5, 4, 2, 0]];
  const phrase = (base, k = 0) => PHR[k % PHR.length].map((x, i) => [base + x, i * 0.42, i === 4 ? 1.3 : 0.4]);
  /* sinusové tóny: [[Hz, hlasitost]] */
  function sines(list, dur = 2, t = 0) {
    const c = Snd.ensure(), b = bus(), t0 = c.currentTime + 0.03 + t;
    list.forEach(([f, a]) => {
      if (f > 16000 || !a) return;
      const o = c.createOscillator(), g = c.createGain(); o.frequency.value = f; o.connect(g); g.connect(b);
      g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(a, t0 + 0.03); g.gain.setValueAtTime(a, t0 + dur); g.gain.linearRampToValueAtTime(0, t0 + dur + 0.1);
      o.start(t0); o.stop(t0 + dur + 0.15);
    });
  }
  /* jeden tón z harmonických (a[k] = hlasitost k-té), volitelně vibrato a šum dechu */
  function wave(a, f0, dur = 1.4, o = {}) {
    const c = Snd.ensure(), b = bus(), t0 = c.currentTime + 0.03, g = c.createGain(), w = c.createOscillator();
    w.setPeriodicWave(c.createPeriodicWave(new Float32Array(a.length), Float32Array.from(a))); w.frequency.value = f0; w.connect(g); g.connect(b);
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(.3, t0 + .06); g.gain.setValueAtTime(.3, t0 + dur); g.gain.linearRampToValueAtTime(0, t0 + dur + .12); w.start(t0); w.stop(t0 + dur + .2);
    if (o.vib) { const l = c.createOscillator(), d = c.createGain(); l.frequency.value = 5.5; d.gain.setValueAtTime(0, t0 + .25); d.gain.linearRampToValueAtTime(35, t0 + .7); l.connect(d); d.connect(w.detune); l.start(t0); l.stop(t0 + dur + .2); }
    if (o.noise) { const n = c.createBuffer(1, Math.ceil(c.sampleRate * (dur + .2)), c.sampleRate), x = n.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; const s = c.createBufferSource(), q = c.createBiquadFilter(), e = c.createGain(); s.buffer = n; q.type = "bandpass"; q.frequency.value = 2200; q.Q.value = .6; e.gain.value = o.noise; s.connect(q); q.connect(e); e.connect(g); s.start(t0); s.stop(t0 + dur + .2); }
  }
  return { wave, play, take, phrase, sines, PHR, REAL, SRC, real, info, span, clamp, fit, src };
})();
