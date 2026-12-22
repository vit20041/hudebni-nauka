/* 3D scény: trubka, trombon, klarinet, flétna. Osa x = směr hry (ozvučník vpravo) u žesťů, osa y = délka u klarinetu a flétny. Míry v cm. */
const { THREE, geo } = await import('./t3-jadro.js' + new URL(import.meta.url).search); // stejná verze jako t3.js
const { tube, lathe, cyl, rbox: box, path } = geo;
const flare = (r0, r1, k) => t => r0 + (r1 - r0) * t ** k;
/* rotační těleso položené do osy x */
const alongX = (c, pts, m, p, x, y, z, n) => c.mesh(lathe(pts, n), m, p, [x, y, z], [0, 0, -Math.PI / 2]);
/* vzduch v trubici: get() vrací body dráhy [bod, poloměr]; režim 0 = vypnuto, 1 = proud, 2 = tlak ve stojaté vlně.
   Kreslí se až po nástroji s vyprázdněnou hloubkou, takže ho nic nezakryje. o.k() = počet čtvrtvln (u rtů a plátku uzavřeno), o.open = otevřeno na obou koncích */
function vzduch(c, o) {
  const N = 200, A = 12, nb = o.beads || 44, pos = new Float32Array((N + 1) * (A + 1) * 3), col = new Float32Array(pos.length), ix = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < A; j++) { const a = i * (A + 1) + j, b = a + A + 1; ix.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(), pa = new THREE.BufferAttribute(pos, 3), ca = new THREE.BufferAttribute(col, 3); g.setAttribute('position', pa); g.setAttribute('color', ca); g.setIndex(ix);
  const mat = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, side: 2, toneMapped: false }), tb = new THREE.Mesh(g, mat), bm = new THREE.MeshBasicMaterial({ color: '#0f5fa8', transparent: true, depthTest: false, toneMapped: false }), im = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 9), bm, nb), D = new THREE.Object3D();
  tb.onBeforeRender = r => { r.state.buffers.depth.setMask(true); r.clearDepth(); }; tb.renderOrder = 10; im.renderOrder = 11;
  const rings = (o.out ? [0, 1, 2] : []).map(() => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, .035, 8, 56), new THREE.MeshBasicMaterial({ color: '#c8322b', transparent: true, depthTest: false, toneMapped: false })); m.renderOrder = 12; return m; });
  const gr = c.group(), all = [tb, im, ...rings]; all.forEach(m => { m.visible = false; m.frustumCulled = false; m.raycast = () => { }; m.userData.ghost = true; gr.add(m); });
  const P = [], R = [], U = [], W = [], T = V3(), q = V3(), hi = new THREE.Color('#d42f27'), lo = new THREE.Color('#1c66b3'), mid = new THREE.Color('#fffaf0'), air = new THREE.Color('#d3ebfa'), cc = new THREE.Color(); let mode = 0, t = 0, last = V3();
  /* rovnoměrné rozdělení dráhy a rovnoběžně přenášený příčný řez */
  function lay() {
    const s = o.get(), L = [0]; for (let i = 1; i < s.length; i++) L.push(L[i - 1] + s[i][0].distanceTo(s[i - 1][0])); const all_ = L[L.length - 1]; let k = 1;
    for (let i = 0; i <= N; i++) { const d = all_ * i / N; while (k < s.length - 1 && L[k] < d) k++; const f = (d - L[k - 1]) / (L[k] - L[k - 1] || 1); P[i] = s[k - 1][0].clone().lerp(s[k][0], f); R[i] = s[k - 1][1] + (s[k][1] - s[k - 1][1]) * f; }
    let u = V3(0, 0, 1); for (let i = 0; i <= N; i++) { T.copy(P[Math.min(N, i + 1)]).sub(P[Math.max(0, i - 1)]).normalize(); u = u.clone().addScaledVector(T, -u.dot(T)); if (u.lengthSq() < 1e-4) u.set(T.y, -T.x, 0).lengthSq() || u.set(1, 0, 0); u.normalize(); U[i] = u; W[i] = V3().crossVectors(T, u); }
    if (o.out) last.copy(P[N]).sub(P[N - 3]).normalize();
  }
  const shape = s => o.open ? Math.sin(o.k() * Math.PI * s) : Math.cos(o.k() * Math.PI / 2 * s);
  function put() {
    const osc = Math.cos(t * 4.2);
    for (let i = 0; i <= N; i++) { const p = mode === 2 ? shape(i / N) * osc : 0, r = R[i] * (mode === 2 ? .8 + .2 * p : .92); if (mode === 2) cc.copy(mid).lerp(p > 0 ? hi : lo, Math.min(1, Math.abs(p) * 1.15)); else cc.copy(air); for (let j = 0; j <= A; j++) { const a = j / A * 2 * Math.PI, n = (i * (A + 1) + j) * 3, x = r * Math.cos(a), y = r * Math.sin(a), u = U[i], w = W[i]; pos[n] = P[i].x + u.x * x + w.x * y; pos[n + 1] = P[i].y + u.y * x + w.y * y; pos[n + 2] = P[i].z + u.z * x + w.z * y; col[n] = cc.r; col[n + 1] = cc.g; col[n + 2] = cc.b; } }
    pa.needsUpdate = ca.needsUpdate = true;
    if (mode === 1) { for (let i = 0; i < nb; i++) { const f = ((i / nb + t * .05) % 1) * N, a = Math.min(N - 1, Math.floor(f)); D.position.copy(P[a]).lerp(P[a + 1], f - a); D.scale.setScalar(Math.min(.62, R[a] * .8) * (o.bead || 1)); D.updateMatrix(); im.setMatrixAt(i, D.matrix); } im.instanceMatrix.needsUpdate = true; }
    rings.forEach((m, i) => { const f = (t * .3 + i / 3) % 1; m.position.copy(P[N]).addScaledVector(last, f * R[N] * 1.3); m.quaternion.setFromUnitVectors(q.set(0, 0, 1), last); m.scale.setScalar(R[N] * (.8 + f * .6)); m.material.opacity = .75 * (1 - f); });
  }
  c.tick(dt => { if (!mode) return; t += dt; put(); });
  function set(m) {
    mode = m; if (m && c.k) c.assemble(); tb.visible = !!m; im.visible = m === 1; rings.forEach(r => { r.visible = m === 2; }); mat.opacity = m === 1 ? .8 : .95; mat.needsUpdate = true;
    see(c, o.mats, !!m); if (m) { lay(); put(); } c.run(!!m, true); info.innerHTML = m === 1 ? o.flow : m === 2 ? o.wave() : '';
  }
  const info = h('p', { class: 'mut', 'aria-live': 'polite' });
  c.ui.add(h('p', { class: 'mut' }, 'Co je uvnitř:')); const row = c.ui.chips([[0, 'nic (celý nástroj)'], ...(o.flow ? [[1, 'proud vzduchu']] : []), [2, 'tlak ve vzduchovém sloupci']], () => mode, set); c.ui.add(info);
  c.onExplode = k => { if (k && mode) { set(0); row.draw(); } };
  return { redo() { if (mode) { lay(); put(); info.innerHTML = mode === 1 ? o.flow : o.wave(); } } };
}
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
/* zprůhlednění nástroje; platí i pro právě zvýrazněnou část, která má vlastní kopii materiálu */
const see = (c, mats, on) => { const S = new Set(mats); c.root.traverse(o => { if (o.isMesh && o.userData.m0 && mats.includes(o.userData.m0)) S.add(o.material); if (o.isMesh && mats.includes(o.material)) { if (o.userData.cs == null) o.userData.cs = o.castShadow; } }); S.forEach(m => { m.transparent = on; m.opacity = on ? .2 : 1; m.depthWrite = !on; m.needsUpdate = true; }); };
const vlna = (n, tx) => `Tlak v zastaveném pohledu: <b>červená</b> je zhuštění, <b>modrá</b> zředění, světlá místa jsou uzly tlaku (tam se tlak nemění). ${tx} Kmitání je mnohonásobně zpomalené.`;
const toggle = (l, f, init = false) => { let on = init; const b = h('button', { class: 'chip' + (on ? ' on' : ''), type: 'button', 'aria-pressed': String(on), onclick: () => { on = !on; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); f(on); } }, l); return b; };

