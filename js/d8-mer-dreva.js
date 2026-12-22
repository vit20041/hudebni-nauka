/* Díl VIII – dřevěné dechové v měřítku: skutečné polohy otvorů, všechny klapky, vysoké tóny.
   Otvory: [tón, který zazní z prvního otevřeného, kdy je zavřený, průměr mm, popis].
   Pravidlo: '4|5|6' zavírá kterýkoli z nich, '!Es' je zavřený pružinou a otvírá ho klapka, funkce dostane test stisknutí. */
'use strict';
(() => {
  const { reg, REG, txt, r1, nm, note, snd } = SIM, { bore, tab, pipe, wsOf, duo, sound, cir, rec, poly, lin, refl, r2, RAD, wout } = MER;
  const seq = s => s.split(' ').filter(Boolean), HZ = m => 440 * 2 ** ((m - 69) / 12);
  const shut = (rule, on) => typeof rule === 'function' ? !!rule(on) : rule[0] === '!' ? !rule.slice(1).split('|').some(on) : rule.split('|').some(on);
  const gen = (T, m0 = 0) => Object.fromEntries(Object.entries(T).map(([m, v]) => { const [k, n] = Array.isArray(v) ? v : [v, 1]; return [+m + m0, { k: seq(k), n }]; }));
  const oct = (F, a, b, up, n, add = []) => { for (let m = a; m <= b; m++) F[m + up] = { k: [...add, ...F[m].k], n }; };
  const D = {};
  /* kolečka hmatu: řada hlavních prstů a pod ní klapky */
  const mains = (xs, y = 26) => xs.map(([id, x]) => [id, '', x, y, 'o']), L3 = [['1', 170], ['2', 208], ['3', 246]], R3 = [['4', 330], ['5', 368], ['6', 406]];
  const K = (id, l, x, y = 78) => [id, l, x, y, 'k'];

  /* ---------- flétna: Böhmova stupnice, 662,4 mm = dvojnásobek délky pro c² po opravě na a¹ 440 Hz ---------- */
  const flL = m => 662.4 * 2 ** (-(m - 60) / 12) - 51.5, flS = x => x * 435 / 440 - .7;
  const FL = gen({ 60: 'P 1 2 3 4 5 6 C', 61: 'P 1 2 3 4 5 6 Cis', 62: 'P 1 2 3 4 5 6', 63: 'P 1 2 3 4 5 6 Es', 64: 'P 1 2 3 4 5 Es', 65: 'P 1 2 3 4 Es', 66: 'P 1 2 3 6 Es', 67: 'P 1 2 3 Es', 68: 'P 1 2 3 Gis Es', 69: 'P 1 2 Es', 70: 'P 1 4 Es', 71: 'P 1 Es', 72: '1 Es', 73: 'Es', 74: ['P 2 3 4 5 6', 2], 75: ['P 2 3 4 5 6 Es', 2] });
  oct(FL, 64, 73, 12, 2);
  Object.assign(FL, gen({ 86: ['P 2 3 Es', 0], 87: ['P 1 2 3 Gis 4 5 6 Es', 0], 88: ['P 1 2 4 5 Es', 0], 89: ['P 1 3 4 Es', 0], 90: ['P 1 3 6 Es', 0], 91: ['1 2 3 Es', 0], 92: ['2 3 Gis Es', 0], 93: ['P 2 4 Es', 0], 94: ['P 4 tD', 0], 95: ['P 1 3 tDis', 0], 96: ['1 2 3 Gis 4', 0] }));
  D.fletna = { t: 'flétna', ch: 'ni-hranove', smp: 'flute', tr: 0, w: 'open', f: FL, U: .88, keys: [K('P', 'palec', 132), ...mains(L3), K('Gis', 'gis', 262), K('tD', 'tr. d', 300), K('tDis', 'tr. dis', 340), ...mains(R3), K('Es', 'es', 440), K('Cis', 'cis', 480), K('C', 'c', 516)],
    L: 615, r: d => d < 0 ? 8.5 : 8.5 + Math.min(1, d / 115), wall: .4, from: 17,
    holes: [[75, '!tDis', 7.6, 'trylek dis', flS(216.3)], [74, '!tD', 7.6, 'trylek d', flS(233.4)], [73, '1', 6.6, 'malý otvor cis', flS(253.5)], [72, 'P', 13.2, 'palec (zezadu)'], [71, '2|4', 13.2, ''], [70, '2', 13.2, ''], [69, '3', 13.2, ''], [68, '!Gis', 13.2, 'gis'], [67, '4|5|6', 13.2, ''], [66, '4', 13.2, ''], [65, '5', 13.2, ''], [64, '6', 13.2, ''], [63, '!Es', 13.2, 'es'], [62, 'Cis|C', 13.2, ''], [61, 'C', 13.2, '']], pos: flL,
    body: (U, o) => rec(U, -42, -10.2, 168, 20.4, 'metal2', 2) + rec(U, 124, -11, 12, 22, 'metal2', 1) + rec(U, 134, -10, 345, 20, 'metal2', 1) + rec(U, 476, -11, 12, 22, 'metal2', 1) + rec(U, 486, -10, 130, 20, 'metal2', 1) + rec(U, -44, -10.6, 8, 21.2, 'metal2', 3) + (o ? '' : '') + `<ellipse class="metal2 n" cx="${17 * U}" cy="0" rx="${15 * U}" ry="${9 * U}"/><ellipse class="hole n" cx="${17 * U}" cy="0" rx="${6 * U}" ry="${5 * U}"/>` + rec(U, -2.5, -8.5, 5, 17, 'wood', 1), views: [['hlavice', [-50, 190]], ['levá ruka', [185, 170]], ['pravá ruka a nožka', [355, 270]]],
    parts: [[17, -2, 'náustková destička', 'Hráč o ni opírá ret a fouká přes otvor na jeho protější hranu.'], [0, 8, 'zátka', 'Leží 17 mm od středu ústního otvoru.'], [70, 0, 'hlavice', 'Vrtání se v ní k zátce zužuje z 19 na 17 mm.'], [130, 0, 'spoj hlavice', 'Vysouváním hlavice se nástroj ladí.'], [214, 0, 'trylkové klapky', 'Malé otvory pro trylky, pomáhají i nejvyšším tónům.'], [250, 0, 'malý otvor cis', 'Je menší, protože slouží i jako přefukovací.'], [440, 0, 'klapky pravé ruky', 'Otvory mají asi 13 mm, prsty by je nezakryly, proto je kryjí klapky.'], [560, 0, 'nožka', 'Klapky pro pravý malíček; tady nožka do c.']],
    nt: 'Polohy otvorů vycházejí z Böhmovy stupnice (přepočtené z a¹ 435 na 440 Hz), malé otvory a průměry z měření D. C. Millera. Vrtání 19 mm. Třetí oktáva má vidlicové hmaty; vlna v ní proto nakreslená není.' };

  /* ---------- zobcová flétna sopránová ---------- */
  const ZB = gen({ 60: 'P 1 2 3 4 5 6 7', 61: 'P 1 2 3 4 5 6 7½', 62: 'P 1 2 3 4 5 6', 63: 'P 1 2 3 4 5 6½', 64: 'P 1 2 3 4 5', 65: ['P 1 2 3 4 6 7', 1], 66: 'P 1 2 3 5 6', 67: 'P 1 2 3', 68: 'P 1 2 4 5', 69: 'P 1 2', 70: 'P 1 3 4', 71: 'P 1', 72: 'P 2', 73: '1 2', 74: '2', 75: ['2 3 4 5 6', 0], 76: ['P½ 1 2 3 4 5', 2], 77: ['P½ 1 2 3 4 6', 2], 78: ['P½ 1 2 3 5', 2], 79: ['P½ 1 2 3', 2], 80: ['P½ 1 2 4', 0], 81: ['P½ 1 2', 2], 82: ['P½ 1 2 5 6', 0], 83: ['P½ 1 2 4 5', 0], 84: ['P½ 1 4 5', 0], 86: ['P½ 1 3 4 6', 0] });
  D.zobcova = { t: 'sopránová zobcová flétna (zní o oktávu výš)', ch: 'ni-hranove', smp: 'recorder', tr: 12, w: 'open', f: ZB, U: 1.75, x0: -38, keys: [K('P', 'palec', 132), ...mains(L3), ...mains([['4', 316], ['5', 354], ['6', 392], ['7', 440]])],
    L: 268, r: tab([[0, 6.2], [90, 6], [268, 4.6]]), wall: 5, from: 0, holes: [[74, 'P', 5.2, 'palec (zezadu)'], [72, '1', 4.8, ''], [71, '2', 5, ''], [69, '3', 5.2, ''], [67, '4', 5, ''], [65, '5', 5.2, ''], [64, '6', 5, 'dvojitý otvor'], [62, '7', 4, 'dvojitý otvor']], pos: m => 345000 / (2 * HZ(m + 12)) - 61, warp: p => p,
    body: (U) => poly(U, refl([[-58, 6], [-52, 11], [-20, 14], [0, 15], [30, 13.5], [52, 13], [53, 15.5], [66, 15.5], [68, 13], [140, 11.5], [192, 10.5], [194, 14], [206, 14], [212, 11], [250, 10], [262, 12], [268, 12]], 0), 'wood') + poly(U, [[-58, -2], [-4, -1.5], [-4, 1.5], [-58, 2]], 'case') + poly(U, [[-4, -6], [3, -6], [3, 6], [-4, 6]], 'hole') + poly(U, [[3, -6], [18, -8], [18, 8], [3, 6]], 'wood'), views: [['hlavice', [-62, 130]], ['levá ruka', [60, 110]], ['pravá ruka a nožka', [140, 140]]],
    parts: [[-45, 0, 'zobec a kanálek', 'Kanálek usměrní vzduch na hranu.'], [0, 0, 'okénko', 'Tady proud vzduchu naráží na hranu.'], [14, 0, 'labium (hrana)', 'O ni se proud střídavě láme dovnitř a ven.'], [60, 0, 'spoj hlavice', 'Povytažením se nástroj ladí.'], [105, 0, 'otvory levé ruky', 'Palec kryje otvor zezadu; napůl odkrytý pomáhá přefouknout.'], [200, 0, 'nožka', 'Vrtání se k dolnímu konci zužuje.']],
    nt: 'Barokní prstoklad. Polohy otvorů jsou dopočítané z výšky tónů a délky asi 33 cm, skutečné se u výrobců liší. Horní tóny a gis mají mezi nástroji různé varianty; německý prstoklad má jiné f.' };

  /* ---------- klarinet in B ---------- */
  const KL = gen({ 52: 'P 1 2 3 4 5 6 E', 53: 'P 1 2 3 4 5 6 F', 54: 'P 1 2 3 4 5 6 Fis', 55: 'P 1 2 3 4 5 6', 56: 'P 1 2 3 4 5 6 As', 57: 'P 1 2 3 4 5', 58: 'P 1 2 3 4', 59: 'P 1 2 3 5', 60: 'P 1 2 3', 61: 'P 1 2 3 Cis', 62: 'P 1 2', 63: 'P 1 2 sEs', 64: 'P 1', 65: 'P', 66: '1', 67: '', 68: 'Gis', 69: 'A', 70: 'A R' });
  oct(KL, 52, 65, 19, 3, ['R']);
  Object.assign(KL, gen({ 85: ['R P 2 3 4 5', 0], 86: ['R P 2 3 4 As', 0], 87: ['R P 2 3 4 H As', 0], 88: ['R P 2 3 As', 0], 89: ['R P 2 3 Cis As', 0], 90: ['R P 2 As', 0], 91: ['R P 2 4 5 As', 0] }));
  D.klarinet = { t: 'klarinet in B (zapsané tóny)', ch: 'ni-jednoplatkove', smp: 'clarinet', tr: -2, w: 'cu', f: KL, U: .9, keys: [K('R', 'rejstřík', 60), K('P', 'palec', 104), K('A', 'a', 148), K('Gis', 'gis', 184), ...mains(L3), K('Cis', 'cis', 246), K('sEs', 'boční es', 286), K('sFis', 'boční fis', 336, 112), K('tr', 'trylek', 286, 112), ...mains(R3), K('H', 'h/fis', 350), K('As', 'as', 396), K('E', 'e', 430), K('F', 'f', 462), K('Fis', 'fis', 496), K('lE', 'l. e', 430, 112), K('lF', 'l. f', 462, 112), K('lFis', 'l. fis', 496, 112)],
    L: 660, r: tab([[0, 5], [30, 7.6], [90, 7.4], [480, 7.3], [540, 8], [570, 11], [600, 14], [640, 22], [660, 30]]), wall: 0, from: 0, rEnd: 587,
    holes: [[0, '!R', 3, 'rejstříkový otvor', 152], [69, '!A', 5, 'a', 166], [68, '!Gis', 6, 'gis', 188], [67, '1|P', 8, '', 212], [66, 'P', 7, 'palec (zezadu)', 224], [65, '1', 7, ''], [64, '2', 7.5, ''], [63, '!sEs', 8, 'boční es'], [62, '3', 7.5, ''], [61, '!Cis', 6, 'cis'], [60, '4|5|6', 8, ''], [59, '4', 8, ''], [58, '5', 8.5, ''], [57, '6', 9, ''], [56, '!As', 9, 'as'], [55, 'Fis|F|E', 11, ''], [54, 'F|E', 11.5, ''], [53, 'E', 12, '']], pos: m => 345000 / (4 * HZ(m - 2)) - 15 - Math.max(0, (m - 60) * 1.2),
    body: U => poly(U, refl([[0, 2], [26, 8], [60, 12], [75, 12]], 0), 'black') + rec(U, 8, 1, 60, 7, 'reed', 2) + rec(U, 46, -12, 22, 24, 'metal2', 2) + rec(U, 75, -16, 64, 32, 'black', 4) + rec(U, 139, -14, 196, 28, 'black', 2) + rec(U, 335, -15, 223, 30, 'black', 2) + poly(U, refl([[556, 17], [575, 17], [600, 20], [630, 27], [650, 37], [660, 39]], 0), 'black') + [75, 136, 139, 334, 337, 553, 560].map(x => rec(U, x - 2, -17, 4, 34, 'metal2', 1)).join(''), views: [['hubička a soudek', [-5, 150]], ['levá ruka', [138, 200]], ['pravá ruka', [330, 235]], ['ozvučník', [520, 145]]],
    parts: [[30, 4, 'hubička s plátkem', 'Plátek kmitá proti hraně hubičky.'], [57, -6, 'ligatura', 'Objímka, která drží plátek.'], [107, 0, 'soudek', 'Asi 65 mm; povytažením se nástroj ladí.'], [152, -10, 'rejstříkový otvor', 'Úzká trubička. Otevřením se tón přefoukne do duodecimy.'], [275, 0, 'horní díl', 'Levá ruka.'], [430, 0, 'dolní díl', 'Pravá ruka a klapky pro oba malíčky.'], [625, 0, 'ozvučník', 'Uplatní se hlavně u nejhlubších tónů, u ostatních zvuk vychází otvory.']],
    nt: 'Böhmův systém. Vrtání 14,6 až 14,9 mm a délka asi 66 cm jsou doložené, polohy otvorů jsou dopočítané z výšky tónů a jejich průměry odhadnuté. Hmaty nejvyššího rejstříku (cis³ až g³) podle The Woodwind Fingering Guide. Klapky levého malíčku (l. e, l. f, l. fis) zavírají tytéž otvory jako pravé.' };

  /* ---------- hoboj ---------- */
  const OB = gen({ 58: '1 2 3 4 5 6 B', 59: '1 2 3 4 5 6 H', 60: '1 2 3 4 5 6 C', 61: '1 2 3 4 5 6 Cis', 62: '1 2 3 4 5 6', 63: '1 2 3 4 5 6 Es', 64: '1 2 3 4 5', 65: '1 2 3 4 5 F', 66: '1 2 3 4', 67: '1 2 3', 68: '1 2 3 Gis', 69: '1 2', 70: '1 2 4', 71: '1', 72: '1 4', 73: ['1½ 2 3 4 5 6 Cis', 2], 74: ['1½ 2 3 4 5 6', 2], 75: ['1½ 2 3 4 5 6 Es', 2] });
  oct(OB, 64, 68, 12, 2, ['I']); oct(OB, 69, 72, 12, 2, ['II']);
  Object.assign(OB, gen({ 85: ['2 3 4 C', 0], 86: ['1½ 2 3 C', 0], 87: ['1½ 2 3 B 5 6', 0], 88: ['I 1½ 2 3 Gis Es 5 6', 0], 89: ['I 1½ 2 Gis Es 5 6', 0] }));
  D.hoboj = { t: 'hoboj', ch: 'ni-dvouplatkove', smp: 'oboe', tr: 0, w: 'cone', f: OB, U: .92, keys: [K('I', '1. okt.', 92), K('II', '2. okt.', 136), ...mains(L3), K('Gis', 'gis', 208), K('H', 'h', 246), K('B', 'b', 280), ...mains(R3), K('F', 'f', 330), K('Es', 'es', 396), K('Cis', 'cis', 434), K('C', 'c', 470)],
    L: 650, r: tab([[0, 2], [5, 1.4], [68, 2.1], [110, 2.4], [600, 8.2], [640, 14], [650, 18]]), wall: 0, from: 0,
    holes: [[0, '!I', 1, '1. oktáva', 172], [0, '!II', 1, '2. oktáva', 148], [72, on => !(on('4') && !on('2')), 4, 'c (ozvučný)'], [71, '2', 5, ''], [70, on => !(on('4') && on('2') && !on('3')), 4, 'b'], [69, '3', 5, ''], [68, '!Gis', 6, 'gis'], [67, '4', 6, ''], [66, '5', 6.5, ''], [65, '!F', 6.5, 'f'], [64, '6', 7, ''], [63, '!Es', 8, 'es'], [62, 'C|Cis|H|B', 9, ''], [61, '!Cis', 9, 'cis'], [60, 'H|B', 10, ''], [59, 'B', 10, '']], pos: m => 345000 / (2 * HZ(m)) - 90 - 12,
    body: U => poly(U, refl([[0, 3.5], [28, 3.2], [40, 2.6]], 0), 'reed') + rec(U, 38, -2.8, 34, 5.6, 'metal2', 1) + poly(U, refl([[70, 13], [80, 10], [100, 8.5], [310, 11], [314, 13], [326, 13], [328, 11], [540, 13], [544, 15], [556, 15], [560, 13], [590, 14], [625, 24], [640, 24], [650, 20]], 0), 'black') + [70, 318, 548, 648].map(x => rec(U, x - 1, -15 - (x > 600 ? 5 : 0), 3, 30 + (x > 600 ? 10 : 0), 'metal2', 1)).join(''), views: [['strojek', [-4, 110]], ['levá ruka', [130, 200]], ['pravá ruka', [320, 215]], ['ozvučník', [500, 158]]],
    parts: [[14, 0, 'strojek', 'Dva plátky z třtiny. Hráči si je často vyrábějí sami.'], [56, 0, 'trubička strojku', 'Kovová trubička s korkem, zasouvá se do horního dílu.'], [160, -6, 'oktávové otvory', 'Drobné otvory, které pomáhají přefouknout.'], [225, 0, 'horní díl', 'Kuželovité vrtání se zvolna rozšiřuje; nahoře má jen kolem 4 mm.'], [430, 0, 'dolní díl', 'Pravá ruka.'], [620, 0, 'ozvučník', 'U anglického rohu má hruškovitý tvar a strojek sedí na ohnutém esu.']],
    nt: 'Konzervatorní systém. Délka asi 65 cm a vrtání od 4,1 mm jsou doložené, polohy otvorů jsou dopočítané z výšky tónů a průměry odhadnuté. Hmaty od cis³ podle The Woodwind Fingering Guide; hráči znají řadu dalších. U cis², d² a es² má levý ukazovák poloviční krytí.' };

  /* ---------- altsaxofon (stočená trubice) ---------- */
  const SX = gen({ 58: '1 2 3 4 5 6 C B', 59: '1 2 3 4 5 6 C H', 60: '1 2 3 4 5 6 C', 61: '1 2 3 4 5 6 C Cis', 62: '1 2 3 4 5 6', 63: '1 2 3 4 5 6 Es', 64: '1 2 3 4 5', 65: '1 2 3 4', 66: '1 2 3 5', 67: '1 2 3', 68: '1 2 3 Gis', 69: '1 2', 70: '1 2 bB', 71: '1', 72: '2', 73: '' });
  oct(SX, 62, 73, 12, 2, ['8']);
  Object.assign(SX, gen({ 86: ['8 pD', 2], 87: ['8 pD pEs', 2], 88: ['8 pD pEs bE', 2], 89: ['8 pD pEs pF bE', 2], 90: ['8 pD pEs pF bE vFis', 2] }));
  const SXB = bore(.72, [-150, 22, -8], [['l', 70], ['a', 400, -12], ['l', 20], ['a', 62, 110], ['l', 4], ['l', 480], ['a', 46, -180], ['l', 110], ['a', 180, 32], ['l', 12]]);
  const sxR = d => { const b = (d + 150) * .0279, q = SXB.L - d; return d < 70 ? 5.5 + d * .012 : q < 150 ? b + (61.5 - b) * (1 - q / 150) ** 2.6 : b; };
  D.sax = { t: 'altsaxofon (zapsané tóny, hmaty jsou u všech saxofonů stejné)', ch: 'ni-jednoplatkove', smp: 'alto_sax', tr: -9, w: 'cone', f: SX, bore: SXB, r: sxR, U: .72, kx: 268, ky: 60, W: 590, H: 520, X0: -130, Y0: -50, keys: [K('8', 'oktáva', 34, 10), ...mains([['1', 90], ['2', 132], ['3', 174]], 10).map(k => k), K('pD', 'dlaň d', 34, 70), K('pEs', 'dlaň es', 92, 70), K('pF', 'dlaň f', 150, 70), K('bis', 'bis', 208, 70), K('Gis', 'gis', 34, 122), K('Cis', 'cis', 78, 122), K('H', 'h', 122, 122), K('B', 'b', 166, 122), ...mains([['4', 90], ['5', 132], ['6', 174]], 200), K('bE', 'boční e', 34, 252), K('bC', 'boční c', 92, 252), K('bB', 'boční b', 150, 252), K('bFis', 'boč. fis', 208, 252), K('vFis', 'vys. fis', 34, 304), K('Es', 'es', 92, 304), K('C', 'c', 150, 304)],
    holes: [[0, '!8', 3, 'oktávový otvor', 150], [90, '!vFis', 9, 'vysoké fis', 262, -1], [89, '!pF', 12, 'dlaň f', 252], [88, '!bE', 13, 'boční e', 276, -1], [87, '!pEs', 14, 'dlaň es', 272], [86, '!pD', 15, 'dlaň d', 294], [73, '1|2', 10, '', 330], [72, '1', 17, '', 358], [71, '2|bis', 14, 'bis', 386], [70, '!bB', 18, 'boční b', 420, -1], [69, '3', 21, ''], [68, '!Gis', 22, 'gis'], [67, '4|5|6', 24, ''], [66, '4', 25, ''], [65, '5', 27, ''], [64, '6', 28, ''], [63, '!Es', 30, 'es'], [62, 'C', 32, ''], [61, '!Cis', 33, 'cis'], [60, 'H|B', 36, ''], [59, 'B', 38, '']], pos: m => 345000 / (2 * HZ(m - 9)) - 205,
    views: [['hubička a eso', [-122, -34, 214, 84]], ['levá ruka', [34, 0, 130, 200]], ['pravá ruka', [34, 190, 130, 190]], ['koleno a ozvučník', [40, 200, 180, 240]]],
    parts: [[-90, 14, 'hubička', 'S jedním plátkem, podobná klarinetové, ale s jiným vrtáním.'], [0, -6, 'eso', 'Kovový nástavec s korkem, na kterém se ladí posunutím hubičky. Je na něm horní oktávový otvor.'], [82, 150, 'korpus', 'Kuželová trubice; otvory krytá klapkami se směrem dolů zvětšují.'], [114, 410, 'koleno', 'Spojuje korpus s ozvučníkem.'], [172, 270, 'ozvučník', 'Průměr asi 12 cm; nejvíc se uplatní u nejhlubších tónů.'], [62, 30, 'klapky levé dlaně', 'Otvory pro nejvyšší tóny d³ až f³ jsou až nahoře pod esem.']],
    nt: 'Délka po ose asi 105 cm a ozvučník 12 cm odpovídají měření nástroje Selmer Series II (Acoustics 7/2025), rozšiřování kuželu měření UNSW pro saxofony. Polohy otvorů jsou dopočítané z výšky tónů, průměry a umístění horních klapek odhadnuté. Část klapek leží ve skutečnosti na boku nebo vzadu; tady jsou všechny v jedné rovině.' };


  /* ---------- kreslení ---------- */
  function model(k) {
    const I = D[k], U = I.U, x0 = I.bore ? 0 : 0, b = I.bore || bore(U, [0, 0, 0], [['l', I.L]]);
    const holes = I.holes.map(([m, rule, d, l, p, side]) => ({ m, rule, d, l, side: side || 1, p: p != null ? p : I.pos(m) }));
    const end = I.rEnd || b.L;
    return { I, U, b, holes, end };
  }
  function base(M) { const { I, U, b } = M; if (!I.bore) return `<g>${I.body(U)}</g>`;
    const L = b.L; return `<path class="black n" d="${b.out(d => sxR(d) + 4 + Math.min(4, d * .1), 0, 74)}"/>` + `<path class="reed n" d="${b.out(d => 2.2, 2, 60)}" transform="translate(0 6)"/>` + pipe(b, sxR, 70, L, { w: 1.2, st: 4 }) + `<path class="metal2 n" d="${b.out(d => sxR(d) + 3, 238, 246)}${b.out(d => sxR(d) + 3, 728, 734)}${b.out(d => sxR(d) + 3, 868, 874)}"/>`; }
  function draw(M, m, det, cx) {
    const { I, U, b, holes, end } = M, x = cx || I.f[m], on = id => x.k.includes(id), half = id => x.k.includes(id + '½'); let o = base(M);
    const st = holes.map(q => ({ ...q, c: shut(q.rule, on), hf: typeof q.rule === 'string' && half(q.rule.replace('!', '')) }));
    const open = st.filter(q => !q.c && q.m && !q.hf).sort((p, q) => p.p - q.p)[0], e = open ? open.p : end;
    let w = '';
    if (x.n) { const s0 = I.from || 0, pb = I.bore ? b : bore(U, [s0, 0, 0], [['l', e - s0]]), L = e - s0, Rf = I.bore ? I.r : d => I.r(d + s0), Z = b.at(e); w = snd(pb.d(0, I.bore ? undefined : undefined, 3), { w: I.w, n: x.n, flow: I.w !== 'cone', h: 7 * U, ws: wsOf(pb, Rf, 60), u: I.bore ? e / b.L : 1, R: 34, s: 300 / L * (I.w === 'cu' ? .5 : 1), em: open ? [[U * Z[0] + (I.bore ? U * (I.r(e) + 4) * (open.side > 0 ? 1 : -1) : 0), U * Z[1] - (I.bore ? 0 : 18), I.bore ? (open.side > 0 ? 0 : 180) : -90, 5]] : [[U * Z[0], U * Z[1], Z[2], U * I.r(b.L)]] }); }
    o += w;
    st.forEach(q => {
      let [X, Y, A] = b.at(Math.min(q.p, b.L)); if (I.bore) { const R = I.r(q.p) * .55 * q.side; X += -R * Math.sin(A * RAD) * -1; Y += R * Math.cos(A * RAD) * -1; }
      const rr = Math.max(q.d / 2 + (I.bore ? 2 : k2(I)), 2.4), key = I.bore || q.rule[0] === '!' || q.d > 9 || I === D.fletna;
      const dk = typeof q.rule === "string" ? q.rule.replace("!", "").split("|")[0] : ""; if (dk) o += `<g data-k="${dk}">`; if (key) o += cir(U, X, Y, rr, q.c ? 'key on' : 'key') + (q.c ? '' : cir(U, X, Y, q.d / 2, 'hole'));
      else o += cir(U, X, Y, q.d / 2 + 1, 'metal2') + cir(U, X, Y, q.d / 2, q.c ? 'key on' : 'hole') + (q.hf ? `<path class="keyh" d="M${r2(U * X)} ${r2(U * (Y - q.d / 2))}A${r2(U * q.d / 2)} ${r2(U * q.d / 2)} 0 0 0 ${r2(U * X)} ${r2(U * (Y + q.d / 2))}Z"/>` : ''); if (dk) o += "</g>";
      if (det && q.m) o += `<text class="sm" x="${r2(U * X + (I.bore ? U * (I.r(q.p) + 8) * q.side * 1 : 0))}" y="${r2(U * Y + (I.bore ? 3 : U * 26))}" text-anchor="${I.bore ? (q.side > 0 ? 'start' : 'end') : 'middle'}">${T.name(NI.sp(q.m)).replace(/\s/g, '')}</text>`;
    });
    if (open) { const [X, Y] = b.at(open.p); if (!I.bore) o += `<path class="arrow" d="M${r2(U * X)} ${r2(-U * 30)}V${r2(-U * 16)}"/>`; }
    // prsty
    if (!det) { const g = I.keys.map(([id, l, kx, ky, d]) => { const r = d === 'o' ? 14 : 10, c = on(id) ? 'on' : half(id) ? 'half' : ''; return `<g data-k="${id}"><circle class="key ${c}" cx="${kx}" cy="${ky}" r="${r}"/>` + (half(id) ? `<path class="keyh" d="M${kx} ${ky - r}A${r} ${r} 0 0 0 ${kx} ${ky + r}Z"/>` : '') + (d === 'o' ? txt(kx, ky + 5, id, 'middle', 'sm') : txt(kx, ky + 23, l, "middle", "sm")) + "</g>"; }).join(''); o += `<g transform="translate(${I.bore ? `${I.kx - 60} ${I.ky}` : `0 70`})">${I.bore ? txt(34, -28, 'levá ruka', 'start', 'sm') + txt(34, 172, 'pravá ruka', 'start', 'sm') : ''}${g}</g>`; }
    return o;
  }
  const k2 = I => I === D.fletna ? 1.6 : 1.4;
  Object.keys(D).forEach(k => {
    const M = model(k), I = M.I, U = I.U, X0 = I.bore ? I.X0 : (k === 'fletna' ? -50 : k === 'zobcova' ? -110 : -10), W = I.bore ? I.W : Math.max(620, M.b.L * U - X0 + 40);
    const views = I.bore ? I.views : I.views.map(([n, [a, w]]) => [n, [U * a, -U * (k === 'zobcova' ? 30 : 46), U * w, U * (k === 'zobcova' ? 64 : 92)]]);
    const parts = I.parts.map(([x, y, n, d]) => I.bore ? [x, y, n, d] : [U * x, U * y, n, d]);
    const s = reg('hmat-' + k, { title: 'Hmaty: ' + I.t, ch: I.ch, U, W, H: I.bore ? I.H : k === 'klarinet' ? 290 : 256, X0, Y0: I.bore ? I.Y0 : -58, v0: 1, parts, views, pic: null, model: M,
      wid() {
        const st = duo(s), ms = Object.keys(I.f).map(Number).sort((a, b) => a - b); let i = Math.max(0, ms.indexOf(67)); const out = wout(), sw = h("div", { class: "qstaff" }); let own = null; const sd = sound(I.smp, () => own ? (own.t == null ? null : own.t + I.tr) : ms[i] + I.tr);
        const sel = h('select', { 'aria-label': 'Tón', onchange: e => { i = ms.indexOf(+e.target.value); own = null; upd(); } }, ...ms.map(m => h('option', { value: m }, T.name(NI.sp(m)))));
        const tap = id => { const base = own ? own.k : I.f[ms[i]].k.map(z => z.replace("½", "")), k = base.includes(id) ? base.filter(z => z !== id) : [...base, id], S = [...new Set(k)].sort().join(" "), cur = own ? own.n || 1 : I.f[ms[i]].n, hit = ms.filter(m => [...new Set(I.f[m].k)].sort().join(" ") === S); if (hit.length) { own = null; i = ms.indexOf(hit.find(m => I.f[m].n === cur) || hit[0]); return upd(); } const on = z => k.includes(z), op = M.holes.filter(q => q.m && !shut(q.rule, on)).sort((p, q) => p.p - q.p)[0]; own = { k, n: 1, t: op ? op.m : null }; upd(); };
        st.on = box => box.querySelectorAll("[data-k]").forEach(g => g.addEventListener("click", () => tap(g.dataset.k)));
        const upd = () => { if (own) { st.set(draw(M, 0, false, own), draw(M, 0, true, own)); sd.ch(); sel.value = ""; sw.innerHTML = ""; out.innerHTML = `Vlastní hmat, v základní tabulce není. ` + (own.t == null ? "Všechny otvory s vlastním tónem jsou zakryté." : `První otevřený otvor odpovídá zapsanému <b>${nm(own.t)}</b>; skutečný tón bude kvůli zakrytým otvorům pod ním spíš o něco níž.`); return; } const m = ms[i], x = I.f[m]; sel.value = m; st.set(draw(M, m, false), draw(M, m, true)); sd.ch(); sw.innerHTML = ''; sw.append(Staff.draw({ staves: [{ clef: 'g' }], items: [{ t: 'sp', w: 2 }, { t: 'n', d: 'w', ps: [NI.sp(m)] }, { t: 'sp', w: 2 }], minWidth: 120, fit: true }));
          out.innerHTML = `Zapsané <b>${nm(m)}</b>${I.tr ? `, zní <b>${nm(m + I.tr)}</b>` : ''}. ${x.n === 1 ? 'Kmitá základní tón: sloupec končí u prvního otevřeného otvoru.' : x.n === 2 ? 'Hmat je přefouknutý do oktávy (2. harmonický).' : x.n === 3 ? 'Hmat je přefouknutý do duodecimy (3. harmonický).' : 'Vysoký tón s vidlicovým hmatem: otevřený otvor uprostřed pomáhá vyššímu harmonickému, délka sloupce se nedá určit jedním otvorem, a proto tu vlna není.'}`; };
        upd();
        return Wid(s.title, h('div', { class: 'wctl' }, h('button', { class: 'btn sm', type: 'button', 'aria-label': 'O tón níž', onclick: () => { own = null; i = Math.max(0, i - 1); upd(); } }, '◀'), sel, h('button', { class: 'btn sm', type: 'button', 'aria-label': 'O tón výš', onclick: () => { own = null; i = Math.min(ms.length - 1, i + 1); upd(); } }, '▶'), ...sd.els), sw, st.el, out, st.legend,
          note(`Klepnutím na kolečko nebo otvor si složíte vlastní hmat. V měřítku. Vyplněné kolečko = zakryto nebo stisknuto, černý střed = otevřený otvor. V detailu je u každého otvoru tón, který zazní, když je první otevřený. ${I.nt}`));
      } });
  });
  /* části: stejný obrázek bez hmatů */
  const CP = { fletna: ['Flétna: části', 67], klarinet: ['Klarinet: části', 67], hoboj: ['Hoboj: části', 67], sax: ['Saxofon: části a cesta vzduchu', 62] };
  Object.entries(CP).forEach(([k, [title, m]]) => {
    const H0 = REG['hmat-' + k], M = H0.model, I = M.I; const bare = () => draw({ ...M }, m, true).replace(/<text[^>]*>[^<]*<\/text>/g, '').replace(/<path class="air snd"[^>]*>/g, '').replace(/<path class="arrow"[^>]*>/g, '');
    const s = reg('cast-' + k, { title, ch: I.ch, U: H0.U, W: I.bore ? 330 : H0.W, H: I.bore ? H0.H : 116, X0: H0.X0, Y0: I.bore ? H0.Y0 : -58, parts: H0.parts, views: H0.views, pic: bare,
      wid() { const st = duo(s); if (!I.bore) { st.set(bare()); return Wid(title, st.el, st.legend); } let n = 1; const up = () => { const keep = I.f[58].n; I.f[58].n = n; const p = draw(M, 58, true).replace(/<text[^>]*>[^<]*<\/text>/g, ''); I.f[58].n = keep; st.set(p); }; up(); return Wid(title, SIM.chipRow([[1, 'základní tón'], [2, 'přefouknutí do oktávy'], [3, '3. harmonický']], () => n, x => { n = x; up(); }), st.el, st.legend); } });
  });
})();
