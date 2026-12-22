/* 3D scény: housle a kytara. Osa y = délka nástroje (nahoře hlava), z = směrem k hráči/posluchači. Míry v cm podle běžných nástrojů. */
const { THREE, geo } = await import('./t3-jadro.js' + new URL(import.meta.url).search); // stejná verze jako t3.js
const { tube, rbox: box, cyl } = geo, sm = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };

/* obrys korpusu: pravá polovina z Bézierových oblouků, y stále roste */
function outline(start, segs, n = 22) { const o = [start]; let p = start; segs.forEach(([a, b, e]) => { for (let i = 1; i <= n; i++) { const t = i / n, u = 1 - t; o.push([0, 1].map(k => u * u * u * p[k] + 3 * u * u * t * a[k] + 3 * u * t * t * b[k] + t * t * t * e[k])); } p = e; }); return o; }
const ring = (O, g = 0) => { const y0 = O[0][1], y1 = O[O.length - 1][1], m = (y0 + y1) / 2, k = 1 + 2 * g / (y1 - y0); const r = O.map(([x, y]) => [x > 0 ? x + g : 0, m + (y - m) * k]); return [...r, ...r.slice(1, -1).reverse().map(([x, y]) => [-x, y])]; };
/* deska s klenutím: síť řádek po řádku přes šířku */
function plate(O, g, H, sign, U = 28) {
  const R = ring(O, g).slice(0, O.length), P = [], uv = [], ix = [], y0 = R[0][1], y1 = R[R.length - 1][1];
  R.forEach(([w, y]) => { for (let i = 0; i <= U; i++) { const u = 2 * i / U - 1; P.push(w * u, y, sign * arch(H, w, y, u, y0, y1)); uv.push(w * u, y); } });
  for (let r = 0; r < R.length - 1; r++) for (let i = 0; i < U; i++) { const a = r * (U + 1) + i, b = a + U + 1; sign > 0 ? ix.push(a, a + 1, b, b, a + 1, b + 1) : ix.push(a, b, a + 1, b, b + 1, a + 1); }
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); G.setIndex(ix); G.computeVertexNormals(); return G;
}
const wis = (w, y) => { const c = (a, b, t) => a + (b - a) * (1 - Math.cos(Math.PI * t)) / 2; return y > 8 && y < 18 ? Math.min(w, c(10.4, 5.6, ((y - 8) / 10) ** .85)) : y >= 18 && y < 28 ? Math.min(w, c(5.6, 8.4, (y - 18) / 10)) : w; }; // šířka bez rohů, ať klenutí nemá zlom
const arch = (H, w, y, u, y0, y1) => H * sm((1 - Math.min(1, Math.abs(u * w) / (wis(w, y) || 1))) * 1.12) * sm((y - y0) / 8) * sm((y1 - y) / 8);
/* stěna podél obrysu */
function wall(R, z0, z1) { const P = [], uv = [], ix = [], n = R.length; let s = 0; for (let i = 0; i <= n; i++) { const p = R[i % n], q = R[(i + n - 1) % n]; if (i) s += Math.hypot(p[0] - q[0], p[1] - q[1]); P.push(p[0], p[1], z0, p[0], p[1], z1); uv.push(s, 0, s, z1 - z0); } for (let i = 0; i < n; i++) { const a = i * 2; ix.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); G.setIndex(ix); G.computeVertexNormals(); return G; }
/* pásek položený na klenutou desku */
function ribbon(pts, wd, zf, closed) { const P = [], ix = [], n = pts.length; pts.forEach((p, i) => { const a = pts[closed ? (i + n - 1) % n : Math.max(0, i - 1)], b = pts[closed ? (i + 1) % n : Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, w = (typeof wd === 'function' ? wd(i / (n - 1)) : wd) / 2; [-1, 1].forEach(s => { const x = p[0] - s * w * dy / l, y = p[1] + s * w * dx / l; P.push(x, y, zf(x, y)); }); }); const m = closed ? n : n - 1; for (let i = 0; i < m; i++) { const a = i * 2, b = ((i + 1) % n) * 2; ix.push(a, a + 1, b, b, a + 1, b + 1); } const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setIndex(ix); G.computeVertexNormals(); return G; }
/* hranol s proměnným průřezem podél y: [y, šířka, z dole, z nahoře, vyklenutí] */
function loft(L, n = 10) { const P = [], ix = [], uv = [], k = n + 3; L.forEach(([y, w, z0, z1, b = 0]) => { for (let i = 0; i <= n; i++) { const u = 2 * i / n - 1; P.push(w / 2 * u, y, z1 - b * u * u); uv.push(w / 2 * u, y); } P.push(w / 2, y, z0, -w / 2, y, z0); uv.push(w / 2, y, -w / 2, y); }); for (let r = 0; r < L.length - 1; r++) for (let i = 0; i < k; i++) { const a = r * k + i, b = r * k + (i + 1) % k; ix.push(a, b, a + k, b, b + k, a + k); } [0, L.length - 1].forEach((r, e) => { for (let i = 1; i < k - 1; i++) { const a = r * k; e ? ix.push(a, a + i, a + i + 1) : ix.push(a, a + i + 1, a + i); } }); let G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); G.setIndex(ix); G = G.toNonIndexed(); G.computeVertexNormals(); return G; }