function trubka(c) {
  const M = c.M, g0 = c.group(), VX = [19, 22.2, 25.4], S = [2, 1, 3], v = [0, 0, 0], ZL = 2, ZB = -2.1, r = .62;
  const mp = c.group(); alongX(c, [[.42, 0], [.48, -5.4], [.75, -6.6], [1.32, -7.6], [1.38, -8.4], [1.2, -8.55], [.85, -8.1], [.2, -7.1]], M.silver, mp, 2, 3, ZL); c.part(mp, 'nátrubek', 'Rty se v něm rozkmitají. Kotlík a zúžení za ním ovlivňují barvu i snadnost nasazení.', [-6, 4.4, ZL], [-9, 0, 0]);
  /* trubice jako dráhy; stejné dráhy slouží i proudu vzduchu */
  const lead = [['l', [-5, 3]], ['l', [38, 3]]], bow1 = [['l', [37.6, 3]], ['a', [39.2, 0], 90, -90, 3], ['l', [37.6, -3]]];
  const pL = path(lead, ZL), pT = path([['l', [34, 3]], ['a', [39.2, 0], 90, -90, 3], ['l', [34, -3]]], ZL), pB = path([['l', [36, -3]], ['l', [VX[2] + 1.2, -3]]], ZL), pIn = [c.V(VX[2] + 4.5, -3, ZL), c.V(VX[2] + 1.6, -3, ZL * .9), c.V(VX[2], -3, .6)];
  const bellLine = path([['l', [VX[0], -3]], ['l', [9, -3]], ['a', [8.4, .4], 270, 90, 3.4], ['l', [28, 3.8]]], (t, p) => ZB * Math.min(1, Math.max(0, (VX[0] - 1 - p[0]) / 6) + (p[1] > -2.9 ? 1 : 0)));
  const lp = c.group(); c.mesh(tube(path([['l', [1, 3]], ['l', [36, 3]]], ZL), .58, 40), M.brass, lp); alongX(c, [[.8, 0], [.8, 6], [.62, 6.6]], M.silver, lp, .4, 3, ZL); c.rod([30, 3, ZL], [30, 3.8, ZB], .22, M.silver, lp); c.rod([11.5, 3, ZL], [11.5, 3.8, ZB], .22, M.silver, lp);
  { const hk = []; for (let i = 0; i <= 14; i++) { const a = -Math.PI * .9 + i / 14 * Math.PI * 1.25; hk.push([32 + 1.35 * Math.cos(a), 5 + 1.35 * Math.sin(a), ZL]); } c.mesh(tube(hk, .22, 40, 8), M.brass, lp); }
  c.part(lp, 'ústní trubice', 'Vede vzduch od nátrubku podél ventilů dopředu k ladicímu cuku (anglicky leadpipe).', [14, 3.8, ZL], [0, 0, 6]);
  const ts = c.group(); c.mesh(tube(pT, .66, 90), M.brass, ts); c.rod([37, 3, ZL], [37, -3, ZL], .2, M.silver, ts); alongX(c, [[.8, 0], [.8, 1.1]], M.silver, ts, 34, 3, ZL); alongX(c, [[.8, 0], [.8, 1.1]], M.silver, ts, 34, -3, ZL); c.rod([41.2, -2.4, ZL], [41.9, -3.4, ZL], .3, M.silver, ts);
  c.part(ts, 'ladicí cuk', 'Vytažením se celá trubka prodlouží a ladění klesne.', [42.6, 0, ZL], [9, 0, 3]);
  const low = c.group(); c.mesh(tube(path([['l', [35, -3]], ['l', [VX[2] + 4, -3]]], ZL), .58, 20), M.brass, low); c.mesh(tube(pIn.map(p => p.toArray()), .58, 30), M.brass, low);
  /* ventily */
  const vb = c.group(), pist = []; VX.forEach((x, i) => {
    c.mesh(lathe([[1.42, -5.6], [1.42, 6], [1.5, 6], [1.5, 7]]), M.brass, vb, [x, 0, 0]); c.mesh(lathe([[.0, -7.1], [.35, -7], [.45, -6.4], [1.5, -6.2], [1.55, -5.4], [1.42, -5.2]]), M.silver, vb, [x, 0, 0]);
    if (i) [2.4, -3].forEach(y => c.rod([VX[i - 1], y, 0], [x, y, 0], .6, M.brass, vb));
  });
  c.part(vb, 'ventilové pouzdro', 'Tři válce. Uvnitř každého se pohybuje píst s průchody, které vzduch pustí rovně, nebo přes přídavný cuk.', [VX[1], -1, 1.45]);
  const pg = c.group(); VX.forEach((x, i) => { const g = c.group(pg); c.mesh(lathe([[1.3, -4.4], [1.3, 4.6], [0, 4.6]]), M.steel, g, [x, 0, 0]); c.mesh(cyl(.32, 5), M.silver, g, [x, 7, 0]); c.mesh(lathe([[0, 9.2], [1, 9.2], [1.12, 9.5], [1, 9.75], [0, 9.65]]), M.ivory, g, [x, 0, 0]); c.mesh(lathe([[.4, 7.7], [1.45, 7.6], [1.5, 7], [1.5, 7]]), M.silver, pg, [x, 0, 0]); pist.push(g); });
  c.part(pg, 'písty', 'Druhý ventil snižuje o půltón, první o celý tón, třetí o tón a půl. Klepněte na píst a stiskne se.', [VX[0], 9.9, 0], [0, 15, 0]);
  /* cuky ventilů */
  const loops = [path([['l', [VX[0], .9]], ['l', [14.4, .9]], ['a', [14.4, -.35], 90, 270, 1.25], ['l', [VX[0], -1.6]]], 0), new THREE.CatmullRomCurve3([[VX[1], .9, 0], [VX[1], .9, 2.8], [VX[1], .5, 4.2], [VX[1], -.35, 4.6], [VX[1], -1.2, 4.2], [VX[1], -1.6, 2.8], [VX[1], -1.6, 0]].map(p => c.V(...p)), false, 'catmullrom', .3), path([['l', [VX[2], .9]], ['l', [34, .9]], ['a', [34, -.35], 90, -90, 1.25], ['l', [VX[2], -1.6]]], 0)];
  const NAME = ['cuk prvního ventilu', 'cuk druhého ventilu', 'cuk třetího ventilu'], TX = ['Přidá délku pro celý tón. Často má palcové sedlo na dolaďování.', 'Nejkratší, přidá délku pro půltón.', 'Nejdelší. Prstencem se vysouvá, protože spoje 1 + 3 a 1 + 2 + 3 jsou jinak příliš vysoko.'];
  loops.forEach((l, i) => { const g = c.group(); c.mesh(tube(l, .56, 90), M.brass, g); if (i === 2) { const t = c.mesh(new THREE.TorusGeometry(1.15, .17, 10, 32), M.silver, g, [31, 2.1, 0]); t.rotation.y = Math.PI / 2; } if (!i) c.mesh(box(1.8, .25, 1.5), M.silver, g, [15.4, 1.6, 0]); c.part(g, NAME[i], TX[i], [[13.2, -.35, 0], [VX[1], -.35, 4.7], [35.3, -.35, 0]][i], [[-8, 0, 0], [0, 0, 9], [0, -9, 0]][i]); });
  /* ozvučník */
  const bl = c.group(); c.mesh(tube(bellLine, t => .6 + .28 * t, 150), M.brass, bl); { const P = []; for (let i = 0; i <= 40; i++) { const t = i / 40, x = 28 + 20 * t; P.push([.88 + 5.2 * (.06 * t + .94 * t ** 5.2), x - 28]); } P.push([6.18, 20.15], [6.02, 20.2]); alongX(c, P, M.brass, bl, 28, 3.8, ZB, 64); }
  c.part(bl, 'ozvučník', 'Rozšířená část trubice, plech bývá mosazný. Vyzařuje zvuk do prostoru a srovnává ladění přirozených tónů.', [46.2, 7.4, ZB], [6, 0, -9]);
  /* dráha vzduchu */
  const HP = { 2: 60, 3: 67, 4: 72, 5: 76, 6: 79, 8: 84 }; let n = 4, air = null;
  const route = () => { const P = []; const add = (q, k, r = .42) => { for (let i = 0; i <= k; i++) P.push([q.getPointAt(i / k), typeof r === 'function' ? r(i / k) : r]); }, pt = (x, y, z, r = .42) => P.push([c.V(x, y, z), r]);
    pt(-6.2, 3, ZL, 1); pt(-5.2, 3, ZL, .6); pt(-4.2, 3, ZL, .3); pt(-1, 3, ZL, .4); add(path([['l', [0, 3]], ['l', [33.8, 3]]], ZL), 24); add(pT, 60, .45); add(new THREE.CatmullRomCurve3([c.V(33.5, -3, ZL), ...pIn]), 14);
    for (const i of [2, 1, 0]) { pt(VX[i], -3, 0); if (v[i]) { pt(VX[i], -1.6, 0); add(loops[i].isCurvePath ? new THREE.CatmullRomCurve3(loops[i].getSpacedPoints(40), false, 'centripetal') : loops[i], 40); add(new THREE.LineCurve3(loops[i].getPointAt(1), c.V(VX[i], -3, 0)), 2); } }
    add(bellLine, 90, t => .45 + .25 * t); for (let i = 1; i <= 24; i++) { const t = i / 24; pt(28 + 20 * t, 3.8, ZB, .7 + 5.2 * (.06 * t + .94 * t ** 5.2)); } return P.filter((p, i) => !i || p[0].distanceTo(P[i - 1][0]) > .02); };
  let ar = null;
  const chips = VX.map((x, i) => toggle(`${i + 1}. ventil`, on => { v[i] = on ? 1 : 0; upd(); })), st = h('span', { class: 'mut', 'aria-live': 'polite' });
  const semi = () => v.reduce((s, x, i) => s + x * S[i], 0), midi = () => HP[n] - 2 - semi();
  const upd = () => { ar && ar.redo(); c.busy = true; c.say(`Stisknuto: <b>${v.map((x, i) => x ? i + 1 : 0).filter(Boolean).join(' + ') || 'nic'}</b>. ${semi() ? `Trubice je delší, tón klesne o ${semi()} ${semi() === 1 ? 'půltón' : semi() < 5 ? 'půltóny' : 'půltónů'}.` : 'Vzduch jde ventily rovně.'} Zní <b>${N8.nm(midi())}</b>, v partu in B je napsáno <b>${N8.nm(midi() + 2)}</b>.`); c.dirty(); };
  const y = [0, 0, 0]; c.tick(dt => { let on = false; pist.forEach((p, i) => { const to = v[i] ? -1.7 : 0, d = to - y[i]; if (Math.abs(d) > .005) { y[i] += d * Math.min(1, dt * 22); on = true; } else y[i] = to; p.position.y = y[i]; }); if (!on) c.busy = false; });
  pist.forEach((p, i) => { p.userData.hit = () => chips[i].click(); });
  c.ui.row(...chips, h('button', { class: 'btn sm', type: 'button', onclick: () => Snd.when(() => NZ.play('trumpet', [[midi(), 0, 1.5]], st)) }, '▶ zahrát tón'), st);
  c.ui.range('Přirozený tón', 2, 6, 4, 1, x => { n = x; upd(); });
  ar = vzduch(c, { get: route, k: () => 2 * n - 1, mats: [M.brass, M.silver, M.steel], out: true, flow: 'Vzduch jde od rtů ústní trubicí, ladicím cukem a ventily do ozvučníku. Stiskněte ventil a cesta se prodlouží o jeho cuk.', wave: () => vlna(n, `Při ${n}. přirozeném tónu je na délce trubice ${n} ${n < 5 ? 'uzly' : 'uzlů'} tlaku, poslední u ozvučníku. U rtů je změna tlaku největší. Se stisknutým ventilem se tatáž vlna roztáhne na delší trubici.`) });
  c.fit = [1.1, .6]; c.root.children.forEach(o => { o.position.x -= 20; }); c.parts.forEach(p => { p.p0.x -= 20; }); c.light(45); c.ground(-10.5, 90); c.explode(); upd();
  c.views([['z pohledu hráče', 0, 1, 0, 24, -68, 24], ['zprava', 0, 1, 0, 28, 0, 6], ['zleva', 0, 1, 0, 28, 180, 6], ['ventily', 2, 1, 0, 11, 25, 22]]); c.frame(1, 1, 0, 27, 24, 20, true);
  c.ui.note('Trubka in B s písty, délka nástroje a průměr ozvučníku (asi 12 cm) odpovídají běžnému nástroji. Vinutí trubic a délky cuků jsou zjednodušené. Proud vzduchu ukazuje cestu, ne skutečnou rychlost, a rozložení tlaku je zjednodušené na rovnoměrnou vlnu.');
}

