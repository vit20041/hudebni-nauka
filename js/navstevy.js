/* Návštěvnost: anonymní počítání zobrazených stránek přes GoatCounter (bez cookies) a stránka #/navstevy.
   KOD = jméno účtu, tedy část adresy před „.goatcounter.com“. Dokud je prázdný, nic se neměří a odkaz se neukazuje. */
'use strict';
const Navstevy = (() => {
  const KOD = 'hudebni-nauka';
  const HOST = 'vit20041.github.io'; // měří se jen ostrý web, ne localhost
  const web = () => `https://${KOD}.goatcounter.com`;
  const cur = () => location.hash.replace(/^#\/?/, '').split('/')[0];
  // stejný klíč používá i skript GoatCounteru, takže funguje také #toggle-goatcounter
  const skipped = () => { try { return localStorage.getItem('skipgc') === 't'; } catch { return false; } };
  const setSkip = on => { try { if (on) localStorage.setItem('skipgc', 't'); else localStorage.removeItem('skipgc'); } catch { } };

  /* Posílá se jen kapitola a její název, u první stránky i web, odkud návštěvník přišel (bez zbytku adresy).
     Část za kapitolou se vynechává: u Testů v ní bývá obsah sdíleného testu. */
  function page() {
    const id = cur(), h1 = document.querySelector('#main h1');
    const known = Chapters.some(c => c.id === id) || ['lab', 'pokrok', 'nastaveni', 'sluch', 'testy', 'pripominky'].includes(id);
    return { p: known ? '/' + id : '/', t: known ? (h1 ? h1.textContent : id) : 'Úvodní stránka' };
  }
  function from() {
    try { const u = new URL(document.referrer); return u.host === location.host ? '' : u.origin; } catch { return ''; }
  }
  let last = null;
  function count() {
    if (!KOD || location.hostname !== HOST || window.parent !== window || navigator.webdriver || skipped() || cur() === 'navstevy') return;
    if (document.visibilityState !== 'visible') { document.addEventListener('visibilitychange', count, { once: true }); return; }
    const d = page();
    if (d.p === last) return; // posun uvnitř kapitoly není nová stránka
    const q = new URLSearchParams({ p: d.p, t: d.t, s: screen.width, rnd: Math.random().toString(36).slice(2, 7) });
    if (last === null && from()) q.set('r', from());
    last = d.p;
    const url = `${web()}/count?${q}`;
    try { if (navigator.sendBeacon && navigator.sendBeacon(url)) return; } catch { }
    new Image().src = url;
  }

  function render(main) {
    const art = h('article', { class: 'chap' });
    art.append(h('header', { class: 'chead' }, h('div', { class: 'kick' }, 'Pro správce'), h('h1', {}, 'Statistika návštěv')));
    const body = h('div', { class: 'cbody' });
    body.append(
      Sec('prehled', 'Přehled', KOD
        ? h('div', {}, P_('Návštěvy po dnech, nejčtenější kapitoly, odkud lidé přicházejí, země a zařízení. Přehled je na GoatCounteru a vidí ho jen správce po přihlášení.'),
          h('a', { class: 'btn primary', href: web(), target: '_blank', rel: 'noopener noreferrer', style: 'display:inline-block;text-decoration:none' }, 'Otevřít statistiku ↗'))
        : P_('Měření zatím není zapnuté.')),
      Sec('vlastni', 'Vlastní návštěvy', P_('Aby se vám do čísel nepletly vaše návštěvy, zaškrtněte to v každém prohlížeči a zařízení, odkud web otevíráte.'),
        h('label', { class: 'chk' }, h('input', { type: 'checkbox', checked: skipped(), onchange: e => setSkip(e.target.checked) }), 'Nepočítat návštěvy z tohoto prohlížeče')),
      Sec('co', 'Co se měří', P_('Která kapitola se otevřela, z jakého webu návštěvník přišel, jaký má prohlížeč, systém a šířku obrazovky a přibližné místo odhadnuté z IP adresy. Samotná IP adresa se neukládá. Neměří se odpovědi ve cvičeních, testy, pokrok ani zvuk z mikrofonu a do prohlížeče se kvůli měření neukládají cookies.')));
    art.append(body);
    main.append(art);
  }
  const link = () => KOD ? h('p', { class: 'mut navst' }, 'Návštěvy se počítají anonymně a bez cookies. ', h('a', { href: '#/navstevy' }, 'Statistika návštěv')) : null;
  function init() { addEventListener('hashchange', count); count(); }
  return { init, render, link };
})();