/* struny: klepnutím nebo tlačítkem se rozkmitají a zazní */
function strings(c, L, smp, dur) {
  const status = h('span', { class: 'mut', 'aria-live': 'polite' }), S = L.map(s => {
    const n = 40, G = tube([s.a, s.b], s.r, n, 6), m = c.mesh(G, s.m, s.parent), base = G.attributes.position.array.slice(); m.castShadow = false;
    const g = c.mesh(cyl(.35, 1), c.M.glow, s.parent); g.visible = false; g.userData.ghost = true; // širší neviditelná plocha pro prst
    const A = c.V(...s.a), B = c.V(...s.b); const hitm = c.rod(s.a, s.b, .28, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }), s.parent); hitm.castShadow = hitm.receiveShadow = false; g.removeFromParent();
    const st = { ...s, mesh: m, base, amp: 0, t: 0, n }; const go = () => { st.amp = 1; st.t = 0; c.busy = true; c.dirty(); Snd.when(() => NZ.play(smp, [[s.midi, 0, dur]], status)); c.say(`Struna <b>${N8.nm(s.midi)}</b>`); }; hitm.userData.hit = go; st.go = go; hitm.userData.str = true; return st;
  });
  c.tick(dt => { let on = false; S.forEach(s => { if (!s.amp) return; s.t += dt; s.amp *= Math.exp(-dt * 2.2); if (s.amp < .02) s.amp = 0; const p = s.mesh.geometry.attributes.position, k = 7; for (let i = 0; i <= s.n; i++) { const d = s.amp * .32 * Math.sin(Math.PI * i / s.n) * Math.sin(s.t * 55); for (let j = 0; j < k; j++) p.setX(i * k + j, s.base[(i * k + j) * 3] + d); } p.needsUpdate = true; if (s.amp) on = true; }); if (!on) c.busy = false; });
  c.ui.row(...S.map(s => h('button', { class: 'btn sm', type: 'button', html: '▶ ' + N8.nm(s.midi), 'aria-label': 'Zahrát strunu ' + T.name(NI.sp(s.midi)), onclick: s.go })), status);
  return S;
}

