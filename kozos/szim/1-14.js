/* 14. fejezet, gyorsuló koordináta-rendszerek. */
{
SZIM['1/mechanika/14/peldafeladat/1'] = {
  leiras: 'Gyorsuló vasúti kocsiban függő inga a talajról és a kocsiból nézve', arany: .74, minMag: 330, kezd: .5,
  params: [{ id: 'a', nev: 'A kocsi gyorsulása', jel: 'a', egys: 'm/s²', min: -6, max: 6, step: .5, tiz: 1, def: 3 }], alap: 'Alaphelyzet',
  ido: () => 3, hatar: () => ({ x0: -7, x1: 7, y0: 0, y1: 9.4, sima: true }),
  rajz(g, p, t) {
    const f = Math.atan(p.a / G), k = 50 / G, W = 2.5; const kocsi = (X, Y, bent) => { g.keret(X - W, Y + .45, X + W, Y + 3.2, 'ink', { v: 2.5 }); for (const q of [-1.7, 1.7]) g.kor(X + q, Y + .25, .25, 'ink', { v: 3 }); const x = X - 2 * Math.sin(f) * .95, y = Y + 3.2 - 1.9 * Math.cos(f); g.vonal([[X, Y + 3.2], [X, Y + 1]], 'halk', { sr: [4, 4], v: 1.2 }); g.vonal([[X, Y + 3.2], [x, y]], 'ink'); g.nyil(x, y, 0, -G * k, 'voros', 'mg'); const K = Math.hypot(G, p.a) * k; g.nyil(x, y, Math.sin(f) * K, Math.cos(f) * K, 'zold', 'K'); if (bent && p.a) g.nyil(x, y, -p.a * k, 0, 'arany', 'F_t'); g.pont(x, y, 'ink', 8); };
    const X = p.a * (t * t / 2 - 1.1) * .32; g.vonal([[g.h.x0, 5], [g.h.x1, 5]], 'ink', { v: 2 }); for (let i = -7; i < 8; i += 2) { g.vonal([[i, 5], [i, 5.9]], 'ko', { v: 3 }); g.kor(i, 6.2, .4, 'zold', { toltes: 'zold', v: 0, a: .35 }); } kocsi(hat(X, -4.4, 4.4), 5); if (p.a) g.nyil(hat(X, -4.4, 4.4) + (p.a > 0 ? W : -W), 6.6, p.a * 11, 0, 'kek', 'a');
    g.vonal([[g.h.x0, 0], [g.h.x1, 0]], 'ink', { v: 2 }); for (let i = -14; i < 16; i += 2) { const q = i - (p.a * t * t / 2) % 2 * 1; if (Math.abs(q) < 7) { g.vonal([[q, 0], [q, .9]], 'ko', { v: 3 }); g.kor(q, 1.2, .4, 'zold', { toltes: 'zold', v: 0, a: .35 }); } } kocsi(0, 0, true);
    g.cimke(-6.8, 9.1, 'A talajról nézve', { sz: 'halk' }); g.cimke(-6.8, 4.3, 'A kocsiból nézve', { sz: 'halk' });
  },
  adatok: p => [['az inga szöge a függőlegessel', sz(Math.abs(Math.atan(p.a / G)) / RAD, 1) + '°'], ['kötélerő a súlyhoz képest', sz(Math.hypot(G, p.a) / G, 3) + '-szoros', 'zold'], ['a tehetetlenségi erő a súlyhoz képest', sz(Math.abs(p.a) / G) + '-szoros', 'arany']],
  uzenet: () => '<p><b>A talajról:</b> két erő hat, és eredőjük gyorsítja az ingát. <b>A kocsiból:</b> az inga áll, ezért egy harmadik erőt is fel kell venni, a tehetetlenségi erőt (<i>F<sub>t</sub></i>), amely a kocsi gyorsulásával ellentétes.</p>',
  keplet: 'talajról: <i>K</i> sin <i>θ</i> = <i>ma</i>, &ensp;<i>K</i> cos <i>θ</i> = <i>mg</i><br>kocsiból: <b>K</b> + <i>m</i><b>g</b> + <b>F</b><sub>t</sub> = 0, &ensp;<b>F</b><sub>t</sub> = −<i>m</i><b>a</b><br>mindkettőből: tan <i>θ</i> = <i>a</i>/<i>g</i>',
  feladatok: [['Milyen irányba tér ki az inga, ha a vonat fékez?', 'A menetirányba, előre. Állíts be negatív gyorsulást.'], ['Mekkora gyorsulást mutat a 10°-os kitérés?', 'a = g tan 10° ≈ 1,8 m/s². Az inga tehát gyorsulásmérőként használható.'], ['Hogyan lóg az inga, ha a vonat állandó 40 m/s sebességgel halad?', 'Függőlegesen, mert nincs gyorsulás.']]
};

SZIM['1/mechanika/14/elmelet/1'] = {
  leiras: 'Forgó korongon elgurított golyó álló és együtt forgó megfigyelővel', arany: .52, kezd: .8, alap: 'Alaphelyzet', seb: .5,
  params: [{ id: 'w', nev: 'A korong szögsebessége', jel: 'ω', egys: '1/s', min: -2, max: 2, step: .1, tiz: 1, def: 1, szin: 'arany' }, { id: 'v', nev: 'A golyó sebessége az álló rendszerben', jel: 'v', egys: 'm/s', min: .5, max: 3, step: .1, tiz: 1, def: 1 }],
  valaszt: [{ id: 'h', nev: 'Honnan indul?', def: 'k', opciok: [['k', 'Középről'], ['s', 'A peremről befelé']] }],
  ido: p => (p.h === 'k' ? 2 : 4) / p.v, hatar: () => ({ x0: -4.7, x1: 4.7, y0: -2.4, y1: 2.4, sima: true }),
  rajz(g, p, t) {
    const hol = s => p.h === 'k' ? [p.v * s, 0] : [-2 + p.v * s, 0], F = (x, y, a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
    for (const [X, forog, n] of [[-2.35, true, 'álló megfigyelő'], [2.35, false, 'a koronggal forgó megfigyelő']]) { g.kor(X, .1, 2, 'ink', { toltes: 'lap', v: 2 }); for (let i = 0; i < 6; i++) { const q = F(2, 0, i * Math.PI / 3 + (forog ? p.w * t : 0)); g.vonal([[X, .1], [X + q[0], .1 + q[1]]], i ? 'vonal' : 'arany', { v: i ? 1.4 : 3 }); } const P = s => { const [x, y] = hol(s), q = forog ? [x, y] : F(x, y, -p.w * s); return [X + q[0], .1 + q[1]]; }; g.vonal(Array.from({ length: 81 }, (_, i) => P(t * i / 80)), 'kek', { v: 2.5 }); g.pont(...P(t), 'kek', 8); g.cimke(X, -2.2, n, { ig: 'center', sz: 'halk' }); if (!forog && t > .02) { const [x, y] = P(t), e = 1e-3, q = P(t - e), vv = [(x - q[0]) / e, (y - q[1]) / e], k = 13; g.nyil(x, y, 2 * p.w * vv[1] * k, -2 * p.w * vv[0] * k, 'voros', 'F_C'); g.nyil(x, y, p.w ** 2 * (x - X) * k, p.w ** 2 * (y - .1) * k, 'zold', 'F_cf'); } }
  },
  adatok: (p, t) => { const x = p.h === 'k' ? p.v * t : -2 + p.v * t, r = Math.abs(x), v = Math.hypot(p.v, p.w * r); return [['távolság a középponttól', sz(r) + ' m'], ['sebesség a korongról nézve', sz(v) + ' m/s', 'kek'], ['centrifugális erő, <i>mω</i>²<i>r</i>', sz(p.w ** 2 * r) + ' N', 'zold'], ['Coriolis-erő, 2<i>mωv</i>\'', sz(Math.abs(2 * p.w * v)) + ' N', 'voros']]; },
  uzenet: () => '<p>A golyó (1 kg) súrlódás nélkül mozog. Az álló megfigyelő szerint nem hat rá vízszintes erő, ezért egyenesen halad.</p>',
  keplet: 'a forgó rendszerben fellépő tehetetlenségi erők:<br>centrifugális: <i>mω</i>²<i>r</i>, kifelé<br>Coriolis: 2<i>mωv</i>\', a sebességre merőlegesen (ha <b>v</b>\' merőleges a tengelyre)',
  feladatok: [['Milyen a golyó pályája a két megfigyelő szerint?', 'Az álló megfigyelő egyenest, a forgó görbét lát.'], ['Merre térül el a golyó az óramutatóval ellentétesen forgó korongon?', 'A haladási irányához képest jobbra. Ez történik az északi féltekén a széllel is.'], ['Állítsd a szögsebességet nullára. Mi történik a két erővel?', 'Mindkettő eltűnik: ezek csak a forgó rendszerben szükségesek a leíráshoz.']]
};
}
