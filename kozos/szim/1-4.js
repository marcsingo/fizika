/* 4. fejezet, körmozgás. Kék = érintő irányú, vörös = középpont felé mutató. */
{
SZIM['1/mechanika/4/peldafeladat/2'] = {
  leiras: 'Forgó korong egy megjelölt ponttal, sebesség- és gyorsulásvektorral', arany: .7,
  params: [{ id: 'n', nev: 'Fordulatszám', jel: 'n', egys: '1/perc', min: 10, max: 78, step: .1, tiz: 1, def: 33.3, szin: 'ink' }, { id: 'r', nev: 'Távolság a középponttól', jel: 'r', egys: 'cm', min: 2, max: 15, step: .5, tiz: 1, def: 12 }],
  ido: p => 60 / p.n, ismetel: true, kezd: .1, hatar: () => ({ x0: -19, x1: 19, y0: -18, y1: 18, sima: true }),
  rajz(g, p, t) {
    const w = 2 * Math.PI * p.n / 60, a = w * t, x = p.r * Math.cos(a), y = p.r * Math.sin(a), v = w * p.r, ac = v * w;
    g.kor(0, 0, 16, 'ink', { toltes: 'ko', a: .3 }); for (const q of [5, 8, 11, 14]) g.kor(0, 0, q, 'ko', { v: 1, a: .7 }); g.kor(0, 0, 3.2, 'ko', { toltes: 'arany', v: 0 }); g.pont(0, 0, 'bg', 4);
    g.vonal([[0, 0], [x, y]], 'ink', { sr: [5, 4], v: 1.5 }); g.kor(0, 0, p.r, 'ink', { sr: [3, 5], v: 1.5 });
    g.nyil(x, y, -Math.sin(a) * v * 1.4, Math.cos(a) * v * 1.4, 'kek', 'v'); g.nyil(x, y, -Math.cos(a) * ac * .42, -Math.sin(a) * ac * .42, 'voros', 'a_cp'); g.pont(x, y, 'ink', 7);
  },
  adatok: p => { const w = 2 * Math.PI * p.n / 60, r = p.r / 100; return [['periódusidő, <i>T</i>', sz(60 / p.n) + ' s'], ['szögsebesség, <i>ω</i>', sz(w) + ' 1/s'], ['sebesség, <i>v</i>', sz(w * r, 3) + ' m/s', 'kek'], ['centripetális gyorsulás', sz(w * w * r) + ' m/s²', 'voros']]; },
  keplet: `<i>T</i> = 1/<i>n</i>, &ensp; <i>ω</i> = 2π/<i>T</i><br>${v_('v')} = <i>rω</i><br>${f_('a<sub>cp</sub>')} = <i>v</i>²/<i>r</i> = <i>rω</i>²`,
  feladatok: [['Vidd a pontot feleakkora sugárra. Hogyan változik v és a_cp?', 'Mindkettő a felére csökken, mert a szögsebesség a korong minden pontján ugyanaz.'], ['Kétszerezd meg a fordulatszámot. Hányszoros lesz a gyorsulás?', 'Négyszeres, mert a fordulatszám négyzetével arányos.'], ['A sebesség nagysága állandó. Miért van mégis gyorsulás?', 'Mert a sebesség iránya folyamatosan változik.']]
};

const kanyar = (p, t) => { const v = p.a * t, s = p.a * t * t / 2; return { v, f: s / p.r, ac: v * v / p.r, a: Math.hypot(p.a, v * v / p.r) }; };
SZIM['1/mechanika/4/peldafeladat/3'] = {
  leiras: 'Körpályán gyorsuló autó felülnézetben, a gyorsulás összetevőivel', grafLeiras: 'A gyorsulás összetevői az idő függvényében', arany: .7,
  params: [{ id: 'r', nev: 'A kör sugara', jel: 'r', egys: 'm', min: 10, max: 60, step: 1, def: 20, szin: 'ink' }, { id: 'a', nev: 'Érintő irányú gyorsulás', jel: 'a<sub>t</sub>', egys: 'm/s²', min: .1, max: 2, step: .1, tiz: 1, def: .6 }],
  ido: p => 7.2 / p.a, kezd: 4 / 7.2, hatar: p => ({ x0: -p.r * 1.35, x1: p.r * 1.35, y0: -p.r * 1.3, y1: p.r * 1.3, sima: true }),
  rajz(g, p, t) {
    const d = kanyar(p, t), x = p.r * Math.cos(d.f), y = p.r * Math.sin(d.f), k = 75, e = [-Math.sin(d.f), Math.cos(d.f)], b = [-Math.cos(d.f), -Math.sin(d.f)];
    g.kor(0, 0, p.r, 'ko', { v: 26, a: .35 }); g.kor(0, 0, p.r, 'bg', { v: 2, sr: [12, 10] }); g.pont(0, 0, 'ink', 4); g.vonal([[0, 0], [x, y]], 'halk', { sr: [4, 5], v: 1.3 });
    g.doboz(x, y, 30, 15, d.f / RAD + 90, 'ink');
    g.nyil(x, y, e[0] * p.a * k, e[1] * p.a * k, 'kek', 'a_t'); g.nyil(x, y, b[0] * d.ac * k, b[1] * d.ac * k, 'voros', 'a_cp'); g.nyil(x, y, (e[0] * p.a + b[0] * d.ac) * k, (e[1] * p.a + b[1] * d.ac) * k, 'ink', 'a');
  },
  grafHatar: p => ({ x0: 0, x1: 7.2 / p.a * 1.06, y0: 0, y1: Math.hypot(p.a, 51.84 / p.r) * 1.15 }),
  graf(g, p, t, T) { g.racs('t (s)', 'a (m/s²)'); for (const [f, s] of [[() => p.a, 'kek'], [u => kanyar(p, u).ac, 'voros'], [u => kanyar(p, u).a, 'ink']]) { g.gorbe(f, 0, T, s, { a: .3 }); g.gorbe(f, 0, t, s); g.pont(t, f(t), s, 5); } },
  adatok: (p, t) => { const d = kanyar(p, t); return [['pillanatnyi sebesség', sz(d.v) + ' m/s'], ['érintő irányú gyorsulás', sz(p.a) + ' m/s²', 'kek'], ['centripetális gyorsulás', sz(d.ac) + ' m/s²', 'voros'], ['teljes gyorsulás', sz(d.a) + ' m/s²'], ['szöge a sugárhoz képest', sz(Math.atan2(p.a, d.ac) / RAD, 1) + '°']]; },
  keplet: `${v_('a<sub>t</sub>')}: a sebesség <b>nagyságát</b> változtatja<br>${f_('a<sub>cp</sub>')} = <i>v</i>²/<i>r</i>: a sebesség <b>irányát</b> változtatja<br><i>a</i> = √(${v_('a<sub>t</sub>')}² + ${f_('a<sub>cp</sub>')}²)`,
  feladatok: [['Merre mutat a teljes gyorsulás az indulás pillanatában, és merre később?', 'Induláskor az érintő irányába, mert v = 0. Ahogy nő a sebesség, egyre inkább a középpont felé fordul.'], ['4 m/s sebességnél olvasd le a két összetevőt és az eredőt a példa adataival.', '0,60 m/s², 0,80 m/s² és 1,00 m/s²: éppen egy 3–4–5-ös háromszög.'], ['Mekkora sebességnél egyenlő a két összetevő?', 'Ha v² = r · a_t, a példában v = √12 ≈ 3,46 m/s.']]
};

SZIM['1/mechanika/4/elmelet/1'] = {
  leiras: 'Körpálya két közeli helyzettel és a sebességvektorok különbségével', arany: .62, alap: 'Alaphelyzet',
  params: [{ id: 'd', nev: 'A két helyzet közötti szög', jel: 'Δφ', egys: '°', min: 2, max: 90, step: 1, def: 60, szin: 'ink' }, { id: 'v', nev: 'Sebesség', jel: 'v', egys: 'm/s', min: 2, max: 10, step: .5, tiz: 1, def: 6 }],
  hatar: () => ({ x0: -7, x1: 17, y0: -6.5, y1: 7.5, sima: true }),
  rajz(g, p) {
    const f = p.d * RAD, a1 = Math.PI / 2 + f / 2, a2 = Math.PI / 2 - f / 2, R = 5, k = 15, P = a => [R * Math.cos(a), R * Math.sin(a)], V = a => [Math.sin(a) * p.v, -Math.cos(a) * p.v], v1 = V(a1), v2 = V(a2), dv = [v2[0] - v1[0], v2[1] - v1[1]];
    g.kor(0, 0, R, 'ink', { v: 2 }); g.pont(0, 0, 'ink', 4); g.vonal([P(a1), [0, 0], P(a2)], 'halk', { sr: [4, 4], v: 1.4 }); g.iv(0, 0, a2 / RAD, a1 / RAD, 26, ''); g.cimke(0, 0, 'Δφ', { ig: 'center', dy: -16 });
    g.nyil(...P(a1), v1[0] * k, v1[1] * k, 'kek', 'v₁'); g.nyil(...P(a2), v2[0] * k, v2[1] * k, 'zold', 'v₂'); g.pont(...P(a1)); g.pont(...P(a2));
    const fm = P(Math.PI / 2), L = Math.hypot(...dv) || 1; g.nyil(...fm, dv[0] / L * 46, dv[1] / L * 46, 'voros', 'a');
    const m = 21, o = [9.4, 1]; g.cimke(12, 6.6, 'A két sebesség közös pontból', { ig: 'center', sz: 'halk' }); g.nyil(...o, v1[0] * m, v1[1] * m, 'kek', 'v₁'); g.nyil(...o, v2[0] * m, v2[1] * m, 'zold', 'v₂'); g.nyil(o[0] + v1[0] * m / g.sx, o[1] + v1[1] * m / g.sy, dv[0] * m, dv[1] * m, 'voros', 'Δv');
  },
  adatok: p => { const r = 5, f = p.d * RAD, dt = f * r / p.v, dv = 2 * p.v * Math.sin(f / 2); return [['a kör sugara', '5,0 m'], ['eltelt idő, Δ<i>t</i>', sz(dt, 3) + ' s'], ['|Δ<i>v</i>|', sz(dv) + ' m/s', 'voros'], ['|Δ<i>v</i>| / Δ<i>t</i>', sz(dv / dt, 3) + ' m/s²', 'voros'], ['<i>v</i>² / <i>r</i>', sz(p.v ** 2 / r, 3) + ' m/s²']]; },
  uzenet: p => p.d <= 5 ? '<p>Δ<b>v</b> már szinte pontosan merőleges a sebességre, és a kör középpontja felé mutat.</p>' : '<p>Csökkentsd a szöget, és figyeld, hogyan közeledik |Δ<i>v</i>|/Δ<i>t</i> a <i>v</i>²/<i>r</i> értékhez.</p>',
  keplet: `Δ<b>v</b> = <b>v</b>₂ − <b>v</b>₁<br><b>a</b> = Δ<b>v</b> / Δ<i>t</i>, ha Δ<i>t</i> nagyon kicsi<br>${f_('a<sub>cp</sub>')} = <i>v</i>² / <i>r</i>`,
  feladatok: [['Merre mutat Δv a két helyzet között félúton állva?', 'A kör középpontja felé, bármekkora a szög.'], ['60°-nál mennyivel tér el |Δv|/Δt a v²/r értéktől? És 5°-nál?', '60°-nál 4,5%-kal kisebb, 5°-nál az eltérés már csak kb. 0,03%.'], ['Kétszerezd meg a sebességet. Miért lesz négyszeres a gyorsulás?', 'Mert Δv is kétszer akkora, és feleannyi idő alatt jön létre.']]
};
}