function trombon(c) {
  const M = c.M, SL = n => 137.5 * (2 ** ((n - 1) / 12) - 1), HT = { 2: 46, 3: 53, 4: 58, 5: 62, 6: 65, 8: 70 }; let p = 1, n = 4, x = 0;
  const mp = c.group(); alongX(c, [[.55, 0], [.65, -5], [1, -6.6], [1.85, -7.8], [1.95, -8.9], [1.75, -9.1], [1.2, -8.5], [.25, -7]], M.silver, mp, 0, 0, 0); c.part(mp, 'nátrubek', 'Větší a hlubší než u trubky.', [-8, 1.8, 0], [-10, 0, 0]);
  const inn = c.group(); [0, -9].forEach(y => c.rod([-2, y, 0], [70, y, 0], .72, M.steel, inn)); c.rod([5, 0, 0], [5, -9, 0], .4, M.silver, inn); alongX(c, [[1, 0], [1, 5]], M.silver, inn, -1, 0, 0); alongX(c, [[1.05, 0], [1.05, 6]], M.silver, inn, -3, -9, 0);
  c.part(inn, 'vnitřní trubice snižce', 'Stojí na místě, vnější část po nich klouže.', [9, .8, 0]);
  const out = c.group(), sl = c.group(out); c.mesh(tube(path([['l', [13, 0]], ['l', [74, 0]], ['a', [74, -4.5], 90, -90, 4.5], ['l', [13, -9]]]), .88, 160), M.brass, sl); c.rod([15, 0, 0], [15, -9, 0], .42, M.silver, sl); [0, -9].forEach(y => alongX(c, [[1.08, 0], [1.08, 4]], M.silver, sl, 13, y, 0)); c.mesh(new THREE.SphereGeometry(.7, 16, 12), M.black, sl, [79.2, -4.5, 0]);
  c.part(sl, 'snižec', 'Vysunutím se trubice plynule prodlužuje. Sedm poloh jde po půltónech, vzdálenosti mezi nimi se směrem ven zvětšují.', [46, 1, 0], [0, 0, 0]); c.parts.pop(); const slp = c.part(out, 'snižec', 'Vysunutím se trubice plynule prodlužuje. Sedm poloh jde po půltónech, vzdálenosti mezi nimi se směrem ven zvětšují.', [66, 1, 0], [26, 0, 0]); sl.userData.part = slp;
  const bl = c.group(), Zb = -15, BX = 33; const line = new THREE.CatmullRomCurve3([[3, -9, 0], [-8, -9, 0], [-24, -9, 0], [-29, -9, -.8], [-33, -9, -4.2], [-34.2, -9, -7.5], [-33, -9, -10.8], [-29, -9, -14.2], [-24, -9, Zb], [-10, -9, Zb], [4, -9, Zb]].map(q => c.V(...q)), false, 'centripetal'); c.mesh(tube(line, t => .85 + .75 * t, 200), M.brass, bl);
  { const P = []; for (let i = 0; i <= 44; i++) { const t = i / 44; P.push([1.6 + 9.1 * (.1 * t + .9 * t ** 4.6), (BX - 4) * t]); } P.push([10.9, BX - 3.8], [10.7, BX - 3.7]); alongX(c, P, M.brass, bl, 4, -9, Zb, 72); } [-22, -5].forEach(X => c.rod([X, -9, 0], [X, -9, Zb], .4, M.silver, bl));
  c.part(bl, 'ozvučník', 'Leží za hlavou a vedle hlavy hráče. Okraj je přibližně v místě třetí polohy, hráč ho ale nemá brát jako přesnou značku.', [BX - 2, -.6, Zb], [0, 6, -14]);
  const tun = c.group(); c.mesh(tube([[-26, -9, 0], [-29, -9, -.8], [-33, -9, -4.2], [-34.2, -9, -7.5], [-33, -9, -10.8], [-29, -9, -14.2], [-26, -9, Zb]], 1.42, 80), M.gold, tun); c.part(tun, 'ladicí cuk', 'Oblouk ozvučníkové části. Vysunutím se nástroj doladí níž.', [-35.6, -9, -7.5], [-12, 6, -14]);
  const st = h('span', { class: 'mut', 'aria-live': 'polite' }), midi = () => HT[n] - (p - 1);
  /* značky poloh */
  for (let i = 1; i <= 7; i++) { c.text(String(i), [15 + SL(i), 3.2, 0], c.root, 'sm'); c.mesh(box(.25, 1.1, .25), c.M.glow, c.root, [15 + SL(i), 1.9, 0]).castShadow = false; }
  const upd = () => { c.busy = true; c.say(`<b>${p}. poloha</b>: snižec vysunutý asi o ${Math.round(SL(p))} cm. Zní <b>${N8.nm(midi())}</b> (${n}. přirozený tón).`); c.dirty(); };
  c.tick(dt => { const d = SL(p) - x; if (Math.abs(d) < .02) { x = SL(p); c.busy = false; } else x += d * Math.min(1, dt * 9); if (sl.position.x !== x) { sl.position.x = x; ar.redo(); } });
  const rt = () => { const P = [], pt = (X, y, z, r = .62) => P.push([c.V(X, y, z), r]); pt(-6.8, 0, 0, 1.4); pt(-5.4, 0, 0, .8); pt(-4, 0, 0, .35); pt(0, 0, 0, .55); for (let i = 1; i <= 20; i++) pt(74 * i / 20 + x * i / 20, 0, 0); for (let i = 1; i < 20; i++) { const a = Math.PI / 2 - Math.PI * i / 20; pt(74 + x + 4.5 * Math.cos(a), -4.5 + 4.5 * Math.sin(a), 0); } for (let i = 0; i <= 20; i++) pt((74 + x) * (1 - i / 20) + 3 * i / 20, -9, 0); for (let i = 1; i <= 80; i++) P.push([line.getPointAt(i / 80), .68 + .72 * i / 80]); for (let i = 1; i <= 24; i++) { const t = i / 24; pt(4 + (BX - 4) * t, -9, Zb, 1.4 + 9.1 * (.1 * t + .9 * t ** 4.6)); } return P; };
  const ar = vzduch(c, { get: rt, k: () => 2 * n - 1, mats: [M.brass, M.silver, M.steel, M.gold], out: true, bead: 1.3, flow: 'Vzduch jde vnitřní trubicí snižce dopředu, obloukem zpátky a ozvučníkovou částí ven. Vysuňte snižec a cesta se prodlouží.', wave: () => vlna(n, `Při ${n}. přirozeném tónu je na délce trubice ${n} ${n < 5 ? 'uzly' : 'uzlů'} tlaku, poslední u ozvučníku. Vysunutím snižce se tatáž vlna roztáhne a tón klesne.`) });
  c.ui.range('Poloha snižce', 1, 7, 1, 1, v => { p = v; upd(); }); let nr = [2, 3, 4, 5, 6, 8]; c.ui.range('Přirozený tón', 0, 5, 2, 1, v => { n = nr[v]; upd(); ar.redo(); });
  c.ui.row(h('button', { class: 'btn sm', type: 'button', onclick: () => Snd.when(() => NZ.play('trombone', [[midi(), 0, 1.6]], st)) }, '▶ zahrát tón'), st);
  c.xk = .12; c.fit = [1, .5]; c.root.children.forEach(o => { o.position.x -= 34; o.position.y += 4; }); c.parts.forEach(q => { q.p0.x -= 34; q.p0.y += 4; }); c.texts.forEach(t => { t.at.x -= 34; t.at.y += 4; });
  c.light(100); c.ground(-24, 200); c.explode(); upd(); c.views([['zprava', 6, 0, -4, 78, 0, 10], ['shora', 6, 0, -4, 78, 0, 80], ['z pohledu hráče', 6, 0, -4, 62, -72, 24], ['ozvučník', -8, -3, -9, 40, 40, 18]]); c.frame(4, 0, -4, 68, 28, 22, true);
  c.ui.note('Tenorový trombon in B. Vzdálenosti poloh jsou spočítané pro trubici dlouhou asi 275 cm; hráč je dolaďuje sluchem a u různých tónů se trochu liší. Ohyb a vedení trubic jsou zjednodušené.');
}

