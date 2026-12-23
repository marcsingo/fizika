/* 9. fejezet, ütközések. */
{
const utk = p => { const M = p.a + p.b, P = p.a * p.v + p.b * p.w; return { A: (P + p.b * p.k * (p.w - p.v)) / M, B: (P + p.a * p.k * (p.v - p.w)) / M, T0: 4 / (p.v - p.w), P }; };
SZIM['1/mechanika/9/peldafeladat/1'] = {
  leiras: 'Két kocsi egyenes ütközése', grafLeiras: 'A két kocsi sebessége az idő függvényében', arany: .3, minMag: 210, kezd: .35,
  params: [{ id: 'a', nev: 'Az <i>A</i> kocsi tömege', jel: 'm<sub>A</sub>', egys: 'kg', min: 1, max: 6, step: .5, tiz: 1, def: 3 }, { id: 'v', nev: 'Az <i>A</i> sebessége', jel: 'v<sub>A</sub>', egys: 'm/s', min: .5, max: 4, step: .5, tiz: 1, def: 2 }, { id: 'b', nev: 'A <i>B</i> kocsi tömege', jel: 'm<sub>B</sub>', egys: 'kg', min: 1, max: 6, step: .5, tiz: 1, def: 1, szin: 'voros' }, { id: 'w', nev: 'A <i>B</i> sebessége', jel: 'v<sub>B</sub>', egys: 'm/s', min: -4, max: 0, step: .5, tiz: 1, def: -2, szin: 'voros' }, { id: 'k', nev: 'Rugalmasság (1 = teljesen rugalmas)', jel: 'k', egys: '', min: 0, max: 1, step: .1, tiz: 1, def: 1, szin: 'ink' }],
  ido: p => { const d = utk(p); return d.T0 + Math.min(3, 4.5 / Math.max(Math.abs(d.A), Math.abs(d.B), .5)); }, hatar: () => ({ x0: -5.6, x1: 5.6, y0: -.7, y1: 2.6, sima: true }),
  rajz(g, p, t) { const d = utk(p), X = 0, e = m => (30 + m * 6) / 2 / g.sx, u = t - d.T0, xa = X + u * (u < 0 ? p.v : d.A), xb = X + u * (u < 0 ? p.w : d.B), h = 14 / g.sy, k = 24; g.vonal([[g.h.x0, 0], [g.h.x1, 0]], 'ink', { v: 3 }); g.doboz(xa - e(p.a), h, 30 + p.a * 6, 28, 0, 'kek'); g.doboz(xb + e(p.b), h, 30 + p.b * 6, 28, 0, 'voros'); g.cimke(xa - e(p.a), h, 'A', { ig: 'center', sz: 'bg' }); g.cimke(xb + e(p.b), h, 'B', { ig: 'center', sz: 'bg' }); g.nyil(xa - e(p.a), 1.2, (u < 0 ? p.v : d.A) * k, 0, 'kek', ''); g.nyil(xb + e(p.b), 1.7, (u < 0 ? p.w : d.B) * k, 0, 'voros', ''); const c = (p.a * xa + p.b * xb) / (p.a + p.b); g.pont(c, 0, 'arany', 6); g.cimke(c, 0, 'tömegközéppont', { ig: 'center', dy: -17, sz: 'arany', m: 14 }); },
  grafHatar: p => { const d = utk(p); return { x0: 0, x1: SZIM['1/mechanika/9/peldafeladat/1'].ido(p) * 1.05, y0: Math.min(p.w, d.A, d.B, 0) * 1.2 - .2, y1: Math.max(p.v, d.A, d.B) * 1.2 + .2 }; },
  graf(g, p, t, T) { const d = utk(p); g.racs('t (s)', 'v (m/s)'); g.vonal([[0, 0], [g.h.x1, 0]], 'ink', { v: 1.2 }); for (const [a, b, s] of [[p.v, d.A, 'kek'], [p.w, d.B, 'voros']]) { g.vonal([[0, a], [d.T0, a], [d.T0, b], [T, b]], s, { a: .35 }); g.vonal(t < d.T0 ? [[0, a], [t, a]] : [[0, a], [d.T0, a], [d.T0, b], [t, b]], s, { v: 3 }); } },
  adatok: p => { const d = utk(p), E = (p.a * p.v ** 2 + p.b * p.w ** 2) / 2, F = (p.a * d.A ** 2 + p.b * d.B ** 2) / 2; return [['<i>A</i> sebessége ütközés után', sz(d.A) + ' m/s', 'kek'], ['<i>B</i> sebessége ütközés után', sz(d.B) + ' m/s', 'voros'], ['összes lendület', sz(d.P, 1) + ' kg·m/s'], ['mozgási energia előtte', sz(E, 1) + ' J'], ['mozgási energia utána', sz(F, 1) + ' J']]; },
  extra(api) { const allit = o => () => { for (const k in o) api.beallit(k, o[k]); api.ido(0); }; api.gomb('Egyenlő tömegek', allit({ a: 2, b: 2, v: 2, w: 0, k: 1 })); api.gomb('Falba ütköző könnyű kocsi', allit({ a: 1, b: 6, v: 3, w: 0, k: 1 })); },
  keplet: 'lendület: <i>m<sub>A</sub>v<sub>A</sub></i> + <i>m<sub>B</sub>v<sub>B</sub></i> állandó<br>rugalmas ütközésnél a mozgási energia is megmarad<br>következmény: a közeledés és a távolodás sebessége egyenlő',
  feladatok: [['3 : 1 tömegarány és szembe haladó, 2 m/s sebességű kocsik: mi történik rugalmas ütközés után?', 'A nehezebb megáll, a könnyebb 4 m/s-mal pattan vissza.'], ['Egyenlő tömegeknél, ha a B áll, mi lesz a két sebesség?', 'Az A megáll, a B átveszi az A sebességét: sebességcsere.'], ['Csökkentsd k-t nullára. Mi marad meg, és mi nem?', 'A lendület most is megmarad, a mozgási energia nem: a kocsik együtt mennek tovább.']]
};

SZIM['1/mechanika/9/peldafeladat/2'] = {
  leiras: 'Ballisztikus inga: a fahasábba csapódó lövedék kilendíti az ingát', arany: .6, kezd: 1, alap: 'Alaphelyzet', idoNelkul: true, seb: .5,
  params: [{ id: 'm', nev: 'A lövedék tömege', jel: 'm', egys: 'g', min: 2, max: 20, step: 1, def: 10, szin: 'voros' }, { id: 'v', nev: 'A lövedék sebessége', jel: 'v<sub>0</sub>', egys: 'm/s', min: 100, max: 800, step: 10, def: 400, szin: 'voros' }, { id: 'M', nev: 'Az ingatest tömege', jel: 'M', egys: 'kg', min: 1, max: 5, step: .1, tiz: 1, def: 2 }],
  ido: () => 3, hatar: () => ({ x0: -2, x1: 2, y0: -.3, y1: 2.3, sima: true }),
  rajz(g, p, t) {
    const d = bal(p), l = 1.7, a = t < 1 ? 0 : Math.acos(1 - Math.min(1.9, d.h) / l) * Math.sin(Math.min(1, (t - 1) / 1.6) * Math.PI / 2), x = l * Math.sin(a), y = 2 - l * Math.cos(a); fal(g, -.6, 2, .6, 2); const w = 42 / g.sx;
    for (const q of [-w * .7, w * .7]) g.vonal([[q, 2], [x + q, y]], 'ink', { v: 1.6 }); g.vonal([[-.8, 2 - l], [1.9, 2 - l]], 'halk', { sr: [5, 5], v: 1.2 }); g.doboz(x, y, 84, 46, 0, 'arany');
    if (t < 1) { const X = -1.9 + (1.9 - w) * t; g.vonal([[X - .25, y], [X, y]], 'voros', { v: 1.5, a: .6 }); g.doboz(X, y, 14, 7, 0, 'voros'); g.cimke(X, y, sz(p.v, 0) + ' m/s', { ig: 'center', dy: 18, sz: 'voros' }); } else { g.doboz(x - 8 / g.sx, y, 14, 7, 0, 'voros'); if (t < 1.7) g.nyil(x + w, y, 20 + d.V * 14, 0, 'kek', 'V'); if (t > 2.4) g.meret(1.5, y, 1.5, 2 - l, `h = ${sz(d.h * 100, 1)} cm`); }
    g.ir(12, g.H - 14, t < 1 ? '1. repül a lövedék' : t < 1.1 ? '2. becsapódás: a lendület marad meg' : '3. kilendülés: a mechanikai energia marad meg', { sz: 'halk' });
  },
  adatok: p => { const d = bal(p); return [['közös sebesség a becsapódás után, <i>V</i>', sz(d.V) + ' m/s', 'kek'], ['az inga emelkedése, <i>h</i>', sz(d.h * 100, 1) + ' cm'], ['a lövedék mozgási energiája', sz(d.E, 0) + ' J', 'voros'], ['ebből mechanikai energia marad', sz(d.E * p.m / 1000 / (p.M + p.m / 1000), 1) + ' J'], ['hővé és alakváltozásra fordult', sz(100 * p.M / (p.M + p.m / 1000), 1) + '%']]; },
  uzenet: p => bal(p).h > 1.7 ? '<p>Ekkora sebességnél az inga már a vízszintes fölé lendülne, a fonalas ingával ez nem mérhető jól.</p>' : '',
  keplet: '1. lendület: <i>mv</i><sub>0</sub> = (<i>m</i> + <i>M</i>)<i>V</i><br>2. energia: ½(<i>m</i> + <i>M</i>)<i>V</i>² = (<i>m</i> + <i>M</i>)<i>gh</i><br><i>v</i><sub>0</sub> = ((<i>m</i> + <i>M</i>)/<i>m</i>) · √(2<i>gh</i>)',
  feladatok: [['Miért hibás az a gondolat, hogy ½mv₀² = (m + M)gh?', 'Mert a becsapódás rugalmatlan: a lövedék energiájának túlnyomó része hővé alakul.'], ['Egy 10 g-os lövedék a 2 kg-os ingát 5 cm-rel emeli meg. Mekkora volt a sebessége?', 'V = √(2 · 10 · 0,05) = 1,0 m/s, v₀ = 201 · 1,0 ≈ 201 m/s. Állítsd be, és ellenőrizd.'], ['Miért kell nehéz ingatest?', 'Hogy kicsi legyen a közös sebesség, és az inga ne lendüljön ki túlságosan.']]
};
const bal = p => { const m = p.m / 1000, V = m * p.v / (m + p.M); return { V, h: V * V / 20, E: m * p.v * p.v / 2 }; };

SZIM['1/mechanika/9/elmelet/1'] = {
  leiras: 'Repülés közben kettészakadó test darabjai és a tömegközéppont pályája', arany: .52, kezd: .7, alap: 'Alaphelyzet',
  params: [{ id: 'q', nev: 'Az első darab tömege az egészhez képest', jel: '', egys: '%', min: 10, max: 90, step: 5, def: 30 }, { id: 'u', nev: 'A robbanás erőssége', jel: 'Δv', egys: 'm/s', min: 0, max: 20, step: 1, def: 12, szin: 'ink' }, { id: 'e', nev: 'A robbanás pillanata', jel: 't<sub>r</sub>', egys: 's', min: .4, max: 2.8, step: .1, tiz: 1, def: 1.7, szin: 'ink' }],
  kapcs: [{ id: 's', nev: 'Szétlökés ferdén (nem vízszintesen)', def: false }],
  ido: () => 3.4641, hatar: () => ({ x0: -4, x1: 62, y0: 0, y1: 20 }),
  rajz(g, p, t, T) {
    const vx = 10, vy = G * T / 2, x = s => vx * s, y = s => vy * s - 5 * s * s, q = p.q / 100, a = p.s ? .9 : 0, u = [[Math.cos(a) * p.u * (1 - q), Math.sin(a) * p.u * (1 - q)], [-Math.cos(a) * p.u * q, -Math.sin(a) * p.u * q]]; g.racs('x (m)', 'y (m)'); g.vonal([[g.h.x0, 0], [g.h.x1, 0]], 'ink');
    g.gorbe(s => { const w = s / vx; return y(w); }, 0, x(T), 'arany', { sr: [7, 5], v: 2 }); g.vonal(palya(Math.min(t, p.e), x, y), 'ink', { v: 2.5 });
    if (t > p.e) { const P = u.map(([a, b]) => { const h = s => [x(s) + a * (s - p.e), y(s) + b * (s - p.e)]; let v = t; while (v > p.e && h(v)[1] < 0) v -= .005; return { h, v }; }); P.forEach((d, i) => { const n = 50, s = i ? 'voros' : 'kek'; g.vonal(Array.from({ length: n + 1 }, (_, k) => d.h(p.e + (d.v - p.e) * k / n)), s, { v: 2 }); g.pont(...d.h(d.v), s, 5 + 9 * Math.cbrt(i ? 1 - q : q) * .8); }); if (P.every(d => d.v >= t - 1e-9)) g.vonal([P[0].h(t), P[1].h(t)], 'halk', { sr: [3, 4], v: 1.3 }); }
    else g.pont(x(t), y(t), 'ink', 12); g.pont(x(t), y(t), 'arany', 5); g.cimke(x(t), y(t), 'tkp', { dy: 20, ig: 'center', sz: 'arany', m: 14 });
  },
  adatok: (p, t) => { const q = p.q / 100; return [['a tömegközéppont helye', sz(10 * t, 1) + ' m', 'arany'], ['az első darab sebességváltozása', sz(p.u * (1 - q), 1) + ' m/s', 'kek'], ['a másodiké (ellentétes irányban)', sz(p.u * q, 1) + ' m/s', 'voros'], ['a tömegközéppont becsapódása', '34,6 m-nél']]; },
  uzenet: p => p.s ? '<p>Ferde szétlökésnél az egyik darab hamarabb ér földet. Onnantól a talaj külső ereje is hat, ezért a két darab közös tömegközéppontja már nem a rajzolt parabolán menne tovább.</p>' : '<p>A robbanás belső erő: a két darab lendületváltozása egyenlő nagyságú és ellentétes, ezért a tömegközéppont útja nem változik.</p>',
  keplet: '<i>x</i><sub>tkp</sub> = (<i>m</i><sub>1</sub><i>x</i><sub>1</sub> + <i>m</i><sub>2</sub><i>x</i><sub>2</sub>)/(<i>m</i><sub>1</sub> + <i>m</i><sub>2</sub>)<br>a tömegközéppont úgy mozog, mintha minden külső erő rá hatna',
  feladatok: [['Változtasd a robbanás erősségét. Megváltozik-e a sárga szaggatott pálya?', 'Nem, mert a robbanás ereje belső erő.'], ['Melyik darab kap nagyobb sebességváltozást?', 'A könnyebb, a tömegek fordított arányában.'], ['A darabok 34,6 m-től milyen arányban érnek földet?', 'A távolságaik a tömegek fordított arányában állnak, így a közös tömegközéppont éppen 34,6 m-nél van.']]
};

SZIM['1/mechanika/9/kiserlet/1'] = {
  leiras: 'Légpárnás sín két kocsival és két fénykapuval', arany: .34, minMag: 230, kezd: 0, alap: false,
  params: [{ id: 'a', nev: 'Az első kocsi tömege', jel: 'm<sub>1</sub>', egys: 'kg', min: .2, max: .6, step: .1, tiz: 1, def: .3 }, { id: 'b', nev: 'A második kocsi tömege', jel: 'm<sub>2</sub>', egys: 'kg', min: .2, max: .6, step: .1, tiz: 1, def: .3, szin: 'voros' }, { id: 'v', nev: 'Az indító rugó feszítése', jel: '', egys: 'fokozat', min: 1, max: 5, step: 1, def: 3 }],
  valaszt: [{ id: 'k', nev: 'Az ütközők fajtája', def: .97, opciok: [[.97, 'Mágnes'], [.6, 'Gumi'], [0, 'Tépőzár']] }],
  valtozott: api => { api.all(); api.ido(0); },
  ido: p => { const d = sin9(p); return 1 / d.v + Math.min(3, 1 / Math.max(d.B, .1)); }, hatar: () => ({ x0: -1.25, x1: 1.25, y0: -.14, y1: .5, sima: true }),
  rajz(g, p, t) { const d = sin9(p), T0 = 1 / d.v, u = t - T0, e = 27 / g.sx, xa = hat(u * (u < 0 ? d.v : d.A), -1.2, 1.2), xb = u < 0 ? 0 : hat(u * d.B, 0, 1.15); g.teg(-1.2, -.03, 1.2, 0, 'ko'); for (const [x, n] of [[-.55, '1. kapu'], [.55, '2. kapu']]) { g.vonal([[x, 0], [x, .3]], 'arany', { v: 3 }); g.cimke(x, .33, n, { ig: 'center', dy: 5, sz: 'arany' }); } g.doboz(xa - e, 12 / g.sy, 50, 20, 0, 'kek'); g.doboz(xb + e, 12 / g.sy, 50, 20, 0, 'voros'); g.doboz(xa - e, 34 / g.sy, 24, 22, 0, 'kek', { a: .5 }); g.doboz(xb + e, 34 / g.sy, 24, 22, 0, 'voros', { a: .5 }); g.cimke(-1.2, .46, 'zászló: 10,0 cm', { sz: 'halk', m: 14 }); },
  adatok: p => { const m = p.naplo?.at(-1); return m ? [['zászló ideje az 1. kapunál', sz(.1 / m.v1, 3) + ' s', 'kek'], ['zászló ideje a 2. kapunál', sz(.1 / m.v2, 3) + ' s', 'voros'], ['mozgási energia előtte', sz(m.E * 1000, 0) + ' mJ'], ['mozgási energia utána', sz(m.F * 1000, 0) + ' mJ']] : [['mérések száma', 0]]; },
  extra(api) {
    api.M = meres(api, { gombnev: null, cim: 'Összes lendület utána és előtte', oszlopok: [['<i>v</i><sub>1</sub>', m => sz(m.v1, 3)], ["<i>v</i><sub>1</sub>'", m => sz(m.A, 3)], ["<i>v</i><sub>2</sub>'", m => sz(m.v2, 3)], ['<i>p</i> előtte', m => sz(m.p, 3)], ['<i>p</i> utána', m => sz(m.q, 3)]], rogzit: p => { const d = sin9(p), v1 = mert(d.v, .008, 3), v2 = mert(d.B, .008, 3), A = mert(d.A, .008, 3); return { v1, v2, A, p: p.a * v1, q: p.a * A + p.b * v2, E: p.a * v1 * v1 / 2, F: (p.a * A * A + p.b * v2 * v2) / 2 }; }, x: m => m.p, y: m => m.q, xn: 'p előtte (kg·m/s)', yn: 'p utána (kg·m/s)', origo: true, hatar: { x0: 0, x1: .65, y0: 0, y1: .65 }, meredekseg: k => `meredekség: ${sz(k, 3)}` });
    api.gomb('Kocsi indítása', () => api.megy(true)).className = 'fo'; api.vegen(() => api.M.felvesz());
  },
  uzenet: p => p.naplo?.length ? '' : '<p>A 2. kocsi áll. Indítsd neki az elsőt, a fénykapuk mérik a sebességeket. Az első kocsi ütközés utáni sebességét is leolvassuk (visszapattanva negatív).</p>',
  keplet: '<i>v</i> = 10,0 cm / (a zászló áthaladási ideje)<br><i>m</i><sub>1</sub><i>v</i><sub>1</sub> = <i>m</i><sub>1</sub><i>v</i><sub>1</sub>\' + <i>m</i><sub>2</sub><i>v</i><sub>2</sub>\'',
  feladatok: [['Mérj mindhárom ütközővel. Melyik mennyiség marad meg mindig?', 'Az összes lendület: a grafikon meredeksége 1 körüli.'], ['Mennyi mozgási energia vész el tépőzárral, egyenlő tömegeknél?', 'A fele.'], ['Milyen tömegaránynál pattan vissza az első kocsi?', 'Mágneses ütközőnél akkor, ha könnyebb a másodiknál.']]
};
const sin9 = p => { const v = .2 * p.v, M = p.a + p.b; return { v, A: v * (p.a - p.k * p.b) / M, B: v * p.a * (1 + p.k) / M }; };
}
