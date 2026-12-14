/* Zvuk: vzorky klavíru Salamander Grand Piano (CC-BY 3.0, Alexander Holm) s náhradní syntézou */
'use strict';
const Snd = (() => {
  let ctx = null, master = null, comp = null;
  const buffers = new Map(); // midi -> AudioBuffer
  let loading = null, loaded = false;
  const BASE = 'https://tonejs.github.io/audio/salamander/';
  // vzorky po malé tercii: C, Ds, Fs, A
  const SAMPLE_NOTES = [];
  for (let o = 0; o <= 8; o++) for (const [n, pc] of [['C', 0], ['Ds', 3], ['Fs', 6], ['A', 9]]) {
    const m = 12 * (o + 1) + pc;
    if (m >= 21 && m <= 108) SAMPLE_NOTES.push({ m, file: n + o });
  }
  let volume = store.get('vol', 0.8);

  function ensure() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14; comp.ratio.value = 4;
      master = ctx.createGain(); master.gain.value = volume;
      master.connect(comp); comp.connect(ctx.destination);
    }
    if (ctx.state !== 'running') ctx.resume().catch(() => { }); // iOS: 'suspended' i 'interrupted'
    if (!small && !loading) loading = loadSamples(); // telefon: klavír se stahuje, až když je potřeba
    return ctx;
  }
  const small = matchMedia('(pointer: coarse)').matches;
  // telefon: polovina vzorků (po tritónu); nejdřív střed, krajní až když zazní
  const USE = small ? SAMPLE_NOTES.filter(x => /^(C|Fs)\d/.test(x.file) || x.m === 21) : SAMPLE_NOTES;
  const asked = new Set();
  let cold = true, core = null, coreOk = null, waitId = 0;
  document.addEventListener('snd-stop', () => { waitId++; });
  /* počká na střední rejstřík klavíru (nejvýš ms), aby první akord nehrála náhradní syntéza */
  function ready(ms = 2500) {
    ensure(); if (!loading) loading = loadSamples();
    return cold ? Promise.race([core, new Promise(r => setTimeout(r, ms))]).then(() => { cold = false; }) : Promise.resolve();
  }
  /* spustí přehrání f, až je klavír připravený; mezitím jde zastavit */
  function when(f, btn) {
    if (!cold || location.hash.startsWith('#/ni-')) return f();
    stopAll(); const my = waitId; if (btn) btn.classList.add('busy');
    ready().then(() => { if (btn) btn.classList.remove('busy'); if (my === waitId) f(); });
  }
  async function loadSamples() {
    // nejprve střední rejstřík, potom zbytek
    const order = SAMPLE_NOTES.slice().sort((a, b) => Math.abs(a.m - 64) - Math.abs(b.m - 64));
    let ok = 0;
    const queue = order.filter(x => USE.includes(x) && (!small || (x.m >= 36 && x.m <= 84)));
    let left = Math.min(9, queue.length); core = new Promise(r => { coreOk = r; });
    const worker = async () => { while (queue.length) { if (await one(queue.shift())) ok++; if (--left <= 0) coreOk(); } };
    await Promise.all([worker(), worker(), worker()]);
    coreOk(); loaded = ok > 0;
    document.dispatchEvent(new CustomEvent('audio-status', { detail: { loaded, ok } }));
  }
  async function one({ m, file }) {
    if (asked.has(m)) return false; asked.add(m);
    // všude jen prvních 6 s (telefon mono) – celé nahrávky zabírají v paměti přes 100 MB
    const trim = buf => {
      const len = Math.min(buf.length, Math.round(6 * buf.sampleRate)), chs = small ? 1 : buf.numberOfChannels;
      const out = ctx.createBuffer(chs, len, buf.sampleRate), fade = Math.round(0.4 * buf.sampleRate);
      for (let c = 0; c < chs; c++) {
        const d = out.getChannelData(c); d.set(buf.getChannelData(c).subarray(0, len));
        if (chs < buf.numberOfChannels) { const e = buf.getChannelData(1); for (let i = 0; i < len; i++) d[i] = (d[i] + e[i]) / 2; }
        if (len < buf.length) for (let i = 0; i < fade; i++) d[len - 1 - i] *= i / fade;
      }
      return out;
    };
    try {
      const res = await fetch(BASE + file + '.mp3');
      if (!res.ok) throw 0;
      const buf = await ctx.decodeAudioData(await res.arrayBuffer());
      buffers.set(m, trim(buf)); return true;
    } catch { asked.delete(m); return false; }
  }
  /* telefon: krajní vzorek se dotáhne, až když o něj někdo stojí */
  function want(m) { if (!small || !loaded) return; let b = null; for (const x of USE) if (!b || Math.abs(x.m - m) < Math.abs(b.m - m)) b = x; if (b && !asked.has(b.m)) one(b); }
  function nearest(m) {
    let best = null, bd = 99;
    for (const k of buffers.keys()) { const d = Math.abs(k - m); if (d < bd) { bd = d; best = k; } }
    return bd <= 4 ? best : null;
  }
  /* zahrajte tón: m = MIDI, t = začátek (s od teď), dur = délka (s) */
  function note(m, t = 0, dur = 1.2, vel = 0.8) {
    ensure(); if (!loading) loading = loadSamples();
    const when = ctx.currentTime + t + 0.01;
    want(m); const k = nearest(m);
    const g = ctx.createGain();
    g.connect(master);
    if (k != null) {
      const src = ctx.createBufferSource();
      src.buffer = buffers.get(k);
      src.playbackRate.value = Math.pow(2, (m - k) / 12);
      g.gain.setValueAtTime(vel, when);
      g.gain.setValueAtTime(vel, when + dur);
      g.gain.exponentialRampToValueAtTime(0.001, when + dur + 0.35);
      src.connect(g); src.start(when); src.stop(when + dur + 0.4);
      return;
    }
    // syntéza: několik harmonických s exponenciálním doznívem
    const f = T.freq(m);
    const parts = [[1, 1], [2, 0.42], [3, 0.2], [4, 0.1], [5, 0.05]];
    g.gain.setValueAtTime(0, when);
    g.gain.linearRampToValueAtTime(vel * 0.32, when + 0.008);
    g.gain.exponentialRampToValueAtTime(vel * 0.12, when + 0.35);
    g.gain.exponentialRampToValueAtTime(0.001, when + dur + 0.3);
    for (const [hn, a] of parts) {
      if (f * hn > 12000) continue;
      const o = ctx.createOscillator(); const og = ctx.createGain();
      o.frequency.value = f * hn * (1 + 0.0004 * hn * hn);
      og.gain.value = a;
      o.connect(og); og.connect(g); o.start(when); o.stop(when + dur + 0.4);
    }
  }
  const chord = (ms, t = 0, dur = 1.6) => ms.forEach(m => note(m, t, dur, 0.6));
  const melody = (ms, step = 0.6, dur = 0.55, t0 = 0) => ms.forEach((m, i) => note(m, t0 + i * step, dur));
  /* kliknutí metronomu */
  function click(t = 0, accent = false) {
    ensure();
    const when = ctx.currentTime + t + 0.01;
    const o = ctx.createOscillator(); const g = ctx.createGain();
    o.type = 'square'; o.frequency.value = accent ? 1760 : 1175;
    g.gain.setValueAtTime(0, when);
    g.gain.linearRampToValueAtTime(accent ? 0.28 : 0.16, when + 0.002);
    g.gain.exponentialRampToValueAtTime(0.001, when + 0.05);
    o.connect(g); g.connect(master); o.start(when); o.stop(when + 0.06);
  }
  /* bicí zvuk pro rytmus (dřívko) */
  function wood(t = 0, vel = 1) {
    ensure();
    const when = ctx.currentTime + t + 0.01;
    const o = ctx.createOscillator(); const g = ctx.createGain(); const bp = ctx.createBiquadFilter();
    o.type = 'triangle'; o.frequency.setValueAtTime(900, when); o.frequency.exponentialRampToValueAtTime(600, when + 0.05);
    bp.type = 'bandpass'; bp.frequency.value = 800; bp.Q.value = 2;
    g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(0.5 * vel, when + 0.002);
    g.gain.exponentialRampToValueAtTime(0.001, when + 0.12);
    o.connect(bp); bp.connect(g); g.connect(master); o.start(when); o.stop(when + 0.15);
  }
  /* přehraje kus nahrávky přes hlavní hlasitost: začátek v souboru at, rychlost rate */
  function buf(b, at, rate, t, dur, vel, rel = 0.12) {
    ensure(); const when = Math.max(ctx.currentTime, ctx.currentTime + t), s = ctx.createBufferSource(), g = ctx.createGain();
    s.buffer = b; s.playbackRate.value = rate; s.connect(g); g.connect(master);
    g.gain.setValueAtTime(vel, when); g.gain.setValueAtTime(vel, when + dur); g.gain.linearRampToValueAtTime(0, when + dur + rel);
    s.start(when, at); s.stop(when + dur + rel + 0.02);
  }
  /* bicí: nahrávky (Virtuosity Drums a claves ze stejné sady, CC0), dokud nejsou, náhradní syntéza */
  const KIT = { kick: ['kick'], snare: ['snare'], ghost: ['ghost'], rim: ['rim'], hat: ['hat1', 'hat2'], pedal: ['pedal'], open: ['open'], ride: ['ride1', 'ride2'], clave: ['clave'] };
  const KG = { kick: 0.8, snare: 0.8, ghost: 0.9, rim: 0.6, hat: 0.5, pedal: 0.5, open: 0.5, ride: 0.8, clave: 0.6 };
  const kitBuf = new Map(), kitAsk = new Map(); let rr = 0;
  function kitLoad(f) {
    if (!kitAsk.has(f)) kitAsk.set(f, (async () => {
      try {
        const r = await fetch(`zvuky/drums/${f}.mp3`); if (!r.ok) throw 0;
        const b = await ensure().decodeAudioData(await r.arrayBuffer()), d = b.getChannelData(0); let p = 0, i = 0;
        for (const v of d) p = Math.max(p, Math.abs(v)); while (i < d.length && Math.abs(d[i]) < p * 0.05) i++;
        kitBuf.set(f, { b, t: Math.max(0, i / b.sampleRate - 0.001) });
      } catch { kitAsk.delete(f); }
    })());
    return kitAsk.get(f);
  }
  const kit = (kinds, ms = 2500) => Promise.race([Promise.all(kinds.flatMap(k => KIT[k] || []).map(kitLoad)), new Promise(r => setTimeout(r, ms))]);
  let noiseBuf = null;
  function drum(kind, t = 0, vel = 0.6) {
    ensure();
    const F = KIT[kind] || [], have = F.filter(f => kitBuf.has(f));
    if (have.length) { const x = kitBuf.get(have[rr++ % have.length]); buf(x.b, x.t, 1, t, Math.max(0.05, x.b.duration - x.t - 0.05), vel * KG[kind], 0.04); return; }
    F.forEach(kitLoad); if (kind === 'pedal') kind = 'hat';
    const when = Math.max(ctx.currentTime, ctx.currentTime + t), g = ctx.createGain(); g.connect(master);
    const env = (a, d) => { g.gain.setValueAtTime(a, when); g.gain.exponentialRampToValueAtTime(0.001, when + d); };
    const osc = (f0, f1, d, type = 'sine') => { const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, when); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, when + d * 0.6); o.connect(g); o.start(when); o.stop(when + d); };
    const noise = (type, f, d, q = 0.7) => {
      if (!noiseBuf) { noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const x = noiseBuf.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; }
      const s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(); s.buffer = noiseBuf; fl.type = type; fl.frequency.value = f; fl.Q.value = q; s.connect(fl); fl.connect(g); s.start(when, Math.random() * 0.5, d);
    };
    if (kind === 'kick') { env(vel, 0.28); osc(130, 45, 0.28); }
    else if (kind === 'snare' || kind === 'ghost') { env(vel * 0.8, 0.18); noise('highpass', 1200, 0.18); osc(190, 160, 0.1, 'triangle'); }
    else if (kind === 'hat') { env(vel * 0.5, 0.05); noise('highpass', 7000, 0.05); }
    else if (kind === 'open') { env(vel * 0.5, 0.3); noise('highpass', 6000, 0.3); }
    else if (kind === 'ride') { env(vel * 0.5, 0.35); noise('bandpass', 8000, 0.35, 1.2); }
    else { env(vel * 0.6, 0.06); osc(kind === 'clave' ? 2400 : 1700, kind === 'clave' ? 2400 : 1700, 0.06, 'triangle'); }
  }
  function setVolume(v) { volume = v; store.set('vol', v); if (master) master.gain.value = v; }
  const now = () => (ensure(), ctx.currentTime);
  function stopAll() { document.dispatchEvent(new Event('snd-stop')); if (!ctx) return; master.disconnect(); master = ctx.createGain(); master.gain.value = volume; master.connect(comp); }
  return { drum, kit, buf, ready, when, ensure, note, chord, melody, click, wood, setVolume, get volume() { return volume; }, now, stopAll, get loaded() { return loaded; }, get ctx() { return ctx; } };
})();
