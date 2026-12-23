/* 13. fejezet, gördülés. */
{
const TEST = [['csúszó test', 0, 'ink'], ['tömör gömb', .4, 'kek'], ['tömör henger', .5, 'zold'], ['karika', 1, 'voros']];
SZIM['1/mechanika/13/peldafeladat/2'] = {
  leiras: 'Gömb, henger, karika és súrlódásmentesen csúszó test versenye a lejtőn', arany: .56, kezd: .6, seb: .5, alap: 'Alaphelyzet',
  params: [{ id: 'f', nev: 'Hajlásszög', jel: 'α', egys: '°', min: 5, max: 40, step: 1, def: 20, szin: 'ink' }, { id: 'd', nev: 'A pálya hossza', jel: 'd', egys: 'm', min: 1, max: 4, step: .5, tiz: 1, def: 3, szin: 'ink' }],
  ido: p => Math.sqrt(2 * p.d * 2 / (G * Math.sin(p.f * RAD))), hatar: p => ({ x0: -.35, x1: Math.max(3.4, 4.3 * Math.cos(p.f * RAD)) + .4, y0: -.2, y1: Math.max(1.9, 4.3 * Math.sin(p.f * RAD) + .55), sima: true, lent: true }),
  rajz(g, p, t) { const a = p.f * RAD, c = Math.cos(a), s = Math.sin(a), L = 4.3, H = L * s; g.vonal([[g.h.x0, 0], [g.h.x1, 0]], 'ink'); g.folt([[0, 0], [0, H], [L * c, 0]], 'fold'); g.iv(L * c, 0, 180, 180 - p.f, 50, p.f + '°'); const cel = [(.15 + p.d) * c, H - (.15 + p.d) * s]; g.vonal([cel, [cel[0] + .55 * s, cel[1] + .55 * c]], 'arany', { v: 4 }); const r = 12 / g.sx; TEST.forEach(([n, k, sn]) => { const u = Math.min(p.d, G * s / (1 + k) * t * t / 2), q = .15 + u, x = q * c + r * s, y = H - q * s + r * c; if (!k) g.doboz(x, y, 22, 22, -p.f, sn, { a: .85 }); else { g.kor(x, y, r, sn, k === 1 ? { v: 4 } : { v: 2, toltes: sn, a: .9 }); const f = -u / r * .9; g.vonal([[x, y], [x + r * Math.cos(f), y + r * Math.sin(f)]], k === 1 ? sn : 'bg', { v: 2.5 }); } }); TEST.forEach(([n, k, sn], i) => g.ir(g.W - 14, 18 + i * 21, n, { ig: 'right', sz: sn })); },
  adatok: p => { const s = Math.sin(p.f * RAD); return TEST.map(([n, k, sn]) => [`${n}: végsebesség`, sz(Math.sqrt(2 * G * s * p.d / (1 + k))) + ' m/s', sn]).concat([['a gömb gyorsulása', sz(G * s / 1.4) + ' m/s²', 'kek'], ['a gömbhöz szükséges tapadás', sz(2 / 7 * Math.tan(p.f * RAD))]]); },
  keplet: '<i>mgh</i> = ½<i>mv</i>² + ½<i>Θω</i>², &ensp;<i>v</i> = <i>Rω</i><br><i>Θ</i> = <i>k</i> · <i>mR</i>²<br><i>v</i> = √(2<i>gd</i> sin <i>α</i>/(1 + <i>k</i>))<br>gömb: <i>k</i> = 2/5, henger: 1/2, karika: 1',
  feladatok: [['Mi a sorrend a célban? Függ-e a testek tömegétől vagy sugarától?', 'Csúszó test, gömb, henger, karika. Csak a tömeg elrendeződése számít, a tömeg és a sugár nem.'], ['Miért lassabb a karika a gömbnél?', 'Mert a teljes tömege a peremen van, ezért a helyzeti energiából több jut a forgásra.'], ['A gömb mozgási energiájának hányad része forgási energia?', '2/7 része, a többi 5/7 a haladásé.']],
  otthon: '<h2>Csináld meg otthon</h2><p>Gurítsd le ugyanarról a ferde deszkáról egy teli konzervdobozt és egy ragasztószalag-tekercset. Melyik ér le előbb? Cseréld meg a méreteket is.</p>'
};

const jojo = p => { const k = (p.R / p.r) ** 2; return { k, a: G / (1 + k), K: p.m / 1000 * G * k / (1 + k) }; };
SZIM['1/mechanika/13/peldafeladat/5'] = {
  leiras: 'Fonalán legördülő jojó', arany: .75, kezd: .5, alap: 'Alaphelyzet',
  params: [{ id: 'r', nev: 'A tengely sugara', jel: 'r', egys: 'mm', min: 3, max: 25, step: 1, def: 8 }, { id: 'R', nev: 'Inerciasugár', jel: 'r<sub>i</sub>', egys: 'mm', min: 10, max: 35, step: 1, def: 20, szin: 'ink' }, { id: 'm', nev: 'Tömeg', jel: 'm', egys: 'g', min: 30, max: 200, step: 5, def: 60, szin: 'voros' }],
  ido: p => Math.sqrt(2 * .75 / jojo(p).a), hatar: () => ({ x0: -.5, x1: .5, y0: -1.05, y1: .06, sima: true }),
  rajz(g, p, t) { const d = jojo(p), s = d.a * t * t / 2, y = -.12 - s, r = p.r / 1000 * 1.6, R = .075; fal(g, .15, .05, -.15, .05); g.vonal([[-r, .05], [-r, y]], 'ink', { v: 1.6 }); g.kor(0, y, R, 'ink', { toltes: 'arany', v: 2 }); const f = s / (p.r / 1000); for (let i = 0; i < 3; i++) { const a = f + i * 2.094; g.vonal([[0, y], [R * Math.cos(a), y + R * Math.sin(a)]], 'bg', { v: 3 }); } g.kor(0, y, r, 'ink', { toltes: 'ko', v: 1.5 }); const k = 62 / (p.m / 1000 * G); g.nyil(0, y, 0, -62, 'voros', 'mg'); g.nyil(-r, y, 0, d.K * k, 'zold', 'K'); },
  adatok: (p, t) => { const d = jojo(p); return [['gyorsulás, <i>a</i>', sz(d.a) + ' m/s²'], ['fonálerő, <i>K</i>', sz(d.K, 3) + ' N', 'zold'], ['súly, <i>mg</i>', sz(p.m / 1000 * G, 3) + ' N', 'voros'], ['a mozgási energiából forgási', sz(100 * d.k / (1 + d.k), 0) + '%'], ['pillanatnyi sebesség', sz(d.a * t) + ' m/s']]; },
  keplet: `haladás: ${f_('mg')} − <i>K</i> = <i>ma</i><br>forgás: <i>Kr</i> = <i>mr<sub>i</sub></i>²<i>β</i>, &ensp;<i>a</i> = <i>rβ</i><br><i>a</i> = <i>g</i>/(1 + <i>r<sub>i</sub></i>²/<i>r</i>²)`,
  feladatok: [['Vékonyítsd a tengelyt. Miért lassul a jojó?', 'Ugyanakkora süllyedéshez gyorsabban kell forognia, ezért az energia nagyobb része jut a forgásra.'], ['Függ-e a gyorsulás a jojó tömegétől?', 'Nem, a tömeg kiesik.'], ['Mekkora lenne a gyorsulás, ha a jojó tömör henger volna, és a palástjáról tekeredne le a fonál?', 'Ekkor rᵢ² = r²/2, így a = g/1,5 ≈ 6,7 m/s².']]
};
}
