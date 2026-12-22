/* 3D simulace – společný základ: plátno, světla, otáčení, popisky částí, rozklad, pomocné tvary a materiály.
   Scéna je funkce (c) => {…}; přidává tělesa do c.root a ovládání přes c.ui. Délky u nástrojů jsou v centimetrech. */
import * as THREE from './vendor/three.module.min.js';
export { THREE };
const V = (x, y, z) => new THREE.Vector3(x, y, z), live = new Set(), MAXLIVE = 3;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

/* ---------- materiály ---------- */
/* kresba dřeva: jemná rovná léta; flame = příčné žíhání javoru */
function grain(base, dark, n = 90, flame = 0) {
  const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'); let s = 7; const R = () => (s = s * 16807 % 2147483647) / 2147483647;
  x.fillStyle = base; x.fillRect(0, 0, 512, 512); x.strokeStyle = x.fillStyle = dark;
  for (let i = 0; i < n; i++) { x.globalAlpha = .05 + R() * .15; x.lineWidth = .5 + R() * 1.8; const p = (i + R()) / n * 512, a = R() * 3; for (const o of [0, 512, -512]) { if (o && p + o < -8 && p + o > 520) continue; x.beginPath(); for (let y = 0; y <= 512; y += 32) x.lineTo(p + o + a * Math.sin(y / 512 * 2 * Math.PI + i), y); x.stroke(); } }
  if (flame) for (let i = 0; i < flame; i++) { const y = (i + R() * .5) / flame * 512, w = 512 / flame * (.35 + R() * .3); for (let k = 0; k < 5; k++) { x.globalAlpha = .05; x.beginPath(); for (let q = 0; q <= 512; q += 32) x.lineTo(q, y + 7 * Math.sin(q / 512 * 2 * Math.PI + i) + w * k / 10); for (let q = 512; q >= 0; q -= 32) x.lineTo(q, y + 7 * Math.sin(q / 512 * 2 * Math.PI + i) + w * (1 - k / 10)); x.fill(); } }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function materials() {
  const S = o => new THREE.MeshStandardMaterial(o), P = o => new THREE.MeshPhysicalMaterial(o), two = THREE.DoubleSide;
  const g = (a, b, r, n, f) => { const t = grain(a, b, n, f); t.repeat.set(r, r); return t; };
  return {
    varnish: P({ map: g('#b4561f', '#4a1a06', .07, 90, 16), roughness: .38, clearcoat: .8, clearcoatRoughness: .18, side: two }),
    back: P({ map: g('#a65a24', '#4a1e08', .06, 100, 18), roughness: .4, clearcoat: .7, clearcoatRoughness: .2, side: two }),
    amber: P({ map: g('#d08434', '#7a3c10', .06, 150), roughness: .36, clearcoat: .8, clearcoatRoughness: .16, side: two }),
    spruce: P({ map: g('#e0b168', '#9a6a2c', .06, 150), roughness: .45, clearcoat: .5, clearcoatRoughness: .25, side: two }),
    rosewood: P({ map: g('#6b3420', '#1f0a04', .07), roughness: .4, clearcoat: .6, clearcoatRoughness: .2, side: two }),
    raw: S({ map: g('#d9b67c', '#a87d45', .06, 130), roughness: .8, side: two }),
    maple: S({ map: g('#c98e52', '#7d4a1e', .1), roughness: .5, side: two }),
    ebony: P({ color: '#1b1716', roughness: .42, clearcoat: .3, side: two }),
    lacquer: P({ color: '#0c0c10', roughness: .22, clearcoat: 1, clearcoatRoughness: .05, side: two }),
    black: S({ color: '#17171c', roughness: .6, side: two }),
    brass: P({ color: '#eab755', metalness: 1, roughness: .2, clearcoat: .6, clearcoatRoughness: .06, side: two }),
    gold: S({ color: '#c99a3c', metalness: .85, roughness: .38, side: two }),
    copper: P({ color: '#e08a5a', metalness: 1, roughness: .24, clearcoat: .4, clearcoatRoughness: .1, side: two }),
    silver: S({ color: '#f1f1f2', metalness: 1, roughness: .2, side: two }),
    steel: S({ color: '#aab2bd', metalness: 1, roughness: .32, side: two }),
    ivory: S({ color: '#f6f2e6', roughness: .35 }),
    felt: S({ color: '#a83232', roughness: 1 }), white: S({ color: '#efece4', roughness: .95 }),
    cane: S({ color: '#e3c67c', roughness: .7 }), skin: S({ color: '#f1ead8', roughness: .7, side: two }),
    glow: new THREE.MeshBasicMaterial({ color: '#f0761a' }),
  };
}

/* ---------- tvary ---------- */
export const geo = {
  /* rotační těleso kolem osy y: [[poloměr, y], …] */
  lathe: (pts, n = 48) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(Math.max(p[0], .0001), p[1])), n),
  /* trubka podél bodů; r je číslo nebo funkce (0–1) */
  tube(path, r = .5, seg = 120, rad = 16) {
    const c = path.getPointAt ? path : new THREE.CatmullRomCurve3(path.map(p => V(...p)), false, 'centripetal'), g = new THREE.TubeGeometry(c, seg, 1, rad, false), p = g.attributes.position, q = V();
    for (let i = 0; i <= seg; i++) { const o = c.getPointAt(i / seg), k = typeof r === 'function' ? r(i / seg) : r; for (let j = 0; j <= rad; j++) { const n = i * (rad + 1) + j; q.fromBufferAttribute(p, n).sub(o).multiplyScalar(k).add(o); p.setXYZ(n, q.x, q.y, q.z); } }
    g.computeVertexNormals(); return g;
  },
  cyl: (r, len, r2 = r, n = 32) => new THREE.CylinderGeometry(r2, r, len, n),
  box: (x, y, z) => new THREE.BoxGeometry(x, y, z),
  /* kvádr se zaoblenými hranami, aby na nich vznikl odlesk */
  rbox(x, y, z, r = Math.min(x, y, z) * .16) { const g = new THREE.BoxGeometry(1, 1, 1, 3, 3, 3), p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv, H = [x / 2, y / 2, z / 2], q = V(), d = V(); r = Math.min(r, ...H); for (let i = 0; i < p.count; i++) { [p.getX(i), p.getY(i), p.getZ(i)].forEach((a, k) => { const s = Math.sign(a), I = (H[k] - r) * s; q.setComponent(k, I); d.setComponent(k, Math.abs(a) > .4 ? s : 0); }); d.normalize(); p.setXYZ(i, q.x + d.x * r, q.y + d.y * r, q.z + d.z * r); n.setXYZ(i, d.x, d.y, d.z); u.setXY(i, q.x + d.x * r + q.z, q.y + d.y * r); } return g; },
  /* čára z přímek a oblouků v rovině: úseky ['l', bod] a ['a', střed, od°, do°, poloměr] v souřadnicích x, y; z stálé nebo funkce */
  path(segs, z = 0) { const o = []; segs.forEach(s => { if (s[0] === 'l') o.push(s[1]); else { const [, c, a, b, r] = s; for (let i = 0; i <= 14; i++) { const t = (a + (b - a) * i / 14) * Math.PI / 180; o.push([c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)]); } } }); const cp = new THREE.CurvePath(), P = o.map((p, i) => V(p[0], p[1], p[2] ?? (typeof z === 'function' ? z(i / (o.length - 1), p) : z))); for (let i = 1; i < P.length; i++) if (P[i].distanceTo(P[i - 1]) > 1e-4) cp.add(new THREE.LineCurve3(P[i - 1], P[i])); return cp; },
};

