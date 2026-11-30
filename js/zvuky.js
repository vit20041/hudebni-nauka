/* Zvuky nástrojů: jednotlivé tóny z banky FluidR3 GM (Frank Wen, CC BY 3.0; soubory MIDI.js Soundfonts).
   Nic se nenačítá ani nehraje dopředu – až po kliknutí. Plus sinusové tóny pro akustiku. */
'use strict';
const NZ = (() => {
  const BASE = 'https://gleitz.github.io/midi-js-soundfonts/FluidR3_GM/';
  const PC = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
  const cache = new Map(); // "nástroj/tón" -> Promise<AudioBuffer|null>
  let out = null, token = 0;
  const file = m => PC[m % 12] + (Math.floor(m / 12) - 1);
  document.addEventListener('snd-stop', () => { token++; if (out) { out.disconnect(); out = null; } });
  function bus() { const c = Snd.ensure(); if (!out) { out = c.createGain(); out.gain.value = Snd.volume; out.connect(c.destination); } return out; }
  function load(smp, m) {
    const k = smp + '/' + m;
    if (!cache.has(k)) {
      const p = (async () => {
        try {
          const r = await fetch(`${BASE}${smp}-mp3/${file(m)}.mp3`); if (!r.ok) throw 0;
          return await Snd.ensure().decodeAudioData(await r.arrayBuffer());
        } catch { cache.delete(k); return null; }
      })();
      if (cache.size > 60) cache.delete(cache.keys().next().value);
      cache.set(k, p);
    }
    return cache.get(k);
  }
  /* notes: [[midi, začátek s, délka s]]; vrací true, když se podařilo přehrát */
  async function play(smp, notes, status) {
    Snd.stopAll(); Snd.ensure();
    const my = token;
    if (status) status.textContent = 'načítám zvuk…';
    const bufs = await Promise.all(notes.map(n => load(smp, n[0])));
    if (my !== token) { if (status) status.textContent = ''; return false; } // mezitím zastaveno
    if (bufs.some(b => !b)) { if (status) status.textContent = 'zvuk se nepodařilo načíst (je potřeba internet)'; return false; }
    if (status) status.textContent = '';
    const c = Snd.ctx, b = bus(), t0 = c.currentTime + 0.05;
    const lv = notes.length > 1 && notes[0][1] === notes[1][1] ? 2 : 5; // vzorky jsou tiché (špička asi 0,1)
    notes.forEach(([, t, d], i) => {
      const s = c.createBufferSource(), g = c.createGain(); s.buffer = bufs[i]; s.connect(g); g.connect(b);
      g.gain.setValueAtTime(lv, t0 + t); g.gain.setValueAtTime(lv, t0 + t + d); g.gain.linearRampToValueAtTime(0, t0 + t + d + 0.15);
      s.start(t0 + t); s.stop(t0 + t + d + 0.2);
    });
    return true;
  }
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
  return { play, phrase, sines, PHR };
})();