function housle(c) {
  const M = c.M, O = outline([0, 0], [[[5, 0], [10.4, 2.5], [10.4, 7.8]], [[10.4, 11.3], [9.7, 12.5], [9.4, 13.1]], [[7.2, 13.5], [5.6, 15.4], [5.6, 18]], [[5.6, 20.4], [6.4, 22], [7.9, 22.6]], [[8.1, 23.3], [8.4, 25.4], [8.4, 28.2]], [[8.4, 33], [5.6, 35.6], [0, 35.6]]]);
  const R = ring(O, 0), Rp = ring(O, .28), wAt = y => { let b = O[0]; for (const p of O) { if (p[1] > y) { const t = (y - b[1]) / (p[1] - b[1] || 1); return b[0] + (p[0] - b[0]) * t; } b = p; } return .001; };
  const H = 1.55, zt = (x, y) => arch(H, wAt(y) + .28, y, x / (wAt(y) + .28), 0, 35.6); // klenutí vrchní desky
  /* spodní deska, luby, vnitřek */
  const back = c.group(); c.mesh(plate(O, .28, 1.4, -1), M.back, back, [0, 0, -.35]); c.mesh(wall(Rp, -.35, 0), M.back, back);
  c.part(back, 'spodní deska', 'Nejčastěji z javoru, klenutá. Přes duši přebírá část kmitů vrchní desky.', [5.5, 6, -1.3], [0, 0, -13]);
  const ribs = c.group(); c.mesh(wall(R, 0, 3), M.back, ribs); [[0, 1.2, 5, 2], [0, 34.6, 5.4, 1.7]].forEach(([x, y, a, b]) => c.mesh(box(a, b, 2.9), M.raw, ribs, [x, y, 1.5])); [-1, 1].forEach(s => { c.mesh(box(2.2, 1, 2.9), M.raw, ribs, [s * 7.6, 12.6, 1.5]); c.mesh(box(1.8, 1, 2.9), M.raw, ribs, [s * 6.3, 23, 1.5]); });
  c.part(ribs, 'luby', 'Tenké ohýbané boky z javoru. Uvnitř je drží špalíky v rozích a na obou koncích.', [10.4, 8, 1.5]);
  const post = c.group(); c.rod([2.1, 15.3, -1], [2.1, 15.3, 4.2], .32, M.raw, post);
  c.part(post, 'duše', 'Volně vložený smrkový kolík blízko nožky kobylky pod strunou e². Přenáší kmity na spodní desku a podpírá vrchní.', [2.1, 15.3, 2], [0, 0, 6.5]);
  const top = c.group(); top.position.z = 3; c.mesh(plate(O, .28, H, 1), M.amber, top, [0, 0, .35]); c.mesh(wall(Rp, 0, .35), M.varnish, top);
  c.mesh(ribbon(ring(O, -.25), .13, (x, y) => zt(x, y) + .39, true), M.ebony, top);
  [-1, 1].forEach(s => { const f = new THREE.CatmullRomCurve3([[4.0, 20], [3.45, 20.35], [3.2, 19.6], [3.75, 17.8], [4.75, 15.8], [5.55, 14], [5.5, 12.9], [4.95, 12.8]].map(p => c.V(s * p[0], p[1], 0))).getPoints(60).map(p => [p.x, p.y]); c.mesh(ribbon(f, t => .16 + .42 * Math.sin(Math.PI * t) ** 1.4, (x, y) => zt(x, y) + .4), M.black, top); [[4.05, 19.85, .32], [4.95, 13.05, .42]].forEach(([x, y, r]) => { const g = new THREE.CircleGeometry(r, 20), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const X = p.getX(i) + s * x, Y = p.getY(i) + y; p.setXYZ(i, X, Y, zt(X, Y) + .41); } g.computeVertexNormals(); c.mesh(g, M.black, top); }); });
  c.part(top, 'vrchní deska', 'Ze smrku. Otvory ve tvaru f ji uvolňují a propouštějí zvuk vzduchu v korpusu.', [-6.4, 27.5, .9], [0, 0, 11]);
  const bar = c.group(top); { const L = []; for (let i = 0; i <= 14; i++) { const y = 4.5 + 26.5 * i / 14, z = zt(-2, y) + .3; L.push([y, .55, z - .25 - .8 * Math.sin(Math.PI * i / 14), z]); } c.mesh(loft(L, 2), M.raw, bar, [-2, 0, 0]); }
  c.part(bar, 'basový trámec', 'Smrková lišta přilepená zevnitř na vrchní desku pod strunou g. Desku zpevňuje a rozvádí kmity po její délce.', [-2, 9.5, .3], [0, 0, -5]);
  /* krk, hlavice, hmatník */
  const neck = c.group(); c.mesh(loft([[34.8, 3.2, .2, 4.7], [36.2, 3, 1.6, 4.55], [37.5, 2.9, 2.6, 4.45], [48.4, 2.3, 2.35, 3.95]].map(a => a), 2), M.maple, neck);
  c.mesh(loft([[48.4, 2.3, 2, 3.95], [49.4, 2.3, 1, 3.8], [53, 2, .35, 2.7], [56.4, 1.6, -.4, 1.4]], 2), M.maple, neck); c.mesh(box(1.25, 6.2, .1), M.black, neck, [0, 51.6, 3.2], [-.32, 0, 0]);
  { const p = []; for (let i = 0; i <= 60; i++) { const t = i / 60, a = -1.9 + t * 4.2 * Math.PI, r = 1.75 * (1 - t) + .32; p.push([0, 57.6 + r * Math.cos(a) * .95, -.35 + r * Math.sin(a) * .95]); } [[1.1, .52], [2, .42], [2.9, .3]].forEach(([w, r]) => { const g = tube(p.slice(w > 2.5 ? 34 : w > 1.5 ? 18 : 0), r, 90, 10); g.scale(1, 1, 1); [-1, 1].forEach(s => c.mesh(g, M.maple, neck, [s * w / 2 * .85, 0, 0])); }); c.mesh(cyl(.55, 3.4), M.maple, neck, [0, 57.6, -.35], [0, 0, Math.PI / 2]); c.mesh(cyl(1.25, 1.5), M.maple, neck, [0, 57.6, -.35], [0, 0, Math.PI / 2]); }
  c.part(neck, 'krk a šnek', 'Z javoru. V hlavici jsou otvory pro kolíky, zakončuje ji vyřezávaný šnek.', [1.2, 43, 2.6], [0, 8, 0]);
  const fb = c.group(); c.mesh(loft([[21.4, 4.25, 6.0, 6.75, .42], [35, 3.35, 4.75, 5.45, .32], [48.3, 2.4, 3.95, 4.6, .2]], 12), M.ebony, fb); c.mesh(loft([[48.3, 2.4, 3.95, 4.8, .2], [48.75, 2.4, 3.95, 4.8, .2]], 12), M.ivory, fb);
  c.part(fb, 'hmatník', 'Z ebenu, bez pražců a příčně vyklenutý, aby smyčec mohl hrát na jednu strunu.', [1.2, 33, 5.6], [0, 5, 5]);
  const pegs = c.group(); const PG = [[-1, 50.2, 2.6], [-1, 53.8, 1.55], [1, 52.4, 2], [1, 51.2, 2.3]]; [[-1, 50, 2.5], [-1, 53.4, 1.5], [1, 55, 1.05], [1, 51.7, 2]].forEach(([s, y, z]) => { c.rod([-s * 1.35, y, z], [s * 2.3, y, z], .3, M.ebony, pegs, .42); const k = c.mesh(new THREE.SphereGeometry(1, 20, 14), M.ebony, pegs, [s * 3.3, y, z]); k.scale.set(1.15, 1, .32); });
  c.part(pegs, 'kolíky', 'Ebenové, drží třením. Jemné doladění umožňují dolaďovače na struníku, u struny e² téměř vždy.', [3.3, 51.7, 2], [0, 12, 4]);
  /* kobylka, struník, podbradek */
  const kb = c.group(), kz = 3.35 + zt(0, 16.1); { const s = new THREE.Shape(); s.moveTo(-2.05, -.12); s.lineTo(-1.2, 0); s.quadraticCurveTo(-.9, .55, 0, .6); s.quadraticCurveTo(.9, .55, 1.2, 0); s.lineTo(2.05, -.12); s.lineTo(2, .35); s.quadraticCurveTo(1.3, .8, 2.15, 1.55); s.quadraticCurveTo(2.2, 2.3, 1.95, 2.75); s.quadraticCurveTo(0, 3.75, -1.95, 2.95); s.quadraticCurveTo(-2.2, 2.3, -2.15, 1.55); s.quadraticCurveTo(-1.3, .8, -2, .35); s.closePath(); const o = new THREE.Path(); o.absarc(0, 1.55, .5, 0, 7); s.holes.push(o);[-1, 1].forEach(k => { const e = new THREE.Path(); e.absellipse(k * 1.35, 1.75, .32, .22, 0, 7); s.holes.push(e); }); const g = new THREE.ExtrudeGeometry(s, { depth: .32, bevelEnabled: true, bevelSize: .04, bevelThickness: .04, bevelSegments: 2 }); c.mesh(g, M.maple, kb, [0, 16.26, kz], [Math.PI / 2, 0, 0]); }
  c.part(kb, 'kobylka', 'Z javoru, nepřilepená, drží jen tlakem strun. Přenáší jejich kmity na desku.', [0, 16.1, kz + 1.5], [0, 0, 7]);
  const tp = c.group(); c.mesh(loft([[1.3, 2, 4.4, 4.75, .1], [4, 2.5, 4.9, 5.3, .2], [11.6, 4.3, 5.7, 6.35, .5]], 10), M.ebony, tp); c.rod([0, -.6, 3.2], [0, 1.6, 4.5], .16, M.black, tp); c.mesh(new THREE.SphereGeometry(.42, 16, 12), M.ebony, tp, [0, -.7, 1.6]); c.mesh(box(2.6, .5, .5), M.ebony, tp, [0, .05, 3.5]); c.rod([1.35, 10.6, 6.2], [1.35, 10.6, 7.3], .14, M.silver, tp); c.mesh(cyl(.28, .22), M.silver, tp, [1.35, 10.6, 7.35], [Math.PI / 2, 0, 0]);
  c.part(tp, 'struník', 'Drží struny na spodním konci. Je přivázaný poutkem ke knoflíku v lubu.', [0, 6, 5.6], [0, -5, 7]);
  const ch = c.group(); { const g = new THREE.SphereGeometry(1, 28, 18); const m = c.mesh(g, M.ebony, ch, [-5.6, 4.1, 5]); m.scale.set(3.9, 2.9, .75); m.rotation.set(.12, .12, .2); c.rod([-3.4, .1, .2], [-3.4, .1, 4.6], .13, M.silver, ch); c.rod([-5, .5, .2], [-5, .5, 4.6], .13, M.silver, ch); }
  c.part(ch, 'podbradek', 'Pomáhá držet nástroj bradou. Rozšířil se až v 19. století.', [-6.4, 4.4, 5.8], [-6, -4, 5]);
  /* struny a smyčec */
  const ST = c.group(), X = [[-.82, -1.75], [-.28, -.6], [.28, .6], [.82, 1.7]], Zb = [3.0, 3.33, 3.3, 2.9], Zn = [4.78, 4.86, 4.86, 4.78], Tz = [6.15, 6.35, 6.35, 6.15];
  strings(c, X.map(([a, b], i) => ({ a: [a, 48.5, Zn[i]], b: [b, 16.1, kz + Zb[i] + .02], r: [.05, .043, .038, .028][i], m: i < 3 ? M.silver : M.steel, midi: [55, 62, 69, 76][i], parent: ST })), 'violin', 1.6);
  X.forEach(([a, b], i) => { c.rod([b, 16.1, kz + Zb[i]], [b * .72, 11.4, Tz[i]], .035, M.silver, ST); c.rod([a, 48.5, Zn[i]], [a * .6, [50, 53.4, 55, 51.7][i], [2.7, 1.8, 1.4, 2.2][i] + .3], .03, M.silver, ST); });
  c.part(ST, 'struny', 'Laděné v kvintách g, d¹, a¹, e². Znějící délka je asi 32,5 cm.', [-1.2, 25, 6.8], [0, 0, 16]);
  const bow = c.group(); { const p = []; for (let i = 0; i <= 12; i++) { const t = i / 12; p.push([0, 73 * t, 1.7 - 1.15 * Math.sin(Math.PI * t) + .5 * t]); } c.mesh(tube(p, t => .42 - .14 * t, 80, 12), M.rosewood, bow); c.mesh(box(.12, 66, .9 * .2), M.white, bow, [0, 38.6, -.02]).scale.x = 7; c.mesh(box(1.1, 4.6, 1.7), M.ebony, bow, [0, 4.6, .75]); c.mesh(cyl(.45, 1.6), M.silver, bow, [0, -.6, 1.7]); c.mesh(loft([[71.4, .9, -.1, 1.9], [73.6, .8, .7, 2.2]], 2), M.ivory, bow); bow.position.set(17, -7, 1); }
  c.part(bow, 'smyčec', 'Prut z fernambuku nebo karbonu a pás koňských žíní, který se natírá kalafunou. Žíně strunu střídavě strhávají a pouštějí.', [0, 30, 1], [5, 0, 0]);
  c.fit = [.66, 1.08]; root(c, 26); c.light(60); c.ground(-28.6, 90);
  c.explode(); c.views([['zepředu', 3, 0, 0, 35, 0, 8], ['ze strany', 0, 0, 0, 34, 78, 8], ['zezadu', 0, 0, 0, 34, 180, 8], ['kobylka zblízka', 0, -12, 5, 9, 30, 22]]);
  c.frame(3, 0, 0, 31, 32, 14, true);
  c.ui.note('Hlavní rozměry odpovídají celým houslím (délka korpusu 35,6 cm, struna asi 32,5 cm). Klenutí, šnek a drobné díly jsou zjednodušené. Kmitání struny je zpomalené a zvětšené.');
}
const root = (c, y) => { c.root.children.forEach(o => { o.position.y -= y; }); c.parts.forEach(p => { if (p.g.parent === c.root) p.p0.y -= y; }); };