/* spojí víc tvarů do jednoho: [[tvar, [x, y, z], [rx, ry, rz], měřítko], …]; šetří počet vykreslovaných těles */
geo.merge = list => {
  const P = [], N = [], m = new THREE.Matrix4(), q = new THREE.Quaternion();
  list.forEach(([g, p = [0, 0, 0], r = [0, 0, 0], s = 1]) => { const x = g.index ? g.toNonIndexed() : g.clone(); m.compose(V(...p), q.setFromEuler(new THREE.Euler(...r)), Array.isArray(s) ? V(...s) : V(s, s, s)); x.applyMatrix4(m); P.push(...x.attributes.position.array); N.push(...x.attributes.normal.array); x.dispose(); });
  const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); o.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); return o;
};
/* tyč mezi dvěma body jako tvar */
geo.bar = (a, b, r, r2 = r, n = 10) => { const A = V(...a), B = V(...b), g = new THREE.CylinderGeometry(r2, r, A.distanceTo(B), n), m = new THREE.Matrix4().compose(A.clone().lerp(B, .5), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), B.clone().sub(A).normalize()), V(1, 1, 1)); return g.applyMatrix4(m); };

/* ---------- plátno a ovládání ---------- */
let env = null;
function makeEnv(rn) { // světelné plochy pro odlesky na kovu a laku
  const s = new THREE.Scene(), pm = new THREE.PMREMGenerator(rn); { const g = new THREE.SphereGeometry(40, 32, 24), p = g.attributes.position, C = [], a = new THREE.Color('#e2d0b4'), b = new THREE.Color('#c0a888'), d = new THREE.Color('#8a6b4c'), k = new THREE.Color(); for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 40; k.copy(b).lerp(y > 0 ? a : d, Math.min(1, Math.abs(y) * (y > 0 ? 1.3 : 2.6))); C.push(k.r, k.g, k.b); } g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); s.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: 1 }))); }
  [[0, 9, 0, 9, .2, 6, 9], [-9, 3, 3, .2, 6, 5, 5], [9, 2, -2, .2, 7, 3, 4], [1, 2.5, 9, 6, 6, .2, 2.6], [3, -9, 0, 12, .2, 12, .25], [0, 4, -9, 3, 8, .2, 3]].forEach(([x, y, z, a, b, c, k]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(a, b, c), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff4e0').multiplyScalar(k) })); m.position.set(x, y, z); s.add(m); });
  const t = pm.fromScene(s, .03).texture; pm.dispose(); return t;
}
export function mount(host, d, build) {
  let rn; try { rn = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { throw Object.assign(new Error('WebGL'), { webgl: true }); }
  while (live.size >= MAXLIVE) [...live][0].close();
  rn.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); rn.toneMapping = THREE.ACESFilmicToneMapping; rn.toneMappingExposure = 1.05; rn.shadowMap.enabled = true; rn.shadowMap.type = THREE.PCFSoftShadowMap; rn.shadowMap.autoUpdate = false; // stíny se přepočítají, jen když se hne něco v modelu
  const cv = rn.domElement; cv.tabIndex = 0; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', `${d.t}, 3D model. Šipky otáčejí, plus a minus mění přiblížení.`);
  const ov = h('div', {}), hint = h('p', { class: 't3h' }, 'Tažením otáčíte.'), view = h('div', { class: 't3v' }, cv, ov, hint), box = h('div', { class: 't3' }, view);
  const ctl = h('div', { class: 't3c' }), sayEl = h('div', { class: 'wout', 'aria-live': 'polite' }), leg = h('div', {});
  host.innerHTML = ''; host.append(box, ctl, sayEl, leg);

  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1, .1, 4000), root = new THREE.Group(); scene.add(root);
  scene.environment = makeEnv(rn); scene.environmentIntensity = .95;
  const sun = new THREE.DirectionalLight('#fff1d8', 2.2), rim = new THREE.DirectionalLight('#ffd2a0', 1.1); scene.add(sun, sun.target, rim, new THREE.AmbientLight('#ffe9cf', .4));
  sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03;

  /* pohled: úhly, vzdálenost, střed; hodnoty plynule dojíždějí k cíli */
  let raf = 0, rafT = 0, last = 0, geoD = true, occN = true, frames = 0, ema = 16, low = 1, sharpT = 0, seen = true, occT = 0, occW = 0, dead = false, built = false;
  const cur = { a: .6, e: .35, r: 100, x: 0, y: 0, z: 0 }, to = { ...cur }; let R = 50, dirty = true, turned = false;
  const place = () => { cam.position.set(cur.x + cur.r * Math.cos(cur.e) * Math.sin(cur.a), cur.y + cur.r * Math.sin(cur.e), cur.z + cur.r * Math.cos(cur.e) * Math.cos(cur.a)); cam.lookAt(cur.x, cur.y, cur.z); cam.near = cur.r / 60; cam.far = cur.r * 8; cam.updateProjectionMatrix(); };
  const dist = k => { const t = Math.tan(cam.fov * Math.PI / 360), [w, v] = c.fit; return R * k * 1.08 * (1 + (c.k || 0) * c.xk) * Math.max(v / t, w / (t * cam.aspect)); };
  let zoom = 1;
  const c = {
    THREE, V, rn, scene, cam, root, geo, M: materials(), box, cv, parts: [], ticks: [], hits: [],
    dirty: () => { dirty = geoD = true; wake(); },
    /* střed a poloměr záběru, úhly ve stupních */
    frame(x, y, z, r, a, e, now) { R = r; Object.assign(to, { x, y, z, a: a * Math.PI / 180, e: e * Math.PI / 180 }); zoom = 1; to.r = dist(1); if (now || calm()) Object.assign(cur, to); c._home = c._home || [x, y, z, r, a, e]; c.dirty(); },
    ground(y, size) { const m = new THREE.Mesh(new THREE.CircleGeometry(size, 64), new THREE.ShadowMaterial({ color: '#3a1f0a', opacity: .3 })); m.rotation.x = -Math.PI / 2; m.position.y = y; m.receiveShadow = true; m.raycast = () => { }; scene.add(m); return m; },
    light(s) { sun.position.set(s * .7, s * 1.5, s); rim.position.set(-s, s * .6, -s); const k = sun.shadow.camera; k.left = k.bottom = -s; k.right = k.top = s; k.near = .1; k.far = s * 4; k.updateProjectionMatrix(); },
    mesh(g, m, parent = root, pos, rot) { const x = new THREE.Mesh(g, m); if (pos) x.position.set(...pos); if (rot) x.rotation.set(...rot); x.castShadow = x.receiveShadow = true; parent.add(x); return x; },
    group(parent = root) { const g = new THREE.Group(); parent.add(g); return g; },
    /* válec mezi dvěma body */
    rod(a, b, r, m, parent = root, r2 = r, n = 12) { const A = V(...a), B = V(...b), x = c.mesh(new THREE.CylinderGeometry(r2, r, A.distanceTo(B), n), m, parent); x.position.copy(A).lerp(B, .5); x.quaternion.setFromUnitVectors(V(0, 1, 0), B.clone().sub(A).normalize()); return x; },
    /* popsaná část: skupina, název, text, bod popisku (v souřadnicích skupiny), posun při rozkladu */
    part(g, name, text, at, ex = [0, 0, 0]) { const p = { g, name, text, at: V(...at), ex: V(...ex), p0: g.position.clone() }; g.userData.part = p; c.parts.push(p); return p; },
    /* text v prostoru */
    text(t, at, parent = root, cls = '') { const e = h('span', { class: 't3tx ' + cls }, t), o = { e, at: V(...at), parent }; ov.append(e); c.texts.push(o); return o; },
    fit: [1, 1], xk: .42, /* oddálení při rozkladu */ texts: [], say: t => { sayEl.innerHTML = t; },
    hit(o, f) { o.userData.hit = f; c.hits.push(o); return o; },
    tick(f) { c.ticks.push(f); return f; }, run(on, flat = false) { c.moving = on; c.flat = flat; c.dirty(); }, /* flat = pohyb, který nevrhá stín */
    assemble() { const r = c._ex && c._ex.querySelector('input'); if (r) { r.value = 0; r.dispatchEvent(new Event('input', { bubbles: true })); } },
    ui: {
      row: (...k) => { const r = h('div', { class: 'wctl' }, ...k); ctl.append(r); return r; },
      chips: (vals, get, set) => { const r = SIM.chipRow(vals, get, v => { set(v); c.dirty(); }); ctl.append(r); return r; },
      range: (l, a, b, v, st, f) => { const r = SIM.range(l, a, b, v, st, x => { f(x); c.dirty(); }); ctl.append(r); return r; },
      btn: (l, f) => h('button', { class: 'btn sm', type: 'button', onclick: () => { f(); c.dirty(); } }, l),
      add: x => { ctl.append(x); return x; }, note: t => leg.append(h('p', { html: `<span class="mut">${t}</span>` })),
    },
    views(list) { c.ui.row(...list.map(([l, ...v]) => c.ui.btn(l, () => c.frame(...v)))); },
    explode(l = 'Rozložit na části') { return c._ex = c.ui.range(l, 0, 1, 0, .01, k => { c.k = k; to.r = dist(zoom); c.parts.forEach(p => p.g.position.copy(p.p0).addScaledVector(p.ex, k)); if (c.onExplode) c.onExplode(k); }); },
    calm, NZ, Snd, h, clamp,
  };

  /* ---------- otáčení, přiblížení, klepnutí ---------- */
  const pt = new Map(); let moved = 0, pinch = 0;
  const used = () => { if (!turned) { turned = true; hint.classList.add('off'); } };
  const look = () => { dirty = true; wake(); };
  const setZoom = z => { zoom = clamp(z, .3, 2.2); to.r = dist(zoom); used(); look(); };
  const turn = (da, de) => { to.a += da; to.e = clamp(to.e + de, c.minE ?? -1.35, c.maxE ?? 1.5); look(); };
  cv.addEventListener('pointerdown', e => { pt.set(e.pointerId, [e.clientX, e.clientY]); if (pt.size === 1) moved = 0; try { cv.setPointerCapture(e.pointerId); } catch { } });
  cv.addEventListener('pointermove', e => {
    const p = pt.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; pt.set(e.pointerId, [e.clientX, e.clientY]);
    if (pt.size === 2) { const [a, b] = [...pt.values()], q = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) setZoom(zoom * pinch / q); pinch = q; moved = 99; return; }
    moved += Math.abs(dx) + Math.abs(dy); if (moved > 5) { used(); turn(-dx * .009, dy * .009); }
  });
  const end = e => { const tap = pt.has(e.pointerId) && moved <= 5 && e.type === 'pointerup'; pt.delete(e.pointerId); pinch = 0; if (tap) click(e); };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  cv.addEventListener('wheel', e => { if (!box.classList.contains('t3full') && !e.ctrlKey) return; e.preventDefault(); setZoom(zoom * Math.exp(e.deltaY * .0012)); }, { passive: false });
  cv.addEventListener('keydown', e => { const k = { ArrowLeft: [-.15, 0], ArrowRight: [.15, 0], ArrowUp: [0, .12], ArrowDown: [0, -.12] }[e.key]; if (k) turn(...k); else if (e.key === '+' || e.key === '=') setZoom(zoom * .85); else if (e.key === '-') setZoom(zoom / .85); else return; e.preventDefault(); e.stopPropagation(); });
  const ray = new THREE.Raycaster(); c.ray = e => { const b = cv.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2), cam); return ray; };
  function click(e) {
    const f = c.ray(e).intersectObjects(root.children, true).find(x => { for (let o = x.object; o; o = o.parent) if (!o.visible) return false; return !x.object.userData.ghost; }); if (!f) return;
    for (let o = f.object; o && o !== root.parent; o = o.parent) { if (o.userData.hit) { o.userData.hit(f); c.dirty(); return; } if (o.userData.part) { show(c.parts.indexOf(o.userData.part)); return; } }
  }
  const full = on => { const v = on ?? !box.classList.contains('t3full'); box.classList.toggle('t3full', v); document.body.classList.toggle('t3lock', v); fb.textContent = v ? '×' : '⛶'; fb.setAttribute('aria-label', v ? 'Zavřít celou obrazovku' : 'Na celou obrazovku'); };
  const bt = (t, l, f) => h('button', { type: 'button', 'aria-label': l, title: l, onclick: f }, t), fb = bt('⛶', 'Na celou obrazovku', () => full());
  view.append(h('div', { class: 't3b' }, fb, bt('+', 'Přiblížit', () => setZoom(zoom * .8)), bt('−', 'Oddálit', () => setZoom(zoom / .8)), bt('↺', 'Výchozí pohled', () => c.frame(...c._home))));
  const esc = e => { if (e.key === 'Escape' && box.classList.contains('t3full')) { e.stopPropagation(); full(false); } }; addEventListener('keydown', esc, true);

  /* ---------- popisky částí ---------- */
  const marks = []; let sel = -1, chips = [];
  const info = h('p', { class: 'simi', 'aria-live': 'polite' }, 'Klepněte na číslo nebo přímo na část modelu.');
  const tint = (p, on) => p.g.traverse(o => { if (!o.isMesh || !o.material.emissive || (o.userData.own && o.userData.own !== p)) return; if (on) { o.userData.m0 = o.userData.m0 || o.material; o.material = o.userData.m0.clone(); o.material.emissive.set('#ff9d2e'); o.material.emissiveIntensity = .38; } else if (o.userData.m0) { o.material.dispose(); o.material = o.userData.m0; delete o.userData.m0; } });
  function show(i) { if (sel >= 0) tint(c.parts[sel], false); sel = i === sel ? -1 : i; marks.forEach((m, j) => m.classList.toggle('on', j === sel)); chips.forEach((m, j) => m.classList.toggle('on', j === sel)); if (sel >= 0) { tint(c.parts[sel], true); info.innerHTML = `<b>${c.parts[sel].name}</b>: ${c.parts[sel].text}`; } else info.textContent = 'Klepněte na číslo nebo přímo na část modelu.'; c.dirty(); }
  c.show = show;

  build(c);

  if (c.parts.length) {
    c.parts.forEach((p, i) => { const b = h('button', { class: 't3mk', type: 'button', 'aria-label': p.name, title: p.name, onclick: () => show(i) }, String(i + 1)); marks.push(b); ov.append(b); });
    chips = c.parts.map((p, i) => h('button', { class: 'chip', type: 'button', onclick: () => show(i) }, `${i + 1} ${p.name}`)); leg.prepend(h('div', { class: 'simp' }, ...chips), info);
  }

  /* ---------- vykreslování: jen když je co měnit a je to vidět ---------- */
  const q = V(), w = V(), dir = V(); 
  const label = (e, at, parent, mid = '') => { q.copy(at); parent.localToWorld(q); w.copy(q).project(cam); const W = view.clientWidth, H = view.clientHeight; e.style.transform = `translate(${((w.x + 1) / 2 * W).toFixed(1)}px,${((1 - w.y) / 2 * H).toFixed(1)}px)${mid}`; e.style.visibility = w.z > 1 || Math.abs(w.x) > 1.02 || Math.abs(w.y) > 1.02 ? 'hidden' : ''; return q; };
  const hidden = p => { dir.copy(p).sub(cam.position); const L = dir.length(); ray.set(cam.position, dir.normalize()); const f = ray.intersectObjects(root.children, true).find(x => x.object.visible && !x.object.userData.ghost && !(x.object.material.transparent && x.object.material.opacity < .5)); return !!f && f.distance < L - R * .06; };
  function draw(now) {
    raf = 0; if (dead) return; if (!cv.isConnected) { close(); return; } if (!seen || document.hidden) return;
    const gap = now - last, dt = clamp(gap / 1000, 0, .05); last = now; // první snímek může mít čas starší než klepnutí, záporný krok by shodil výpočty
    if (gap > 0 && gap < 250) { ema += (gap - ema) * .1; if (++frames > 25 && ema > 27 && low > .55) { low *= .8; frames = 0; ema = 16; ratio(low); } } // pomalejší zařízení: při pohybu nižší rozlišení
    let mv = false; for (const k in to) { const s = to[k] - cur[k]; if (Math.abs(s) > 1e-4 * (k === 'r' ? R : 1)) { cur[k] += s * (calm() ? 1 : Math.min(1, dt * 11)); mv = true; } else cur[k] = to[k]; }
    if (c.moving || c.busy) c.ticks.forEach(f => f(dt, now / 1000));
    if (mv || dirty || c.moving || c.busy) {
      if (mv || geoD) occN = true; if (geoD || c.busy || (c.moving && !c.flat)) rn.shadowMap.needsUpdate = true; dirty = geoD = false; place(); root.updateMatrixWorld(); rn.render(scene, cam);
      const occ = occN && !mv && now - occT > 400; if (occ) { occT = now; occN = false; }
      c.parts.forEach((p, i) => { const s = label(marks[i], p.at, p.g); if (occ) marks[i].classList.toggle('far', hidden(s)); });
      c.texts.forEach(t => { const s = label(t.e, t.at, t.parent, ' translate(-50%,-50%)'); t.y = (1 - w.y) / 2 * view.clientHeight; t.x = (w.x + 1) / 2 * view.clientWidth; t.e.classList.toggle('far', !!(c.fade && c.fade(s, cam))); });
      if (c.spread) { /* překrývající se popisky se posunou nad sebe */ const done = []; c.texts.filter(t => !t.e.hidden).sort((p, q) => q.y - p.y).forEach(t => { t.w = t.w || t.e.offsetWidth; t.h = t.h || t.e.offsetHeight; let y = t.y, k = 0, o; while (k++ < 20 && (o = done.find(d => Math.abs(d.x - t.x) < (d.w + t.w) / 2 + 3 && Math.abs(d.y - y) < (d.h + t.h) / 2 + 2))) y = o.y - (o.h + t.h) / 2 - 2.5; done.push({ x: t.x, y, w: t.w, h: t.h }); t.e.style.transform = `translate(${t.x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`; }); }
      if (occN && c.parts.length && !occW) occW = setTimeout(() => { occW = 0; if (!dead) look(); }, 450);
    }
    if (mv || dirty || c.moving || c.busy) next(); else if (low < 1) { clearTimeout(sharpT); sharpT = setTimeout(() => { if (dead || raf) return; ratio(1); rn.render(scene, cam); }, 220); } // v klidu zase plná ostrost
  }
  const next = () => { rafT = performance.now(); raf = requestAnimationFrame(draw); };
  const ratio = k => { rn.setPixelRatio(Math.max(1, Math.min(devicePixelRatio || 1, 2) * k)); };
  function wake() { if (!built || dead) return; if (raf && performance.now() - rafT > 700) { cancelAnimationFrame(raf); raf = 0; } if (!raf) { last = performance.now(); if (low < 1) ratio(low); next(); } }
  const size = () => { const W = view.clientWidth, H = view.clientHeight; if (!W || !H) return; rn.setSize(W, H, false); cam.aspect = W / H; to.r = dist(zoom); if (!turned) cur.r = to.r; c.dirty(); };
  const ro = new ResizeObserver(size), io = new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; if (seen) look(); }); ro.observe(view); io.observe(view);
  const vis = () => { if (!document.hidden) c.dirty(); }; document.addEventListener('visibilitychange', vis);
  function close() {
    if (dead) return; dead = true; live.delete(me); cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); removeEventListener('keydown', esc, true); document.removeEventListener('visibilitychange', vis); document.body.classList.remove('t3lock');
    scene.traverse(o => { if (o.geometry) o.geometry.dispose(); }); Object.values(c.M).forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); scene.environment.dispose(); rn.dispose(); rn.forceContextLoss();
    if (box.isConnected) { host.innerHTML = ''; host.append(h('button', { class: 't3 t3p', type: 'button', html: `<b>${d.t} ve 3D</b><span>Scéna se zavřela, aby nezatěžovala zařízení.</span><i>Otevřít znovu</i>`, onclick: () => T3.open(host, d) })); }
  }
  const me = { close, cv }; built = true; live.add(me); size(); Object.assign(cur, to); place(); c.dirty();
  window.__t3 = c; // pro ladění v konzoli
}
/* scény odstraněné ze stránky (změna kapitoly, přepnutí na 2D) uvolní paměť */
new MutationObserver(() => live.forEach(x => { if (!x.cv.isConnected) x.close(); })).observe(document.getElementById('main'), { childList: true, subtree: true });
