/* Dvojí výklad: u každého oddílu přepínač Základ / Do hloubky.
   Texty jsou v souborech v1–v8: VY.add('kapitola', { oddil: [základ, do hloubky] }).
   Zápis: prázdný řádek dělí odstavce, řádky s „- “ tvoří seznam, *hvězdičky* tučné písmo. */
'use strict';
const VY = (() => {
  const T2 = {}, LV = ['zaklad', 'hloubka'], NM = ['Základ', 'Do hloubky'];
  const get = () => Math.max(0, LV.indexOf(store.get('vyklad', 'zaklad')));
  const html = s => s.trim().split(/\n\s*\n/).map(b => { const L = b.trim().split('\n').map(x => x.trim()), f = x => x.replace(/\*([^*\n]+)\*/g, '<b>$1</b>'), out = []; let ul = null;
    L.forEach(l => { if (l.startsWith('- ')) { if (!ul) out.push(ul = []); ul.push(f(l.slice(2))); } else { ul = null; out.push(f(l)); } });
    return out.map(o => Array.isArray(o) ? `<ul>${o.map(x => `<li>${x}</li>`).join('')}</ul>` : `<p>${o}</p>`).join(''); }).join('');
  const prose = k => !/^Navazuje/.test(k.textContent) && (/^(P|UL|OL)$/.test(k.tagName) && !k.className && !k.querySelector('button,svg,input,select,canvas,audio'));
  const set = (i, btn) => { store.set('vyklad', LV[i]); const y = btn.getBoundingClientRect().top; document.querySelectorAll('.vy').forEach(v => v.draw(i)); scrollBy(0, btn.getBoundingClientRect().top - y); };
  function block(t) {
    const bt = NM.map((n, i) => h('button', { type: 'button', onclick: () => set(i, bt[i]) }, n));
    const el = h('div', { class: 'vy' }, h('div', { class: 'vysw', role: 'group', 'aria-label': 'Úroveň výkladu' }, ...bt)), bd = t.map(x => h('div', { class: 'vyb', html: html(x) }));
    bd.forEach(x => el.append(x));
    el.draw = i => bt.forEach((b, j) => { b.classList.toggle('on', i === j); b.setAttribute('aria-pressed', String(i === j)); bd[j].hidden = i !== j; });
    el.draw(get()); return el;
  }
  /* starou prózu oddílu nahradí přepínačem; noty, tabulky, rámečky a cvičení zůstanou */
  function apply(root, ch) {
    const X = T2[ch]; if (!X) return;
    root.querySelectorAll('section.sec').forEach(s => {
      const t = X[s.id]; if (!t || s.querySelector(':scope > .vy')) return;
      s.querySelectorAll(':scope > .dhtext').forEach(d => { [...d.children].forEach(k => { if (!k.classList.contains('tblw')) k.remove(); }); if (!d.children.length) d.remove(); });
      [...s.children].forEach(k => { if (prose(k)) k.remove(); });
      const kids = [...s.children]; kids.forEach((k, i) => { if (k.tagName === 'H3' && (!kids[i + 1] || kids[i + 1].tagName === 'H3')) k.remove(); });
      s.querySelector(':scope > h2').after(block(t));
    });
  }
  const init = () => Chapters.forEach(c => { if (!T2[c.id]) return; const r = c.render; c.render = b => { const o = r.call(c, b); apply(b, c.id); return o; }; });
  return { add: (ch, o) => { T2[ch] = Object.assign(T2[ch] || {}, o); }, init, T2, html };
})();
