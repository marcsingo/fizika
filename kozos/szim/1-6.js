/* 6. fejezet, munka és energia. Zöld = helyzeti, arany = mozgási energia, vörös = hő. */
{
SZIM['1/mechanika/6/peldafeladat/5'] = {
  leiras: 'Nyújtott rugó, alatta az erő–megnyúlás grafikon', grafLeiras: 'Az erő a megnyúlás függvényében, alatta a végzett munka területe', arany: .2, minMag: 130, egyenlo: false, grafMag: 290,
  params: [{ id: 'k', nev: 'Rugóállandó', jel: 'k', egys: 'N/m', min: 20, max: 200, step: 5, def: 80, szin: 'ink' }, { id: 'a', nev: 'Első nyújtás', jel: 'x<sub>1</sub>', egys: 'cm', min: 0, max: 6, step: .5, tiz: 1, def: 4 }, { id: 'b', nev: 'További nyújtás', jel: 'Δx', egys: 'cm', min: 0, max: 4, step: .5, tiz: 1, def: 3, szin: 'voros' }],
  hatar: () => ({ x0: -10, x1: 12.5, y0: -1, y1: 1, sima: true }),
  rajz(g, p) { const x = p.a + p.b; fal(g, -9, .9, -9, -.9); g.rugo(-9, 0, x, 0, { n: 16, w: 26 }); g.vonal([[0, -.7], [0, .7]], 'halk', { sr: [4, 4], v: 1.4 }); g.cimke(0, -.82, 'nyugalmi hossz', { ig: 'center', sz: 'halk', m: 14 }); g.pont(x, 0, 'ink', 6); g.nyil(x, 0, 14 + p.k * x / 100 * 3, 0, 'ink', 'F'); },
  grafHatar: p => ({ x0: 0, x1: 10.5, y0: 0, y1: Math.max(2, p.k * .1) }),
  graf(g, p) { const F = x => p.k * x / 100, b = p.a + p.b; g.racs('x (cm)', 'F (N)'); g.folt([[0, 0], [p.a, F(p.a)], [p.a, 0]], 'kek', .3); g.folt([[p.a, 0], [p.a, F(p.a)], [b, F(b)], [b, 0]], 'voros', .35); g.gorbe(F, 0, 10.2, 'ink'); if (p.a > 1) g.cimke(p.a * .68, F(p.a) * .25, 'W₁', { ig: 'center', sz: 'kek' }); if (p.b > .8) g.cimke(p.a + p.b / 2, F(p.a + p.b / 2) * .45, 'W₂', { ig: 'center', sz: 'voros' }); g.pont(b, F(b), 'ink', 6); },
  adatok: p => { const W = x => p.k * (x / 100) ** 2 / 2 * 1000; return [['az első nyújtás munkája, <i>W</i><sub>1</sub>', sz(W(p.a), 0) + ' mJ', 'kek'], ['a további nyújtásé, <i>W</i><sub>2</sub>', sz(W(p.a + p.b) - W(p.a), 0) + ' mJ', 'voros'], ['együtt', sz(W(p.a + p.b), 0) + ' mJ'], ['erő a végén', sz(p.k * (p.a + p.b) / 100, 1) + ' N']]; },
  keplet: '<i>F</i> = <i>kx</i><br>a munka a grafikon alatti terület:<br><i>W</i> = ½<i>kx</i>²',
  feladatok: [['Miért nem lehet a munkát egyszerűen az F · x szorzattal számolni?', 'Mert az erő közben nő. A terület háromszög, ezért csak fele a végső erő és az út szorzatának.'], ['Nyújtsd a rugót 4 cm-ig, majd még 3 cm-rel. Miért kell a kisebb nyújtáshoz több munka?', '64 mJ, majd 132 mJ. A második szakaszban végig nagyobb erő kell.'], ['Kétszer akkora megnyúláshoz hányszoros munka tartozik összesen?', 'Négyszeres.']]
};

/** Hullámvasút: húzható pontokból álló pálya, súrlódás nélkül. */
const H0 = [20, 4, 13, 7, 12]; const HX = [0, 12, 24, 38, 50];
SZIM['1/mechanika/6/peldafeladat/8'] = {
  leiras: 'Húzható pontokkal alakítható hullámvasút, rajta gördülő kocsi', grafLeiras: 'A helyzeti, a mozgási és az összes energia oszlopa', arany: .5, elo: true, ujraindit: ['v'], alap: 'A példa adatai', grafMag: 150,
  params: [{ id: 'v', nev: 'Sebesség az A pontban', jel: 'v<sub>A</sub>', egys: 'm/s', min: 0, max: 12, step: .5, tiz: 1, def: 3 }, { id: 'm', nev: 'A kocsi tömege', jel: 'm', egys: 'kg', min: 200, max: 1000, step: 50, def: 500, szin: 'ink' }],
  alapra: p => { p.H = [...H0]; },
  indul(p) { p.H ??= [...H0]; p.x = 0; p.ir = 1; p.pal = simaPalya(HX.map((x, i) => [x, p.H[i]])); p.E = p.v ** 2 / 2 + G * p.H[0]; },
  allj: p => p.x >= 50 || p.x < 0 || p.v === 0 && p.H[1] >= p.H[0] && p.x < .01,
  lep(p, dt) { for (let i = 0; i < 30; i++) { const f = p.pal, v2 = 2 * (p.E - G * f.f(p.x)), d = f.d(p.x); if (v2 <= 1e-3 && d * p.ir > 0) p.ir *= -1; p.x += p.ir * Math.sqrt(Math.max(v2, .02)) / Math.hypot(1, d) * dt / 30; if (p.x < 0) { p.x = -1e-6; break; } } },
  hatar: () => ({ x0: -2, x1: 53, y0: 0, y1: 25 }),
  huz: p => HX.map((x, i) => ({ x, y: p.H[i], be: (a, b) => { p.H[i] = hat(Math.round(b * 2) / 2, .5, 24); p.valt = 1; } })),
  valtozott: api => { if (api.p.valt) { api.p.valt = 0; const ment = api.fut(); api.elejere(); if (!ment) api.ujra(); } },
  rajz(g, p) {
    g.racs('x (m)', 'magasság (m)'); const f = p.pal, pt = Array.from({ length: 201 }, (_, i) => [i / 4, f.f(i / 4)]); g.folt([[0, 0], ...pt, [50, 0]], 'fold', .8); g.vonal(pt, 'ink', { v: 3 }); const e = Math.min(24.6, p.E / G); g.vonal([[0, e], [g.h.x1, e]], 'arany', { sr: [8, 5], v: 1.5 }); g.cimke(g.h.x1, e, 'energiaszint', { ig: 'right', dy: 11, sz: 'arany', m: 14 });
    HX.forEach((x, i) => { g.pont(x, p.H[i], 'kek', 7, { ures: true }); g.cimke(x, p.H[i], 'ABCDE'[i] === 'C' ? 'D' : 'ABCDE'[i] === 'D' ? 'C' : 'ABCDE'[i], { ig: 'center', dy: -20, dolt: true }); });
    const x = hat(p.x, 0, 50), a = Math.atan(f.d(x) * g.sy / g.sx); g.doboz(x - 12 / g.sx * Math.sin(a), f.f(x) + 12 / g.sy * Math.cos(a), 34, 17, a / RAD, 'voros');
  },
  graf(g, p) { const x = hat(p.x, 0, 50), e = p.m / 1000; g.savok([['helyzeti energia', e * G * p.pal.f(x), 'zold'], ['mozgási energia', Math.max(0, e * (p.E - G * p.pal.f(x))), 'arany'], ['összesen', e * p.E, 'ink']], e * Math.max(p.E, 1), 'kJ', { n: 0 }); },
  adatok: p => { const x = hat(p.x, 0, 50); const v = h => { const q = 2 * (p.E - G * h); return q >= 0 ? sz(Math.sqrt(q), 1) + ' m/s' : 'nem jut fel'; }; return [['pillanatnyi magasság', sz(p.pal.f(x), 1) + ' m', 'zold'], ['pillanatnyi sebesség', v(p.pal.f(x)), 'arany'], ['sebesség a <i>C</i> pontban', v(p.H[3])]]; },
  uzenet: () => '<p>Húzd a karikákat fel vagy le, és alakítsd át a pályát.</p>',
  keplet: '<i>mgh</i><sub>A</sub> + ½<i>mv</i><sub>A</sub>² = <i>mgh</i><sub>C</sub> + ½<i>mv</i><sub>C</sub>²<br><i>v</i><sub>C</sub> = √(<i>v</i><sub>A</sub>² + 2<i>g</i>(<i>h</i><sub>A</sub> − <i>h</i><sub>C</sub>))',
  feladatok: [['A példa pályáján mekkora sebességgel ér a kocsi a 7 m magas C pontba? Számít-e a közbeeső domb?', '√(3² + 2 · 10 · 13) ≈ 16,4 m/s. A közbeeső út alakja nem számít, csak a magasságkülönbség.'], ['Húzd a C pontot 21 m fölé. Mi történik?', 'A kocsi az energiaszint magasságában (20,45 m) megáll, és visszafordul.'], ['Változtasd a tömeget. Mi változik, és mi nem?', 'Az energiák arányosan nőnek, a sebességek nem változnak.']]
};

const csigak = p => ({ F0: p.G / p.n, F: p.G / p.n / (p.e / 100) });
SZIM['1/mechanika/6/peldafeladat/18'] = {
  leiras: 'Csigasor, amely több kötélágon tartja a terhet', grafLeiras: 'A befektetett és a hasznos munka oszlopa', arany: .72, kezd: .6, grafMag: 120,
  params: [{ id: 'n', nev: 'A terhet tartó kötélágak száma', jel: 'n', egys: '', min: 1, max: 6, step: 1, def: 3 }, { id: 'G', nev: 'A teher súlya', jel: 'F<sub>t</sub>', egys: 'N', min: 50, max: 500, step: 10, def: 100, szin: 'voros' }, { id: 'e', nev: 'Hatásfok', jel: 'η', egys: '%', min: 40, max: 100, step: .1, tiz: 1, def: 83.3, szin: 'arany' }],
  ido: () => 3, hatar: () => ({ x0: -1.6, x1: 2.6, y0: -.35, y1: 3.2, sima: true }),
  rajz(g, p, t) {
    const s = .8 * t / 3, y = .75 + s, d = csigak(p), n = p.n, db = Math.ceil(n / 2), w = .17; fal(g, 1.2, 3.1, -1.2, 3.1); g.teg(g.h.x0, 0, g.h.x1, g.h.y0, 'fold');
    const fx = i => (i - (n - 1) / 2) * w * 1.6; g.teg(fx(0) - .14, 2.72, fx(n - 1) + .3, 2.86, 'ko'); g.vonal([[0, 2.86], [0, 3.1]], 'ink', { v: 4 }); g.teg(fx(0) - .14, y - .14, fx(n - 1) + .14, y, 'ko');
    for (let i = 0; i < n; i++) g.vonal([[fx(i), y], [fx(i), 2.72]], 'ink', { v: 1.8 });
    for (let i = 0; i < Math.max(1, n - 1); i++) { const x = (fx(i) + fx(Math.min(n - 1, i + 1))) / 2; if (n > 1) g.kor(x, i % 2 === n % 2 ? 2.72 : y, w * .8, 'ink', { toltes: 'lap', v: 2 }); }
    const X = fx(n - 1) + 1.05, ko = 2.05 - Math.min(1.75, s * n * .35); g.kor((fx(n - 1) + X) / 2 + .1, 2.72, .2, 'ink', { toltes: 'lap' }); g.vonal([[fx(n - 1), 2.72], [(fx(n - 1) + X) / 2, 2.92], [X, 2.72], [X, ko]], 'ink', { v: 1.8 }); g.nyil(X, ko, 0, -(18 + 46 * d.F / p.G), 'kek', 'F');
    g.vonal([[0, y - .14], [0, y - .24]], 'ink', { v: 3 }); g.doboz(0, y - .24 - 24 / g.sy, 70, 48, 0, 'voros'); g.cimke(0, y - .24 - 24 / g.sy, p.G + ' N', { ig: 'center', sz: 'bg' });
    g.meret(-1.25, 0, -1.25, Math.max(.001, y - .24 - 48 / g.sy), '', 'halk');
  },
  graf(g, p, t) { const s = .8 * t / 3, d = csigak(p), W = d.F * s * p.n; g.savok([['befektetett munka', W, 'kek'], ['hasznos munka', p.G * s, 'voros'], ['veszteség', W - p.G * s, 'arany']], d.F * .8 * p.n, 'J', { n: 0 }); },
  adatok: (p, t) => { const d = csigak(p), s = .8 * t / 3; return [['húzóerő, <i>F</i>', sz(d.F, 1) + ' N', 'kek'], ['a teher emelkedése', sz(s) + ' m', 'voros'], ['a kötél behúzott hossza', sz(s * p.n) + ' m', 'kek'], ['ideális erőátviteli tényező', p.n], ['tényleges erőátviteli tényező', sz(p.G / d.F)]]; },
  keplet: 'ideális erőátvitel: <i>n</i> kötélág<br>tényleges erőátvitel: <i>F</i><sub>t</sub> / <i>F</i><br><i>η</i> = hasznos munka / befektetett munka',
  feladatok: [['Három kötélágnál 1 m emeléshez mennyi kötelet kell behúzni?', '3 m-t. Harmadakkora erő kellene (veszteség nélkül), de háromszor akkora úton.'], ['Állítsd a hatásfokot 100%-ra. Nyerünk-e munkát a csigasorral?', 'Nem. A befektetett és a hasznos munka ekkor éppen egyenlő.'], ['Miért csökken a valódi csigasor hatásfoka sok csiga esetén?', 'Mert minden csiga súrlódik, és a mozgó csigákat is fel kell emelni.']]
};

const ERO = { a: [s => 2 + 3 * Math.sin(s * .6) + s * .3, 'Hullámzó'], b: [s => 1.2 * s, 'Rugó'], c: [s => 9 / (1 + s * .7), 'Csökkenő'], d: [s => 5 - s, 'Előjelet vált'] };
SZIM['1/mechanika/6/elmelet/1'] = {
  leiras: 'Változó erő grafikonja, alatta téglalapokkal közelített terület', arany: .6, egyenlo: false,
  valaszt: [{ id: 'f', nev: 'Az erő változása', def: 'a', opciok: Object.entries(ERO).map(([k, v]) => [k, v[1]]) }],
  params: [{ id: 'n', nev: 'A téglalapok száma', jel: 'n', egys: '', min: 2, max: 80, step: 1, def: 6 }, { id: 's', nev: 'A teljes elmozdulás', jel: 's', egys: 'm', min: 2, max: 8, step: .5, tiz: 1, def: 8, szin: 'ink' }], alap: false,
  hatar: () => ({ x0: 0, x1: 8.4, y0: -4, y1: 10.5 }),
  rajz(g, p) { const f = ERO[p.f][0], d = p.s / p.n; g.racs('s (m)', 'F (N)'); for (let i = 0; i < p.n; i++) { const F = f((i + .5) * d), c = F < 0 ? 'voros' : 'kek'; g.teg(i * d, 0, (i + 1) * d, F, c, .28); if (p.n < 45) g.keret(i * d, 0, (i + 1) * d, F, c, { v: 1 }); } g.vonal([[0, 0], [g.h.x1, 0]], 'ink', { v: 1.3 }); g.gorbe(f, 0, 8.3, 'ink'); },
  adatok: p => { const f = ERO[p.f][0], ossz = n => { let W = 0; for (let i = 0; i < n; i++) W += f((i + .5) * p.s / n) * p.s / n; return W; }, a = ossz(p.n), b = ossz(4000); return [['a téglalapok összege', sz(a, 3) + ' J', 'kek'], ['a pontos munka', sz(b, 3) + ' J'], ['eltérés', sz(a - b, 3) + ' J']]; },
  keplet: 'kis szakaszon: Δ<i>W</i> ≈ <i>F</i> · Δ<i>s</i><br>a teljes munka: ezek összege, vagyis a görbe alatti előjeles terület',
  feladatok: [['Hogyan változik az eltérés, ha egyre több téglalapot használsz?', 'Gyorsan csökken, mert a rövid szakaszokon az erő alig változik.'], ['Miért pontos a rugónál már két téglalap is?', 'Mert az erő lineárisan nő, és a szakasz közepén vett érték éppen az átlag.'], ['Mit jelent a tengely alatti, vörös terület?', 'Ott az erő az elmozdulással ellentétes irányú, a munkája negatív.']]
};
}
