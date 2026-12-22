/* Díl VIII – materiály 2D nákresů: kov, dřevo, blána… mají světlo, stín a kresbu. Vzory jsou v jednom skrytém SVG;
   po každém překreslení se tvarům podle poměru stran doplní data-g: h = ležatý, v = stojatý, d = plocha, c = kruh. */
'use strict';
const SIMMAL = (() => {
  const G = (id, st, ex) => `<linearGradient id="${id}" ${ex}>${st.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;
  const DIR = { h: 'x1="0" y1="0" x2="0" y2="1"', v: 'x1="0" y1="0" x2="1" y2="0"', d: 'x1="0" y1="0" x2="1" y2="1"' };
  /* světlo: lesklý válec, matný válec, plocha */
  const LIGHT = { gl: [[0, '#000', .16], [.1, '#fff', .1], [.24, '#fff', .72], [.38, '#fff', .12], [.62, '#000', .06], [.88, '#000', .34], [1, '#000', .2]], mt: [[0, '#000', .08], [.25, '#fff', .34], [.55, '#fff', 0], [1, '#000', .28]], fl: [[0, '#fff', .3], [.45, '#fff', .04], [1, '#000', .2]] };
  const MAT = { metal: ['gl', '--metal'], metal2: ['gl', '--metal2'], pist: ['gl', '--metal'], case: ['gl', '--case'], black: ['mt', '--black', 1], wood: ['mt', '--wood', 0, 1], dark: ['mt', '--wood2', 0, 1], keybone: ['mt', '--bone'], reed: ['mt', '--reed', 0, 1], skin: ['fl', '--skin'], felt: ['mt', '--felt'], mag: ['gl', '--mag'], varn: ['fl', '--varn', 0, 1], spru: ['fl', '--spru', 0, 1], copp: ['gl', '--copp'], 'hl-s': ['fl', '--hls'], 'hl-m': ['fl', '--hlm'], 'hl-t': ['fl', '--hlt'], 'hl-b': ['fl', '--hlb'] };
  /* léta dřeva: čáry podél delší strany v poměrných souřadnicích */
  let s = 5; const R = () => (s = s * 16807 % 2147483647) / 2147483647;
  const grain = d => { let o = ''; for (let i = 0; i < 26; i++) { const p = (i + R()) / 26, w = .004 + R() * .011, a = (.08 + R() * .2).toFixed(2), b = R() * .012; o += d === 'v' ? `<path d="M${p} 0Q${p + b} .5 ${p} 1L${p + w} 1Q${p + w + b} .5 ${p + w} 0Z" fill-opacity="${a}"/>` : `<path d="M0 ${p}Q.5 ${p + b} 1 ${p}L1 ${p + w}Q.5 ${p + w + b} 0 ${p + w}Z" fill-opacity="${a}"/>`; } return `<g fill="#5a2c0c">${o}</g>`; };
  let defs = '', css = '';
  Object.entries(LIGHT).forEach(([k, st]) => Object.entries(DIR).forEach(([d, ex]) => { defs += G(`sl-${k}-${d}`, st, ex); }));
  defs += '<radialGradient id="sl-c" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".4" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></radialGradient><radialGradient id="sm-hole" cx=".5" cy=".62" r=".6"><stop offset="0" stop-color="#3a3028"/><stop offset="1" stop-color="#0d0a08"/></radialGradient>';
  Object.entries(MAT).forEach(([m, [l, col, , wood]]) => ['h', 'v', 'd', 'c'].forEach(d => {
    const id = `sm-${m}-${d}`, L = d === 'c' ? 'sl-c' : `sl-${l}-${d}`;
    defs += `<pattern id="${id}" width="1" height="1" patternContentUnits="objectBoundingBox"><rect width="1" height="1" style="fill:var(${col})"/>${wood && d !== 'c' ? grain(d === 'v' ? 'v' : 'h') : ''}<rect width="1" height="1" fill="url(#${L})"/></pattern>`;
    css += `.sim .${m === 'dark' ? 'wood.dark' : m}[data-g="${d}"]:not(.on):not(.lung){fill:url(#${id})}`;
  }));
  css += '.sim circle.hole,.sim ellipse.hole{fill:url(#sm-hole)}';
  const box = document.createElement('div'); box.innerHTML = `<svg class="sim" aria-hidden="true" style="position:absolute;width:0;height:0;margin:0"><defs>${defs}</defs><path fill="none"/></svg><style>${css}</style>`; const ruler = box.querySelector('svg > path'); document.body.prepend(...box.childNodes);
  const Q = Object.keys(MAT).filter(m => m !== 'dark').map(m => '.' + m).join(','), mem = new Map();
  const dir = e => {
    const t = e.tagName; if (t === 'circle') return 'c';
    const k = t === 'rect' ? e.getAttribute('width') + '|' + e.getAttribute('height') : t === 'ellipse' ? e.getAttribute('rx') + '|' + e.getAttribute('ry') : e.getAttribute('d'); let v = mem.get(k); if (v) return v;
    let b; if (t === 'path') { ruler.setAttribute('d', k); b = ruler.getBBox(); } else { const f = t === 'rect' ? 1 : 2, [x, y] = k.split('|'); b = { width: f * x, height: f * y }; } // měří se bokem, nákres ještě nemusí být vidět
    v = b.width > 1.5 * b.height ? 'h' : b.height > 1.5 * b.width ? 'v' : t === 'ellipse' ? 'c' : 'd'; if (mem.size > 6000) mem.clear(); mem.set(k, v); return v;
  };
  const paint = body => body.querySelectorAll(Q).forEach(e => { if (!e.dataset.g) e.dataset.g = e.dataset.coil ? 'd' : dir(e); });
  const at0 = SIMW.attach; SIMW.attach = (st, body) => { const f = at0(st, body); return () => { f(); paint(body); }; };
  return { paint };
})();