/* klapka: miska na sloupku */
const cup = (c, m, p, y, a, r, R, s = 1) => { const g = c.group(p); c.mesh(lathe([[0, .33], [r * .3, .33], [r * .72, .34], [r * .8, .4], [r * .9, .42], [r * .97, .38], [r, .3], [r, .1], [r * .98, 0], [0, 0]], 32), m, g, [0, 0, R], [Math.PI / 2, 0, 0]); g.position.y = y; g.rotation.y = a; g.scale.setScalar(s); return g; };
function klarinet(c) {
  const M = c.M, B = new c.THREE.MeshPhysicalMaterial({ color: '#1d1917', roughness: .34, clearcoat: .5, side: 2 }); M.blackwood = B;
  const seg = (g, pts) => c.mesh(lathe(pts, 56), B, g), rg = (g, y, r, hh = .55) => c.mesh(lathe([[r - .15, y], [r + .1, y], [r + .1, y + hh], [r - .15, y + hh]], 48), M.silver, g);
  /* ozvučník 0–10,7, dolní díl –36, horní –58,5, soudek –65, hubička –72 */
  const bell = c.group(); seg(bell, [[.95, 10.7], [1.7, 10.7], [1.75, 9], [1.9, 7], [2.35, 4], [3.1, 1.6], [3.95, .4], [4, 0], [3.7, 0], [2.6, 1.8], [1.4, 6], [.95, 10.7]]); rg(bell, .1, 3.98, .4); rg(bell, 10.1, 1.75); c.part(bell, 'ozvučník', 'Pomáhá hlavně nejhlubším tónům, ostatní vycházejí převážně z bočních otvorů.', [2.9, 2.4, 0], [0, -14, 0]);
  const lo = c.group(); seg(lo, [[.75, 10.9], [1.65, 10.9], [1.45, 13], [1.4, 34], [1.5, 35.8], [.75, 35.8]]); rg(lo, 10.9, 1.62); rg(lo, 35.2, 1.45); c.part(lo, 'dolní díl', 'Hraje na něm pravá ruka. Prsty kryjí otvory s kroužky, malíček ovládá dlouhé klapky dole.', [-1.4, 27, .4], [0, -6, 0]);
  const up = c.group(); seg(up, [[.75, 36], [1.5, 36], [1.4, 37.5], [1.35, 57], [1.45, 58.4], [.75, 58.4]]); rg(up, 57.9, 1.42); c.part(up, 'horní díl', 'Hraje na něm levá ruka. Vzadu je otvor pro palec a přefukovací klapka, která posune tón o duodecimu výš.', [-1.35, 52, .4], [0, 6, 0]);
  const ba = c.group(); seg(ba, [[.75, 58.6], [1.55, 58.6], [1.72, 61.5], [1.55, 64.8], [.75, 64.8]]); rg(ba, 58.6, 1.52, .45); rg(ba, 64.3, 1.52, .45); c.part(ba, 'soudek', 'Krátký spojovací díl. Jeho povytažením se klarinet ladí.', [1.7, 61.6, 0], [0, 14, 0]);
  const mo = c.group(); { const g = lathe([[.75, 65], [1.45, 65], [1.45, 67], [1.25, 71], [1, 73.6], [.3, 73.7]], 48), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const y = q.getY(i), k = Math.max(0, (y - 66.5) / 7.2), z = q.getZ(i); if (z < 0) q.setZ(i, z * (1 - .82 * k) - 0); else q.setZ(i, Math.min(z, 1.25 - .55 * k)); } g.computeVertexNormals(); c.mesh(g, B, mo); } c.mesh(box(.7, 4, .06), M.black, mo, [0, 70.8, 1.02], [-.08, 0, 0]);
  c.part(mo, 'hubička', 'Dutý zobec z ebonitu. Plátek na ní leží na rovné ploše a mezi jeho špičkou a hubičkou je úzká štěrbina.', [0, 72, -.6], [0, 23, 0]);
  const re = c.group(); { const NY = 40, NX = 12, P = [], ix = []; for (let i = 0; i <= NY; i++) { const t = i / NY, w = .56 + .1 * t, th = .27 - .24 * Math.min(1, Math.max(0, (t - .42) / .58)) ** .8; const at = (q, top) => { const y = 66.1 + t * (7.5 - .28 * q * q), k = Math.max(0, (y - 66.5) / 7.2), z = 1.26 - .55 * k + .07 * Math.max(0, t - .5) * 2; P.push(q * w, y, top ? z + .012 + th * (1 - .45 * q * q) : z); }; for (let j = 0; j <= NX; j++) at(j / NX * 2 - 1, true); for (let j = 0; j <= NX; j++) at(1 - j / NX * 2, false); } const M_ = 2 * NX + 2; for (let i = 0; i < NY; i++) for (let j = 0; j < M_; j++) { const a = i * M_ + j, b = i * M_ + (j + 1) % M_; ix.push(a, b, a + M_, b, b + M_, a + M_); } for (let j = 1; j < M_ - 1; j++) ix.push(0, j + 1, j, NY * M_, NY * M_ + j, NY * M_ + j + 1); let g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(ix); g.computeVertexNormals(); c.mesh(g, M.cane, re); }
 c.part(re, 'plátek', 'Jednoduchý, z třtiny. Kmitá proti hubičce, otevírá a zavírá průchod vzduchu.', [0, 71.5, 1.5], [0, 23, 7]);
  const li = c.group(); c.mesh(lathe([[1.55, 66], [1.62, 66.1], [1.58, 68.6], [1.5, 68.7]], 48), M.silver, li); [66.7, 68].forEach(y => { c.rod([-.9, y, 1.75], [.9, y, 1.75], .13, M.silver, li); c.mesh(cyl(.3, .25), M.silver, li, [1.1, y, 1.75], [0, 0, Math.PI / 2]); }); c.part(li, 'strojek (ligatura)', 'Drží plátek na hubičce. Nesmí ho stlačit na špičce, kde má kmitat.', [-1.6, 67.3, 0], [0, 23, 3]);
  /* klapky: přední otvory s kroužky, boční klapky, osičky */
  const ku = c.group(up), kl = c.group(lo), ringH = (g, y) => { c.mesh(new THREE.TorusGeometry(.78, .13, 10, 32), M.silver, g, [0, y, 1.55]); const o = c.mesh(cyl(.42, .1), M.black, g, [0, y, 1.38], [Math.PI / 2, 0, 0]); o.castShadow = false; };
  [54.5, 48.6, 45.6].forEach(y => ringH(ku, y)); [31, 27.6, 24.2].forEach(y => ringH(kl, y));
  [[ku, 51.6, .75, .55], [ku, 56.2, 0, .55], [ku, 43.5, 1.35, .6], [ku, 40.6, 1.2, .6], [ku, 38.3, -1.1, .6], [ku, 55, Math.PI, .5], [kl, 33.6, .9, .6], [kl, 20.4, -.7, .85], [kl, 17, .6, .9], [kl, 13.3, -.5, 1]].forEach(([g, y, a, r]) => cup(c, M.silver, g, y, a, r, 1.38));
  const barA = (g, y0, y1, a) => { const r = 1.78, X = r * Math.sin(a), Z = r * Math.cos(a); c.rod([X, y0, Z], [X, y1, Z], .14, M.silver, g); [y0 + .3, y1 - .3].forEach(y => c.rod([X * .7, y, Z * .7], [X, y, Z], .13, M.silver, g)); };
  barA(ku, 44, 56.4, .62); barA(ku, 38, 50, 1.55); barA(ku, 40, 57, Math.PI - .5); barA(kl, 19, 34.4, .75); barA(kl, 12.8, 24, -.85); barA(kl, 16, 26, -1.35);
  [[20.2, -1.25], [21.5, -1.25], [20.2, -1.7], [21.5, -1.7]].forEach(([y, a]) => { const m = c.mesh(box(.6, 1.15, .2), M.silver, kl, [2 * Math.sin(a), y, 2 * Math.cos(a)]); m.rotation.y = a; }); [[41.5, 1.75], [42.8, 1.75], [44.1, 1.75], [45.4, 1.75]].forEach(([y, a]) => { const m = c.mesh(box(.55, 1.1, .2), M.silver, ku, [1.95 * Math.sin(a), y, 1.95 * Math.cos(a)]); m.rotation.y = a; });
  const on = (g, y, a, r, rot = 0) => { const q = c.group(g); q.position.y = y; q.rotation.y = a; const w = c.group(q); w.position.z = r; w.rotation.z = rot; return w; };
  c.mesh(new THREE.TorusGeometry(.55, .13, 10, 28), M.silver, on(ku, 50.4, Math.PI, 1.42)); c.mesh(cyl(.4, .06), M.black, on(ku, 50.4, Math.PI, 1.4), [0, 0, 0], [Math.PI / 2, 0, 0]);
  c.mesh(tube([[0, 51.6, -1.75], [0, 53, -2], [0, 54.6, -1.9], [0, 55.2, -1.6]], .16, 30, 8), M.silver, ku); c.mesh(new THREE.SphereGeometry(.42, 18, 12), M.silver, ku, [0, 51.6, -1.8]).scale.set(1, 1.3, .35);
  { const t = on(kl, 32.6, Math.PI, 1.5); c.mesh(box(.9, 2.6, .18), M.silver, t); c.mesh(box(.9, .18, 1.5), M.silver, t, [0, -.9, .7]); c.mesh(box(.9, .9, .18), M.silver, t, [0, -.5, 1.4]); }
  [[21, .95, -.25], [22.6, 1.35, 0], [21.6, 1.75, .25]].forEach(([y, a, q]) => { const w = on(kl, y, a, 1.95, q); c.mesh(new THREE.SphereGeometry(1, 20, 12), M.silver, w).scale.set(.34, .95, .13); c.rod([0, .7, 0], [0, 3.6, -.25], .12, M.silver, w); });
  [[47.2, .35, .5], [50.2, -.45, -.4]].forEach(([y, a, q]) => { const w = on(ku, y, a, 1.75, q); c.mesh(new THREE.SphereGeometry(1, 20, 12), M.silver, w).scale.set(.26, .7, .12); c.rod([0, -.5, 0], [0, -2, -.2], .1, M.silver, w); });
  [[52.8, .62], [47.8, .62], [41, 1.55], [33, .75], [26, .75], [21.6, -.85], [15, -.85]].forEach(([y, a]) => { const g = y > 36 ? ku : kl; c.mesh(new THREE.SphereGeometry(.24, 14, 10), M.silver, g, [1.8 * Math.sin(a), y, 1.8 * Math.cos(a)]); });
  c.part(ku, 'klapky', 'Zakrývají otvory, na které prsty nedosáhnou. Kroužky kolem otvorů současně hýbou dalšími klapkami.', [1.9, 46.5, .4], [0, 0, 5]); c.parts.push({ g: kl, name: '', at: c.V(0, 0, 0), ex: c.V(0, 0, 5), p0: kl.position.clone() }); const hid = c.parts.pop(); c.onExplode = k => kl.position.copy(hid.p0).addScaledVector(hid.ex, k); kl.userData.part = ku.userData.part;
  let reg = 1; const ar = vzduch(c, { get: () => { const P = []; [[73.4, .3], [71, .62], [66, .74], [11, .74], [9, .85], [6, 1.3], [4, 1.8], [1.8, 2.5], [0, 3.6]].forEach(([y, r], i, a) => { const q = a[i - 1] || [y, r], n = i ? Math.ceil((q[0] - y) / .6) : 1; for (let j = 1; j <= n; j++) { const f = j / n; P.push([c.V(0, q[0] + (y - q[0]) * f, 0), q[1] + (r - q[1]) * f]); } }); return P; }, k: () => reg, mats: [B, M.silver, M.steel], out: true, beads: 30, flow: 'Vzduch jde štěrbinou mezi plátkem a hubičkou a dál dolů vrtáním. Nakreslené jsou všechny otvory zakryté. Když se některý otevře, vychází vzduch a zvuk převážně tudy.', wave: () => vlna(reg, reg === 1 ? 'Nejhlubší tón: u plátku je změna tlaku největší, u ozvučníku je uzel. Trubice tak pojme jen čtvrtinu vlny, a proto klarinet zní asi o oktávu níž než stejně dlouhá flétna.' : 'Přefouknutí: do trubice se vejdou tři čtvrtiny vlny, kmitočet je trojnásobný a tón vyskočí o duodecimu (oktávu a kvintu).') });
  c.ui.chips([[1, 'základní tón'], [3, 'přefouknutí do duodecimy']], () => reg, x => { reg = x; ar.redo(); });
  done(c, 36.8, 'clarinet', 58, 'Klarinet in B, délka asi 66 cm bez rozložení. Klapky jsou zjednodušené, přesné hmaty ukazuje 2D simulace v kapitole.', [['zepředu', 0, 0, 0, 40, 0, 6], ['zezadu', 0, 0, 0, 40, 180, 6], ['hubička a plátek', 0, 32, 0, 7, 40, 12], ['ozvučník', 0, -32, 0, 9, 25, 14]]);
}
function done(c, y, smp, m, note, views) {
  c.root.children.forEach(o => { o.position.y -= y; }); c.parts.forEach(p => { if (p.g.parent === c.root) p.p0.y -= y; });
  c.xk = .62; c.fit = [.85, .95]; c.root.rotation.z = -.62; const st = h('span', { class: 'mut', 'aria-live': 'polite' }); c.ui.row(h('button', { class: 'btn sm', type: 'button', onclick: () => Snd.when(() => NZ.play(smp, NZ.phrase(m), st)) }, '▶ krátká ukázka zvuku'), st);
  c.light(60); c.explode(); c.root.updateMatrixWorld(); const w = (a) => { const v = c.V(a[1], a[2], a[3]).applyEuler(c.root.rotation); return [a[0], v.x, v.y, v.z, ...a.slice(4)]; }; c.views(views.map(w)); c.frame(0, 0, 0, 33, 26, 14, true); c.ui.note(note);
}
function fletna(c) {
  const M = c.M, T = (g, r, a, b, m = M.silver) => c.mesh(lathe([[r - .12, a], [r, a], [r, b], [r - .12, b]], 40), m, g);
  const ft = c.group(); T(ft, 1, 0, 10); T(ft, 1.12, 9.2, 10.6); T(ft, 1.08, 0, .4); c.part(ft, 'nožka', 'Klapky pro nejhlubší tóny, ovládá je pravý malíček. S delší nožkou flétna sahá až k h.', [-1, 5, 0], [0, -9, 0]);
  const bo = c.group(); T(bo, 1, 10.7, 45.4); T(bo, 1.12, 10.7, 11.8); T(bo, 1.14, 42.6, 45.4); c.part(bo, 'tělo', 'Nejdelší díl s většinou klapek. Prsty neleží na otvorech, ale na miskách klapek.', [-1, 40, 0], [0, 0, 0]);
  const hd = c.group(); c.mesh(lathe([[.88, 45.5], [1, 45.5], [1, 47], [.93, 60], [.86, 67], [0, 67]], 40), M.silver, hd); c.mesh(lathe([[.9, 67], [1, 67.1], [.98, 68], [.5, 68.5], [0, 68.6]], 40), M.silver, hd);
  { const NU = 12, NW = 72, P = [], ix = []; for (let i = 0; i <= NU + 3; i++) for (let j = 0; j <= NW; j++) { const u = Math.min(1, i / NU), a = j / NW * 2 * Math.PI, k = Math.max(0, i - NU), x = -.1 * (1 - u) + Math.cos(a) * (.5 + (1.32 - .5) * u + k * .02), y = Math.sin(a) * (.6 + (2.35 - .6) * u + k * .02); P.push(x, y, 1.5 - .3 * x * x - .05 * u * u - k * .09); } for (let i = 0; i < NU + 3; i++) for (let j = 0; j < NW; j++) { const a = i * (NW + 1) + j, b = a + NW + 1; ix.push(a, b, a + 1, b, b + 1, a + 1); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(ix); g.computeVertexNormals(); c.mesh(g, M.silver, hd, [0, 60.6, 0]); const w = c.mesh(new THREE.CylinderGeometry(1, 1.05, .62, 40, 1, true), M.silver, hd, [-.1, 60.6, 1.18], [Math.PI / 2, 0, 0]); w.scale.set(.52, 1, .62); const o = c.mesh(cyl(1, .02, 1, 36), M.black, hd, [-.1, 60.6, .99], [Math.PI / 2, 0, 0]); o.scale.set(.5, 1, .6); }
  c.part(hd, 'hlavice', 'Nezakrytý konec s destičkou a ústním otvorem. Vzduch se láme o jeho protější hranu. Povytažením hlavice se flétna ladí.', [0, 60.6, 1.7], [0, 9, 0]);
  const cr = c.group(); c.mesh(cyl(.8, .7), M.cane, cr, [0, 62.6, 0]); c.rod([0, 62.6, 0], [0, 68, 0], .12, M.silver, cr); c.part(cr, 'korek', 'Uzavírá trubici uvnitř hlavice kousek nad ústním otvorem. Jeho poloha ovlivňuje čistotu oktáv.', [.6, 62.6, .4], [0, 22, 0]);
  const ks = c.group(bo), kf = c.group(ft), big = [40.6, 38.6, 36.2, 34, 31.8, 29.6, 26.4, 24.2, 22, 19.8, 17.4, 15]; big.forEach((y, i) => { const g = cup(c, M.silver, ks, y, 0, i < 2 ? .5 : .82, 1.02); if (i > 5 && i < 11) c.mesh(new THREE.TorusGeometry(.4, .06, 8, 24), M.steel, g, [0, 0, 1.44]); });
  [8, 5.4, 2.8].forEach(y => cup(c, M.silver, kf, y, .15, .88, 1.02)); const rodd = (g, a, b, an) => { const X = 1.45 * Math.sin(an), Z = 1.45 * Math.cos(an); c.rod([X, a, Z], [X, b, Z], .15, M.silver, g); for (let y = a + .4; y <= b; y += (b - a - .8) / 3) c.rod([X * .66, y, Z * .66], [X, y, Z], .15, M.silver, g); };
  rodd(ks, 13.5, 41.6, .95); rodd(ks, 24, 41, -.95); rodd(kf, 1.4, 9, .95); big.forEach((y, i) => { if (i % 2) c.rod([1.18, y, .84], [.3, y, 1.35], .12, M.silver, ks); }); [[33, -1.25], [16.6, 1.5], [9.6, 1.2]].forEach(([y, a], i) => { const m = c.mesh(box(.7, 1.7, .18), M.silver, i === 2 ? kf : ks, [1.65 * Math.sin(a), y, 1.65 * Math.cos(a)]); m.rotation.y = a; const s = Math.sign(a), g = i === 2 ? kf : ks; c.rod([1.6 * Math.sin(a), y + .8, 1.6 * Math.cos(a)], [1.45 * Math.sin(s * .95), y + 2, 1.45 * Math.cos(.95)], .13, M.silver, g); });
  c.part(ks, 'klapky', 'Böhmův systém: velké otvory jsou na akusticky správných místech a zakrývají je misky spojené osičkami.', [.4, 27.8, 1.5], [0, 0, 6]);
  let fn = 1; const ar = vzduch(c, { get: () => { const P = []; for (let i = 0; i <= 120; i++) P.push([c.V(0, 62 * (1 - i / 120), 0), .84]); return P; }, k: () => fn, open: true, mats: [M.silver, M.steel], wave: () => vlna(fn, ['', 'Základní tón: flétna je otevřená u ústního otvoru i na konci, na obou koncích je uzel tlaku a trubice pojme polovinu vlny.', 'Druhý harmonický tón: do trubice se vejde celá vlna, tón je o oktávu výš.', 'Třetí harmonický tón: vejde se jeden a půl vlny, tón je o oktávu a kvintu výš.'][fn] + ' Nakreslené jsou všechny otvory zakryté.') });
  c.ui.chips([[1, 'základní tón'], [2, 'přefouknutí do oktávy'], [3, '3. harmonický']], () => fn, x => { fn = x; ar.redo(); });
  done(c, 34, 'flute', 72, 'Příčná flétna s nožkou c, délka asi 67 cm. Počet a tvar klapek je zjednodušený, přesné hmaty ukazuje 2D simulace v kapitole.', [['zepředu', 0, 0, 0, 38, 0, 6], ['ústní otvor', 0, 26, 0, 7, 20, 20], ['klapky', 0, -4, 0, 14, 20, 16]]);
}
export const scenes = { trubka, trombon, klarinet, fletna };