function kytara(c) {
  const M = c.M, D = 9.6, O = outline([0, 0], [[[9, 0], [18.5, 4], [18.5, 13.5]], [[18.5, 21.5], [11.75, 23.5], [11.75, 30]], [[11.75, 35], [14, 34.5], [14, 39.5]], [[14, 45.5], [8, 48.5], [0, 48.5]]]), R = ring(O, 0), YN = 81, YB = 16, HO = 33.2;
  const shp = (g, hole) => { const s = new THREE.Shape(ring(O, g).map(p => new THREE.Vector2(...p))); if (hole) { const k = new THREE.Path(); k.absarc(0, HO, 4.3, 0, Math.PI * 2, true); s.holes.push(k); } return new THREE.ExtrudeGeometry(s, { depth: .28, bevelEnabled: false, curveSegments: 40 }); };
  const back = c.group(); c.mesh(shp(.15), M.rosewood, back, [0, 0, -.28]); [9, 24, 38].forEach(y => { const w = y < 20 ? 34 : y < 30 ? 23.5 : 27; c.mesh(box(w, .8, 1.1), M.raw, back, [0, y, .55]); });
  c.part(back, 'zadní deska', 'Z palisandru, mahagonu nebo cypřiše. Zevnitř ji zpevňují příčná žebra.', [10, 6, -.2], [0, 0, -14]);
  const ribs = c.group(); c.mesh(wall(R, 0, D), M.rosewood, ribs); c.mesh(box(8, 3, D - .3), M.raw, ribs, [0, 46.8, D / 2]); c.mesh(box(9, 2, D - .3), M.raw, ribs, [0, 1.3, D / 2]); c.part(ribs, 'luby', 'Ohýbané boky korpusu, obvykle ze stejného dřeva jako zadní deska.', [18.5, 13, D / 2]);
  const top = c.group(); top.position.z = D; c.mesh(shp(.15, true), M.spruce, top); [[5.7, .5, M.rosewood], [5.05, .22, M.ivory], [6.35, .2, M.ivory]].forEach(([r, w, m]) => c.mesh(new THREE.RingGeometry(r - w, r + w, 64), m, top, [0, HO, .3])); c.mesh(ribbon(ring(O, -.1), .4, () => .3, true), M.rosewood, top);
  c.part(top, 'vrchní deska', 'Ze smrku nebo cedru. Rozhoduje o zvuku nejvíc, proto je tenká a zevnitř zpevněná žebry.', [-13, 12, .4], [0, 0, 13]);
  const br = c.group(top); [-3, -2, -1, 0, 1, 2, 3].forEach(i => { const m = c.rod([i * 1.6, 25.5, -.35], [i * 4.1, 3.6 + Math.abs(i) * 1.1, -.35], .35, M.raw, br); m.scale.x = .8; }); [26.6, 39.6].forEach((y, i) => c.mesh(box(i ? 26 : 24, .8, 1.4), M.raw, br, [0, y, -.7])); c.rod([-12, 5.6, -.35], [0, 2, -.35], .3, M.raw, br); c.rod([12, 5.6, -.35], [0, 2, -.35], .3, M.raw, br);
  c.part(br, 'žebrování', 'Vějířovitě rozložené lišty na spodní straně vrchní desky, typické pro klasickou kytaru.', [-7, 8, -.6], [0, 0, -7]);
  const hole = c.group(); c.part(hole, 'ozvučný otvor', 'Kruhový, s ozdobnou rozetou. Vzduch v korpusu jím kmitá ven a dovnitř a posiluje hluboké tóny.', [0, HO, D + .4], [0, 0, 13]);
  const neck = c.group(); c.mesh(loft([[47.4, 6.2, D - 7, D + .25], [50, 6.1, D - 3.6, D + .25], [52.5, 6, D - 2.3, D + .25], [YN, 5.2, D - 2, D + .25]], 2), M.maple, neck);
  { const s = new THREE.Shape([[-2.7, 0], [2.7, 0], [3.7, 3], [3.6, 18], [1.6, 19.2], [0, 18.6], [-1.6, 19.2], [-3.6, 18], [-3.7, 3]].map(p => new THREE.Vector2(...p))); [-1, 1].forEach(k => { const o = new THREE.Path(); o.moveTo(k * .9, 4); o.lineTo(k * 2.1, 4); o.lineTo(k * 2.1, 16); o.lineTo(k * .9, 16); o.closePath(); s.holes.push(o); }); c.mesh(new THREE.ExtrudeGeometry(s, { depth: 1.9, bevelEnabled: false }), M.rosewood, neck, [0, YN, D - 1.9], [-.2, 0, 0]); }
  c.part(neck, 'krk a hlava', 'Krk se u klasické kytary napojuje na korpus u dvanáctého pražce, tedy v polovině znějící délky struny.', [2.2, 57, D - 1.5], [0, 8, 0]);
  const pegs = c.group(neck); [-1, 1].forEach(s => [5.4, 9.8, 14.2].forEach(y => { const Y = YN + y * .98, z = D - .95 - y * .2; c.rod([s * .6, Y, z], [s * 5, Y, z], .28, M.silver, pegs); c.rod([s * .9, Y, z], [s * 2.1, Y, z], .5, M.ivory, pegs); const k = c.mesh(box(1.1, 1.9, .7), M.ivory, pegs, [s * 5.5, Y, z]); k.scale.x = 1; })); c.part(pegs, 'ladicí mechanika', 'Šnekový převod: velké otočení knoflíku změní napětí struny jen málo a struna se sama nepovolí.', [5.5, YN + 13.8, D - 3], [0, 9, 0]);
  const fb = c.group(); const zf = D + .85; c.mesh(loft([[HO + 4.6, 6.7, D + .28, zf], [YN, 5.2, D + .25, zf]], 2), M.ebony, fb); for (let n = 1; n <= 19; n++) { const y = YN - 65 * (1 - 2 ** (-n / 12)), w = 5.2 + (YN - y) * .035; c.rod([-w / 2, y, zf + .03], [w / 2, y, zf + .03], .1, M.silver, fb, .1, 8); } c.mesh(box(5.2, .5, 1), M.ivory, fb, [0, YN + .25, zf]);
  c.part(fb, 'hmatník a pražce', 'Každý pražec zkrátí strunu tak, aby tón stoupl o půltón. Dvanáctý pražec leží v polovině struny a dává oktávu.', [2, YN - 32.5, zf], [0, 5, 7]);
  const kb = c.group(); c.mesh(box(19, 2.8, .8), M.rosewood, kb, [0, YB - .6, D + .65]); c.mesh(box(8, .3, .9), M.ivory, kb, [0, YB, D + 1.25]); c.part(kb, 'kobylka', 'Přilepená k desce. Struny v ní jsou uvázané a opírají se o tenký kobylkový pražec.', [6, YB - .6, D + 1], [0, 0, 19]);
  const ST = c.group(); strings(c, [40, 45, 50, 55, 59, 64].map((m, i) => ({ a: [-2.15 + i * .86, YN + .2, zf + .55], b: [-2.9 + i * 1.16, YB, D + 1.72], r: [.075, .065, .055, .06, .05, .043][i], m: i < 3 ? M.gold : M.ivory, midi: m, parent: ST })), 'acoustic_guitar_nylon', 1.8);
  for (let i = 0; i < 6; i++) { c.rod([-2.9 + i * 1.16, YB, D + 1.7], [-2.9 + i * 1.16, YB - 1.8, D + 1], .05, M.ivory, ST); const l = i < 3, y = [5.4, 9.8, 14.2][l ? i : 5 - i]; c.rod([-2.15 + i * .86, YN + .4, zf + .5], [(l ? -1 : 1) * 1.5, YN + y * .98, D - .6 - y * .2], .04, M.ivory, ST); }
  c.part(ST, 'struny', 'Šest strun E, A, d, g, h, e¹ (zní o oktávu níž, než se píší). Tři hluboké jsou opředené.', [-2.2, 26, D + 1.7], [0, 0, 25]);
  c.fit = [.55, 1]; root(c, 46); c.light(95); c.ground(-47.5, 150); c.explode();
  c.views([['zepředu', 0, 4, 5, 58, 0, 6], ['ze strany', 0, 4, 5, 58, 80, 6], ['otvor a kobylka', 0, -20, 9, 19, 25, 20], ['hlava', 0, 44, 6, 14, 28, 12]]); c.frame(0, 4, 5, 57, 32, 14, true);
  c.ui.note('Klasická kytara: menzura 65 cm, délka korpusu 48,5 cm, polohy pražců jsou spočítané. Tvar korpusu a žebrování jsou jen jeden z běžných vzorů.');
}
export const scenes = { housle, kytara };
